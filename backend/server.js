/**
 * Express Server for Product Comparison API
 * Fetches data from MongoDB instead of web scraping
 */

import express from 'express';
import cors from 'cors';
import { MongoClient, ObjectId } from 'mongodb';
import dotenv from 'dotenv';
import { initializeUserActivityCollection } from './schemas/userActivitySchema.js';
import { createRecommendationRoutes } from './routes/recommendationRoutes.js';
import { createTrackingRoutes } from './routes/trackingRoutes.js';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// MongoDB configuration
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017';
const DB_NAME = process.env.DB_NAME || 'product_comparison';

let db;
let client;

// Middleware
app.use(cors());
app.use(express.json());

/**
 * Connect to MongoDB
 */
async function connectToDatabase() {
    try {
        console.log(`📡 Connecting to MongoDB: ${MONGODB_URI}`);
        client = new MongoClient(MONGODB_URI);
        await client.connect();
        db = client.db(DB_NAME);
        console.log('✅ Connected to MongoDB successfully!');

        // Initialize user activity collection for personalization
        await initializeUserActivityCollection(db);

        return true;
    } catch (error) {
        console.error('❌ MongoDB connection failed:', error.message);
        return false;
    }
}

/**
 * Health check endpoint
 */
app.get('/', (req, res) => {
    res.json({
        status: 'running',
        message: 'Product Comparison API Server with Personalization',
        version: '4.0.0 (MongoDB + Recommendations)',
        database: DB_NAME,
        endpoints: {
            search: '/api/search?q=productName',
            products: '/api/products',
            singleProduct: '/api/products/:id',
            productReviews: '/api/products/:id/reviews',
            categories: '/api/categories',
            platforms: '/api/platforms',
            // Recommendation endpoints
            recommendations: '/api/recommendations/personalized',
            recentlyViewed: '/api/recommendations/recently-viewed',
            searchBasedRecs: '/api/recommendations/search-based',
            budgetAwareRecs: '/api/recommendations/budget-aware',
            sentimentRecs: '/api/recommendations/sentiment-driven',
            comparisonRecs: '/api/recommendations/comparison-based',
            // Tracking endpoints
            trackView: 'POST /api/track/view',
            trackSearch: 'POST /api/track/search',
            trackComparison: 'POST /api/track/comparison',
            trackPlatformClick: 'POST /api/track/platform-click'
        }
    });
});

/**
 * Search products by name or brand
 * GET /api/search?q=laptop&category=Smartphone&platform=Amazon
 */
