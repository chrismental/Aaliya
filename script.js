
document.addEventListener('DOMContentLoaded', function() {
    // Vanta.js animated background
    VANTA.NET({
        el: "#vanta-bg",
        mouseControls: true,
        touchControls: true,
        gyroControls: false,
        minHeight: 200.00,
        minWidth: 200.00,
        scale: 1.00,
        scaleMobile: 1.00,
        color: 0x9f55ff,
        backgroundColor: 0xd0c22,
        points: 10.00,
        maxDistance: 25.00,
        spacing: 15.00
    });

    // GSAP Animations
    gsap.from('#hero h1', { duration: 1, y: -50, opacity: 0, ease: 'bounce' });
    gsap.from('#hero h2', { duration: 1, y: -50, opacity: 0, delay: 0.5, ease: 'power2.out' });
    gsap.from('#hero p', { duration: 1, y: 50, opacity: 0, delay: 1 });
    gsap.from('.cta-buttons', { duration: 1, y: 50, opacity: 0, delay: 1.5 });

    // Typed.js
    new Typed('#typed', {
        strings: ['Researcher', 'Developer', 'Enthusiast'],
        typeSpeed: 70,
        backSpeed: 70,
        loop: true
    });

    // Project Modals
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
        card.querySelector('.btn-see-more').addEventListener('click', () => {
            const modalId = card.getAttribute('data-project') + '-modal';
            document.getElementById(modalId).style.display = 'block';
        });
    });

    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        modal.querySelector('.close-button').addEventListener('click', () => {
            modal.style.display = 'none';
        });
        window.addEventListener('click', e => {
            if (e.target == modal) {
                modal.style.display = 'none';
            }
        });
    });
});
