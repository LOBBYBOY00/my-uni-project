const artworks = [
    { title: 'The Mona Lisa', description: 'Leonardo da Vinci\'s enigmatic portrait, symbolizing Renaissance art.', img: 'https://i.pinimg.com/1200x/7f/62/81/7f6281ad73baa9ce372f0bf3b1fdd422.jpg' },
    { title: 'Starry Night', description: 'Vincent van Gogh\'s swirling night sky, a masterpiece of post-impressionism.', img: 'https://i.pinimg.com/1200x/f1/ed/af/f1edaf89fa6320fca25e16efa20d9525.jpg' },
    { title: 'Guernica', description: 'Pablo Picasso\'s powerful anti-war painting depicting the horrors of conflict.', img: 'https://i.pinimg.com/1200x/54/ca/cd/54cacd78e9a963c464dde752ac58c3f0.jpg' },
    { title: 'The Great Wave', description: 'Hokusai\'s iconic Japanese woodblock print of a massive wave.', img: 'https://i.pinimg.com/1200x/a1/3a/f4/a13af4fe2af368c8c20dd615d92faf54.jpg' },
    { title: 'American Gothic', description: 'Grant Wood\'s depiction of rural American life.', img: 'https://i.pinimg.com/736x/68/e3/b5/68e3b5b2e5d37ea58f12db9ae6e8cb87.jpg' },
    { title: 'The Persistence of Memory', description: 'Salvador Dalí\'s surreal melting clocks.', img: 'https://i.pinimg.com/736x/f8/b7/5a/f8b75a7b0b2be55639a1e3b0da2a0d81.jpg' },
    { title: 'The Scream', description: 'Edvard Munch\'s expressionist painting of existential angst.', img: 'https://i.pinimg.com/736x/16/ad/72/16ad722463b1bb3ed3734e51bcde7acc.jpg' },
    { title: 'Water Lilies', description: 'Claude Monet\'s series of impressionist pond paintings.', img: 'https://i.pinimg.com/736x/10/0c/ef/100cefadbd1a5b75fdaf8d5c07c06270.jpg' }
];

const galleryContainer = document.getElementById('galleryContainer');
const form = document.getElementById('leadForm');

function renderGallery() {
    galleryContainer.innerHTML = artworks.map((art, index) => {
        return `
            <article class="art-card reveal" onclick="openModal(${index})" style="animation-delay: ${index * 0.08}s">
                <img src="${art.img}" alt="${art.title}" loading="lazy" />
                <div class="art-meta">
                    <h3>${art.title}</h3>
                    <p>${art.description}</p>
                </div>
            </article>
        `;
    }).join('');
}

function openModal(index) {
    const art = artworks[index];
    const modal = document.getElementById('modal');
    document.getElementById('modalImg').src = art.img;
    document.getElementById('modalTitle').textContent = art.title;
    document.getElementById('modalDescription').textContent = art.description;
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    document.getElementById('modal').classList.remove('open');
    document.body.style.overflow = 'auto';
}

function searchArtworks() {
    const query = document.getElementById('searchInput').value.toLowerCase();
    const filtered = artworks.filter(art => art.title.toLowerCase().includes(query) || art.description.toLowerCase().includes(query));
    renderGallery(filtered);
}

const quizQuestions = [
    {
        question: "Who painted 'The Mona Lisa'?",
        options: ["Vincent van Gogh", "Leonardo da Vinci", "Pablo Picasso", "Claude Monet"],
        answer: 1
    },
    {
        question: "What art movement is 'Starry Night' associated with?",
        options: ["Impressionism", "Post-Impressionism", "Cubism", "Surrealism"],
        answer: 1
    },
    {
        question: "Which artist created 'Guernica'?",
        options: ["Salvador Dalí", "Pablo Picasso", "Edvard Munch", "Grant Wood"],
        answer: 1
    }
    
];

let currentQuestionIndex = 0;
let score = 0;

function loadQuestion() {
    const question = quizQuestions[currentQuestionIndex];
    document.getElementById('question').textContent = question.question;
    document.getElementById('options').innerHTML = question.options.map((option, index) => 
        `<div class="option" onclick="selectOption(${index})">${option}</div>`
    ).join('');
    document.getElementById('nextBtn').style.display = 'none';
}

