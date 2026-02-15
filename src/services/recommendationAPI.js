/**
 * Recommendation API Service
 * 
 * This service handles all communication with the personalization backend.
 * It manages user session tracking and provides easy-to-use functions
 * for tracking user behavior and fetching recommendations.
 */

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001';

/**
 * Get or generate session ID for user tracking
 * Uses localStorage to persist session across page reloads
 */
function getSessionId() {
    let sessionId = localStorage.getItem('session_id');

    if (!sessionId) {
        // Generate unique session ID
        sessionId = 'sess_' + Math.random().toString(36).substring(2, 15) +
            Math.random().toString(36).substring(2, 15);
        localStorage.setItem('session_id', sessionId);
    }

    return sessionId;
}

/**
 * Get headers for API requests
 * Includes session ID for user tracking
 */
function getHeaders() {
    return {
        'Content-Type': 'application/json',
        'x-session-id': getSessionId()
    };
}

/**
 * Handle API response errors
 */
async function handleResponse(response) {
    if (!response.ok) {
        const error = await response.json().catch(() => ({ error: 'Network error' }));
        throw new Error(error.error || error.message || 'API request failed');
    }
    return response.json();
}

// ============================================================================
// TRACKING FUNCTIONS
// ============================================================================

/**
 * Track product view
 * Call this when user views a product detail page
 * 
 * @param {Object} product - Product object with _id, product_name, category, brand, price
 * @returns {Promise<Object>} API response
 */
export async function trackProductView(product) {
    try {
        const response = await fetch(`${API_URL}/api/track/view`, {
            method: 'POST',
            headers: getHeaders(),
            body: JSON.stringify({
                product_id: product._id || product.productId,
                product_name: product.product_name || product.productName,
                category: product.category,
                brand: product.brand,
                price: product.lowestPrice || product.price || 0,
                platform: product.platform || null
            })
        });

        return handleResponse(response);
    } catch (error) {
        console.error('Failed to track product view:', error);
        return { success: false, error: error.message };
    }
}

/**
 * Track search query
 * Call this after user performs a search
 * 
 * @param {string} keyword - Search query
 * @param {string} category - Category filter (optional)
 * @param {number} resultsCount - Number of results found
 * @returns {Promise<Object>} API response
 */
export async function trackSearch(keyword, category = null, resultsCount = 0) {
    try {
        const response = await fetch(`${API_URL}/api/track/search`, {
            method: 'POST',
            headers: getHeaders(),
            body: JSON.stringify({
                keyword,
                category,
                results_count: resultsCount
            })
        });

        return handleResponse(response);
    } catch (error) {
        console.error('Failed to track search:', error);
        return { success: false, error: error.message };
    }
}

/**
 * Track product comparison
 * Call this when user compares multiple products
 * 
 * @param {Array<string>} productIds - Array of product IDs being compared
 * @param {string} category - Category of products
 * @param {number} avgPrice - Average price of compared products
 * @returns {Promise<Object>} API response
 */
export async function trackComparison(productIds, category, avgPrice = 0) {
    try {
        const response = await fetch(`${API_URL}/api/track/comparison`, {
            method: 'POST',
            headers: getHeaders(),
            body: JSON.stringify({
                product_ids: productIds,
                category,
                avg_price: avgPrice
            })
        });

        return handleResponse(response);
    } catch (error) {
        console.error('Failed to track comparison:', error);
        return { success: false, error: error.message };
    }
}

/**
 * Track platform click
 * Call this when user clicks on a platform listing link
 * 
 * @param {string} platform - Platform name (Amazon, Flipkart, Croma, Vijay Sales, Reliance Digital)
 * @returns {Promise<Object>} API response
 */
export async function trackPlatformClick(platform) {
    try {
        const response = await fetch(`${API_URL}/api/track/platform-click`, {
            method: 'POST',
            headers: getHeaders(),
            body: JSON.stringify({ platform })
        });

        return handleResponse(response);
    } catch (error) {
        console.error('Failed to track platform click:', error);
        return { success: false, error: error.message };
    }
}

/**
 * Track multiple events in batch
 * More efficient than individual tracking calls
 * 
 * @param {Array<Object>} events - Array of event objects with type and data
 * @returns {Promise<Object>} API response
 */
export async function trackBatch(events) {
    try {
        const response = await fetch(`${API_URL}/api/track/batch`, {
            method: 'POST',
            headers: getHeaders(),
            body: JSON.stringify({ events })
        });

        return handleResponse(response);
    } catch (error) {
        console.error('Failed to track batch:', error);
        return { success: false, error: error.message };
    }
}

// ============================================================================
// RECOMMENDATION FUNCTIONS
// ============================================================================

/**
 * Get personalized recommendations (combined strategy)
 * Best for homepage or general recommendations
 * 
 * @param {number} limit - Number of recommendations to fetch
 * @returns {Promise<Object>} API response with recommendations and user stats
 */
