/**
 * Recommendation Engine
 * 
 * Rule-based recommendation system that generates personalized product suggestions
 * based on user behavior, sentiment scores, and budget preferences.
 */

/**
 * Calculate recommendation score for a product based on multiple factors
 * 
 * @param {Object} product - Product with listings and metadata
 * @param {Object} userActivity - User activity data
 * @param {Object} context - Context for recommendation (category, budget, etc.)
 * @returns {Object} Product with recommendation score and explanation
 */
export function calculateRecommendationScore(product, userActivity, context = {}) {
    let score = 0;
    const explanations = [];

    // Base score from rating (0-50 points)
    const avgRating = product.listings?.reduce((sum, l) => sum + (l.rating || 0), 0) / (product.listings?.length || 1);
    const ratingScore = (avgRating / 5) * 50;
    score += ratingScore;
    explanations.push(`Rating: ${avgRating.toFixed(1)}/5 (+${ratingScore.toFixed(1)})`);

    // Sentiment score (0-30 points)
    // Higher positive sentiment gets more points
    const avgSentiment = product.avg_sentiment_score || 0;
    const sentimentScore = avgSentiment * 30; // Assuming sentiment is 0-1
    score += sentimentScore;
    if (sentimentScore > 20) {
        explanations.push(`High positive sentiment (+${sentimentScore.toFixed(1)})`);
    }

    // Budget match (0-20 points)
    if (userActivity.inferred_budget && userActivity.inferred_budget.avg > 0) {
        const userBudget = userActivity.inferred_budget.avg;
        const lowestPrice = product.lowestPrice || Number.MAX_VALUE;

        // Perfect match: within ±10% of budget
        const lowerBound = userBudget * 0.9;
        const upperBound = userBudget * 1.1;

        if (lowestPrice >= lowerBound && lowestPrice <= upperBound) {
            score += 20;
            explanations.push(`Perfect budget match (₹${lowestPrice.toLocaleString('en-IN')}) (+20)`);
        } else if (lowestPrice < lowerBound) {
            // Below budget - still good, but slightly lower score
            score += 15;
            explanations.push(`Within budget (+15)`);
        } else if (lowestPrice <= upperBound * 1.2) {
            // Slightly over budget
            score += 10;
            explanations.push(`Slightly over budget (+10)`);
        }
    }

    // Category relevance (0-15 points)
    if (context.preferredCategories && context.preferredCategories.includes(product.category)) {
        score += 15;
        explanations.push(`Matches your interests in ${product.category} (+15)`);
    }

    // Brand familiarity (0-10 points)
    if (context.viewedBrands && context.viewedBrands.includes(product.brand)) {
        score += 10;
        explanations.push(`You've viewed ${product.brand} products before (+10)`);
    }

    // Platform preference (0-10 points)
    if (userActivity.platform_clicks && product.listings) {
        const preferredPlatform = getPreferredPlatform(userActivity.platform_clicks);
        const hasPreferredPlatform = product.listings.some(l => l.platform === preferredPlatform);

        if (hasPreferredPlatform) {
            score += 10;
            explanations.push(`Available on your preferred platform ${preferredPlatform} (+10)`);
        }
    }

    // Recency boost - if similar to recently viewed (0-10 points)
    if (context.recentlyViewedSimilar) {
        score += 10;
        explanations.push(`Similar to your recent views (+10)`);
    }

    // Price competitiveness (0-5 points)
    // If product has good price range
    if (product.lowestPrice && product.highestPrice) {
        const priceVariation = (product.highestPrice - product.lowestPrice) / product.lowestPrice;
        if (priceVariation > 0.1) { // More than 10% variation means good comparison opportunity
            score += 5;
            explanations.push(`Multiple competitive prices (+5)`);
        }
    }

    return {
        ...product,
        recommendationScore: Math.min(score, 150), // Cap at 150
        scoreExplanation: explanations.join(', '),
        matchPercentage: Math.min((score / 150) * 100, 100).toFixed(0)
    };
}

/**
 * Get user's preferred platform based on click history
 */
function getPreferredPlatform(platformClicks) {
    if (!platformClicks) return null;

    const platforms = Object.entries(platformClicks);
    if (platforms.length === 0) return null;

    platforms.sort((a, b) => b[1] - a[1]);
    return platforms[0][1] > 0 ? platforms[0][0] : null;
}

/**
 * Infer user budget from viewed and compared products
 */
export function inferUserBudget(userActivity) {
    const prices = [];

    // Collect prices from viewed products
    if (userActivity.viewed_products) {
        userActivity.viewed_products.forEach(vp => {
            if (vp.price_viewed && vp.price_viewed > 0) {
                prices.push(vp.price_viewed);
            }
        });
    }

    // Collect prices from compared products
    if (userActivity.compared_products) {
        userActivity.compared_products.forEach(cp => {
            if (cp.avg_price && cp.avg_price > 0) {
                prices.push(cp.avg_price);
            }
        });
    }

    if (prices.length === 0) {
        return { min: 0, max: 0, avg: 0, last_updated: new Date() };
    }

    // Use the most recent 10 prices for better accuracy
    const recentPrices = prices.slice(-10);

    return {
        min: Math.min(...recentPrices),
        max: Math.max(...recentPrices),
        avg: recentPrices.reduce((sum, p) => sum + p, 0) / recentPrices.length,
        last_updated: new Date()
    };
}