function selectOption(selectedIndex) {
    const question = quizQuestions[currentQuestionIndex];
    const options = document.querySelectorAll('.option');
    options.forEach((option, index) => {
        if (index === question.answer) {
            option.classList.add('correct');
        } else if (index === selectedIndex) {
            option.classList.add('incorrect');
        }
        option.onclick = null;
    });
    if (selectedIndex === question.answer) score++;
    document.getElementById('nextBtn').style.display = 'block';
}

function nextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex < quizQuestions.length) {
        loadQuestion();
    } else {
        document.getElementById('quizContainer').innerHTML = `<h3>Quiz Complete!</h3><p>Your score: ${score}/${quizQuestions.length}</p>`;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes highlightSection {
            0% { background: rgba(106, 212, 212, 0.2); }
            100% { background: transparent; }
        }
    `;
    document.head.appendChild(style);

    const hero = document.querySelector('.hero');
    const paintingUrl = 'https://i.pinimg.com/1200x/a5/5c/30/a55c30e703376910a2dc381a3b098388.jpg';
    const fallbackUrl = 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=1440&q=80';
    const embedSvg = "data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%201280%20720'%3E%3Crect%20width='100%25'%20height='100%25'%20fill='%230d1626'/%3E%3Ctext%20x='50%25'%20y='50%25'%20font-family='Playfair%20Display,%20serif'%20font-size='48'%20fill='%23f4d35e'%20text-anchor='middle'%3EDaniel%20in%20the%20Lions%27%20Den%3C/text%3E%3C/svg%3E";

    hero.style.backgroundImage = `linear-gradient(rgba(2, 6, 12, 0.05), rgba(2, 6, 12, 0.05)), url('${embedSvg}')`;

    const img = new Image();
    img.onload = () => {
        hero.style.backgroundImage = `linear-gradient(rgba(2, 6, 12, 0.15), rgba(2, 6, 12, 0.15)), url('${paintingUrl}')`;
        console.info('Hero painting loaded from Wikimedia.');
    };
    img.onerror = () => {
        hero.style.backgroundImage = `linear-gradient(rgba(2, 6, 12, 0.15), rgba(2, 6, 12, 0.15)), url('${fallbackUrl}')`;
        console.warn('Wikimedia painting load failed, used fallback unsplash.');
    };
    img.src = paintingUrl;

    loadQuestion();
});

form.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = document.getElementById('userName').value.trim();
    const contact = document.getElementById('userContact').value.trim();
    const message = document.getElementById('userMessage').value.trim();

    if (!name || !contact || !message) {
        alert('Please complete all fields before sending.');
        return;
    }

    const btn = form.querySelector('button');
    const originalText = btn.textContent;
    btn.textContent = '✓ Message Sent!';
    btn.style.opacity = '0.8';
    
    setTimeout(() => {
        alert(`Thanks ${name}! Your message has been sent. We will get back to you at ${contact} soon.`);
        form.reset();
        btn.textContent = originalText;
        btn.style.opacity = '1';
    }, 800);
});

renderGallery();

// Staggered reveal animation for gallery items
const revealElements = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, index * 50);
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.15 });

revealElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeModal();
});

// ===== AMAZING SPECIAL EFFECTS =====

// Mouse Follow Effect
document.addEventListener('mousemove', (e) => {
    const cursor = document.createElement('div');
    cursor.className = 'cursor-glow';
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';

    document.body.appendChild(cursor);

    setTimeout(() => {
        cursor.remove();
    }, 100);
});

// Scroll-based Parallax Effect
let lastScrollY = window.scrollY;
window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY;
    const scrollDirection = currentScrollY > lastScrollY ? 'down' : 'up';

    // Parallax effect for hero background
    const hero = document.querySelector('.hero');
    if (hero) {
        const parallaxOffset = currentScrollY * 0.5;
        hero.style.backgroundPosition = `center ${-parallaxOffset}px`;
    }

    // Dynamic background intensity
    const body = document.body;
    const intensity = Math.min(currentScrollY / 1000, 0.3);
    body.style.setProperty('--scroll-intensity', intensity);

    lastScrollY = currentScrollY;
});

// Enhanced Reveal Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            const delay = index * 100;
            setTimeout(() => {
                entry.target.classList.add('reveal-active');
            }, delay);
        }
    });
}, observerOptions);

// Observe all reveal elements
document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
    revealObserver.observe(el);
});

// Click Ripple Effect
document.addEventListener('click', (e) => {
    const ripple = document.createElement('div');
    ripple.className = 'ripple-effect';
    ripple.style.left = e.clientX + 'px';
    ripple.style.top = e.clientY + 'px';

    document.body.appendChild(ripple);

    setTimeout(() => {
        ripple.remove();
    }, 600);
});

// Dynamic Color Theme based on Time
function updateTheme() {
    const hour = new Date().getHours();
    const body = document.body;

    if (hour >= 6 && hour < 12) {
        // Morning - warm tones
        body.style.setProperty('--accent', '#f4d35e');
        body.style.setProperty('--accent-2', '#ee964b');
    } else if (hour >= 12 && hour < 18) {
        // Afternoon - bright tones
        body.style.setProperty('--accent', '#6dd4d4');
        body.style.setProperty('--accent-2', '#4ecdc4');
    } else {
        // Evening/Night - cool tones
        body.style.setProperty('--accent', '#e76f51');
        body.style.setProperty('--accent-2', '#f4d35e');
    }
}

// Update theme every hour
updateTheme();
setInterval(updateTheme, 3600000);

// Typing Effect for Hero Text
function typeWriter(element, text, speed = 50) {
    let i = 0;
    element.textContent = '';

    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }

    type();
}

// Apply typing effect to hero title
const heroTitle = document.querySelector('.hero-content h1');
if (heroTitle) {
    const originalText = heroTitle.textContent;
    heroTitle.textContent = '';
    setTimeout(() => {
        typeWriter(heroTitle, originalText, 80);
    }, 500);
}

// Magnetic Buttons
document.querySelectorAll('.btn, .btn-contact').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        btn.style.transform = `translate(${x * 0.1}px, ${y * 0.1}px)`;
    });

    btn.addEventListener('mouseleave', () => {
        btn.style.transform = 'translate(0, 0)';
    });
});

// Particle System
class ParticleSystem {
    constructor() {
        this.canvas = document.createElement('canvas');
        this.canvas.id = 'particle-canvas';
        this.canvas.style.position = 'fixed';
        this.canvas.style.top = '0';
        this.canvas.style.left = '0';
        this.canvas.style.width = '100%';
        this.canvas.style.height = '100%';
        this.canvas.style.pointerEvents = 'none';
        this.canvas.style.zIndex = '0';

        document.body.appendChild(this.canvas);

        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.resize();

        window.addEventListener('resize', () => this.resize());
        this.animate();
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    createParticle(x, y) {
        this.particles.push({
            x, y,
            vx: (Math.random() - 0.5) * 2,
            vy: (Math.random() - 0.5) * 2,
            life: 100,
            color: `hsl(${Math.random() * 60 + 200}, 70%, 60%)`
        });
    }

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        this.particles = this.particles.filter(particle => {
            particle.x += particle.vx;
            particle.y += particle.vy;
            particle.life--;

            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, particle.life / 20, 0, Math.PI * 2);
            this.ctx.fillStyle = particle.color;
            this.ctx.globalAlpha = particle.life / 100;
            this.ctx.fill();

            return particle.life > 0;
        });

        requestAnimationFrame(() => this.animate());
    }
}

// Initialize particle system
const particleSystem = new ParticleSystem();

// Create particles on mouse move
document.addEventListener('mousemove', (e) => {
    if (Math.random() < 0.1) { // 10% chance
        particleSystem.createParticle(e.clientX, e.clientY);
    }
});

// Add CSS for effects
const style = document.createElement('style');
style.textContent = `
.cursor-glow {
    position: fixed;
    width: 20px;
    height: 20px;
    background: radial-gradient(circle, rgba(106, 212, 212, 0.3) 0%, transparent 70%);
    border-radius: 50%;
    pointer-events: none;
    z-index: 9999;
    animation: cursorFade 0.1s ease-out;
}

@keyframes cursorFade {
    to { opacity: 0; transform: scale(2); }
}

.ripple-effect {
    position: fixed;
    width: 20px;
    height: 20px;
    background: radial-gradient(circle, rgba(244, 211, 94, 0.4) 0%, transparent 70%);
    border-radius: 50%;
    pointer-events: none;
    z-index: 9998;
    animation: rippleExpand 0.6s ease-out;
}

@keyframes rippleExpand {
    to {
        transform: scale(10);
        opacity: 0;
    }
}
`;
document.head.appendChild(style);

// Performance optimization - throttle scroll events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Apply throttling to scroll events
window.addEventListener('scroll', throttle(() => {
    // Scroll-based effects here
}, 16)); // ~60fps