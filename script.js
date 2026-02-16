// =========================
// HERO IMAGE FLOAT + GLOW
// =========================
const heroImg = document.querySelector('.hero-image img');
let angle = 0;
if(heroImg){
    setInterval(() => {
        const y = Math.sin(angle) * 5;
        heroImg.style.transform = `translateY(${y}px) scale(1.03)`;
        heroImg.style.boxShadow = `0 0 ${10 + Math.abs(y)}px #FFD70088`;
        angle += 0.05;
    }, 20);
}

// =========================
// SCROLL REVEAL WITH CHILD STAGGER
// =========================
const revealElements = document.querySelectorAll('section, .project-card, .timeline-item, .skill');

const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if(!entry.isIntersecting) return;

        entry.target.classList.add('visible');
        entry.target.style.transition = `all 0.6s cubic-bezier(0.25, 1, 0.5, 1)`;

        // Animate child elements staggered
        entry.target.querySelectorAll('*').forEach((child, i) => {
            child.style.transition = `all 0.5s cubic-bezier(0.25,1,0.5,1) ${i*0.08}s`;
            child.classList.add('visible');
        });

        observer.unobserve(entry.target);
    });
}, { threshold: 0.2 });

revealElements.forEach(el => {
    el.classList.add('hidden');
    revealObserver.observe(el);
});

// =========================
// PROJECT CARD 3D TILT + HOVER GLOW
// =========================
const projectCards = document.querySelectorAll('.project-card');
projectCards.forEach(card => {
    card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY)/centerY) * 5;
        const rotateY = ((x - centerX)/centerX) * 5;
        card.style.transform = `perspective(1000px) rotateX(${-rotateX}deg) rotateY(${rotateY}deg) translateZ(0)`;
    });
    card.addEventListener('mouseleave', () => {
        card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0)`;
        card.style.boxShadow = '';
    });
    card.addEventListener('mouseenter', () => {
        card.style.boxShadow = '0 0 40px #FFD700';
    });
});
