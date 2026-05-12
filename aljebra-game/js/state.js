/**
 * ALJEBRA - Game State Management
 */

const GameState = {
    key: 'aljebra_state_v1',

    // Initial / Default State
    defaultState: {
        playerName: 'Adventurer',
        xp: 0,
        level: 1,
        unlockedMaps: [1], // Level 1 is always unlocked
        completedLevels: [],
        rank: 'Algebra Warrior',
        highScore: 0,
        settings: {
            music: true,
            sfx: true
        }
    },

    // Ranks Definition
    ranks: [
        { name: 'Algebra Warrior', minXp: 0 },
        { name: 'Equation Elite', minXp: 1000 },
        { name: 'Master of Monomials', minXp: 3000 },
        { name: 'X-Seeker', minXp: 7000 },
        { name: 'Algebra Grandmaster', minXp: 15000 }
    ],

    // Load state from localStorage
    load() {
        const saved = localStorage.getItem(this.key);
        if (saved) {
            return JSON.parse(saved);
        }
        return { ...this.defaultState };
    },

    // Save state to localStorage
    save(state) {
        localStorage.setItem(this.key, JSON.stringify(state));
    },

    // Update XP and check for rank up
    addXp(currentState, amount) {
        currentState.xp += amount;

        // Check for new rank
        const newRank = this.ranks.slice().reverse().find(r => currentState.xp >= r.minXp);
        if (newRank && newRank.name !== currentState.rank) {
            currentState.rank = newRank.name;
            // Potential event trigger for rank up animation
            console.log(`Rank Up! New rank: ${newRank.name}`);
        }

        this.save(currentState);
        return currentState;
    },

    // Unlock next level
    unlockLevel(currentState, levelId) {
        if (!currentState.unlockedMaps.includes(levelId)) {
            currentState.unlockedMaps.push(levelId);
            this.save(currentState);
        }
    }
};