/**
 * Generate recommendation context from user activity
 */
export function generateRecommendationContext(userActivity) {
    const context = {
        preferredCategories: [],
        viewedBrands: [],
        recentSearches: [],
        budgetRange: null
    };

    // Extract categories from viewed products (top 3)
    if (userActivity.viewed_products && userActivity.viewed_products.length > 0) {
        const categoryCount = {};
        userActivity.viewed_products.forEach(vp => {
            if (vp.category) {
                categoryCount[vp.category] = (categoryCount[vp.category] || 0) + 1;
            }
        });

        context.preferredCategories = Object.entries(categoryCount)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 3)
            .map(([cat]) => cat);
    }

    // Extract brands from viewed products
    if (userActivity.viewed_products && userActivity.viewed_products.length > 0) {
        const brandSet = new Set();
        userActivity.viewed_products.forEach(vp => {
            if (vp.brand) brandSet.add(vp.brand);
        });
        context.viewedBrands = Array.from(brandSet);
    }

    // Extract recent searches (last 5)
    if (userActivity.searched_keywords && userActivity.searched_keywords.length > 0) {
        context.recentSearches = userActivity.searched_keywords
            .slice(-5)
            .map(sk => sk.keyword);
    }

    // Budget range
    if (userActivity.inferred_budget && userActivity.inferred_budget.avg > 0) {
        context.budgetRange = {
            min: userActivity.inferred_budget.avg * 0.9,
            max: userActivity.inferred_budget.avg * 1.1
        };
    }

    return context;
}

/**
 * Filter products based on budget
 */
export function filterByBudget(products, budgetRange) {
    if (!budgetRange || budgetRange.avg === 0) {
        return products; // No budget constraint
    }

    const lowerBound = budgetRange.avg * 0.9;
    const upperBound = budgetRange.avg * 1.1;

    return products.filter(product => {
        const price = product.lowestPrice || product.price || 0;
        return price >= lowerBound && price <= upperBound;
    });
}

/**
 * Get products from same category as user's searches
 */
export function getSearchBasedCategories(userActivity) {
    const categories = new Set();

    if (userActivity.searched_keywords) {
        userActivity.searched_keywords.forEach(sk => {
            if (sk.category) {
                categories.add(sk.category);
            }
        });
    }

    if (userActivity.viewed_products) {
        userActivity.viewed_products.forEach(vp => {
            if (vp.category) {
                categories.add(vp.category);
            }
        });
    }

    return Array.from(categories);
}

/**
 * Find similar products to those in comparison history
 */
export function findSimilarToCompared(product, comparedProductIds) {
    // Check if product is in the same comparison group
    return comparedProductIds.includes(product._id);
}

/**
 * Sort recommendations by score
 */
export function sortRecommendations(recommendations) {
    return recommendations.sort((a, b) =>
        (b.recommendationScore || 0) - (a.recommendationScore || 0)
    );
}

/**
 * Group recommendations by type
 */
export function groupRecommendations(recommendations, userActivity) {
    const groups = {
        trending: [], // High sentiment + high rating
        budgetFriendly: [], // Within budget
        premium: [], // Above budget but high quality
        similar: [] // Similar to viewed products
    };

    recommendations.forEach(rec => {
        const avgRating = rec.listings?.reduce((sum, l) => sum + (l.rating || 0), 0) / (rec.listings?.length || 1);
        const avgSentiment = rec.avg_sentiment_score || 0;

        // Trending: high sentiment and rating
        if (avgRating >= 4.5 && avgSentiment > 0.7) {
            groups.trending.push(rec);
        }

        // Budget friendly: within or below budget
        if (userActivity.inferred_budget && userActivity.inferred_budget.avg > 0) {
            const budget = userActivity.inferred_budget.avg;
            if (rec.lowestPrice && rec.lowestPrice <= budget * 1.1) {
                groups.budgetFriendly.push(rec);
            } else if (rec.lowestPrice && rec.lowestPrice > budget * 1.1 && avgRating >= 4.5) {
                groups.premium.push(rec);
            }
        }

        // Similar: same category as viewed products
        const viewedCategories = userActivity.viewed_products?.map(vp => vp.category) || [];
        if (viewedCategories.includes(rec.category)) {
            groups.similar.push(rec);
        }
    });

    return groups;
}

/**
 * Generate explanation for recommendation
 */
export function generateRecommendationExplanation(product, userActivity) {
    const reasons = [];

    // Check category match
    const viewedCategories = userActivity.viewed_products?.map(vp => vp.category) || [];
    if (viewedCategories.includes(product.category)) {
        reasons.push(`You've been viewing ${product.category} products`);
    }

    // Check budget match
    if (userActivity.inferred_budget && userActivity.inferred_budget.avg > 0) {
        const budget = userActivity.inferred_budget.avg;
        if (product.lowestPrice && product.lowestPrice <= budget * 1.1) {
            reasons.push('Fits your budget');
        }
    }

    // Check sentiment
    if (product.avg_sentiment_score && product.avg_sentiment_score > 0.7) {
        reasons.push('Highly rated by customers');
    }

    // Check platform preference
    const preferredPlatform = getPreferredPlatform(userActivity.platform_clicks);
    if (preferredPlatform && product.listings?.some(l => l.platform === preferredPlatform)) {
        reasons.push(`Available on ${preferredPlatform}`);
    }

    return reasons.length > 0 ? reasons.join(' • ') : 'Popular product';
}
