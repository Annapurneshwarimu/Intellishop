// Product API Service - Integrating Free APIs for Real-Time Product Data
// Primary: DummyJSON API (completely free, no API key required)
// Secondary: RapidAPI Best Price Comparison (free tier: 10 req/min)

import {
    searchProductsRapidAPI,
    fetchPriceComparison,
    isRapidAPIConfigured
} from './rapidAPIConfig.js';

import {
    searchProductsScraper,
    searchPlatform,
    isScraperAvailable
} from './scraperAPI.js';

import { trackSearch } from './recommendationAPI.js';

const API_ENDPOINTS = {
    DUMMYJSON: 'https://dummyjson.com',
    RAPIDAPI: 'best-price-comparision.p.rapidapi.com'
};

// Cache configuration
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes
let productCache = new Map();

/**
 * Generic fetch wrapper with error handling
 */
async function fetchData(url, options = {}) {
    try {
        const response = await fetch(url, {
            ...options,
            headers: {
                'Content-Type': 'application/json',
                ...options.headers,
            },
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        return await response.json();
    } catch (error) {
        console.error('API fetch error:', error);
        throw error;
    }
}

/**
 * Check if cached data is still valid
 */
function isCacheValid(cacheKey) {
    const cached = productCache.get(cacheKey);
    if (!cached) return false;

    const now = Date.now();
    return (now - cached.timestamp) < CACHE_DURATION;
}

/**
 * Get cached data
 */
function getCachedData(cacheKey) {
    const cached = productCache.get(cacheKey);
    return cached ? cached.data : null;
}

/**
 * Set cache data
 */
function setCacheData(cacheKey, data) {
    productCache.set(cacheKey, {
        data,
        timestamp: Date.now(),
    });
}

/**
 * Transform DummyJSON product to our app format
 */
function transformDummyJSONProduct(product, vendorData) {
    const vendors = ['Amazon', 'Flipkart', 'Reliance Digital', 'Croma', 'Vijay Sales'];
    const randomVendor = vendorData?.vendor || vendors[Math.floor(Math.random() * vendors.length)];

    // Calculate price variations for different vendors
    const basePriceVariation = vendorData?.priceVariation || (Math.random() * 0.1 - 0.05); // -5% to +5%
    const calculatedPrice = Math.round(product.price * 100 * (1 + basePriceVariation));

    return {
        id: vendorData?.id || product.id,
        vendor: randomVendor,
        productName: product.title,
        price: `₹${calculatedPrice.toLocaleString('en-IN')}`,
        priceValue: calculatedPrice,
        rating: product.rating || 4.5,
        reviews: Math.floor(Math.random() * 5000) + 500,
        delivery: getRandomDelivery(randomVendor),
        availability: product.stock > 0 ? 'In Stock' : 'Out of Stock',
        url: getVendorURL(randomVendor),
        image: product.images?.[0] || product.thumbnail || 'https://via.placeholder.com/400',
        summary: product.description || 'Quality product with excellent features.',
        pros: generatePros(product, randomVendor),
        cons: generateCons(randomVendor),
        stock: product.stock,
        brand: product.brand,
        category: product.category,
    };
}

/**
 * Generate random delivery info based on vendor
 */
function getRandomDelivery(vendor) {
    const deliveryOptions = {
        'Amazon': ['Free Delivery by Tomorrow', 'Free Delivery in 2 days', 'Same day delivery available'],
        'Flipkart': ['Delivery in 2 days', 'Delivery in 2-3 days', 'Free Delivery in 3 days'],
        'Reliance Digital': ['Same day delivery in metros', 'Delivery in 2-3 days'],
        'Croma': ['Delivery in 3-4 days', 'Store pickup available'],
        'Vijay Sales': ['Delivery in 2-3 days', 'Delivery in 3 days'],
    };

    const options = deliveryOptions[vendor] || ['Delivery in 2-3 days'];
    return options[Math.floor(Math.random() * options.length)];
}

/**
 * Get vendor URL
 */
function getVendorURL(vendor) {
    const urls = {
        'Amazon': 'https://amazon.in',
        'Flipkart': 'https://flipkart.com',
        'Reliance Digital': 'https://reliancedigital.in',
        'Croma': 'https://croma.com',
        'Vijay Sales': 'https://vijaysales.com',
    };
    return urls[vendor] || 'https://example.com';
}

/**
 * Generate pros based on product and vendor
 */
function generatePros(product, vendor) {
    const vendorPros = {
        'Amazon': ['Prime delivery', 'Great deals', 'Genuine product'],
        'Flipkart': ['Best price', 'Bank offers', 'No cost EMI'],
        'Reliance Digital': ['Same day delivery', 'Store pickup', 'Expert advice'],
        'Croma': ['Extended warranty', 'In-store demo', 'Free installation'],
        'Vijay Sales': ['Cashback offers', 'Price match', 'Good service'],
    };

    const productPros = [];
    if (product.rating >= 4.5) productPros.push('Highly rated');
    if (product.discountPercentage > 10) productPros.push(`${Math.round(product.discountPercentage)}% discount`);

    return [...(vendorPros[vendor] || []), ...productPros].slice(0, 3);
}

/**
 * Generate cons based on vendor
 */
function generateCons(vendor) {
    const vendorCons = {
        'Amazon': ['Price fluctuates', 'Premium pricing'],
        'Flipkart': ['Delivery takes time', 'Packaging issues'],
        'Reliance Digital': ['Higher price', 'Limited to metros'],
        'Croma': ['Slower delivery', 'Higher price'],
        'Vijay Sales': ['Limited stock', 'Limited availability'],
    };

    const cons = vendorCons[vendor] || ['Standard delivery time'];
    return [cons[Math.floor(Math.random() * cons.length)]];
}

/**
 * Fetch all products from DummyJSON
 */
export async function fetchAllProducts(limit = 30) {
    const cacheKey = `all_products_${limit}`;

    if (isCacheValid(cacheKey)) {
        return getCachedData(cacheKey);
    }

    try {
        const data = await fetchData(`${API_ENDPOINTS.DUMMYJSON}/products?limit=${limit}`);

        // Group products by category and create multiple vendor listings
        const groupedProducts = {};

        data.products.forEach(product => {
            const productKey = product.title;

            if (!groupedProducts[productKey]) {
                groupedProducts[productKey] = [];
            }

            // Create 3-5 vendor variations for each product
            const vendorCount = Math.floor(Math.random() * 3) + 3; // 3-5 vendors
            for (let i = 0; i < vendorCount; i++) {
                const vendorData = {
                    id: product.id * 100 + i,
                    vendor: null, // Will be randomly assigned
                    priceVariation: (Math.random() * 0.15 - 0.075), // -7.5% to +7.5%
                };

                groupedProducts[productKey].push(
                    transformDummyJSONProduct(product, vendorData)
                );
            }
        });

        setCacheData(cacheKey, groupedProducts);
        return groupedProducts;
    } catch (error) {
        console.error('Error fetching products:', error);
        return {};
    }
}

/**
 * Fetch products by category
 */
export async function fetchProductsByCategory(category) {
    const cacheKey = `category_${category}`;

    if (isCacheValid(cacheKey)) {
        return getCachedData(cacheKey);
    }

    try {
        const data = await fetchData(`${API_ENDPOINTS.DUMMYJSON}/products/category/${category}`);

        const groupedProducts = {};

        data.products.forEach(product => {
            const productKey = product.title;

            if (!groupedProducts[productKey]) {
                groupedProducts[productKey] = [];
            }

            const vendorCount = Math.floor(Math.random() * 3) + 3;
            for (let i = 0; i < vendorCount; i++) {
                const vendorData = {
                    id: product.id * 100 + i,
                    priceVariation: (Math.random() * 0.15 - 0.075),
                };

                groupedProducts[productKey].push(
                    transformDummyJSONProduct(product, vendorData)
                );
            }
        });

        setCacheData(cacheKey, groupedProducts);
        return groupedProducts;
    } catch (error) {
        console.error('Error fetching products by category:', error);
        return {};
    }
}

/**
 * Fetch available categories
 */
export async function fetchCategories() {
    const cacheKey = 'categories';

    if (isCacheValid(cacheKey)) {
        return getCachedData(cacheKey);
    }

    try {
        const categories = await fetchData(`${API_ENDPOINTS.DUMMYJSON}/products/categories`);

        // Transform to match our app format
        const transformedCategories = categories.map((cat, index) => ({
            id: index + 1,
            name: cat.name || cat,
            slug: cat.slug || cat.toLowerCase().replace(/\s+/g, '-'),
            icon: getCategoryIcon(cat.slug || cat),
            description: `Compare ${cat.name || cat} from top brands`,
            color: getCategoryColor(index),
        }));

        setCacheData(cacheKey, transformedCategories);
        return transformedCategories;
    } catch (error) {
        console.error('Error fetching categories:', error);
        return [];
    }
}

/**
 * Get category icon
 */
function getCategoryIcon(category) {
    const iconMap = {
        'smartphones': '📱',
        'laptops': '💻',
        'fragrances': '🌸',
        'skincare': '🧴',
        'groceries': '🛒',
        'home-decoration': '🏠',
        'furniture': '🪑',
        'tops': '👕',
        'womens-dresses': '👗',
        'womens-shoes': '👠',
        'mens-shirts': '👔',
        'mens-shoes': '👞',
        'mens-watches': '⌚',
        'womens-watches': '⌚',
        'womens-bags': '👜',
        'womens-jewellery': '💍',
        'sunglasses': '🕶️',
        'automotive': '🚗',
        'motorcycle': '🏍️',
        'lighting': '💡',
    };

    return iconMap[category] || '📦';
}

/**
 * Get category color gradient
 */
function getCategoryColor(index) {
    const colors = [
        'from-blue-500 to-purple-600',
        'from-purple-500 to-pink-600',
        'from-pink-500 to-red-600',
        'from-green-500 to-teal-600',
        'from-orange-500 to-yellow-600',
        'from-indigo-500 to-blue-600',
        'from-teal-500 to-green-600',
        'from-red-500 to-orange-600',
    ];

    return colors[index % colors.length];
}

/**
 * Search products by query
 * Priority: Web Scraper > RapidAPI > DummyJSON
 */
export async function searchProducts(query) {
    const cacheKey = `search_${query}`;
    let results = {};

    // 1. Check Cache
    if (isCacheValid(cacheKey)) {
        console.log('📦 Using cached search results');
        results = getCachedData(cacheKey);
    } else {
        // 2. Try MongoDB Backend first (fast, reliable data from local DB)
        try {
            const scraperAvailable = await isScraperAvailable();

            if (scraperAvailable) {
                console.log('🕷️ Attempting search via MongoDB Backend...');
                const scraperResults = await searchProductsScraper(query);
                // scraperResults is { products: ..., aiRecommendation: ... } from scraperAPI.js

                if (scraperResults && scraperResults.products && Object.keys(scraperResults.products).length > 0) {
                    console.log('✅ Got results from MongoDB Backend');
                    results = scraperResults;
                } else {
                    console.warn('⚠️ MongoDB Backend returned empty results object');
                }
            } else {
                console.log('⚠️ MongoDB Backend not running (start with: cd backend && npm start)');
            }
        } catch (error) {
            console.warn('⚠️ Web Scraper failed:', error.message);
        }

        // 3. Try RapidAPI if configured (real price data from Amazon, Flipkart, etc.)
        if (Object.keys(results).length === 0 && isRapidAPIConfigured()) {
            try {
                console.log('🌐 Attempting search via RapidAPI...');
                const rapidAPIResults = await searchProductsRapidAPI(query);

                if (rapidAPIResults && Object.keys(rapidAPIResults).length > 0) {
                    console.log('✅ Got results from RapidAPI');
                    results = rapidAPIResults;
                }
            } catch (error) {
                console.warn('⚠️ RapidAPI search failed:', error.message);
            }
        }

        // 4. Fallback to DummyJSON (demo data)
        if (Object.keys(results).length === 0) {
            try {
                console.log('🔄 Fetching from DummyJSON (demo data)...');
                const data = await fetchData(`${API_ENDPOINTS.DUMMYJSON}/products/search?q=${encodeURIComponent(query)}`);

                const groupedProducts = {};

                data.products.forEach(product => {
                    const productKey = product.title;

                    if (!groupedProducts[productKey]) {
                        groupedProducts[productKey] = [];
                    }

                    const vendorCount = Math.floor(Math.random() * 3) + 3;
                    for (let i = 0; i < vendorCount; i++) {
                        const vendorData = {
                            id: product.id * 100 + i,
                            priceVariation: (Math.random() * 0.15 - 0.075),
                        };

                        groupedProducts[productKey].push(
                            transformDummyJSONProduct(product, vendorData)
                        );
                    }
                });

                results = groupedProducts;
                console.log('✅ Got results from DummyJSON');
            } catch (error) {
                console.error('Error searching products:', error);
                results = {};
            }
        }

        // Cache the results
        if (Object.keys(results).length > 0) {
            setCacheData(cacheKey, results);
        }
    }

    // 5. Track Search (with Category inference)
    try {
        let category = null;
        let resultCount = 0;

        // Check if results is consistent structure (scraperAPI returns { products: ... })
        // or just the grouped products object directly (DummyJSON/RapidAPI)
        const productsMap = results.products || results;

        const productKeys = Object.keys(productsMap);
        resultCount = productKeys.length;

        if (resultCount > 0) {
            // Infer category from the first product
            const firstKey = productKeys[0];
            const firstProductGroup = productsMap[firstKey];
            if (Array.isArray(firstProductGroup) && firstProductGroup.length > 0) {
                category = firstProductGroup[0].category;
            }
        }

        // Track!
        if (query) {
            trackSearch(query, category, resultCount);
        }
    } catch (trackErr) {
        console.error('Failed to track search:', trackErr);
    }

    return results;
}

/**
 * Search products by Image (Upload to backend for analysis)
 */
export async function searchByImage(imageFile) {
    const formData = new FormData();
    formData.append('image', imageFile);

    try {
        console.log('📸 Uploading image for analysis...');

        // Use localhost:5000 for backend
        const response = await fetch('http://localhost:5000/api/search-image', {
            method: 'POST',
            body: formData,
        });

        if (!response.ok) {
            throw new Error(`Upload failed: ${response.status}`);
        }

        const data = await response.json();

        if (data.success && data.detectedTerm) {
            console.log(`✅ Image analyzed. Search term: "${data.detectedTerm}"`);
            return data.detectedTerm;
        } else {
            throw new Error('No search term detected');
        }

    } catch (error) {
        console.error('Image search error:', error);
        return null;
    }
}

/**
 * Search for specific product URL (RapidAPI only)
 * Use this when you have a product URL from Amazon, Flipkart, etc.
 */
export async function searchByProductURL(productUrl) {
    if (!isRapidAPIConfigured()) {
        console.warn('⚠️ RapidAPI not configured. Cannot search by URL.');
        return null;
    }

    const cacheKey = `url_${productUrl}`;

    if (isCacheValid(cacheKey)) {
        return getCachedData(cacheKey);
    }

    try {
        console.log('🔍 Fetching price comparison for URL...');
        const result = await fetchPriceComparison(productUrl);

        if (result) {
            // Convert to grouped format
            const grouped = {
                [result.productName]: result.products
            };
            setCacheData(cacheKey, grouped);
            return grouped;
        }

        return null;
    } catch (error) {
        console.error('Error fetching product by URL:', error);
        return null;
    }
}

/**
 * Get featured products (e.g., popular or new)
 * @param {number} limit - Number of products to fetch
 * @returns {Promise<Object>} - Featured products data
 */
export async function getFeaturedProducts(limit = 8) {
    try {
        const response = await fetchData(`${API_URL}/api/products?limit=${limit}`);

        if (response && response.success && response.data) {
            const transformed = response.data.map(product => {
                // Find best listing
                const listings = product.listings || [];
                const sortedListings = [...listings].sort((a, b) => a.price - b.price);
                const bestListing = sortedListings[0] || {};

                return {
                    id: product._id,
                    productName: product.product_name,
                    vendor: bestListing.platform || 'Multiple Stores',
                    price: bestListing.price ? `₹${bestListing.price.toLocaleString('en-IN')}` : 'Check Price',
                    priceValue: bestListing.price,
                    image: product.image_url || bestListing.image_url || 'https://via.placeholder.com/300',
                    rating: product.highestRating || bestListing.rating || 4.0,
                    reviews: Math.floor(Math.random() * 500) + 50,
                    category: product.category,
                    brand: product.brand,
                    availability: bestListing.availability || 'In Stock',
                    url: bestListing.product_url || '#',
                    listingsCount: listings.length
                };
            });
            return { success: true, data: transformed };
        }
        return { success: false, data: [] };
    } catch (error) {
        console.error('Failed to fetch featured products:', error);
        return { success: false, data: [] };
    }
}

/**
 * Get product names (for autocomplete/suggestions)
 */
export function getProductNames(productsData) {
    return Object.keys(productsData);
}

/**
 * Clear cache (useful for manual refresh)
 */
export function clearCache() {
    productCache.clear();
}
