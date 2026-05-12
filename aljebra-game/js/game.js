/**
 * ALJEBRA - Main Game Controller
 */

class GameController {
    constructor() {
        this.state = GameState.load();
        this.currentScreen = 'splash';
        this.timerInterval = null;
        this.secondsElapsed = 0;
        this.currentLevel = null;

        // Initialize the game
        this.init();
    }

    init() {
        // Splash screen simulation
        setTimeout(() => {
            this.updateSplashProgress(100);
            setTimeout(() => this.goTo('menu'), 500);
        }, 2000);

        this.updateProfileUI();
        this.setupEventListeners();
    }

    setupEventListeners() {
        // Handle physical back button (if applicable via WebView) or other global inputs
        window.addEventListener('popstate', (e) => {
            if (this.currentScreen !== 'menu') {
                this.goTo('menu');
            }
        });
    }

    updateSplashProgress(percent) {
        const loader = document.getElementById('splash-loader');
        if (loader) loader.style.width = `${percent}%`;
    }

    goTo(screenId) {
        console.log(`Navigating to: ${screenId}`);

        // Hide all screens
        document.querySelectorAll('.screen').forEach(s => {
            s.classList.add('hidden');
            s.classList.remove('animate__fadeIn');
        });

        // Show target screen
        const target = document.getElementById(`screen-${screenId}`);
        if (target) {
            target.classList.remove('hidden');
            target.classList.add('animate__fadeIn');
            this.currentScreen = screenId;
        }

        // Special logic per screen
        if (screenId === 'profile') this.updateProfileUI();
        if (screenId === 'worldmap') this.updateWorldMapUI();
        if (screenId === 'gameplay') this.startTimer();
        else this.stopTimer();

        // Update Background based on screen
        this.updateBackground(screenId);
    }

    updateBackground(screenId) {
        const bg = document.getElementById('game-bg');
        const backgrounds = {
            // Menu: Blue sky, green hills
            'menu': 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1500',
            // Worldmap: Fantasy landscape
            'worldmap': 'https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&w=1500',
            // Gameplay: Focus landscape
            'gameplay': 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1500',
            // Profile: Magic/Nebula
            'profile': 'https://images.unsplash.com/photo-1511447333015-45b65e60f6d5?auto=format&fit=crop&w=1500'
        };

        if (backgrounds[screenId]) {
            bg.style.backgroundImage = `url('${backgrounds[screenId]}')`;
        }
    }

    updateProfileUI() {
        document.getElementById('profile-name').textContent = this.state.playerName;
        document.getElementById('profile-xp').textContent = this.state.xp;
        document.getElementById('profile-rank').textContent = this.state.rank;

        // Calculate XP Bar
        const currentRankIndex = GameState.ranks.findIndex(r => r.name === this.state.rank);
        const nextRank = GameState.ranks[currentRankIndex + 1] || GameState.ranks[currentRankIndex];
        const prevRankXp = GameState.ranks[currentRankIndex].minXp;
        const targetXp = nextRank.minXp === prevRankXp ? prevRankXp + 1000 : nextRank.minXp;

        const progress = ((this.state.xp - prevRankXp) / (targetXp - prevRankXp)) * 100;
        document.getElementById('xp-bar').style.width = `${Math.min(progress, 100)}%`;
        document.getElementById('next-level-xp').textContent = targetXp;
    }

    updateWorldMapUI() {
        // Logic to unlock islands based on this.state.unlockedMaps
        const nodes = document.querySelectorAll('.island-node');
        nodes.forEach((node, index) => {
            const levelId = index + 1;
            if (this.state.unlockedMaps.includes(levelId)) {
                node.classList.remove('opacity-50', 'pointer-events-none');
                // Replace lock icon with level number or checkmark
            }
        });
    }

    openLevel(levelId) {
        this.currentLevel = levelId;
        document.getElementById('current-lvl-num').textContent = levelId;
        this.goTo('gameplay');
        this.generateQuestion();
    }

    startTimer() {
        this.secondsElapsed = 0;
        this.updateTimerDisplay();
        this.timerInterval = setInterval(() => {
            this.secondsElapsed++;
            this.updateTimerDisplay();
        }, 1000);
    }