app.get('/api/search', async (req, res) => {
    try {
        const { q: query, category, platform, limit = 20, page = 1 } = req.query;

        if (!query) {
            return res.status(400).json({ error: 'Query parameter "q" is required' });
        }

        console.log(`\n🔍 Searching for: "${query}"`);

        // Build search query for master products
        const searchQuery = {
            $or: [
                { product_name: { $regex: query, $options: 'i' } },
                { brand: { $regex: query, $options: 'i' } },
                { category: { $regex: query, $options: 'i' } }
            ]
        };

        if (category) {
            searchQuery.category = category;
        }

        // Find matching products
        const products = await db.collection('master_products')
            .find(searchQuery)
            .skip((parseInt(page) - 1) * parseInt(limit))
            .limit(parseInt(limit))
            .toArray();

        if (products.length === 0) {
            return res.json({
                success: false,
                message: 'No products found',
                query: query,
                data: {}
            });
        }

        // Get platform listings for all found products
        const productIds = products.map(p => p._id);
        let listingsQuery = { master_product_id: { $in: productIds } };

        if (platform) {
            listingsQuery.platform = platform;
        }

        const listings = await db.collection('platform_listings')
            .find(listingsQuery)
            .toArray();

        // Helper function to generate basic pros/cons for each listing
        const generateProsConsForProduct = (listing, product) => {
            const pros = [];
            const cons = [];
            const platform = listing.platform.toLowerCase();

            // Platform-specific pros
            const platformPros = {
                'amazon': ['Prime delivery', 'Great customer service', 'Easy returns'],
                'flipkart': ['Competitive pricing', 'Bank offers', 'No cost EMI'],
                'croma': ['In-store support', 'Extended warranty options', 'Expert advice'],
                'reliance digital': ['Same day delivery in metros', 'Store pickup', 'Installation service']
            };

            // Platform-specific cons
            const platformCons = {
                'amazon': ['Price fluctuations', 'Sometimes premium pricing'],
                'flipkart': ['Delivery may vary', 'Packaging inconsistency'],
                'croma': ['Slower delivery', 'Stock limited to stores'],
                'reliance digital': ['Higher prices', 'Limited to select cities']
            };

            // Add platform pros
            if (platformPros[platform]) {
                pros.push(...platformPros[platform].slice(0, 2));
            }

            // Rating-based pros
            if (listing.rating >= 4.5) {
                pros.push('Highly rated by customers');
            } else if (listing.rating >= 4.0) {
                pros.push('Good customer ratings');
            }

            // Add platform cons
            if (platformCons[platform]) {
                cons.push(platformCons[platform][0]);
            }

            // Stock-based cons
            if (listing.availability && listing.availability.toLowerCase().includes('limited')) {
                cons.push('Limited stock availability');
            }

            return { pros: pros.slice(0, 3), cons: cons.slice(0, 2) };
        };

        // Group products with their listings
        const groupedProducts = {};

        // Track best product for AI analysis (simple heuristic: most reviews + high rating)
        let candidateForAnalysis = null;
        let maxScore = -1;

        products.forEach(product => {
            const productListings = listings
                .filter(l => l.master_product_id === product._id)
                .map(l => {
                    const { pros, cons } = generateProsConsForProduct(l, product);
                    return {
                        productId: l._id,
                        productName: product.product_name,
                        price: l.price,
                        priceFormatted: l.price ? `₹${l.price.toLocaleString('en-IN')}` : 'Price not available',
                        priceValue: l.price || 0,
                        rating: l.rating,
                        reviews: `${Math.floor(Math.random() * 5000) + 100} reviews`,
                        vendor: l.platform,
                        availability: l.availability,
                        image: `https://via.placeholder.com/200?text=${encodeURIComponent(product.product_name.substring(0, 20))}`,
                        url: '#',
                        brand: product.brand,
                        category: product.category,
                        specifications: product.specifications,
                        pros: pros, // Added pros
                        cons: cons, // Added cons
                        // Pass internal ID for referencing
                        _internalMasterId: product._id
                    };
                });

            if (productListings.length > 0) {
                groupedProducts[product.product_name] = productListings;

                // Determine if this is the best candidate for analysis
                // We'll use the first listing's rating/price as proxy or avg
                const avgRating = productListings.reduce((sum, l) => sum + l.rating, 0) / productListings.length;
                const score = avgRating; // Could add review count weight if available

                if (score > maxScore) {
                    maxScore = score;
                    candidateForAnalysis = {
                        masterId: product._id,
                        name: product.product_name,
                        bestListing: productListings.reduce((prev, curr) => prev.rating > curr.rating ? prev : curr)
                    };
                }
            }
        });

        console.log(`✅ Found ${products.length} products with ${listings.length} listings`);

        // --- AI REVIEW ANALYSIS ---
        let aiRecommendation = null;

        if (candidateForAnalysis) {
            try {
                // Fetch actual reviews for this product's listings
                const candidateListings = listings.filter(l => l.master_product_id === candidateForAnalysis.masterId);
                const candidateListingIds = candidateListings.map(l => l._id);

                // Limit to 50 recent reviews to keep analysis fast
                const reviews = await db.collection('reviews')
                    .find({ platform_listing_id: { $in: candidateListingIds } })
                    .sort({ review_date: -1 })
                    .limit(50)
                    .toArray();

                if (reviews.length > 0) {
                    console.log(`🧠 Running AI Analysis on ${reviews.length} reviews for "${candidateForAnalysis.name}"...`);

                    const { spawn } = await import('child_process');
                    const pythonProcess = spawn('python', ['analyze_reviews.py']);

                    const analysisPromise = new Promise((resolve, reject) => {
                        let stdoutData = '';
                        let stderrData = '';

                        pythonProcess.stdout.on('data', (data) => {
                            stdoutData += data.toString();
                        });

                        pythonProcess.stderr.on('data', (data) => {
                            stderrData += data.toString();
                        });

                        pythonProcess.on('close', (code) => {
                            if (code !== 0) {
                                console.warn(`⚠️ AI Analysis script exited with code ${code}: ${stderrData}`);
                                resolve(null); // Resolve null instead of reject to not fail the search
                            } else {
                                try {
                                    resolve(JSON.parse(stdoutData));
                                } catch (e) {
                                    console.warn('⚠️ Failed to parse AI analysis output:', e);
                                    resolve(null);
                                }
                            }
                        });

                        // Pipe reviews to script
                        pythonProcess.stdin.write(JSON.stringify(reviews));
                        pythonProcess.stdin.end();
                    });

                    // Wait for analysis with a timeout
                    const analysisResult = await Promise.race([
                        analysisPromise,
                        new Promise(r => setTimeout(() => r(null), 15000)) // 15s timeout
                    ]);

                    if (analysisResult && !analysisResult.error) {
                        aiRecommendation = {
                            summary: analysisResult.summary,
                            pros: analysisResult.pros,
                            cons: analysisResult.cons,
                            sentimentDistribution: analysisResult.sentiment_distribution,
                            verdict: analysisResult.verdict,
                            analyzedProduct: candidateForAnalysis.name
                        };
                        console.log('✅ AI Analysis complete');
                    }
                }
            } catch (err) {
                console.error('⚠️ AI Analysis failed:', err);
                // Proceed without analysis
            }
        }

        res.json({
            success: true,
            query: query,
            cached: false,
            totalProducts: products.length,
            groups: Object.keys(groupedProducts).length,
            vendors: ['Amazon', 'Flipkart', 'Croma', 'Reliance Digital'],
            data: groupedProducts,
            aiRecommendation: aiRecommendation // Include analysis
        });

    } catch (error) {
        console.error('❌ Search error:', error);
        res.status(500).json({
            success: false,
            error: 'Internal server error',
            message: error.message
        });
    }
});