export async function getPersonalizedRecommendations(limit = 15) {
    try {
        const response = await fetch(
            `${API_URL}/api/recommendations/personalized?limit=${limit}`,
            { headers: getHeaders() }
        );

        return handleResponse(response);
    } catch (error) {
        console.error('Failed to get personalized recommendations:', error);
        return { success: false, error: error.message, data: [] };
    }
}

/**
 * Get recently viewed products
 * 
 * @param {number} limit - Number of products to fetch
 * @returns {Promise<Object>} API response with recently viewed products
 */
export async function getRecentlyViewed(limit = 10) {
    try {
        const response = await fetch(
            `${API_URL}/api/recommendations/recently-viewed?limit=${limit}`,
            { headers: getHeaders() }
        );

        return handleResponse(response);
    } catch (error) {
        console.error('Failed to get recently viewed:', error);
        return { success: false, error: error.message, data: [] };
    }
}

/**
 * Get search-based recommendations
 * Products from categories user has searched for
 * 
 * @param {number} limit - Number of recommendations to fetch
 * @returns {Promise<Object>} API response with recommendations
 */
export async function getSearchBasedRecommendations(limit = 10) {
    try {
        const response = await fetch(
            `${API_URL}/api/recommendations/search-based?limit=${limit}`,
            { headers: getHeaders() }
        );

        return handleResponse(response);
    } catch (error) {
        console.error('Failed to get search-based recommendations:', error);
        return { success: false, error: error.message, data: [] };
    }
}

/**
 * Get budget-aware recommendations
 * Products within user's inferred budget (±10%)
 * 
 * @param {number} limit - Number of recommendations to fetch
 * @returns {Promise<Object>} API response with recommendations and budget info
 */
export async function getBudgetAwareRecommendations(limit = 10) {
    try {
        const response = await fetch(
            `${API_URL}/api/recommendations/budget-aware?limit=${limit}`,
            { headers: getHeaders() }
        );

        return handleResponse(response);
    } catch (error) {
        console.error('Failed to get budget-aware recommendations:', error);
        return { success: false, error: error.message, data: [] };
    }
}

/**
 * Get sentiment-driven recommendations
 * Products with high positive sentiment
 * 
 * @param {number} limit - Number of recommendations to fetch
 * @param {string} category - Category filter (optional)
 * @returns {Promise<Object>} API response with recommendations
 */
export async function getSentimentDrivenRecommendations(limit = 10, category = null) {
    try {
        const url = new URL(`${API_URL}/api/recommendations/sentiment-driven`);
        url.searchParams.append('limit', limit);
        if (category) url.searchParams.append('category', category);

        const response = await fetch(url, { headers: getHeaders() });
        return handleResponse(response);
    } catch (error) {
        console.error('Failed to get sentiment-driven recommendations:', error);
        return { success: false, error: error.message, data: [] };
    }
}

/**
 * Get comparison-based recommendations
 * Similar products to those user has compared
 * 
 * @param {number} limit - Number of recommendations to fetch
 * @returns {Promise<Object>} API response with recommendations
 */
export async function getComparisonBasedRecommendations(limit = 10) {
    try {
        const response = await fetch(
            `${API_URL}/api/recommendations/comparison-based?limit=${limit}`,
            { headers: getHeaders() }
        );

        return handleResponse(response);
    } catch (error) {
        console.error('Failed to get comparison-based recommendations:', error);
        return { success: false, error: error.message, data: [] };
    }
}

// ============================================================================
// USER ACTIVITY FUNCTIONS
// ============================================================================

/**
 * Get user activity history
 * 
 * @returns {Promise<Object>} API response with user activity data
 */
export async function getUserActivity() {
    try {
        const response = await fetch(
            `${API_URL}/api/track/activity`,
            { headers: getHeaders() }
        );

        return handleResponse(response);
    } catch (error) {
        console.error('Failed to get user activity:', error);
        return { success: false, error: error.message, data: null };
    }
}

/**
 * Get user activity statistics
 * 
 * @returns {Promise<Object>} API response with user stats
 */
export async function getUserStats() {
    try {
        const response = await fetch(
            `${API_URL}/api/recommendations/stats`,
            { headers: getHeaders() }
        );

        return handleResponse(response);
    } catch (error) {
        console.error('Failed to get user stats:', error);
        return { success: false, error: error.message, data: null };
    }
}

/**
 * Clear user activity history (privacy feature)
 * 
 * @returns {Promise<Object>} API response
 */
export async function clearUserActivity() {
    try {
        const response = await fetch(
            `${API_URL}/api/track/clear`,
            {
                method: 'DELETE',
                headers: getHeaders()
            }
        );

        return handleResponse(response);
    } catch (error) {
        console.error('Failed to clear user activity:', error);
        return { success: false, error: error.message };
    }
}

/**
 * Reset session (for testing)
 * Generates new session ID
 */
export function resetSession() {
    localStorage.removeItem('session_id');
    return getSessionId();
}

/**
 * Get current session ID
 */
export function getCurrentSessionId() {
    return getSessionId();
}
