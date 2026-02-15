/**
 * Activity Tracking Middleware
 * 
 * Lightweight tracking middleware for recording user behavior
 * without heavy cookie dependencies.
 */

import { createUserActivityDocument } from '../schemas/userActivitySchema.js';
import { inferUserBudget } from '../services/recommendationEngine.js';

/**
 * Generate or retrieve user ID from session/header
 * Uses a simple session-based approach without heavy cookies
 */
export function getUserId(req) {
    // Check for user ID in header (for authenticated users)
    if (req.headers['x-user-id']) {
        return req.headers['x-user-id'];
    }

    // Check for session ID (for anonymous users)
    if (req.headers['x-session-id']) {
        return `session_${req.headers['x-session-id']}`;
    }

    // Generate anonymous user ID from IP + User-Agent (simple fingerprint)
    const ip = req.ip || req.connection.remoteAddress || 'unknown';
    const userAgent = req.headers['user-agent'] || 'unknown';
    const hash = simpleHash(`${ip}-${userAgent}`);

    return `anon_${hash}`;
}

/**
 * Simple hash function for generating user IDs
 */
function simpleHash(str) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        const char = str.charCodeAt(i);
        hash = ((hash << 5) - hash) + char;
        hash = hash & hash; // Convert to 32-bit integer
    }
    return Math.abs(hash).toString(36);
}

/**
 * Get or create user activity document
 */
export async function getOrCreateUserActivity(db, userId) {
    const collection = db.collection('user_activity');

    let userActivity = await collection.findOne({ user_id: userId });

    if (!userActivity) {
        // Create new user activity document
        userActivity = createUserActivityDocument(userId);
        await collection.insertOne(userActivity);
        console.log(`📊 Created new user activity for: ${userId}`);
    }

    return userActivity;
}

/**
 * Track product view
 */
export async function trackProductView(db, userId, productData) {
    const collection = db.collection('user_activity');

    const viewEvent = {
        product_id: productData.product_id || productData._id,
        product_name: productData.product_name,
        category: productData.category,
        brand: productData.brand,
        price_viewed: productData.price || productData.lowestPrice || 0,
        timestamp: new Date(),
        sentiment_score: productData.avg_sentiment_score || 0
    };

    if (productData.platform) {
        viewEvent.platform_clicked = productData.platform;
    }

    // Add to viewed_products array and update last_active
    await collection.updateOne(
        { user_id: userId },
        {
            $push: {
                viewed_products: {
                    $each: [viewEvent],
                    $slice: -50 // Keep only last 50 views
                }
            },
            $set: { last_active: new Date() }
        },
        { upsert: true }
    );

    // Recalculate budget after each view
    await updateInferredBudget(db, userId);

    console.log(`👁️ Tracked product view: ${productData.product_name} by ${userId}`);
}

/**
 * Track search keyword
 */
export async function trackSearch(db, userId, keyword, category = null, resultsCount = 0) {
    const collection = db.collection('user_activity');

    const searchEvent = {
        keyword: keyword.toLowerCase(),
        timestamp: new Date(),
        results_count: resultsCount
    };

    if (category) {
        searchEvent.category = category;
    }

    await collection.updateOne(
        { user_id: userId },
        {
            $push: {
                searched_keywords: {
                    $each: [searchEvent],
                    $slice: -30 // Keep only last 30 searches
                }
            },
            $set: { last_active: new Date() }
        },
        { upsert: true }
    );

    console.log(`🔍 Tracked search: "${keyword}" by ${userId}`);
}

/**
 * Track product comparison
 */
export async function trackComparison(db, userId, productIds, category, avgPrice) {
    const collection = db.collection('user_activity');

    const comparisonEvent = {
        product_ids: productIds,
        category: category,
        avg_price: avgPrice,
        timestamp: new Date()
    };

    await collection.updateOne(
        { user_id: userId },
        {
            $push: {
                compared_products: {
                    $each: [comparisonEvent],
                    $slice: -20 // Keep only last 20 comparisons
                }
            },
            $set: { last_active: new Date() }
        },
        { upsert: true }
    );

    // Recalculate budget after comparison
    await updateInferredBudget(db, userId);

    console.log(`⚖️ Tracked comparison: ${productIds.length} products by ${userId}`);
}

/**
 * Track platform click
 */
export async function trackPlatformClick(db, userId, platform) {
    const collection = db.collection('user_activity');

    const fieldName = `platform_clicks.${platform}`;

    await collection.updateOne(
        { user_id: userId },
        {
            $inc: { [fieldName]: 1 },
            $set: { last_active: new Date() }
        },
        { upsert: true }
    );

    console.log(`🛒 Tracked platform click: ${platform} by ${userId}`);
}

/**
 * Update inferred budget based on user activity
 */
async function updateInferredBudget(db, userId) {
    const collection = db.collection('user_activity');

    const userActivity = await collection.findOne({ user_id: userId });
    if (!userActivity) return;

    const inferredBudget = inferUserBudget(userActivity);

    await collection.updateOne(
        { user_id: userId },
        { $set: { inferred_budget: inferredBudget } }
    );
}

/**
 * Get user activity statistics
 */
export async function getUserActivityStats(db, userId) {
    const collection = db.collection('user_activity');

    const userActivity = await collection.findOne({ user_id: userId });

    if (!userActivity) {
        return {
            totalViews: 0,
            totalSearches: 0,
            totalComparisons: 0,
            preferredPlatform: null,
            preferredCategory: null,
            budgetRange: null
        };
    }

    // Calculate preferred platform
    let preferredPlatform = null;
    if (userActivity.platform_clicks) {
        const platforms = Object.entries(userActivity.platform_clicks);
        if (platforms.length > 0) {
            platforms.sort((a, b) => b[1] - a[1]);
            preferredPlatform = platforms[0][1] > 0 ? platforms[0][0] : null;
        }
    }

    // Calculate preferred category
    let preferredCategory = null;
    if (userActivity.viewed_products && userActivity.viewed_products.length > 0) {
        const categoryCount = {};
        userActivity.viewed_products.forEach(vp => {
            if (vp.category) {
                categoryCount[vp.category] = (categoryCount[vp.category] || 0) + 1;
            }
        });

        const categories = Object.entries(categoryCount);
        if (categories.length > 0) {
            categories.sort((a, b) => b[1] - a[1]);
            preferredCategory = categories[0][0];
        }
    }

    return {
        totalViews: userActivity.viewed_products?.length || 0,
        totalSearches: userActivity.searched_keywords?.length || 0,
        totalComparisons: userActivity.compared_products?.length || 0,
        preferredPlatform,
        preferredCategory,
        budgetRange: userActivity.inferred_budget?.avg > 0 ? userActivity.inferred_budget : null
    };
}

/**
 * Clean old activity data (for privacy/performance)
 * Call this periodically to remove old data
 */
export async function cleanOldActivity(db, daysToKeep = 90) {
    const collection = db.collection('user_activity');
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - daysToKeep);

    // Remove old viewed products
    await collection.updateMany(
        {},
        {
            $pull: {
                viewed_products: { timestamp: { $lt: cutoffDate } },
                searched_keywords: { timestamp: { $lt: cutoffDate } },
                compared_products: { timestamp: { $lt: cutoffDate } }
            }
        }
    );

    console.log(`🧹 Cleaned activity data older than ${daysToKeep} days`);
}