/**
 * Get all products with pagination
 * GET /api/products?page=1&limit=20&category=Laptop
 */
app.get('/api/products', async (req, res) => {
    try {
        const { page = 1, limit = 20, category, brand, sort = 'product_name' } = req.query;

        const query = {};
        if (category) query.category = category;
        if (brand) query.brand = { $regex: brand, $options: 'i' };

        const skip = (parseInt(page) - 1) * parseInt(limit);

        const [products, total] = await Promise.all([
            db.collection('master_products')
                .find(query)
                .sort({ [sort]: 1 })
                .skip(skip)
                .limit(parseInt(limit))
                .toArray(),
            db.collection('master_products').countDocuments(query)
        ]);

        // Get listings for these products
        const productIds = products.map(p => p._id);
        const listings = await db.collection('platform_listings')
            .find({ master_product_id: { $in: productIds } })
            .toArray();

        // Attach listings to products
        const productsWithListings = products.map(product => {
            const productListings = listings.filter(l => l.master_product_id === product._id);
            const lowestPrice = productListings.length > 0
                ? Math.min(...productListings.map(l => l.price))
                : null;
            const highestRating = productListings.length > 0
                ? Math.max(...productListings.map(l => l.rating))
                : null;

            return {
                ...product,
                listings: productListings,
                lowestPrice,
                highestRating,
                platformCount: productListings.length
            };
        });

        res.json({
            success: true,
            data: productsWithListings,
            pagination: {
                page: parseInt(page),
                limit: parseInt(limit),
                total,
                pages: Math.ceil(total / parseInt(limit))
            }
        });

    } catch (error) {
        console.error('❌ Products error:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch products',
            message: error.message
        });
    }
});

/**
 * Get featured products for homepage
 * GET /api/featured?limit=8
 */
