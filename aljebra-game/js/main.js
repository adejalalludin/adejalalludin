document.addEventListener('DOMContentLoaded', () => {
    initSplash();
    bindMenuButtons();
});

function initSplash() {
    const bar = document.getElementById('loading-bar');
    let width = 0;

    const interval = setInterval(() => {
        width += Math.random() * 30;
        if (width >= 100) {
            width = 100;
            clearInterval(interval);
            setTimeout(() => {
                transitionToMenu();
            }, 500);
        }
        bar.style.width = width + '%';
    }, 200);
}

function transitionToMenu() {
    gsap.to('#splash-screen', {
        opacity: 0,
        duration: 0.8,
        onComplete: () => {
            document.getElementById('splash-screen').classList.remove('active');
            const menu = document.getElementById('main-menu');
            menu.classList.add('active');
            gsap.from('#main-menu .z-10 > *', {
                y: 50,
                opacity: 0,
                stagger: 0.2,
                duration: 0.8,
                ease: "back.out(1.7)"
            });
        }
    });
}

function bindMenuButtons() {
    document.getElementById('btn-play').addEventListener('click', () => {
        switchScene('main-menu', 'world-map');
        renderWorldMap();
    });

    document.getElementById('btn-profile').addEventListener('click', () => {
        showProfile();
    });

    document.getElementById('btn-settings').addEventListener('click', () => {
        alert("Settings: Musik & Efek Suara ON");
    });

    document.getElementById('back-to-menu').addEventListener('click', () => {
        switchScene('world-map', 'main-menu');
    });
}

function switchScene(fromId, toId) {
    const from = document.getElementById(fromId);
    const to = document.getElementById(toId);

    gsap.to(from, {
        opacity: 0,
        scale: 0.9,
        duration: 0.4,
        onComplete: () => {
            from.classList.remove('active');
            to.classList.add('active');
            gsap.fromTo(to,
                { opacity: 0, scale: 1.1 },
                { opacity: 1, scale: 1, duration: 0.4 }
            );
        }
    });
}
