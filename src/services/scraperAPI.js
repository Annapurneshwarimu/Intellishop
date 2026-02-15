// Web Scraping API Service
// Connects to local backend server for real-time product scraping

const SCRAPER_API_URL = 'http://localhost:5001/api';
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes
let productCache = new Map();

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
 * Check if backend is running
 */
export async function isScraperAvailable() {
    try {
        const response = await fetch(SCRAPER_API_URL.replace('/api', ''), {
            method: 'GET',
            signal: AbortSignal.timeout(3000) // 3 second timeout
        });
        return response.ok;
    } catch (error) {
        console.warn('⚠️ Backend server not available:', error.message);
        return false;
    }
}

/**
 * Search products using MongoDB Backend
 * Fetches from local database
 */
export async function searchProductsScraper(query) {
    const cacheKey = `db_${query}`;

    // Check cache first
    if (isCacheValid(cacheKey)) {
        console.log('📦 Using cached DB results');
        return getCachedData(cacheKey);
    }

    try {
        console.log(`🔍 Querying database for: "${query}"`);

        const response = await fetch(`${SCRAPER_API_URL}/search?q=${encodeURIComponent(query)}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
            signal: AbortSignal.timeout(20000) // 20 second timeout to allow for AI analysis
        });

        if (!response.ok) {
            throw new Error(`Database API error: ${response.status}`);
        }

        const result = await response.json();

        if (result.success && result.data) {
            console.log(`✅ Found ${result.totalProducts} products in ${result.groups} groups from DB`);

            const standardizedResult = {
                products: result.data,
                aiRecommendation: result.aiRecommendation || null
            };

            // Cache the results
            setCacheData(cacheKey, standardizedResult);

            return standardizedResult;
        } else {
            console.warn('⚠️ No products found in DB');
            return { products: {}, aiRecommendation: null };
        }

    } catch (error) {
        console.error('❌ Database query error:', error.message);
        throw error;
    }
}

/**
 * Search specific platform
 */
export async function searchPlatform(platform, query) {
    // Valid platforms in DB
    const validPlatforms = ['amazon', 'flipkart', 'croma', 'reliance digital'];

    if (!validPlatforms.includes(platform.toLowerCase())) {
        console.warn(`Platform ${platform} not explicitly validated, proceeding anyway...`);
    }

    const cacheKey = `db_${platform}_${query}`;

    if (isCacheValid(cacheKey)) {
        console.log(`📦 Using cached ${platform} results`);
        return getCachedData(cacheKey);
    }

    try {
        console.log(`🔍 Querying ${platform} in DB for: "${query}"`);

        const response = await fetch(
            `${SCRAPER_API_URL}/search?q=${encodeURIComponent(query)}&platform=${encodeURIComponent(platform)}`,
            {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
                signal: AbortSignal.timeout(10000)
            }
        );

        if (!response.ok) {
            throw new Error(`${platform} API error: ${response.status}`);
        }

        const result = await response.json();

        if (result.success && result.data) {
            console.log(`✅ Scraped ${result.totalProducts} products from ${platform}`);
            setCacheData(cacheKey, result.data);
            return result.data;
        } else {
            return {};
        }

    } catch (error) {
        console.error(`❌ ${platform} scraping error:`, error.message);
        throw error;
    }
}

/**
 * Clear cache
 */
export async function clearScraperCache() {
    productCache.clear();

    // Also clear backend cache
    try {
        await fetch(`${SCRAPER_API_URL}/cache/clear`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            }
        });
        console.log('✅ Cache cleared successfully');
    } catch (error) {
        console.warn('⚠️ Could not clear backend cache:', error.message);
    }
}

/**
 * Get scraper stats
 */
export function getScraperStats() {
    return {
        cacheSize: productCache.size,
        cacheKeys: Array.from(productCache.keys()),
        cacheDuration: `${CACHE_DURATION / 1000 / 60} minutes`
    };
}