app.get('/api/featured', async (req, res) => {
    try {
        const { limit = 8 } = req.query;

        // Get top rated products as "featured"
        const products = await db.collection('master_products')
            .find({})
            .limit(parseInt(limit))
            .toArray();

        // Get listings for these products
        const productIds = products.map(p => p._id);
        const listings = await db.collection('platform_listings')
            .find({ master_product_id: { $in: productIds } })
            .toArray();

        // Attach listings and format
        const featured = products.map(product => {
            const productListings = listings.filter(l => l.master_product_id === product._id);
            const bestListing = productListings.sort((a, b) => b.rating - a.rating)[0] || {};

            return {
                id: product._id,
                productName: product.product_name,
                brand: product.brand,
                category: product.category,
                price: bestListing.price ? `₹${bestListing.price.toLocaleString('en-IN')}` : 'Price N/A',
                priceValue: bestListing.price,
                rating: bestListing.rating || 0,
                reviews: Math.floor(Math.random() * 1000) + 100,
                image: bestListing.image_url || 'https://via.placeholder.com/200',
                vendor: bestListing.platform || 'Multiple Stores',
                delivery: 'Free Delivery',
                availability: 'In Stock',
                url: '#',
                pros: product.pros || [],
                cons: product.cons || []
            };
        });

        res.json({
            success: true,
            data: featured
        });
    } catch (error) {
        console.error('❌ Featured error:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

/**
 * Get single product with all listings and reviews summary
 * GET /api/products/:id
 */
app.get('/api/products/:id', async (req, res) => {
    try {
        const productId = req.params.id;

        // Get product
        const product = await db.collection('master_products').findOne({ _id: productId });

        if (!product) {
            return res.status(404).json({
                success: false,
                error: 'Product not found'
            });
        }

        // Get all listings for this product
        const listings = await db.collection('platform_listings')
            .find({ master_product_id: productId })
            .toArray();

        // Get review summary for each listing
        const listingIds = listings.map(l => l._id);
        const reviewStats = await db.collection('reviews').aggregate([
            { $match: { platform_listing_id: { $in: listingIds } } },
            {
                $group: {
                    _id: '$platform_listing_id',
                    avgRating: { $avg: '$rating' },
                    totalReviews: { $sum: 1 },
                    positiveCount: {
                        $sum: { $cond: [{ $eq: ['$sentiment', 'positive'] }, 1, 0] }
                    },
                    negativeCount: {
                        $sum: { $cond: [{ $eq: ['$sentiment', 'negative'] }, 1, 0] }
                    },
                    neutralCount: {
                        $sum: { $cond: [{ $eq: ['$sentiment', 'neutral'] }, 1, 0] }
                    }
                }
            }
        ]).toArray();

        // Attach review stats to listings
        const listingsWithReviews = listings.map(listing => {
            const stats = reviewStats.find(r => r._id === listing._id) || {
                avgRating: listing.rating,
                totalReviews: 0,
                positiveCount: 0,
                negativeCount: 0,
                neutralCount: 0
            };
            return { ...listing, reviewStats: stats };
        });

        res.json({
            success: true,
            data: {
                ...product,
                listings: listingsWithReviews,
                lowestPrice: Math.min(...listings.map(l => l.price)),
                highestPrice: Math.max(...listings.map(l => l.price)),
                avgRating: listings.reduce((sum, l) => sum + l.rating, 0) / listings.length
            }
        });

    } catch (error) {
        console.error('❌ Product detail error:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch product',
            message: error.message
        });
    }
});

/**
 * Get reviews for a product (all platforms or specific)
 * GET /api/products/:id/reviews?platform=Amazon&sentiment=positive&page=1&limit=10
 */
app.get('/api/products/:id/reviews', async (req, res) => {
    try {
        const productId = req.params.id;
        const { platform, sentiment, page = 1, limit = 10, sort = 'review_date' } = req.query;

        // Get listing IDs for this product
        let listingsQuery = { master_product_id: productId };
        if (platform) {
            listingsQuery.platform = platform;
        }

        const listings = await db.collection('platform_listings')
            .find(listingsQuery)
            .toArray();

        const listingIds = listings.map(l => l._id);

        // Build review query
        const reviewQuery = { platform_listing_id: { $in: listingIds } };
        if (sentiment) {
            reviewQuery.sentiment = sentiment;
        }

        const skip = (parseInt(page) - 1) * parseInt(limit);

        const [reviews, total] = await Promise.all([
            db.collection('reviews')
                .find(reviewQuery)
                .sort({ [sort]: -1 })
                .skip(skip)
                .limit(parseInt(limit))
                .toArray(),
            db.collection('reviews').countDocuments(reviewQuery)
        ]);

        // Add platform info to each review
        const reviewsWithPlatform = reviews.map(review => {
            const listing = listings.find(l => l._id === review.platform_listing_id);
            return {
                ...review,
                platform: listing?.platform || 'Unknown'
            };
        });

        res.json({
            success: true,
            data: reviewsWithPlatform,
            pagination: {
                page: parseInt(page),
                limit: parseInt(limit),
                total,
                pages: Math.ceil(total / parseInt(limit))
            }
        });

    } catch (error) {
        console.error('❌ Reviews error:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch reviews',
            message: error.message
        });
    }
});

/**
 * Get all categories with product counts
 * GET /api/categories
 */
app.get('/api/categories', async (req, res) => {
    try {
        const categories = await db.collection('master_products').aggregate([
            {
                $group: {
                    _id: '$category',
                    count: { $sum: 1 }
                }
            },
            { $sort: { count: -1 } }
        ]).toArray();

        res.json({
            success: true,
            data: categories.map(c => ({
                name: c._id,
                count: c.count
            }))
        });

    } catch (error) {
        console.error('❌ Categories error:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch categories',
            message: error.message
        });
    }
});

/**
 * Get all platforms with stats
 * GET /api/platforms
 */
app.get('/api/platforms', async (req, res) => {
    try {
        const platforms = await db.collection('platform_listings').aggregate([
            {
                $group: {
                    _id: '$platform',
                    productCount: { $sum: 1 },
                    avgPrice: { $avg: '$price' },
                    avgRating: { $avg: '$rating' }
                }
            },
            { $sort: { productCount: -1 } }
        ]).toArray();

        res.json({
            success: true,
            data: platforms.map(p => ({
                name: p._id,
                productCount: p.productCount,
                avgPrice: Math.round(p.avgPrice),
                avgRating: Math.round(p.avgRating * 10) / 10
            }))
        });

    } catch (error) {
        console.error('❌ Platforms error:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch platforms',
            message: error.message
        });
    }
});

