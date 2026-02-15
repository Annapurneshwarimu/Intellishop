#!/usr/bin/env node

/**
 * Test Script for Personalization Features
 * 
 * This script tests all tracking and recommendation endpoints
 * to verify the personalization features are working correctly.
 */

const API_URL = process.env.API_URL || 'http://localhost:5000';
const SESSION_ID = 'test-user-' + Date.now();

console.log('\n🧪 Testing Personalization Features');
console.log('=' + '='.repeat(50));
console.log(`API URL: ${API_URL}`);
console.log(`Session ID: ${SESSION_ID}\n`);

// Helper to make API calls
async function apiCall(method, endpoint, body = null) {
    const options = {
        method,
        headers: {
            'Content-Type': 'application/json',
            'x-session-id': SESSION_ID
        }
    };

    if (body) {
        options.body = JSON.stringify(body);
    }

    try {
        const response = await fetch(`${API_URL}${endpoint}`, options);
        const data = await response.json();
        return { success: response.ok, data };
    } catch (error) {
        return { success: false, error: error.message };
    }
}

// Test functions
async function testTracking() {
    console.log('📊 Testing Tracking Endpoints...\n');

    // Test 1: Track product view
    console.log('1️⃣  Tracking product view...');
    const viewResult = await apiCall('POST', '/api/track/view', {
        product_id: 'MP001',
        product_name: 'Apple iPhone 15',
        category: 'Smartphone',
        brand: 'Apple',
        price: 50000,
        platform: 'Amazon'
    });
    console.log(viewResult.success ? '   ✅ Success' : '   ❌ Failed:', viewResult.data?.message || viewResult.error);

    // Test 2: Track search
    console.log('\n2️⃣  Tracking search...');
    const searchResult = await apiCall('POST', '/api/track/search', {
        keyword: 'smartphone',
        category: 'Smartphone',
        results_count: 15
    });
    console.log(searchResult.success ? '   ✅ Success' : '   ❌ Failed:', searchResult.data?.message || searchResult.error);

    // Test 3: Track more views to build history
    console.log('\n3️⃣  Tracking multiple product views...');
    const products = [
        { id: 'MP002', name: 'Apple iPhone 15 Plus', price: 75000 },
        { id: 'MP009', name: 'Samsung Galaxy S24', price: 74000 },
        { id: 'MP010', name: 'Samsung Galaxy S24+', price: 80000 }
    ];

    for (const product of products) {
        const result = await apiCall('POST', '/api/track/view', {
            product_id: product.id,
            product_name: product.name,
            category: 'Smartphone',
            brand: product.name.split(' ')[0],
            price: product.price,
            platform: 'Amazon'
        });
        console.log(`   ${result.success ? '✅' : '❌'} ${product.name}`);
    }

    // Test 4: Track platform click
    console.log('\n4️⃣  Tracking platform click...');
    const platformResult = await apiCall('POST', '/api/track/platform-click', {
        platform: 'Amazon'
    });
    console.log(platformResult.success ? '   ✅ Success' : '   ❌ Failed:', platformResult.data?.message || platformResult.error);

    // Test 5: Track comparison
    console.log('\n5️⃣  Tracking product comparison...');
    const comparisonResult = await apiCall('POST', '/api/track/comparison', {
        product_ids: ['MP001', 'MP009'],
        category: 'Smartphone',
        avg_price: 62000
    });
    console.log(comparisonResult.success ? '   ✅ Success' : '   ❌ Failed:', comparisonResult.data?.message || comparisonResult.error);

    // Test 6: Get user activity
    console.log('\n6️⃣  Fetching user activity...');
    const activityResult = await apiCall('GET', '/api/track/activity');
    if (activityResult.success) {
        const data = activityResult.data.data;
        console.log('   ✅ Success');
        console.log(`      - Viewed products: ${data.viewed_products?.length || 0}`);
        console.log(`      - Searches: ${data.searched_keywords?.length || 0}`);
        console.log(`      - Comparisons: ${data.compared_products?.length || 0}`);
        console.log(`      - Platform clicks:`, data.platform_clicks);
        if (data.inferred_budget && data.inferred_budget.avg > 0) {
            console.log(`      - Inferred budget: ₹${data.inferred_budget.min.toFixed(0)} - ₹${data.inferred_budget.max.toFixed(0)} (avg: ₹${data.inferred_budget.avg.toFixed(0)})`);
        }
    } else {
        console.log('   ❌ Failed:', activityResult.error);
    }
}

