function triggerConfetti() {
    const duration = 3 * 1000;
    const end = Date.now() + duration;

    // Use simple DOM elements if canvas-confetti is not loaded,
    // but here we can simulate it with GSAP
    for (let i = 0; i < 50; i++) {
        createConfettiPiece();
    }
}

function createConfettiPiece() {
    const colors = ['#ff0', '#0f0', '#00f', '#f0f', '#0ff', '#f00'];
    const piece = document.createElement('div');
    piece.style.position = 'fixed';
    piece.style.width = '10px';
    piece.style.height = '10px';
    piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    piece.style.top = '-10px';
    piece.style.left = Math.random() * 100 + 'vw';
    piece.style.zIndex = '999';
    piece.style.borderRadius = '2px';
    document.body.appendChild(piece);

    gsap.to(piece, {
        y: '110vh',
        x: (Math.random() - 0.5) * 200,
        rotation: Math.random() * 360,
        duration: 2 + Math.random() * 2,
        ease: 'none',
        onComplete: () => piece.remove()
    });
}

function addFloatingIcons() {
    const icons = ['+', '-', 'x', '÷', '=', 'x', 'y', 'z'];
    const menu = document.getElementById('main-menu');

    for (let i = 0; i < 15; i++) {
        const icon = document.createElement('div');
        icon.className = 'absolute text-white/10 font-bold pointer-events-none';
        icon.style.fontSize = Math.random() * 40 + 20 + 'px';
        icon.innerText = icons[Math.floor(Math.random() * icons.length)];
        icon.style.left = Math.random() * 100 + '%';
        icon.style.top = Math.random() * 100 + '%';
        menu.appendChild(icon);

        gsap.to(icon, {
            y: (Math.random() - 0.5) * 100,
            x: (Math.random() - 0.5) * 100,
            rotation: 360,
            duration: 10 + Math.random() * 10,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut'
        });
    }
}

// Call on load
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(addFloatingIcons, 2000);
});
