const GAME_STATE_KEY = 'paddle_pop_aljabar_state';

const RANKS = ['Junior', 'Apprentice', 'Specialist', 'Master'];

const defaultState = {
    playerName: 'Explorer Singa',
    xp: 0,
    level: 1,
    unlockedLevels: [1],
    highScores: {},
    settings: {
        music: true,
        sound: true
    }
};

class GameState {
    constructor() {
        this.state = this.loadState();
    }

    loadState() {
        const saved = localStorage.getItem(GAME_STATE_KEY);
        return saved ? JSON.parse(saved) : { ...defaultState };
    }

    saveState() {
        localStorage.setItem(GAME_STATE_KEY, JSON.stringify(this.state));
    }

    addXP(amount) {
        this.state.xp += amount;
        this.saveState();
    }

    unlockLevel(level) {
        if (!this.state.unlockedLevels.includes(level)) {
            this.state.unlockedLevels.push(level);
            this.saveState();
        }
    }

    getRank() {
        const xp = this.state.xp;
        if (xp < 500) return RANKS[0];
        if (xp < 1500) return RANKS[1];
        if (xp < 3000) return RANKS[2];
        return RANKS[3];
    }

    getXPForNextRank() {
        const xp = this.state.xp;
        if (xp < 500) return 500;
        if (xp < 1500) return 1500;
        if (xp < 3000) return 3000;
        return 5000;
    }
}

const gameState = new GameState();

// Common UI Effects
function playClickSound() {
    if (gameState.state.settings.sound) {
        // Implementation for sound
        console.log('Click sound played');
    }
}

function initNavigation() {
    document.querySelectorAll('a, button').forEach(el => {
        el.addEventListener('click', (e) => {
            playClickSound();

            // Check if it's a link to another page
            const href = el.getAttribute('href') || (el.onclick && el.onclick.toString().match(/location\.href\s*=\s*['"](.*?)['"]/)?.[1]);
            if (href && href !== '#' && !href.startsWith('javascript:')) {
                e.preventDefault();
                const transitionEl = document.createElement('div');
                transitionEl.className = 'page-transition';
                document.body.appendChild(transitionEl);

                setTimeout(() => transitionEl.classList.add('active'), 10);
                setTimeout(() => window.location.href = href, 500);
            }
        });
    });
}

document.addEventListener('DOMContentLoaded', initNavigation);
