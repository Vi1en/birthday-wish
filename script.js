// Typing Animation
const typingText = `My Dearest Love,

On this special day, I want you to know how incredibly grateful I am to have you in my life. Every moment with you feels like a gift, and today, on your birthday, I want to celebrate not just another year, but every single day we've shared together.

You bring so much joy, laughter, and love into my world. Your smile lights up my darkest days, and your presence makes everything better. I am so proud to be your wife, your partner, and your forever person.

Here's to you, my amazing husband. May this year bring you endless happiness, incredible adventures, and all the love your heart can hold. I'll be right here, cheering you on every step of the way.

With all my love, today and always,
Your Jeshmean ❤️`;

let typingIndex = 0;
const typingSpeed = 30; // milliseconds per character

function typeText() {
    const typingElement = document.getElementById('typing-text');
    if (typingIndex < typingText.length) {
        typingElement.textContent = typingText.substring(0, typingIndex + 1);
        typingIndex++;
        setTimeout(typeText, typingSpeed);
    } else {
        // Remove cursor after typing is complete
        typingElement.innerHTML = typingText;
    }
}

// Start typing animation when message section is in view
const observerOptions = {
    threshold: 0.3,
    rootMargin: '0px'
};

const messageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && typingIndex === 0) {
            typeText();
            messageObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

// Confetti Animation
function createConfetti() {
    const confettiContainer = document.querySelector('.confetti-container');
    const colors = ['#ff6b9d', '#ffd700', '#ffb84d', '#c8a8e9', '#a8d5e2', '#ffb3d1'];
    
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'absolute';
        confetti.style.width = Math.random() * 10 + 5 + 'px';
        confetti.style.height = confetti.style.width;
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.top = '-10px';
        confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
        confetti.style.opacity = Math.random() * 0.5 + 0.5;
        confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
        
        const animationDuration = Math.random() * 3 + 2;
        const animationDelay = Math.random() * 2;
        confetti.style.animation = `confettiFall ${animationDuration}s ${animationDelay}s linear forwards`;
        
        confettiContainer.appendChild(confetti);
        
        setTimeout(() => {
            confetti.remove();
        }, (animationDuration + animationDelay) * 1000);
    }
}

// Add confetti animation CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes confettiFall {
        to {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Create confetti on page load
window.addEventListener('load', () => {
    setTimeout(createConfetti, 500);
});

// Canvas Confetti for Surprise Button
const canvas = document.getElementById('confetti-canvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let confettiParticles = [];

class ConfettiParticle {
    constructor() {
        this.reset();
        this.y = Math.random() * canvas.height;
    }
    
    reset() {
        this.x = Math.random() * canvas.width;
        this.y = -10;
        this.size = Math.random() * 5 + 3;
        this.speedX = (Math.random() - 0.5) * 2;
        this.speedY = Math.random() * 3 + 2;
        this.color = ['#ff6b9d', '#ffd700', '#ffb84d', '#c8a8e9', '#a8d5e2', '#ffb3d1'][Math.floor(Math.random() * 6)];
        this.rotation = Math.random() * 360;
        this.rotationSpeed = (Math.random() - 0.5) * 10;
    }
    
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.rotation += this.rotationSpeed;
        
        if (this.y > canvas.height) {
            this.reset();
        }
    }
    
    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation * Math.PI / 180);
        ctx.fillStyle = this.color;
        ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
        ctx.restore();
    }
}

function createCanvasConfetti() {
    for (let i = 0; i < 200; i++) {
        confettiParticles.push(new ConfettiParticle());
    }
}

function animateConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    confettiParticles.forEach(particle => {
        particle.update();
        particle.draw();
    });
    
    if (confettiParticles.length > 0) {
        requestAnimationFrame(animateConfetti);
    }
}

// Surprise Button Messages
const surpriseMessages = [
    "You are my sunshine, my only sunshine! ☀️",
    "Every day with you is a celebration! 🎉",
    "You make my heart skip a beat! 💓",
    "I love you more than words can express! 💕",
    "You're my favorite person in the whole world! 🌍",
    "Thank you for being you! ✨",
    "Here's to many more adventures together! 🚀",
    "You deserve all the happiness in the world! 🌟",
    "I'm so lucky to call you mine! 💖",
    "Happy Birthday, my amazing husband! 🎂"
];

let messageIndex = 0;

document.getElementById('surprise-btn').addEventListener('click', function() {
    const messagesContainer = document.getElementById('surprise-messages');
    const button = this;
    
    // Disable button temporarily
    button.disabled = true;
    button.style.opacity = '0.6';
    
    // Create confetti
    createCanvasConfetti();
    animateConfetti();
    
    // Show messages one by one
    messagesContainer.innerHTML = '';
    let currentMessageIndex = 0;
    
    const showNextMessage = () => {
        if (currentMessageIndex < 3) {
            const messageDiv = document.createElement('div');
            messageDiv.className = 'surprise-message';
            messageDiv.textContent = surpriseMessages[messageIndex % surpriseMessages.length];
            messagesContainer.appendChild(messageDiv);
            
            messageIndex++;
            currentMessageIndex++;
            
            setTimeout(showNextMessage, 800);
        } else {
            // Re-enable button after a delay
            setTimeout(() => {
                button.disabled = false;
                button.style.opacity = '1';
            }, 2000);
            
            // Clear confetti after animation
            setTimeout(() => {
                confettiParticles = [];
                ctx.clearRect(0, 0, canvas.width, canvas.height);
            }, 5000);
        }
    };
    
    showNextMessage();
});

// Music Toggle
const musicToggle = document.getElementById('music-toggle');
const backgroundMusic = document.getElementById('background-music');
let isPlaying = false;
let autoplayAttempted = false;

