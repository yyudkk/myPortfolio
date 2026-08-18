/* ---- Scroll-triggered animations ---- */
const animSelectors = '.fade-in, .anim-fade-up, .anim-fade-left, .anim-fade-right, .anim-scale, .anim-flip';

const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
        if (!e.isIntersecting) return;

        const el = e.target;

        // masokkkk
        if (el.classList.contains('fade-in')) {
            el.classList.add('visible');
            const siblings = el.parentElement.querySelectorAll('.fade-in');
            siblings.forEach((sib, i) => {
                setTimeout(() => sib.classList.add('visible'), i * 90);
            });
        }

        // animasi
        const animClasses = ['anim-fade-up', 'anim-fade-left', 'anim-fade-right', 'anim-scale', 'anim-flip'];
        animClasses.forEach(cls => {
            if (el.classList.contains(cls)) {
                // Stagger siblings of same class
                const parent = el.parentElement;
                const siblings = parent ? parent.querySelectorAll('.' + cls) : [el];
                siblings.forEach((sib, i) => {
                    setTimeout(() => sib.classList.add('in'), i * 100);
                });
            }
        });

        observer.unobserve(el);
    });
}, {
    threshold: 0.08
});

document.querySelectorAll(animSelectors).forEach(el => observer.observe(el));

/* ---- skrol ---- */
document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
        e.preventDefault();
        const target = document.querySelector(a.getAttribute('href'));
        if (target) target.scrollIntoView({
            behavior: 'smooth'
        });
    });
});

/* ---- hp navigasi ---- */
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navLinks');
if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
        const open = navMenu.classList.toggle('open');
        navToggle.classList.toggle('open', open);
        navToggle.setAttribute('aria-expanded', open);
    });
    navMenu.querySelectorAll('a').forEach(a => {
        a.addEventListener('click', () => {
            navMenu.classList.remove('open');
            navToggle.classList.remove('open');
            navToggle.setAttribute('aria-expanded', 'false');
        });
    });
}

/* ---- skrol lagi ---- */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');
const scrollSpy = new IntersectionObserver((entries) => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            navLinks.forEach(a => {
                a.style.color = a.getAttribute('href') === '#' + e.target.id ?
                    'var(--silver-bright)' : '';
            });
        }
    });
}, {
    threshold: 0.4
});
sections.forEach(s => scrollSpy.observe(s));

/* ---- pergerakan mous ---- */
const heroGrid = document.querySelector('.hero-grid-line');
const heroBg = document.querySelector('.hero-bg');
document.addEventListener('mousemove', e => {
    const x = (e.clientX / window.innerWidth - 0.5) * 12;
    const y = (e.clientY / window.innerHeight - 0.5) * 8;
    if (heroGrid) heroGrid.style.transform = `translate(${x}px, ${y}px)`;
    if (heroBg) heroBg.style.transform = `translate(${x * 0.5}px, ${y * 0.5}px)`;
});

/* ---- ikutin mouse ---- */
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const rx = ((e.clientY - cy) / rect.height) * 6;
        const ry = -((e.clientX - cx) / rect.width) * 6;
        card.style.transform = `translateY(-7px) scale(1.012) rotateX(${rx}deg) rotateY(${ry}deg)`;
        card.style.transition = 'transform 0.1s ease, background 0.25s, box-shadow 0.35s';
    });
    card.addEventListener('mouseleave', () => {
        card.style.transform = '';
        card.style.transition = 'transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1), background 0.25s, box-shadow 0.35s';
    });
});

/* ---- kursor ---- */
document.querySelectorAll('.skill-tag').forEach(tag => {
    tag.addEventListener('mouseenter', () => {
        tag.style.transform = 'scale(1.08)';
        tag.style.borderColor = 'rgba(255,255,255,0.25)';
        tag.style.color = 'var(--silver-bright)';
    });
    tag.addEventListener('mouseleave', () => {
        tag.style.transform = '';
        tag.style.borderColor = '';
        tag.style.color = '';
    });
});


/* ---- apatar ---- */
setTimeout(() => {
    const av = document.querySelector('.photo-avatar');
    if (av) {
        av.classList.add('burst');
    }
}, 2250); // ~1.34s delay + 0.8s anim + small buffer
/* ---- animasi skrol ---- */
const prog = document.createElement('div');
prog.style.cssText = 'position:fixed;top:0;left:0;height:2px;background:linear-gradient(90deg,#555,#e8e8e8);z-index:999;transition:width 0.1s linear;width:0';
document.body.appendChild(prog);
window.addEventListener('scroll', () => {
    const pct = window.scrollY / (document.body.scrollHeight - window.innerHeight) * 100;
    prog.style.width = pct + '%';
});