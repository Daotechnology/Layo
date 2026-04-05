gsap.registerPlugin(ScrollTrigger, TextPlugin);

// --- Custom Cursor ---
const cursor = document.querySelector('.custom-cursor');
document.addEventListener('mousemove', (e) => {
    gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.1
    });
});

document.addEventListener('mousedown', () => cursor.classList.add('active'));
document.addEventListener('mouseup', () => cursor.classList.remove('active'));

// --- Initial Load & Audio ---
const audio = document.getElementById('bgMusic');

document.addEventListener('DOMContentLoaded', () => {
    document.body.classList.remove('loading');
    triggerHeroAnimation();
    
    // Attempt to play audio immediately
    audio.play().catch(e => {
        console.log("Audio autoplay blocked by browser. User needs to interact.", e);
        isPlaying = false;
        const toggleText = document.querySelector('.toggle-text');
        if (toggleText) toggleText.innerText = 'Music Paused';
    });
});

// --- Music Toggle ---
const musicToggle = document.getElementById('musicToggle');
const toggleText = musicToggle.querySelector('.toggle-text');
let isPlaying = true;

musicToggle.addEventListener('click', () => {
    if (isPlaying) {
        audio.pause();
        toggleText.innerText = 'Music Paused';
    } else {
        audio.play();
        toggleText.innerText = 'Music Playing';
    }
    isPlaying = !isPlaying;
});

// --- Hero Animations ---
function triggerHeroAnimation() {
    const heroTl = gsap.timeline();
    heroTl.from(".hero-name", {
        opacity: 0,
        y: 100,
        duration: 1.5,
        ease: "power4.out",
        stagger: 0.1
    })
    .from(".hero-subtitle", {
        opacity: 0,
        y: 20,
        duration: 1,
        ease: "power2.out"
    }, "-=0.5")
    .from(".scroll-indicator", {
        opacity: 0,
        y: -20,
        duration: 1,
        repeat: -1,
        yoyo: true
    });
}

// --- Horizontal Scroll (Our Story) ---
let storySections = gsap.utils.toArray(".story-card");
let storyTimeline = document.querySelector(".story-timeline");

if (window.innerWidth > 768) {
    gsap.to(storyTimeline, {
        x: () => -(storyTimeline.scrollWidth - window.innerWidth / 2),
        ease: "none",
        scrollTrigger: {
            trigger: ".story-wrapper",
            pin: true,
            scrub: 1,
            end: () => "+=" + storyTimeline.scrollWidth,
        }
    });

    storySections.forEach((card, i) => {
        gsap.from(card, {
            opacity: 0,
            x: 100,
            scale: 0.8,
            duration: 1,
            scrollTrigger: {
                trigger: card,
                containerAnimation: gsap.getById("storyScroll"), // This is tricky for horizontal, let's use a simpler approach
                start: "left center+=100",
                scrub: true
            }
        });
    });
}

// --- Poem Section Typing ---
const poemContent = `In the dust of a cross-river road,
Where the bus gave in to the load,
Fate was hiding in the delay,
Leading my heart to a brighter day.

From NYSC camps and distant states,
A breakdown sealed our intertwined fates.
A conversation, a spark, a shift,
A complicated friendship, a sudden gift.

Five months and counting, yet feels like years,
Wiping away all of yesterday's fears.
Banire Funmilayo, my divine appointment,
My heart's deep healing, its holy ointment.

I'd choose every detour, every broken wheel,
Just to sit beside you and feel what I feel.`;

ScrollTrigger.create({
    trigger: ".poem",
    start: "top center",
    onEnter: () => {
        gsap.to("#poemText", {
            duration: 15,
            text: {
                value: poemContent.replace(/\n/g, "<br>"),
                delimiter: ""
            },
            ease: "none"
        });
    },
    once: true
});

// --- Gallery Parallax ---
gsap.utils.toArray(".gallery-item").forEach((item, i) => {
    gsap.from(item, {
        opacity: 0,
        y: 100,
        duration: 1,
        scrollTrigger: {
            trigger: item,
            start: "top bottom-=100",
            toggleActions: "play none none reverse"
        }
    });
});