// Function to play music
function playMusic() {
    if (backgroundMusic && !isPlaying) {
        backgroundMusic.play().then(() => {
            isPlaying = true;
            if (musicToggle) {
                musicToggle.querySelector('.music-text').textContent = 'Pause Music';
            }
        }).catch(err => {
            console.log('Audio play failed:', err);
            isPlaying = false;
            if (musicToggle) {
                musicToggle.querySelector('.music-text').textContent = 'Play Music';
            }
        });
    }
}

// Function to pause music
function pauseMusic() {
    if (backgroundMusic && isPlaying) {
        backgroundMusic.pause();
        isPlaying = false;
        if (musicToggle) {
            musicToggle.querySelector('.music-text').textContent = 'Play Music';
        }
    }
}

// Try to autoplay music when page loads
function attemptAutoplay() {
    if (!autoplayAttempted && backgroundMusic) {
        autoplayAttempted = true;
        // Set volume to a comfortable level
        backgroundMusic.volume = 0.5;
        playMusic();
    }
}

// Music toggle button click handler
if (musicToggle) {
    musicToggle.addEventListener('click', function() {
        if (isPlaying) {
            pauseMusic();
        } else {
            playMusic();
        }
    });
}

// Handle audio errors gracefully
if (backgroundMusic) {
    backgroundMusic.addEventListener('error', function() {
        console.log('Audio error occurred');
        if (musicToggle) {
            musicToggle.style.opacity = '0.5';
            musicToggle.style.cursor = 'not-allowed';
        }
    });
    
    // Update button text when music ends (shouldn't happen with loop, but just in case)
    backgroundMusic.addEventListener('ended', function() {
        isPlaying = false;
        if (musicToggle) {
            musicToggle.querySelector('.music-text').textContent = 'Play Music';
        }
    });
}

// Try autoplay on page load
window.addEventListener('load', () => {
    setTimeout(attemptAutoplay, 500);
});

// Also try autoplay after first user interaction (in case browser blocks initial autoplay)
let firstInteraction = true;
['click', 'touchstart', 'keydown'].forEach(eventType => {
    document.addEventListener(eventType, () => {
        if (firstInteraction && !isPlaying) {
            firstInteraction = false;
            setTimeout(attemptAutoplay, 100);
        }
    }, { once: true });
});

// Gift Unwrapping Functionality
function createMiniConfetti(element) {
    const colors = ['#ff6b9d', '#ffd700', '#ffb84d', '#c8a8e9'];
    for (let i = 0; i < 20; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'absolute';
        confetti.style.width = '6px';
        confetti.style.height = '6px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.left = '50%';
        confetti.style.top = '50%';
        confetti.style.borderRadius = '50%';
        confetti.style.pointerEvents = 'none';
        confetti.style.zIndex = '1000';
        
        const angle = (Math.PI * 2 * i) / 20;
        const velocity = Math.random() * 100 + 50;
        const x = Math.cos(angle) * velocity;
        const y = Math.sin(angle) * velocity;
        
        element.appendChild(confetti);
        
        confetti.animate([
            { transform: 'translate(0, 0) scale(1)', opacity: 1 },
            { transform: `translate(${x}px, ${y}px) scale(0)`, opacity: 0 }
        ], {
            duration: 800,
            easing: 'ease-out'
        }).onfinish = () => confetti.remove();
    }
}

document.querySelectorAll('.gallery-item.gift-wrapped').forEach(item => {
    item.addEventListener('click', function(e) {
        // Only unwrap if not already opened
        if (!this.classList.contains('opened')) {
            // Add opened class to trigger animation
            this.classList.add('opened');
            
            // Create mini confetti effect
            createMiniConfetti(this);
            
            // Play a subtle sound effect (optional - using a simple beep via Web Audio API)
            try {
                const audioContext = new (window.AudioContext || window.webkitAudioContext)();
                const oscillator = audioContext.createOscillator();
                const gainNode = audioContext.createGain();
                
                oscillator.connect(gainNode);
                gainNode.connect(audioContext.destination);
                
                oscillator.frequency.value = 800;
                oscillator.type = 'sine';
                
                gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
                
                oscillator.start(audioContext.currentTime);
                oscillator.stop(audioContext.currentTime + 0.3);
            } catch (err) {
                // Silently fail if Web Audio API is not available
            }
            
            // Prevent further clicks
            e.stopPropagation();
        }
    });
    
    // Remove hover effect for opened gifts
    item.addEventListener('transitionend', function() {
        if (this.classList.contains('opened')) {
            this.style.cursor = 'default';
        }
    });
});

// Parallax Effect on Scroll
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Resize canvas on window resize
window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    // Observe message section for typing animation
    const messageSection = document.getElementById('message');
    if (messageSection) {
        messageObserver.observe(messageSection);
    }
    
    // Add floating hearts dynamically
    const floatingHeartsContainer = document.querySelector('.floating-hearts');
    const heartEmojis = ['💕', '💖', '💗', '💝', '💞', '💓', '❤️', '💜'];
    
    for (let i = 0; i < 8; i++) {
        const heart = document.createElement('div');
        heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
        heart.style.position = 'absolute';
        heart.style.fontSize = Math.random() * 15 + 15 + 'px';
        heart.style.left = Math.random() * 100 + '%';
        heart.style.top = Math.random() * 100 + '%';
        heart.style.opacity = Math.random() * 0.3 + 0.2;
        heart.style.animation = `float ${Math.random() * 10 + 10}s infinite ease-in-out`;
        heart.style.animationDelay = Math.random() * 5 + 's';
        floatingHeartsContainer.appendChild(heart);
    }
});