async function testRecommendations() {
    console.log('\n\n🎯 Testing Recommendation Endpoints...\n');

    // Test 1: Recently viewed
    console.log('1️⃣  Fetching recently viewed products...');
    const recentResult = await apiCall('GET', '/api/recommendations/recently-viewed');
    if (recentResult.success) {
        console.log(`   ✅ Success - Found ${recentResult.data.total} products`);
        if (recentResult.data.data && recentResult.data.data.length > 0) {
            console.log(`      Latest: ${recentResult.data.data[0].product_name}`);
        }
    } else {
        console.log('   ❌ Failed:', recentResult.error);
    }

    // Test 2: Search-based recommendations
    console.log('\n2️⃣  Fetching search-based recommendations...');
    const searchBasedResult = await apiCall('GET', '/api/recommendations/search-based?limit=5');
    if (searchBasedResult.success) {
        console.log(`   ✅ Success - Found ${searchBasedResult.data.total} recommendations`);
        if (searchBasedResult.data.categories) {
            console.log(`      Based on categories: ${searchBasedResult.data.categories.join(', ')}`);
        }
        if (searchBasedResult.data.data && searchBasedResult.data.data.length > 0) {
            const top = searchBasedResult.data.data[0];
            console.log(`      Top: ${top.product_name} (Score: ${top.recommendationScore?.toFixed(0)}, Match: ${top.matchPercentage}%)`);
        }
    } else {
        console.log('   ❌ Failed:', searchBasedResult.error);
    }

    // Test 3: Budget-aware recommendations
    console.log('\n3️⃣  Fetching budget-aware recommendations...');
    const budgetResult = await apiCall('GET', '/api/recommendations/budget-aware?limit=5');
    if (budgetResult.success) {
        console.log(`   ✅ Success - Found ${budgetResult.data.total} recommendations`);
        if (budgetResult.data.budgetInfo) {
            const budget = budgetResult.data.budgetInfo;
            console.log(`      Budget range: ₹${budget.min.toLocaleString()} - ₹${budget.max.toLocaleString()}`);
        }
        if (budgetResult.data.data && budgetResult.data.data.length > 0) {
            const top = budgetResult.data.data[0];
            console.log(`      Top: ${top.product_name} (Price: ₹${top.lowestPrice?.toLocaleString()})`);
        }
    } else {
        console.log('   ⚠️  No budget data yet (expected for new users)');
    }

    // Test 4: Sentiment-driven recommendations
    console.log('\n4️⃣  Fetching sentiment-driven recommendations...');
    const sentimentResult = await apiCall('GET', '/api/recommendations/sentiment-driven?limit=5');
    if (sentimentResult.success) {
        console.log(`   ✅ Success - Found ${sentimentResult.data.total} recommendations`);
        if (sentimentResult.data.data && sentimentResult.data.data.length > 0) {
            const top = sentimentResult.data.data[0];
            console.log(`      Top: ${top.product_name} (Sentiment: ${((top.avg_sentiment_score || 0) * 100).toFixed(0)}%)`);
        }
    } else {
        console.log('   ❌ Failed:', sentimentResult.error);
    }

    // Test 5: Comparison-based recommendations
    console.log('\n5️⃣  Fetching comparison-based recommendations...');
    const comparisonResult = await apiCall('GET', '/api/recommendations/comparison-based?limit=5');
    if (comparisonResult.success) {
        console.log(`   ✅ Success - Found ${comparisonResult.data.total} recommendations`);
        if (comparisonResult.data.basedOnCategories) {
            console.log(`      Based on: ${comparisonResult.data.basedOnCategories.join(', ')}`);
        }
    } else {
        console.log('   ⚠️  No comparison history yet');
    }

    // Test 6: Personalized recommendations (comprehensive)
    console.log('\n6️⃣  Fetching personalized recommendations (combined)...');
    const personalizedResult = await apiCall('GET', '/api/recommendations/personalized?limit=10');
    if (personalizedResult.success) {
        console.log(`   ✅ Success - Found ${personalizedResult.data.total} recommendations`);

        if (personalizedResult.data.userStats) {
            const stats = personalizedResult.data.userStats;
            console.log(`\n   📊 User Statistics:`);
            console.log(`      - Total views: ${stats.totalViews}`);
            console.log(`      - Total searches: ${stats.totalSearches}`);
            console.log(`      - Total comparisons: ${stats.totalComparisons}`);
            if (stats.preferredCategory) console.log(`      - Preferred category: ${stats.preferredCategory}`);
            if (stats.preferredPlatform) console.log(`      - Preferred platform: ${stats.preferredPlatform}`);
            if (stats.budgetRange && stats.budgetRange.avg > 0) {
                console.log(`      - Budget: ₹${stats.budgetRange.min?.toFixed(0)} - ₹${stats.budgetRange.max?.toFixed(0)}`);
            }
        }

        if (personalizedResult.data.data && personalizedResult.data.data.length > 0) {
            console.log(`\n   🏆 Top 3 Recommendations:`);
            personalizedResult.data.data.slice(0, 3).forEach((product, index) => {
                console.log(`\n      ${index + 1}. ${product.product_name}`);
                console.log(`         Score: ${product.recommendationScore?.toFixed(0)}/150 (${product.matchPercentage}% Match)`);
                console.log(`         Price: ₹${product.lowestPrice?.toLocaleString()} | Rating: ${product.highestRating?.toFixed(1)}`);
                if (product.explanation) {
                    console.log(`         Why: ${product.explanation}`);
                }
            });
        }

        if (personalizedResult.data.grouped) {
            const grouped = personalizedResult.data.grouped;
            console.log(`\n   📦 Grouped Recommendations:`);
            console.log(`      - Trending: ${grouped.trending?.length || 0} products`);
            console.log(`      - Budget-friendly: ${grouped.budgetFriendly?.length || 0} products`);
            console.log(`      - Premium: ${grouped.premium?.length || 0} products`);
            console.log(`      - Similar: ${grouped.similar?.length || 0} products`);
        }
    } else {
        console.log('   ❌ Failed:', personalizedResult.error);
    }

    // Test 7: User stats endpoint
    console.log('\n7️⃣  Fetching user statistics...');
    const statsResult = await apiCall('GET', '/api/recommendations/stats');
    if (statsResult.success) {
        console.log('   ✅ Success');
        console.log('      Stats:', JSON.stringify(statsResult.data.data, null, 2).split('\n').map(l => '      ' + l).join('\n').trim());
    } else {
        console.log('   ❌ Failed:', statsResult.error);
    }
}

async function testHealthCheck() {
    console.log('\n\n🏥 Testing Server Health...\n');

    const healthResult = await apiCall('GET', '/');
    if (healthResult.success) {
        console.log('   ✅ Server is running');
        console.log('      Version:', healthResult.data.version);
        console.log('      Database:', healthResult.data.database);
        console.log('      Status:', healthResult.data.status);
    } else {
        console.log('   ❌ Server not responding');
        console.log('      Error:', healthResult.error);
    }
}

// Main test runner
async function runTests() {
    try {
        await testHealthCheck();
        await testTracking();
        await testRecommendations();

        console.log('\n\n' + '='.repeat(50));
        console.log('✅ All tests completed!');
        console.log('='.repeat(50) + '\n');
        console.log(`Session ID for MongoDB verification: ${SESSION_ID}`);
        console.log(`MongoDB query: db.user_activity.find({ user_id: "anon_${SESSION_ID}" })\n`);

    } catch (error) {
        console.error('\n❌ Test failed with error:', error);
        process.exit(1);
    }
}

// Check if running as script
if (import.meta.url === `file://${process.argv[1]}`) {
    runTests();
}

export { runTests, apiCall };
