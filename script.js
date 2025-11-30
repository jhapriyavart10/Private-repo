// Check for saved progress and resume
window.addEventListener('DOMContentLoaded', () => {
    const savedPage = localStorage.getItem('riddhi-progress');
    const currentPage = window.location.pathname.split('/').pop();
    
    // Resume music state
    const musicPlaying = localStorage.getItem('riddhi-music') === 'true';
    const bgMusic = document.getElementById('bg-music');
    const musicIcon = document.getElementById('music-icon');
    
    if (musicPlaying && bgMusic) {
        bgMusic.play().catch(() => {});
        if (musicIcon) musicIcon.textContent = '🔊';
    }
    
    // Create floating hearts
    createFloatingHearts();
});

// Navigate to next page with fade effect
function nextPage(url) {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        const currentPage = url.split('.')[0];
        localStorage.setItem('riddhi-progress', currentPage);
        window.location.href = url;
    }, 500);
}

// Toggle background music
function toggleMusic() {
    const bgMusic = document.getElementById('bg-music');
    const musicIcon = document.getElementById('music-icon');
    
    if (bgMusic.paused) {
        bgMusic.play();
        musicIcon.textContent = '🔊';
        localStorage.setItem('riddhi-music', 'true');
    } else {
        bgMusic.pause();
        musicIcon.textContent = '🔇';
        localStorage.setItem('riddhi-music', 'false');
    }
}

// Create floating hearts background
function createFloatingHearts() {
    const container = document.getElementById('hearts-container');
    if (!container) return;
    
    const heartCount = 15;
    const hearts = ['❤️', '💕', '💖', '💗', '💓'];
    
    for (let i = 0; i < heartCount; i++) {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDelay = Math.random() * 10 + 's';
        heart.style.animationDuration = (Math.random() * 10 + 10) + 's';
        container.appendChild(heart);
    }
}

// Create confetti effect
function createConfetti() {
    const container = document.getElementById('confetti-container');
    if (!container) return;
    
    const colors = ['#ec4899', '#d946ef', '#f472b6', '#e879f9', '#fbbf24'];
    
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.top = '-10px';
            confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.animationDelay = Math.random() + 's';
            confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
            container.appendChild(confetti);
            
            setTimeout(() => confetti.remove(), 3000);
        }, i * 50);
    }
}

// Create floating hearts for finale
function createFloatingHearts() {
    const container = document.getElementById('floating-hearts');
    if (!container) return;
    
    setInterval(() => {
        const heart = document.createElement('div');
        heart.className = 'finale-floating-heart';
        heart.textContent = '❤️';
        heart.style.left = Math.random() * 100 + '%';
        heart.style.bottom = '0';
        container.appendChild(heart);
        
        setTimeout(() => heart.remove(), 4000);
    }, 300);
}

// Smooth page transitions
document.addEventListener('DOMContentLoaded', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.8s ease';
        document.body.style.opacity = '1';
    }, 10);
});
