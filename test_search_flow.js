// Quick Test - Verify Search Results Flow
// Run this with: node test_search_flow.js

async function testSearchFlow() {
    console.log('\n🧪 Testing Search Results Flow...\n');
    console.log('='.repeat(60));

    const testQuery = 'headphones';
    const backendURL = 'http://localhost:5000/api/search';

    try {
        console.log(`\n📡 Step 1: Testing backend at ${backendURL}`);
        console.log(`   Query: "${testQuery}"`);
        console.log(`   Timeout: 120 seconds`);
        console.log(`   Starting...`);

        const startTime = Date.now();

        const response = await fetch(`${backendURL}?q=${encodeURIComponent(testQuery)}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
            signal: AbortSignal.timeout(120000) // 120 second timeout
        });

        const elapsed = ((Date.now() - startTime) / 1000).toFixed(2);

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }

        const result = await response.json();

        console.log(`\n✅ Step 2: Got response in ${elapsed}s`);
        console.log(`\n📦 Response Structure:`);
        console.log(`   success: ${result.success}`);
        console.log(`   totalProducts: ${result.totalProducts}`);
        console.log(`   groups: ${result.groups}`);
        console.log(`   vendors: ${result.vendors?.join(', ')}`);
        console.log(`   cached: ${result.cached}`);

        console.log(`\n🔑 Data Keys (Product Groups):`);
        const dataKeys = Object.keys(result.data || {});
        console.log(`   Total groups: ${dataKeys.length}`);

        if (dataKeys.length > 0) {
            console.log(`   First 5 groups:`);
            dataKeys.slice(0, 5).forEach((key, i) => {
                const productCount = result.data[key].length;
                console.log(`      ${i + 1}. "${key}" (${productCount} products)`);
            });
        }

        console.log(`\n📊 Total Products Across All Groups:`);
        let totalProducts = 0;
        dataKeys.forEach(key => {
            totalProducts += result.data[key].length;
        });
        console.log(`   ${totalProducts} products found`);

        if (totalProducts > 0) {
            console.log(`\n✅✅ SUCCESS! Backend is returning products correctly!`);
            console.log(`\n📱 Sample Product:`);
            const firstGroup = result.data[dataKeys[0]];
            const sample = firstGroup[0];
            console.log(`   Name: ${sample.productName}`);
            console.log(`   Vendor: ${sample.vendor}`);
            console.log(`   Price: ${sample.price}`);
            console.log(`   Rating: ${sample.rating || 'N/A'}`);
        } else {
            console.log(`\n⚠️  Backend returned 0 products`);
            console.log(`   This may indicate:`);
            console.log(`   - Flipkart/Amazon blocked the scraper (normal)`);
            console.log(`   - Fallback to DummyJSON failed`);
            console.log(`   - Check backend logs for errors`);
        }

        console.log(`\n📋 Frontend Integration Check:`);
        console.log(`   ✅ Response has 'success' field: ${!!result.success}`);
        console.log(`   ✅ Response has 'data' field: ${!!result.data}`);
        console.log(`   ✅ Data is an object: ${typeof result.data === 'object'}`);
        console.log(`   ✅ Data has keys: ${dataKeys.length > 0}`);

        if (result.success && dataKeys.length > 0) {
            console.log(`\n🎉 Frontend should display results correctly!`);
        } else {
            console.log(`\n⚠️  Frontend may show "No results found"`);
        }

    } catch (error) {
        const elapsed = ((Date.now() - startTime) / 1000).toFixed(2);

        console.error(`\n❌ Error after ${elapsed}s:`);

        if (error.name === 'AbortError' || error.message.includes('timeout')) {
            console.error(`   ⏱️  TIMEOUT ERROR`);
            console.error(`   Backend took > 120 seconds to respond`);
            console.error(`   Solutions:`);
            console.error(`   1. Increase timeout in scraperAPI.js`);
            console.error(`   2. Check internet speed`);
            console.error(`   3. Backend may be stuck - restart it`);
        } else if (error.message.includes('ECONNREFUSED')) {
            console.error(`   🔌 CONNECTION REFUSED`);
            console.error(`   Backend is not running!`);
            console.error(`   Start it with: cd backend && npm start`);
        } else {
            console.error(`   Type: ${error.name}`);
            console.error(`   Message: ${error.message}`);
        }
    }

    console.log('\n' + '='.repeat(60));
    console.log('\n📝 Next Steps:');
    console.log('   1. If backend not running: cd backend && npm start');
    console.log('   2. Run this test again: node test_search_flow.js');
    console.log('   3. If successful, test in browser');
    console.log('   4. Check browser console for debug logs\n');
}

// Run the test
const startTime = Date.now();
testSearchFlow().finally(() => {
    const totalTime = ((Date.now() - startTime) / 1000).toFixed(2);
    console.log(`\n⏱️  Total test time: ${totalTime}s\n`);
});
