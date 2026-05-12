let currentQuiz = {
    mapId: null,
    levelId: null,
    questions: [],
    currentIndex: 0,
    score: 0,
    health: 3,
    timer: 30,
    interval: null
};

function startLevel(mapId, levelId) {
    const questions = GAME_DATA.questions[mapId];
    // Pick 5 random questions or cycle through available
    const selected = [...questions].sort(() => 0.5 - Math.random()).slice(0, 5);

    currentQuiz = {
        mapId,
        levelId,
        questions: selected,
        currentIndex: 0,
        score: 0,
        health: 3,
        timer: 30,
        interval: null
    };

    renderQuestion();
    switchScene('world-map', 'gameplay');
}

function renderQuestion() {
    const q = currentQuiz.questions[currentQuiz.currentIndex];
    const gameplay = document.getElementById('gameplay');

    gameplay.innerHTML = `
        <div class="flex flex-col h-full bg-blue-50">
            <div class="p-4 bg-white flex justify-between items-center shadow-sm">
                <div class="flex items-center space-x-2">
                    <div class="text-red-500 text-xl">${"❤️".repeat(currentQuiz.health)}</div>
                </div>
                <div class="text-blue-600 font-bold text-xl" id="game-timer">00:${currentQuiz.timer < 10 ? '0' + currentQuiz.timer : currentQuiz.timer}</div>
                <div class="bg-blue-100 px-3 py-1 rounded-full text-blue-600 font-bold">
                    ${currentQuiz.currentIndex + 1}/${currentQuiz.questions.length}
                </div>
            </div>

            <div class="flex-1 flex flex-col items-center justify-center p-6">
                <div class="w-full bg-white p-8 rounded-3xl shadow-xl mb-8 text-center border-b-8 border-gray-200">
                    <p class="text-sm text-gray-400 mb-2 font-bold uppercase tracking-widest">Pertanyaan</p>
                    <h2 class="text-4xl font-playful text-blue-900">${q.q}</h2>
                </div>

                <div class="grid grid-cols-1 w-full gap-4">
                    ${q.options.map(opt => `
                        <button onclick="checkAnswer('${opt}')"
                                class="quiz-opt py-4 bg-white hover:bg-blue-50 text-blue-800 font-bold rounded-2xl shadow-md border-2 border-gray-100 active:scale-95 transition-all text-lg">
                            ${opt}
                        </button>
                    `).join('')}
                </div>
            </div>
        </div>
    `;

    startTimer();
}

function startTimer() {
    clearInterval(currentQuiz.interval);
    currentQuiz.timer = 30;
    currentQuiz.interval = setInterval(() => {
        currentQuiz.timer--;
        document.getElementById('game-timer').innerText = `00:${currentQuiz.timer < 10 ? '0' + currentQuiz.timer : currentQuiz.timer}`;
        if (currentQuiz.timer <= 0) {
            clearInterval(currentQuiz.interval);
            handleWrong();
        }
    }, 1000);
}

function checkAnswer(ans) {
    clearInterval(currentQuiz.interval);
    const correct = currentQuiz.questions[currentQuiz.currentIndex].a;
    if (ans === correct) {
        handleCorrect();
    } else {
        handleWrong();
    }
}

function handleCorrect() {
    currentQuiz.score += 100;
    // Simple visual feedback
    const activeBtn = document.querySelector('.quiz-opt:active') || document.querySelector('.quiz-opt');
    // Show success state

    setTimeout(() => {
        nextQuestion();
    }, 500);
}

function handleWrong() {
    currentQuiz.health--;
    // Shake effect placeholder

    if (currentQuiz.health <= 0) {
        showGameOver();
    } else {
        setTimeout(() => {
            nextQuestion();
        }, 500);
    }
}

function nextQuestion() {
    currentQuiz.currentIndex++;
    if (currentQuiz.currentIndex < currentQuiz.questions.length) {
        renderQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    const xpGained = currentQuiz.score;
    GameState.addXP(xpGained);
    GameState.completeLevel(currentQuiz.mapId, currentQuiz.levelId);

    // Unlock next map if it's the last level of current map (simplified for demo)
    if (currentQuiz.levelId === 20) {
        GameState.unlockMap(currentQuiz.mapId + 1);
    }

    const gameplay = document.getElementById('gameplay');
    gameplay.innerHTML = `
        <div class="flex flex-col items-center justify-center h-full bg-blue-600 text-white p-6">
            <h2 class="text-5xl font-playful mb-4 animate__animated animate__tada">BERHASIL!</h2>
            <div class="text-8xl mb-6">🏆</div>
            <div class="bg-white/20 p-6 rounded-3xl text-center w-full max-w-xs mb-8">
                <p class="text-xl mb-2">XP Didapat</p>
                <p class="text-4xl font-playful text-yellow-300">+${xpGained}</p>
            </div>
            <button onclick="renderWorldMap(); switchScene('gameplay', 'world-map')"
                    class="w-full max-w-xs py-4 bg-yellow-400 text-blue-900 font-bold rounded-2xl shadow-xl text-xl font-playful">
                LANJUTKAN
            </button>
        </div>
    `;

    // Trigger confetti
    if (typeof triggerConfetti === 'function') triggerConfetti();
}

function showGameOver() {
    const gameplay = document.getElementById('gameplay');
    gameplay.innerHTML = `
        <div class="flex flex-col items-center justify-center h-full bg-red-500 text-white p-6">
            <h2 class="text-5xl font-playful mb-4 animate__animated animate__headShake">GAGAL!</h2>
            <div class="text-8xl mb-6">💔</div>
            <p class="text-xl mb-8">Kehabisan nyawa. Coba lagi!</p>
            <button onclick="renderWorldMap(); switchScene('gameplay', 'world-map')"
                    class="w-full max-w-xs py-4 bg-white text-red-600 font-bold rounded-2xl shadow-xl text-xl font-playful">
                KEMBALI KE PETA
            </button>
        </div>
    `;
}