// --- Wish Section Confetti ---
function createConfetti() {
    const container = document.getElementById('confetti');
    for (let i = 0; i < 50; i++) {
        const conf = document.createElement('div');
        conf.classList.add('confetti-piece');
        conf.style.left = Math.random() * 100 + 'vw';
        conf.style.backgroundColor = i % 2 === 0 ? '#d4a017' : '#f4a7b9';
        conf.style.animationDelay = Math.random() * 3 + 's';
        container.appendChild(conf);
    }
}

// Minimal CSS for confetti to keep style.css clean
const style = document.createElement('style');
style.textContent = `
    .confetti-piece {
        position: absolute;
        width: 10px;
        height: 10px;
        top: -10px;
        z-index: 10;
        animation: fall 3s linear infinite;
    }
    @keyframes fall {
        to { transform: translateY(100vh) rotate(360deg); }
    }
`;
document.head.appendChild(style);

ScrollTrigger.create({
    trigger: ".wish",
    start: "top center",
    onEnter: createConfetti
});

// --- Final Note ---
const finalNoteText = "I would choose every breakdown, every detour — just to sit beside you again. Forever yours. 💛";

ScrollTrigger.create({
    trigger: ".final-note",
    start: "top center",
    onEnter: () => {
        gsap.to("#finalText", {
            opacity: 1,
            duration: 2,
            text: finalNoteText,
            ease: "power2.inOut"
        });
    }
});

// --- Particle Systems ---

// Hero Gold Dust
const heroCanvas = document.getElementById('heroParticles');
const heroCtx = heroCanvas.getContext('2d');
let hParticles = [];

function resizeHeroCanvas() {
    heroCanvas.width = window.innerWidth;
    heroCanvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeHeroCanvas);
resizeHeroCanvas();

class Particle {
    constructor() {
        this.reset();
    }
    reset() {
        this.x = Math.random() * heroCanvas.width;
        this.y = heroCanvas.height + 10;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = -Math.random() * 1.5 - 0.5;
        this.size = Math.random() * 2;
        this.alpha = Math.random() * 0.5 + 0.1;
    }
    update() {
        this.x += this.vx;
        this.y += this.vy;
        if (this.y < -10) this.reset();
    }
    draw() {
        heroCtx.fillStyle = `rgba(212, 160, 23, ${this.alpha})`;
        heroCtx.beginPath();
        heroCtx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        heroCtx.fill();
    }
}

for (let i = 0; i < 100; i++) hParticles.push(new Particle());

function animateHeroParticles() {
    heroCtx.clearRect(0, 0, heroCanvas.width, heroCanvas.height);
    hParticles.forEach(p => {
        p.update();
        p.draw();
    });
    requestAnimationFrame(animateHeroParticles);
}
animateHeroParticles();

// Poem Rose Petals
const petalCanvas = document.getElementById('petalParticles');
const pCtx = petalCanvas.getContext('2d');
let petals = [];

function resizePetalCanvas() {
    petalCanvas.width = petalCanvas.parentElement.offsetWidth;
    petalCanvas.height = petalCanvas.parentElement.offsetHeight;
}
window.addEventListener('resize', resizePetalCanvas);
resizePetalCanvas();

class Petal {
    constructor() {
        this.reset();
    }
    reset() {
        this.x = Math.random() * petalCanvas.width;
        this.y = -20;
        this.vx = (Math.random() - 0.5) * 1;
        this.vy = Math.random() * 1 + 0.5;
        this.angle = Math.random() * 360;
        this.spin = (Math.random() - 0.5) * 2;
        this.size = Math.random() * 10 + 5;
    }
    update() {
        this.x += this.vx;
        this.y += this.vy;
        this.angle += this.spin;
        if (this.y > petalCanvas.height + 20) this.reset();
    }
    draw() {
        pCtx.save();
        pCtx.translate(this.x, this.y);
        pCtx.rotate(this.angle * Math.PI / 180);
        pCtx.fillStyle = '#f4a7b9';
        pCtx.globalAlpha = 0.6;
        // Simple petal shape
        pCtx.beginPath();
        pCtx.ellipse(0, 0, this.size, this.size / 2, 0, 0, Math.PI * 2);
        pCtx.fill();
        pCtx.restore();
    }
}

for (let i = 0; i < 30; i++) petals.push(new Petal());

function animatePetals() {
    pCtx.clearRect(0, 0, petalCanvas.width, petalCanvas.height);
    petals.forEach(p => {
        p.update();
        p.draw();
    });
    requestAnimationFrame(animatePetals);
}
animatePetals();
