function renderWorldMap() {
    const container = document.getElementById('map-container');
    container.innerHTML = '';
    document.getElementById('player-xp').innerText = GameState.user.xp;

    GAME_DATA.maps.forEach((map, index) => {
        const isUnlocked = GameState.user.unlockedMaps.includes(map.id);
        const island = document.createElement('div');
        island.className = `relative mb-12 p-6 rounded-3xl shadow-2xl transform transition hover:scale-105 ${isUnlocked ? 'cursor-pointer' : 'opacity-60 grayscale'}`;
        island.style.backgroundColor = map.color;

        island.innerHTML = `
            <div class="flex justify-between items-center">
                <div>
                    <h3 class="text-2xl font-playful text-white">${map.name}</h3>
                    <p class="text-sm text-white/80">${map.tagline}</p>
                </div>
                ${!isUnlocked ? '<span>🔒</span>' : '<span>✨</span>'}
            </div>
            <div class="mt-4 bg-black/20 rounded-full h-2 overflow-hidden">
                <div class="bg-white h-full" style="width: ${calculateProgress(map.id)}%"></div>
            </div>
        `;

        if (isUnlocked) {
            island.onclick = () => openMapLevels(map.id);
        }

        container.appendChild(island);
    });
}

function calculateProgress(mapId) {
    const completed = GameState.user.completedLevels[mapId] ? GameState.user.completedLevels[mapId].length : 0;
    const total = GAME_DATA.maps.find(m => m.id === mapId).levels;
    return (completed / total) * 100;
}

function openMapLevels(mapId) {
    const map = GAME_DATA.maps.find(m => m.id === mapId);
    showLesson(map);
}

function showLesson(map) {
    const gameplay = document.getElementById('gameplay');
    gameplay.innerHTML = `
        <div class="flex flex-col h-full bg-blue-50">
            <div class="p-4 bg-blue-600 text-white flex justify-between items-center">
                <h3 class="font-playful">${map.materi.title}</h3>
                <button onclick="switchScene('gameplay', 'world-map')" class="text-2xl">✕</button>
            </div>

            <div class="flex-1 overflow-y-auto p-6">
                <div class="bg-white p-6 rounded-3xl shadow-xl mb-6 border-b-4 border-blue-200">
                    <p class="text-xl font-bold text-blue-600 mb-4">Materi:</p>
                    <div id="lesson-content" class="space-y-4 text-gray-700 leading-relaxed">
                        ${map.materi.slides.map(slide => `<div class="p-3 bg-blue-50 rounded-xl border-l-4 border-blue-400 animate__animated animate__fadeInLeft">${slide}</div>`).join('')}
                    </div>
                </div>

                <div class="bg-yellow-100 p-6 rounded-3xl border-2 border-yellow-400 animate__animated animate__pulse animate__infinite">
                    <p class="font-bold text-yellow-700">Tips Petualang: 💡</p>
                    <p class="text-sm text-yellow-600">${map.materi.description}</p>
                </div>
            </div>

            <div class="p-6 bg-white border-t border-gray-200">
                <button onclick="showLevelSelectionUI(${map.id})" class="w-full py-4 bg-green-500 text-white font-bold rounded-2xl shadow-lg font-playful text-xl">MULAI LATIHAN</button>
            </div>
        </div>
    `;
    switchScene('world-map', 'gameplay');
}

function showLevelSelectionUI(mapId) {
    const map = GAME_DATA.maps.find(m => m.id === mapId);
    switchScene('gameplay', 'world-map');
    setTimeout(() => {
        showLevelSelection(map);
    }, 500);
}

function showLevelSelection(map) {
    const container = document.getElementById('map-container');
    container.innerHTML = `
        <div class="mb-6 flex items-center">
            <button onclick="renderWorldMap()" class="mr-4 p-2 bg-white/20 rounded-full">⬅️</button>
            <h2 class="text-3xl font-playful">${map.name}</h2>
        </div>
        <div class="grid grid-cols-4 gap-4 pb-20">
            ${Array.from({length: map.levels}, (_, i) => i + 1).map(lv => {
                const isCompleted = GameState.user.completedLevels[map.id]?.includes(lv);
                const isAvailable = lv === 1 || GameState.user.completedLevels[map.id]?.includes(lv - 1);
                return `
                    <div onclick="${isAvailable ? `startLevel(${map.id}, ${lv})` : ''}"
                         class="island-node ${isAvailable ? '' : 'locked'} ${isCompleted ? 'bg-yellow-400' : 'bg-white text-blue-600'}">
                        ${lv}
                    </div>
                `;
            }).join('')}
        </div>
    `;
}

function showProfile() {
    const user = GameState.user;
    const profileHTML = `
        <div id="profile-screen" class="scene active bg-indigo-900 p-6">
            <div class="flex justify-between items-center mb-8">
                <button onclick="switchScene('profile-screen', 'main-menu')" class="p-2 bg-white/10 rounded-full text-white">⬅️</button>
                <h2 class="text-2xl font-playful">PLAYER PROFILE</h2>
                <div class="w-10"></div>
            </div>

            <div class="flex flex-col items-center mb-8">
                <div class="w-32 h-32 bg-blue-500 rounded-full border-4 border-yellow-400 mb-4 flex items-center justify-center text-5xl">👤</div>
                <h3 class="text-3xl font-playful">${user.name}</h3>
                <p class="text-yellow-400 font-bold">${user.rank}</p>
            </div>

            <div class="grid grid-cols-2 gap-4 mb-8">
                <div class="bg-white/10 p-4 rounded-2xl text-center">
                    <p class="text-xs opacity-60">TOTAL XP</p>
                    <p class="text-2xl font-bold">${user.xp}</p>
                </div>
                <div class="bg-white/10 p-4 rounded-2xl text-center">
                    <p class="text-xs opacity-60">LEVELS</p>
                    <p class="text-2xl font-bold">${Object.values(user.completedLevels).flat().length}</p>
                </div>
            </div>

            <div class="bg-white/10 p-4 rounded-2xl mb-4">
                <p class="text-sm mb-2">Achievement Progress</p>
                <div class="w-full bg-black/20 rounded-full h-4 overflow-hidden">
                    <div class="bg-green-400 h-full" style="width: ${(user.xp / 5000) * 100}%"></div>
                </div>
                <p class="text-right text-xs mt-1">${user.xp}/5000 XP to Grandmaster</p>
            </div>
        </div>
    `;

    document.body.insertAdjacentHTML('beforeend', profileHTML);
    // Actually we need to manage scenes better.
    // For now, let's just use a simple approach.
}

// Update the Profile button in main.js
// Wait, I should probably put showProfile logic into ui.js and call it from main.js
