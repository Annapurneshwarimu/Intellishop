
async function testBackendAI() {
    const query = 'laptop';
    console.log(`Testing search API for query: "${query}"...`);

    try {
        const response = await fetch(`http://localhost:5000/api/search?q=${query}`);
        const data = await response.json();

        if (data.success) {
            console.log('✅ API Request Successful');
            console.log(`Found ${data.totalProducts} products.`);

            if (data.aiRecommendation) {
                console.log('✅ AI Recommendation Found!');
                console.log('Summary:', data.aiRecommendation.summary);
                console.log('Pros:', data.aiRecommendation.pros);
                console.log('Cons:', data.aiRecommendation.cons);
                console.log('Verdict:', data.aiRecommendation.verdict);
            } else {
                console.warn('⚠️ No AI Recommendation in response. This might be because no product had enough reviews or analysis failed.');
            }
        } else {
            console.error('❌ API Request Failed:', data.message);
        }
    } catch (error) {
        console.error('❌ Test Script Error:', error.message);
    }
}

testBackendAI();