    stopTimer() {
        if (this.timerInterval) clearInterval(this.timerInterval);
    }

    updateTimerDisplay() {
        const mins = Math.floor(this.secondsElapsed / 60).toString().padStart(2, '0');
        const secs = (this.secondsElapsed % 60).toString().padStart(2, '0');
        document.getElementById('timer').textContent = `${mins}:${secs}`;
    }

    generateQuestion() {
        const qText = document.getElementById('question-text');
        const optionsContainer = document.getElementById('answer-options');
        optionsContainer.innerHTML = '';

        const questionBank = {
            1: [ // Level 1: Operasi Hitung Dasar
                { q: "5 + 3 × 2 = ?", a: "11", options: ["11", "16", "10", "13"] },
                { q: "20 - 4 ÷ 2 = ?", a: "18", options: ["18", "8", "16", "12"] },
                { q: "(4 + 6) × 3 = ?", a: "30", options: ["30", "22", "18", "40"] }
            ],
            2: [ // Level 2: Variabel
                { q: "x + x + x = ?", a: "3x", options: ["3x", "x³", "2x", "x"] },
                { q: "5a - 2a = ?", a: "3a", options: ["3a", "7a", "10a", "a"] },
                { q: "Jika x = 5, maka x + 10 = ?", a: "15", options: ["15", "50", "5", "20"] }
            ],
            3: [ // Level 3: Persamaan
                { q: "Sederhanakan:<br> 3x + 5y - 2x = ?", a: "x + 5y", options: ["x + 5y", "5x + 5y", "6x", "y"] },
                { q: "2x + 4 = 10. Nilai x?", a: "3", options: ["3", "7", "6", "5"] },
                { q: "x - 5 = 12. Nilai x?", a: "17", options: ["17", "7", "12", "5"] }
            ],
            4: [ // Level 4: Monomial
                { q: "2x × 3 = ?", a: "6x", options: ["6x", "5x", "2x³", "6"] },
                { q: "10y ÷ 2 = ?", a: "5y", options: ["5y", "8y", "12y", "20y"] },
                { q: "a × a = ?", a: "a²", options: ["a²", "2a", "a", "a³"] }
            ],
            5: [ // Level 5: Aljabar Konkret
                { q: "Luas persegi sisi s?", a: "s²", options: ["s²", "4s", "s", "2s"] },
                { q: "Keliling persegi sisi s?", a: "4s", options: ["4s", "s²", "s", "2s"] },
                { q: "3 apel + 2 apel = ?", a: "5 apel", options: ["5 apel", "6 apel", "apel³", "apel"] }
            ]
        };

        const currentQuestions = questionBank[this.currentLevel] || questionBank[1];
        const randomQ = currentQuestions[Math.floor(Math.random() * currentQuestions.length)];

        qText.innerHTML = randomQ.q;

        // Shuffle options
        const shuffled = [...randomQ.options].sort(() => Math.random() - 0.5);

        shuffled.forEach(opt => {
            const btn = document.createElement('button');
            btn.className = "btn-glossy btn-blue py-4 rounded-2xl font-fredoka text-2xl text-white transform transition-transform active:scale-95";
            btn.textContent = opt;
            btn.onclick = (e) => {
                if (typeof anim !== 'undefined') anim.playButtonBounce(btn);
                this.checkAnswer(opt, randomQ.a);
            };
            optionsContainer.appendChild(btn);
        });
    }

    checkAnswer(selected, correct) {
        if (selected === correct) {
            // Correct!
            this.state = GameState.addXp(this.state, 100);
            document.getElementById('modal-win').classList.remove('hidden');
            // Play Sound
        } else {
            // Wrong - shake effect
            const card = document.getElementById('question-card');
            card.classList.add('animate__shakeX');
            setTimeout(() => card.classList.remove('animate__shakeX'), 500);
            // Deduct something or just show feedback
        }
    }

    nextLevel() {
        document.getElementById('modal-win').classList.add('hidden');
        const nextLvl = this.currentLevel + 1;
        GameState.unlockLevel(this.state, nextLvl);
        this.goTo('worldmap');
    }
}

// Global instance
const game = new GameController();
