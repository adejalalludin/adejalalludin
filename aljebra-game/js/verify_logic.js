// Test script to verify core game logic
console.log("Starting Verification...");

// 1. Verify Data Structure
if (GAME_DATA && GAME_DATA.maps.length === 5) {
    console.log("✅ GAME_DATA maps count is correct.");
} else {
    console.error("❌ GAME_DATA maps count mismatch!");
}

// 2. Verify State Management
GameState.user.xp = 0;
GameState.addXP(100);
if (GameState.user.xp === 100) {
    console.log("✅ GameState addXP works.");
} else {
    console.error("❌ GameState addXP failed!");
}

// 3. Verify Rank Logic
GameState.user.xp = 5000;
GameState.updateRank();
if (GameState.user.rank === "Algebra Grandmaster") {
    console.log("✅ Rank update logic works.");
} else {
    console.error("❌ Rank update logic failed!");
}

// 4. Verify Question Data for Map 1
const m1Questions = GAME_DATA.questions[1];
if (m1Questions && m1Questions.length > 0) {
    console.log(`✅ Map 1 has ${m1Questions.length} questions.`);
    const firstQ = m1Questions[0];
    if (eval(firstQ.q.replace('x', '*')) == firstQ.a) { // simple check for numeric ones
         console.log("✅ Math logic for first question Map 1 is correct.");
    }
}

console.log("Verification Complete.");
