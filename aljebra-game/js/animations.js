/**
 * ALJEBRA - UI Animations with GSAP
 */

class GameAnimations {
    constructor() {
        this.initFloatingIcons();
        this.initBackgroundMovement();
    }

    initFloatingIcons() {
        const container = document.getElementById('particles-container');
        const icons = ['x', 'y', 'z', '+', '-', '÷', '=', '√', 'π'];
        const colors = ['#ff9d00', '#00a2ff', '#ff4757', '#2ecc71', '#a29bfe'];

        for (let i = 0; i < 15; i++) {
            const icon = document.createElement('div');
            icon.className = 'math-icon';
            icon.textContent = icons[Math.floor(Math.random() * icons.length)];
            icon.style.left = Math.random() * 100 + '%';
            icon.style.top = Math.random() * 100 + '%';
            icon.style.fontSize = (Math.random() * 24 + 16) + 'px';
            icon.style.color = colors[Math.floor(Math.random() * colors.length)];
            container.appendChild(icon);

            // Floating animation
            gsap.to(icon, {
                y: '+=30',
                x: '+=20',
                rotation: '+=45',
                duration: 2 + Math.random() * 3,
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut'
            });
        }
    }

    initBackgroundMovement() {
        // Subtle parallax or zoom effect for background
        gsap.to('#game-bg', {
            scale: 1.05,
            duration: 10,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut'
        });
    }

    playButtonBounce(el) {
        gsap.to(el, {
            scale: 0.9,
            duration: 0.1,
            yoyo: true,
            repeat: 1
        });
    }

    screenTransition(from, to) {
        // Handled partly by game.js via CSS classes,
        // but can add GSAP flair here if needed.
    }
}

// Global instance
const anim = new GameAnimations();
