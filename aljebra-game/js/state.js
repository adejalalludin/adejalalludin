const GameState = {
    user: {
        name: "Pemain",
        xp: 0,
        level: 1,
        unlockedMaps: [1],
        completedLevels: {}, // { mapId: [level1, level2] }
        avatar: "default",
        health: 3,
        rank: "Algebra Warrior"
    },

    save() {
        localStorage.setItem('aljebra_state', JSON.stringify(this.user));
    },

    load() {
        const saved = localStorage.getItem('aljebra_state');
        if (saved) {
            this.user = JSON.parse(saved);
        }
    },

    addXP(amount) {
        this.user.xp += amount;
        this.updateRank();
        this.save();
    },

    updateRank() {
        const xp = this.user.xp;
        if (xp >= 5000) this.user.rank = "Algebra Grandmaster";
        else if (xp >= 3000) this.user.rank = "X-Seeker";
        else if (xp >= 1500) this.user.rank = "Master of Monomials";
        else if (xp >= 500) this.user.rank = "Equation Elite";
        else this.user.rank = "Algebra Warrior";
    },

    unlockMap(mapId) {
        if (!this.user.unlockedMaps.includes(mapId)) {
            this.user.unlockedMaps.push(mapId);
            this.save();
        }
    },

    completeLevel(mapId, levelId) {
        if (!this.user.completedLevels[mapId]) {
            this.user.completedLevels[mapId] = [];
        }
        if (!this.user.completedLevels[mapId].includes(levelId)) {
            this.user.completedLevels[mapId].push(levelId);
        }
        this.save();
    },

    resetHealth() {
        this.user.health = 3;
    }
};

// Auto-load on script load
GameState.load();
