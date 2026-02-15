/**
 * Recommendation API Routes
 * 
 * Endpoints for personalized product recommendations
 */

import express from 'express';
import {
    calculateRecommendationScore,
    generateRecommendationContext,
    filterByBudget,
    getSearchBasedCategories,
    sortRecommendations,
    groupRecommendations,
    generateRecommendationExplanation
} from '../services/recommendationEngine.js';
import {
    getUserId,
    getOrCreateUserActivity,
    getUserActivityStats
} from '../middleware/activityTracker.js';

export function createRecommendationRoutes(db) {
    const router = express.Router();

    /**
     * GET /api/recommendations/recently-viewed
     * Get recently viewed products for a user
     */
    router.get('/recently-viewed', async (req, res) => {
        try {
            const userId = getUserId(req);
            const limit = parseInt(req.query.limit) || 10;

            const userActivity = await getOrCreateUserActivity(db, userId);

            if (!userActivity.viewed_products || userActivity.viewed_products.length === 0) {
                return res.json({
                    success: true,
                    data: [],
                    message: 'No recently viewed products'
                });
            }

            // Get unique products (last view only) and reverse for most recent first
            const uniqueProducts = [];
            const seenIds = new Set();

            for (let i = userActivity.viewed_products.length - 1; i >= 0; i--) {
                const vp = userActivity.viewed_products[i];
                if (!seenIds.has(vp.product_id)) {
                    uniqueProducts.push(vp);
                    seenIds.add(vp.product_id);
                }
                if (uniqueProducts.length >= limit) break;
            }

            // Fetch full product details
            const productIds = uniqueProducts.map(vp => vp.product_id);
            const products = await db.collection('master_products')
                .find({ _id: { $in: productIds } })
                .toArray();

            // Attach listings to products
            const listings = await db.collection('platform_listings')
                .find({ master_product_id: { $in: productIds } })
                .toArray();

            const productsWithListings = products.map(product => {
                const productListings = listings.filter(l => l.master_product_id === product._id);
                const viewedProduct = uniqueProducts.find(vp => vp.product_id === product._id);

                return {
                    ...product,
                    listings: productListings,
                    lowestPrice: productListings.length > 0 ? Math.min(...productListings.map(l => l.price_inr)) : null,
                    highestRating: productListings.length > 0 ? Math.max(...productListings.map(l => l.rating)) : null,
                    lastViewed: viewedProduct?.timestamp
                };
            });

            res.json({
                success: true,
                data: productsWithListings,
                total: uniqueProducts.length
            });

        } catch (error) {
            console.error('❌ Recently viewed error:', error);
            res.status(500).json({
                success: false,
                error: 'Failed to fetch recently viewed products',
                message: error.message
            });
        }
    });

    /**
     * GET /api/recommendations/search-based
     * Recommendations based on user's search history
     */
    router.get('/search-based', async (req, res) => {
        try {
            const userId = getUserId(req);
            const limit = parseInt(req.query.limit) || 10;

            const userActivity = await getOrCreateUserActivity(db, userId);

            // Get categories from search history and viewed products
            const relevantCategories = getSearchBasedCategories(userActivity);

            let products = [];

            if (relevantCategories.length > 0) {
                // Find products in these categories
                products = await db.collection('master_products')
                    .find({ category: { $in: relevantCategories } })
                    .limit(50)
                    .toArray();
            } else if (userActivity.searched_keywords && userActivity.searched_keywords.length > 0) {
                // FALLBACK: Search by recent keywords if no categories found
                // Get last 3 unique keywords
                const uniqueKeywords = [...new Set(
                    userActivity.searched_keywords.map(k => k.keyword)
                )].slice(0, 3);

                console.log(`🔍 Fallback: Searching recommendations by keywords: ${uniqueKeywords.join(', ')}`);

                // Text search on product name
                const keywordClauses = uniqueKeywords.map(k => ({ product_name: { $regex: k, $options: 'i' } }));

                if (keywordClauses.length > 0) {
                    products = await db.collection('master_products')
                        .find({ $or: keywordClauses })
                        .limit(50)
                        .toArray();
                }
            }

            if (products.length === 0) {
                return res.json({
                    success: true,
                    data: [],
                    message: 'No search history or matching products available'
                });
            }

            // Get listings for sentiment scores and ratings
            const productIds = products.map(p => p._id);
            const listings = await db.collection('platform_listings')
                .find({ master_product_id: { $in: productIds } })
                .toArray();

            // Get sentiment scores from reviews
            const listingIds = listings.map(l => l._id);
            const reviewAggregation = await db.collection('reviews').aggregate([
                { $match: { platform_listing_id: { $in: listingIds } } },
                {
                    $group: {
                        _id: '$platform_listing_id',
                        avgSentiment: {
                            $avg: {
                                $cond: [
                                    { $eq: ['$sentiment', 'positive'] }, 1,
                                    { $cond: [{ $eq: ['$sentiment', 'neutral'] }, 0.5, 0] }
                                ]
                            }
                        }
                    }
                }
            ]).toArray();

            // Attach data to products
            const productsWithData = products.map(product => {
                const productListings = listings.filter(l => l.master_product_id === product._id);

                // Calculate average sentiment
                let avgSentiment = 0;
                if (productListings.length > 0) {
                    const sentimentScores = productListings.map(l => {
                        const review = reviewAggregation.find(r => r._id === l._id);
                        return review?.avgSentiment || 0;
                    });
                    avgSentiment = sentimentScores.reduce((sum, s) => sum + s, 0) / sentimentScores.length;
                }

                return {
                    ...product,
                    listings: productListings,
                    lowestPrice: productListings.length > 0 ? Math.min(...productListings.map(l => l.price_inr)) : null,
                    highestPrice: productListings.length > 0 ? Math.max(...productListings.map(l => l.price_inr)) : null,
                    highestRating: productListings.length > 0 ? Math.max(...productListings.map(l => l.rating)) : null,
                    avg_sentiment_score: avgSentiment
                };
            });

            // Generate recommendation context and calculate scores
            const context = generateRecommendationContext(userActivity);
            const recommendations = productsWithData.map(product =>
                calculateRecommendationScore(product, userActivity, context)
            );

            // Sort and limit
            const sortedRecommendations = sortRecommendations(recommendations).slice(0, limit);

            res.json({
                success: true,
                data: sortedRecommendations,
                categories: relevantCategories,
                total: sortedRecommendations.length
            });

        } catch (error) {
            console.error('❌ Search-based recommendations error:', error);
            res.status(500).json({
                success: false,
                error: 'Failed to generate search-based recommendations',
                message: error.message
            });
        }
    });

    /**
     * GET /api/recommendations/budget-aware
     * Recommendations within user's inferred budget
     */
    router.get('/budget-aware', async (req, res) => {
        try {
            const userId = getUserId(req);
            const limit = parseInt(req.query.limit) || 10;

            const userActivity = await getOrCreateUserActivity(db, userId);

            if (!userActivity.inferred_budget || userActivity.inferred_budget.avg === 0) {
                return res.json({
                    success: true,
                    data: [],
                    message: 'No budget data available yet',
                    suggestion: 'View or compare some products to help us understand your budget'
                });
            }

            const budget = userActivity.inferred_budget;
            const lowerBound = budget.avg * 0.9;
            const upperBound = budget.avg * 1.1;

            // Get product listings within budget
            const listings = await db.collection('platform_listings')
                .find({
                    price_inr: { $gte: lowerBound, $lte: upperBound }
                })
                .limit(100)
                .toArray();

            const productIds = [...new Set(listings.map(l => l.master_product_id))];

            const products = await db.collection('master_products')
                .find({ _id: { $in: productIds } })
                .toArray();

            // Get sentiment scores
            const listingIds = listings.map(l => l._id);
            const reviewAggregation = await db.collection('reviews').aggregate([
                { $match: { platform_listing_id: { $in: listingIds } } },
                {
                    $group: {
                        _id: '$platform_listing_id',
                        avgSentiment: {
                            $avg: {
                                $cond: [
                                    { $eq: ['$sentiment', 'positive'] }, 1,
                                    { $cond: [{ $eq: ['$sentiment', 'neutral'] }, 0.5, 0] }
                                ]
                            }
                        }
                    }
                }
            ]).toArray();

            // Attach data to products
            const productsWithData = products.map(product => {
                const productListings = listings.filter(l => l.master_product_id === product._id);

                let avgSentiment = 0;
                if (productListings.length > 0) {
                    const sentimentScores = productListings.map(l => {
                        const review = reviewAggregation.find(r => r._id === l._id);
                        return review?.avgSentiment || 0;
                    });
                    avgSentiment = sentimentScores.reduce((sum, s) => sum + s, 0) / sentimentScores.length;
                }

                return {
                    ...product,
                    listings: productListings,
                    lowestPrice: productListings.length > 0 ? Math.min(...productListings.map(l => l.price_inr)) : null,
                    highestPrice: productListings.length > 0 ? Math.max(...productListings.map(l => l.price_inr)) : null,
                    highestRating: productListings.length > 0 ? Math.max(...productListings.map(l => l.rating)) : null,
                    avg_sentiment_score: avgSentiment
                };
            });

            // Calculate scores
            const context = generateRecommendationContext(userActivity);
            const recommendations = productsWithData.map(product =>
                calculateRecommendationScore(product, userActivity, context)
            );

            const sortedRecommendations = sortRecommendations(recommendations).slice(0, limit);

            res.json({
                success: true,
                data: sortedRecommendations,
                budgetInfo: {
                    min: Math.round(lowerBound),
                    max: Math.round(upperBound),
                    avg: Math.round(budget.avg)
                },
                total: sortedRecommendations.length
            });

        } catch (error) {
            console.error('❌ Budget-aware recommendations error:', error);
            res.status(500).json({
                success: false,
                error: 'Failed to generate budget-aware recommendations',
                message: error.message
            });
        }
    });

    /**
     * GET /api/recommendations/sentiment-driven
     * Recommendations prioritized by positive sentiment
     */
    router.get('/sentiment-driven', async (req, res) => {
        try {
            const userId = getUserId(req);
            const limit = parseInt(req.query.limit) || 10;
            const category = req.query.category || null;

            const userActivity = await getOrCreateUserActivity(db, userId);

            // Build query
            let productQuery = {};
            if (category) {
                productQuery.category = category;
            } else {
                // Use user's preferred categories
                const relevantCategories = getSearchBasedCategories(userActivity);
                if (relevantCategories.length > 0) {
                    productQuery.category = { $in: relevantCategories };
                }
            }

            const products = await db.collection('master_products')
                .find(productQuery)
                .limit(100)
                .toArray();

            const productIds = products.map(p => p._id);
            const listings = await db.collection('platform_listings')
                .find({ master_product_id: { $in: productIds } })
                .toArray();

            const listingIds = listings.map(l => l._id);

            // Get detailed sentiment breakdown
            const reviewAggregation = await db.collection('reviews').aggregate([
                { $match: { platform_listing_id: { $in: listingIds } } },
                {
                    $group: {
                        _id: '$platform_listing_id',
                        totalReviews: { $sum: 1 },
                        positiveCount: {
                            $sum: { $cond: [{ $eq: ['$sentiment', 'positive'] }, 1, 0] }
                        },
                        negativeCount: {
                            $sum: { $cond: [{ $eq: ['$sentiment', 'negative'] }, 1, 0] }
                        },
                        neutralCount: {
                            $sum: { $cond: [{ $eq: ['$sentiment', 'neutral'] }, 1, 0] }
                        },
                        avgSentiment: {
                            $avg: {
                                $cond: [
                                    { $eq: ['$sentiment', 'positive'] }, 1,
                                    { $cond: [{ $eq: ['$sentiment', 'neutral'] }, 0.5, 0] }
                                ]
                            }
                        }
                    }
                }
            ]).toArray();

            // Attach data to products
            const productsWithData = products.map(product => {
                const productListings = listings.filter(l => l.master_product_id === product._id);

                let avgSentiment = 0;
                let sentimentBreakdown = { positive: 0, neutral: 0, negative: 0 };

                if (productListings.length > 0) {
                    const sentimentScores = productListings.map(l => {
                        const review = reviewAggregation.find(r => r._id === l._id);
                        if (review) {
                            sentimentBreakdown.positive += review.positiveCount;
                            sentimentBreakdown.neutral += review.neutralCount;
                            sentimentBreakdown.negative += review.negativeCount;
                        }
                        return review?.avgSentiment || 0;
                    });
                    avgSentiment = sentimentScores.reduce((sum, s) => sum + s, 0) / sentimentScores.length;
                }

                return {
                    ...product,
                    listings: productListings,
                    lowestPrice: productListings.length > 0 ? Math.min(...productListings.map(l => l.price_inr)) : null,
                    highestRating: productListings.length > 0 ? Math.max(...productListings.map(l => l.rating)) : null,
                    avg_sentiment_score: avgSentiment,
                    sentiment_breakdown: sentimentBreakdown
                };
            });

            // Filter for high sentiment products (>0.6)
            const highSentimentProducts = productsWithData.filter(p => p.avg_sentiment_score > 0.6);

            // Calculate scores
            const context = generateRecommendationContext(userActivity);
            const recommendations = highSentimentProducts.map(product =>
                calculateRecommendationScore(product, userActivity, context)
            );

            const sortedRecommendations = sortRecommendations(recommendations).slice(0, limit);

            res.json({
                success: true,
                data: sortedRecommendations,
                total: sortedRecommendations.length
            });

        } catch (error) {
            console.error('❌ Sentiment-driven recommendations error:', error);
            res.status(500).json({
                success: false,
                error: 'Failed to generate sentiment-driven recommendations',
                message: error.message
            });
        }
    });

    /**
     * GET /api/recommendations/comparison-based
     * Recommendations based on comparison history
     */
    router.get('/comparison-based', async (req, res) => {
        try {
            const userId = getUserId(req);
            const limit = parseInt(req.query.limit) || 10;

            const userActivity = await getOrCreateUserActivity(db, userId);

            if (!userActivity.compared_products || userActivity.compared_products.length === 0) {
                return res.json({
                    success: true,
                    data: [],
                    message: 'No comparison history available'
                });
            }

            // Get categories and product IDs from comparison history
            const comparedCategories = [...new Set(
                userActivity.compared_products.map(cp => cp.category).filter(Boolean)
            )];

            const comparedProductIds = [...new Set(
                userActivity.compared_products.flatMap(cp => cp.product_ids)
            )];

            // Find similar products (same category, not already compared)
            const products = await db.collection('master_products')
                .find({
                    category: { $in: comparedCategories },
                    _id: { $nin: comparedProductIds }
                })
                .limit(50)
                .toArray();

            const productIds = products.map(p => p._id);
            const listings = await db.collection('platform_listings')
                .find({ master_product_id: { $in: productIds } })
                .toArray();

            const listingIds = listings.map(l => l._id);
            const reviewAggregation = await db.collection('reviews').aggregate([
                { $match: { platform_listing_id: { $in: listingIds } } },
                {
                    $group: {
                        _id: '$platform_listing_id',
                        avgSentiment: {
                            $avg: {
                                $cond: [
                                    { $eq: ['$sentiment', 'positive'] }, 1,
                                    { $cond: [{ $eq: ['$sentiment', 'neutral'] }, 0.5, 0] }
                                ]
                            }
                        }
                    }
                }
            ]).toArray();

            // Attach data to products
            const productsWithData = products.map(product => {
                const productListings = listings.filter(l => l.master_product_id === product._id);

                let avgSentiment = 0;
                if (productListings.length > 0) {
                    const sentimentScores = productListings.map(l => {
                        const review = reviewAggregation.find(r => r._id === l._id);
                        return review?.avgSentiment || 0;
                    });
                    avgSentiment = sentimentScores.reduce((sum, s) => sum + s, 0) / sentimentScores.length;
                }

                return {
                    ...product,
                    listings: productListings,
                    lowestPrice: productListings.length > 0 ? Math.min(...productListings.map(l => l.price_inr)) : null,
                    highestRating: productListings.length > 0 ? Math.max(...productListings.map(l => l.rating)) : null,
                    avg_sentiment_score: avgSentiment
                };
            });

            // Calculate scores with comparison context
            const context = {
                ...generateRecommendationContext(userActivity),
                recentlyViewedSimilar: true
            };

            const recommendations = productsWithData.map(product =>
                calculateRecommendationScore(product, userActivity, context)
            );

            const sortedRecommendations = sortRecommendations(recommendations).slice(0, limit);

            res.json({
                success: true,
                data: sortedRecommendations,
                basedOnCategories: comparedCategories,
                total: sortedRecommendations.length
            });

        } catch (error) {
            console.error('❌ Comparison-based recommendations error:', error);
            res.status(500).json({
                success: false,
                error: 'Failed to generate comparison-based recommendations',
                message: error.message
            });
        }
    });

    /**
     * GET /api/recommendations/personalized
     * Combined personalized recommendations (all strategies)
     */
    router.get('/personalized', async (req, res) => {
        try {
            const userId = getUserId(req);
            const limit = parseInt(req.query.limit) || 15;

            const userActivity = await getOrCreateUserActivity(db, userId);

            // Get various categories of interest
            const relevantCategories = getSearchBasedCategories(userActivity);

            let productQuery = {};
            if (relevantCategories.length > 0) {
                productQuery.category = { $in: relevantCategories };
            }

            const products = await db.collection('master_products')
                .find(productQuery)
                .limit(100)
                .toArray();

            const productIds = products.map(p => p._id);
            const listings = await db.collection('platform_listings')
                .find({ master_product_id: { $in: productIds } })
                .toArray();

            const listingIds = listings.map(l => l._id);
            const reviewAggregation = await db.collection('reviews').aggregate([
                { $match: { platform_listing_id: { $in: listingIds } } },
                {
                    $group: {
                        _id: '$platform_listing_id',
                        avgSentiment: {
                            $avg: {
                                $cond: [
                                    { $eq: ['$sentiment', 'positive'] }, 1,
                                    { $cond: [{ $eq: ['$sentiment', 'neutral'] }, 0.5, 0] }
                                ]
                            }
                        }
                    }
                }
            ]).toArray();

            // Attach data to products
            const productsWithData = products.map(product => {
                const productListings = listings.filter(l => l.master_product_id === product._id);

                let avgSentiment = 0;
                if (productListings.length > 0) {
                    const sentimentScores = productListings.map(l => {
                        const review = reviewAggregation.find(r => r._id === l._id);
                        return review?.avgSentiment || 0;
                    });
                    avgSentiment = sentimentScores.reduce((sum, s) => sum + s, 0) / sentimentScores.length;
                }

                return {
                    ...product,
                    listings: productListings,
                    lowestPrice: productListings.length > 0 ? Math.min(...productListings.map(l => l.price_inr)) : null,
                    highestPrice: productListings.length > 0 ? Math.max(...productListings.map(l => l.price_inr)) : null,
                    highestRating: productListings.length > 0 ? Math.max(...productListings.map(l => l.rating)) : null,
                    avg_sentiment_score: avgSentiment
                };
            });

            // Calculate scores
            const context = generateRecommendationContext(userActivity);
            const recommendations = productsWithData.map(product => {
                const scored = calculateRecommendationScore(product, userActivity, context);
                return {
                    ...scored,
                    explanation: generateRecommendationExplanation(product, userActivity)
                };
            });

            const sortedRecommendations = sortRecommendations(recommendations).slice(0, limit);

            // Group recommendations
            const grouped = groupRecommendations(sortedRecommendations, userActivity);

            res.json({
                success: true,
                data: sortedRecommendations,
                grouped: {
                    trending: grouped.trending.slice(0, 5),
                    budgetFriendly: grouped.budgetFriendly.slice(0, 5),
                    premium: grouped.premium.slice(0, 5),
                    similar: grouped.similar.slice(0, 5)
                },
                userStats: await getUserActivityStats(db, userId),
                total: sortedRecommendations.length
            });

        } catch (error) {
            console.error('❌ Personalized recommendations error:', error);
            res.status(500).json({
                success: false,
                error: 'Failed to generate personalized recommendations',
                message: error.message
            });
        }
    });

    /**
     * GET /api/recommendations/stats
     * Get user activity statistics
     */
    router.get('/stats', async (req, res) => {
        try {
            const userId = getUserId(req);
            const stats = await getUserActivityStats(db, userId);

            res.json({
                success: true,
                data: stats
            });

        } catch (error) {
            console.error('❌ Stats error:', error);
            res.status(500).json({
                success: false,
                error: 'Failed to fetch user stats',
                message: error.message
            });
        }
    });

    return router;
}