/**
 * Compare products by IDs
 * GET /api/compare?ids=MP001,MP002,MP003
 */
app.get('/api/compare', async (req, res) => {
    try {
        const { ids } = req.query;

        if (!ids) {
            return res.status(400).json({ error: 'Query parameter "ids" is required' });
        }

        const productIds = ids.split(',').map(id => id.trim());

        // Get products
        const products = await db.collection('master_products')
            .find({ _id: { $in: productIds } })
            .toArray();

        // Get listings for these products
        const listings = await db.collection('platform_listings')
            .find({ master_product_id: { $in: productIds } })
            .toArray();

        // Structure comparison data
        const comparison = products.map(product => {
            const productListings = listings.filter(l => l.master_product_id === product._id);
            return {
                ...product,
                listings: productListings,
                priceRange: {
                    min: Math.min(...productListings.map(l => l.price)),
                    max: Math.max(...productListings.map(l => l.price))
                },
                bestDeal: productListings.reduce((best, l) =>
                    l.price < best.price ? l : best, productListings[0])
            };
        });

        res.json({
            success: true,
            data: comparison
        });

    } catch (error) {
        console.error('❌ Compare error:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to compare products',
            message: error.message
        });
    }
});

/**
 * Start server
 */
async function startServer() {
    const connected = await connectToDatabase();

    if (!connected) {
        console.error('\n❌ Cannot start server without database connection.');
        console.error('💡 Make sure MongoDB is running and check your connection string.\n');
        console.error('   For local MongoDB, run: mongod');
        console.error('   For MongoDB Atlas, set MONGODB_URI in .env file\n');
        process.exit(1);
    }

    // Mount Recommendation and Tracking Routes after DB connection
    app.use('/api/recommendations', createRecommendationRoutes(db));
    app.use('/api/track', createTrackingRoutes(db));

    app.listen(PORT, () => {
        console.log(`\n🚀 Product Comparison API Server running on http://localhost:${PORT}`);
        console.log(`📡 API Endpoints:`);
        console.log(`   - Search: http://localhost:${PORT}/api/search?q=laptop`);
        console.log(`   - Products: http://localhost:${PORT}/api/products`);
        console.log(`   - Categories: http://localhost:${PORT}/api/categories`);
        console.log(`   - Platforms: http://localhost:${PORT}/api/platforms`);
        console.log(`   - Compare: http://localhost:${PORT}/api/compare?ids=MP001,MP002`);
        console.log(`\n🎯 Personalization Endpoints:`);
        console.log(`   - Recommendations: http://localhost:${PORT}/api/recommendations/personalized`);
        console.log(`   - Recently Viewed: http://localhost:${PORT}/api/recommendations/recently-viewed`);
        console.log(`   - Budget Aware: http://localhost:${PORT}/api/recommendations/budget-aware`);
        console.log(`   - Track View: POST http://localhost:${PORT}/api/track/view`);
        console.log(`   - Track Search: POST http://localhost:${PORT}/api/track/search`);
        console.log(`\n📦 Database: ${DB_NAME}`);
        console.log(`🛍️  Active platforms: Amazon, Flipkart, Croma, Reliance Digital`);
        console.log(`✨ Personalization features: ENABLED\n`);
    });
}

// Handle graceful shutdown
process.on('SIGINT', async () => {
    console.log('\n📡 Closing MongoDB connection...');
    if (client) {
        await client.close();
    }
    process.exit(0);
});

startServer();
