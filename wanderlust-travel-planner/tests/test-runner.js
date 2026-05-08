/**
 * Wanderlust Test Suite
 * Validates travel data integrity and recommendation logic.
 */

const fs = require('fs');
const path = require('path');

// Mocking the browser environment for testing the script logic
const scriptPath = path.join(__dirname, '../script.js');
const scriptContent = fs.readFileSync(scriptPath, 'utf8');

// Simple testing framework
const tests = [];
function test(name, fn) {
    tests.push({ name, fn });
}

function assert(condition, message) {
    if (!condition) {
        throw new Error(`Assertion Failed: ${message}`);
    }
}

// --- Test Definitions ---

test('Data Integrity: Kyoto has required fields', () => {
    // We parse the destinationData from the script.js string for testing
    const dataMatch = scriptContent.match(/const destinationData = ({[\s\S]*?});/);
    if (!dataMatch) throw new Error('Could not find destinationData in script.js');
    
    // Using eval here carefully just for test extraction in this controlled environment
    let destinationData;
    eval(`destinationData = ${dataMatch[1]}`);

    const kyoto = destinationData['Kyoto'];
    assert(kyoto.itinerary.length === 4, 'Kyoto should have 4 days in itinerary');
    assert(kyoto.news.length > 0, 'Kyoto should have news items');
    assert(kyoto.guidelines.carry.includes('Pocket Wi-Fi'), 'Kyoto should recommend Pocket Wi-Fi');
});

test('Data Integrity: Santorini news is up to date', () => {
    const dataMatch = scriptContent.match(/const destinationData = ({[\s\S]*?});/);
    let destinationData;
    eval(`destinationData = ${dataMatch[1]}`);

    const santorini = destinationData['Santorini'];
    const eesNews = santorini.news.find(n => n.title.includes('EES'));
    assert(!!eesNews, 'Santorini should have news about the EES system');
});

test('UI Logic: Recommendation rendering preparation', () => {
    const recsMatch = scriptContent.match(/const recommendations = (\[[\s\S]*?\]);/);
    let recommendations;
    eval(`recommendations = ${recsMatch[1]}`);

    assert(recommendations.length >= 4, 'Should have at least 4 recommendations');
    assert(recommendations[0].name === 'Kyoto', 'First recommendation should be Kyoto');
});

// --- Runner ---

async function runTests() {
    console.log('🚀 Starting Wanderlust Test Suite...');
    let passed = 0;
    let failed = 0;

    for (const t of tests) {
        try {
            await t.fn();
            console.log(`✅ PASSED: ${t.name}`);
            passed++;
        } catch (e) {
            console.error(`❌ FAILED: ${t.name}`);
            console.error(`   Reason: ${e.message}`);
            failed++;
        }
    }

    console.log('\n--- Test Summary ---');
    console.log(`Total: ${tests.length}`);
    console.log(`Passed: ${passed}`);
    console.log(`Failed: ${failed}`);

    if (failed > 0) {
        process.exit(1);
    } else {
        console.log('\n✨ All tests passed! Code is validated for production.');
    }
}

runTests();
