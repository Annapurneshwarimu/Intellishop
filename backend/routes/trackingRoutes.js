/**
 * Activity Tracking API Routes
 * 
 * Endpoints for tracking user behavior
 */

import express from 'express';
import {
    getUserId,
    getOrCreateUserActivity,
    trackProductView,
    trackSearch,
    trackComparison,
    trackPlatformClick
} from '../middleware/activityTracker.js';

export function createTrackingRoutes(db) {
    const router = express.Router();

    /**
     * POST /api/track/view
     * Track product view
     * 
     * Body: {
     *   product_id: String,
     *   product_name: String,
     *   category: String,
     *   brand: String,
     *   price: Number,
     *   platform: String (optional)
     * }
     */
    router.post('/view', async (req, res) => {
        try {
            const userId = getUserId(req);
            const productData = req.body;

            if (!productData.product_id || !productData.product_name) {
                return res.status(400).json({
                    success: false,
                    error: 'product_id and product_name are required'
                });
            }

            await getOrCreateUserActivity(db, userId);
            await trackProductView(db, userId, productData);

            res.json({
                success: true,
                message: 'Product view tracked successfully'
            });

        } catch (error) {
            console.error('❌ Track view error:', error);
            res.status(500).json({
                success: false,
                error: 'Failed to track product view',
                message: error.message
            });
        }
    });

    /**
     * POST /api/track/search
     * Track search keyword
     * 
     * Body: {
     *   keyword: String,
     *   category: String (optional),
     *   results_count: Number (optional)
     * }
     */
    router.post('/search', async (req, res) => {
        try {
            const userId = getUserId(req);
            const { keyword, category, results_count } = req.body;

            if (!keyword) {
                return res.status(400).json({
                    success: false,
                    error: 'keyword is required'
                });
            }

            await getOrCreateUserActivity(db, userId);
            await trackSearch(db, userId, keyword, category, results_count || 0);

            res.json({
                success: true,
                message: 'Search tracked successfully'
            });

        } catch (error) {
            console.error('❌ Track search error:', error);
            res.status(500).json({
                success: false,
                error: 'Failed to track search',
                message: error.message
            });
        }
    });

    /**
     * POST /api/track/comparison
     * Track product comparison
     * 
     * Body: {
     *   product_ids: [String],
     *   category: String,
     *   avg_price: Number (optional)
     * }
     */
    router.post('/comparison', async (req, res) => {
        try {
            const userId = getUserId(req);
            const { product_ids, category, avg_price } = req.body;

            if (!product_ids || !Array.isArray(product_ids) || product_ids.length < 2) {
                return res.status(400).json({
                    success: false,
                    error: 'product_ids array with at least 2 products is required'
                });
            }

            await getOrCreateUserActivity(db, userId);
            await trackComparison(db, userId, product_ids, category, avg_price || 0);

            res.json({
                success: true,
                message: 'Comparison tracked successfully'
            });

        } catch (error) {
            console.error('❌ Track comparison error:', error);
            res.status(500).json({
                success: false,
                error: 'Failed to track comparison',
                message: error.message
            });
        }
    });

    /**
     * POST /api/track/platform-click
     * Track platform listing click
     * 
     * Body: {
     *   platform: String (Amazon, Flipkart, Croma, Vijay Sales, Reliance Digital)
     * }
     */
    router.post('/platform-click', async (req, res) => {
        try {
            const userId = getUserId(req);
            const { platform } = req.body;

            const validPlatforms = ['Amazon', 'Flipkart', 'Croma', 'Vijay Sales', 'Reliance Digital'];

            if (!platform || !validPlatforms.includes(platform)) {
                return res.status(400).json({
                    success: false,
                    error: `platform must be one of: ${validPlatforms.join(', ')}`
                });
            }

            await getOrCreateUserActivity(db, userId);
            await trackPlatformClick(db, userId, platform);

            res.json({
                success: true,
                message: 'Platform click tracked successfully'
            });

        } catch (error) {
            console.error('❌ Track platform click error:', error);
            res.status(500).json({
                success: false,
                error: 'Failed to track platform click',
                message: error.message
            });
        }
    });

    /**
     * POST /api/track/batch
     * Track multiple events in a single request
     * 
     * Body: {
     *   events: [
     *     {
     *       type: 'view' | 'search' | 'comparison' | 'platform-click',
     *       data: Object
     *     }
     *   ]
     * }
     */
    router.post('/batch', async (req, res) => {
        try {
            const userId = getUserId(req);
            const { events } = req.body;

            if (!events || !Array.isArray(events)) {
                return res.status(400).json({
                    success: false,
                    error: 'events array is required'
                });
            }

            await getOrCreateUserActivity(db, userId);

            const results = [];

            for (const event of events) {
                try {
                    switch (event.type) {
                        case 'view':
                            await trackProductView(db, userId, event.data);
                            results.push({ type: 'view', success: true });
                            break;

                        case 'search':
                            await trackSearch(
                                db,
                                userId,
                                event.data.keyword,
                                event.data.category,
                                event.data.results_count
                            );
                            results.push({ type: 'search', success: true });
                            break;

                        case 'comparison':
                            await trackComparison(
                                db,
                                userId,
                                event.data.product_ids,
                                event.data.category,
                                event.data.avg_price
                            );
                            results.push({ type: 'comparison', success: true });
                            break;

                        case 'platform-click':
                            await trackPlatformClick(db, userId, event.data.platform);
                            results.push({ type: 'platform-click', success: true });
                            break;

                        default:
                            results.push({ type: event.type, success: false, error: 'Unknown event type' });
                    }
                } catch (err) {
                    results.push({ type: event.type, success: false, error: err.message });
                }
            }

            res.json({
                success: true,
                message: 'Batch tracking completed',
                results
            });

        } catch (error) {
            console.error('❌ Batch tracking error:', error);
            res.status(500).json({
                success: false,
                error: 'Failed to process batch tracking',
                message: error.message
            });
        }
    });

    /**
     * GET /api/track/activity
     * Get user's activity history
     */
    router.get('/activity', async (req, res) => {
        try {
            const userId = getUserId(req);
            const userActivity = await getOrCreateUserActivity(db, userId);

            // Return sanitized activity (without internal IDs)
            res.json({
                success: true,
                data: {
                    viewed_products: userActivity.viewed_products?.slice(-20) || [],
                    searched_keywords: userActivity.searched_keywords?.slice(-20) || [],
                    compared_products: userActivity.compared_products?.slice(-10) || [],
                    platform_clicks: userActivity.platform_clicks || {},
                    inferred_budget: userActivity.inferred_budget || null,
                    last_active: userActivity.last_active
                }
            });

        } catch (error) {
            console.error('❌ Get activity error:', error);
            res.status(500).json({
                success: false,
                error: 'Failed to fetch activity',
                message: error.message
            });
        }
    });

    /**
     * DELETE /api/track/clear
     * Clear user's activity history (privacy feature)
     */
    router.delete('/clear', async (req, res) => {
        try {
            const userId = getUserId(req);

            const collection = db.collection('user_activity');
            await collection.deleteOne({ user_id: userId });

            res.json({
                success: true,
                message: 'Activity history cleared successfully'
            });

        } catch (error) {
            console.error('❌ Clear activity error:', error);
            res.status(500).json({
                success: false,
                error: 'Failed to clear activity',
                message: error.message
            });
        }
    });

    return router;
}
