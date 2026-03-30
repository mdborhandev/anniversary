// ========================================
// Happy 1st Anniversary - JavaScript
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all features
    initFloatingHearts();
    initMusicControl();
    initSmoothScrolling();
    initScrollAnimations();
    initImageGallery();
    initTypingAnimation();
    initLightbox();
});

// ========================================
// Floating Hearts Animation
// ========================================
function initFloatingHearts() {
    const container = document.getElementById('floatingHearts');
    const hearts = ['❤️', '💕', '💖', '💗', '💓', '💞', '💘', '🤍', '✨', '💫'];
    
    function createHeart() {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDuration = (Math.random() * 10 + 10) + 's';
        heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
        heart.style.animationDelay = Math.random() * 5 + 's';
        
        container.appendChild(heart);
        
        setTimeout(() => {
            heart.remove();
        }, 25000);
    }
    
    for (let i = 0; i < 15; i++) {
        setTimeout(createHeart, i * 500);
    }
    
    setInterval(createHeart, 2000);
}

// ========================================
// Music Control
// ========================================
function initMusicControl() {
    const musicBtn = document.getElementById('musicBtn');
    const bgMusic = document.getElementById('bgMusic');
    const musicText = musicBtn.querySelector('.music-text');
    let isPlaying = false;
    
    musicBtn.addEventListener('click', function() {
        if (isPlaying) {
            bgMusic.pause();
            musicBtn.classList.remove('playing');
            musicText.textContent = 'Play Music';
            musicBtn.querySelector('.music-icon').textContent = '🎵';
        } else {
            bgMusic.play().catch(e => {
                console.log('Audio playback failed:', e);
                alert('Please make sure the music file exists!');
            });
            musicBtn.classList.add('playing');
            musicText.textContent = 'Pause Music';
            musicBtn.querySelector('.music-icon').textContent = '⏸️';
        }
        isPlaying = !isPlaying;
    });
}

// ========================================
// Smooth Scrolling
// ========================================
function initSmoothScrolling() {
    const exploreBtn = document.getElementById('exploreBtn');
    const timelineSection = document.getElementById('timeline');
    
    exploreBtn.addEventListener('click', function() {
        timelineSection.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
    });
}

// ========================================
// Scroll Animations
// ========================================
function initScrollAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.timeline-item').forEach(item => {
        observer.observe(item);
    });
    
    document.querySelectorAll('.timeline-section, .memory-section, .love-message-section').forEach(section => {
        section.classList.add('fade-in-section');
        observer.observe(section);
    });
}

// ========================================
// Image Gallery - Carousel
// ========================================
function initImageGallery() {
    const galleryGrid = document.getElementById('galleryGrid');
    const sliderControls = document.getElementById('sliderControls');
    const sliderDots = document.getElementById('sliderDots');
    
    const knownImages = [
        'img/1000452392.jpg.jpeg',
        'img/1000452429.jpg.jpeg',
        'img/1000452452.jpg.jpeg',
        'img/1000452501.jpg.jpeg',
        'img/IMG_20260206_181922.jpg',
        'img/IMG_20260319_213649.jpg',
        'img/IMG_20260325_142024.jpg',
        'img/IMG_20260325_150439.jpg',
        'img/IMG_20260325_154552.jpg',
        'img/IMG_20260325_170844.jpg'
    ];
    
    let loadedImages = [];
    let currentIndex = 0;
    let autoPlayInterval;
    
    function tryLoadImage(src) {
        return new Promise((resolve) => {
            const img = new Image();
            img.onload = () => resolve({ success: true, src });
            img.onerror = () => resolve({ success: false, src });
            img.src = src;
        });
    }
    
    async function loadGallery() {
        galleryGrid.innerHTML = '<div class="loading-placeholder"><div class="loading-heart">❤️</div><p>Loading our memories...</p></div>';
        
        for (const imgPath of knownImages) {
            const result = await tryLoadImage(imgPath);
            if (result.success) {
                loadedImages.push(result.src);
            }
        }
        
        if (loadedImages.length > 0) {
            renderCarousel(loadedImages);
            sliderControls.style.display = 'flex';
        } else {
            showPlaceholderMessage();
        }
    }
    
    function renderCarousel(images) {
        galleryGrid.innerHTML = '';
        galleryGrid.className = 'carousel-wrapper';
        
        const carouselContainer = document.createElement('div');
        carouselContainer.className = 'carousel-container';
        
        const carouselTrack = document.createElement('div');
        carouselTrack.className = 'carousel-track';
        carouselTrack.id = 'carouselTrack';
        
        images.forEach((src, index) => {
            const slide = document.createElement('div');
            slide.className = 'carousel-slide' + (index === 0 ? ' active' : '');
            slide.innerHTML = `
                <div class="carousel-image-wrapper">
                    <img src="${src}" alt="Memory ${index + 1}">
                    <div class="carousel-overlay">
                        <span>❤️</span>
                    </div>
                </div>
                <div class="slide-counter">${index + 1} / ${images.length}</div>
            `;
            
            slide.addEventListener('click', (e) => {
                if (!e.target.closest('.carousel-nav-btn')) {
                    openLightbox(src, index);
                }
            });
            
            carouselTrack.appendChild(slide);
        });
        
        carouselContainer.appendChild(carouselTrack);
        galleryGrid.appendChild(carouselContainer);
        
        sliderDots.innerHTML = '';
        images.forEach((_, index) => {
            const dot = document.createElement('div');
            dot.className = 'slider-dot' + (index === 0 ? ' active' : '');
            dot.addEventListener('click', () => goToSlide(index));
            sliderDots.appendChild(dot);
        });
        
        initCarousel(images);
    }
    
    function initCarousel(images) {
        const track = document.getElementById('carouselTrack');
        const slides = track.querySelectorAll('.carousel-slide');
        
        window.goToSlide = function(index) {
            currentIndex = index;
            
            slides.forEach((slide, i) => {
                slide.classList.toggle('active', i === index);
            });
            
            document.querySelectorAll('.slider-dot').forEach((dot, i) => {
                dot.classList.toggle('active', i === index);
            });
            
            resetAutoPlay();
        };
        
        function nextSlide() {
            currentIndex = (currentIndex + 1) % images.length;
            goToSlide(currentIndex);
        }
        
        function prevSlide() {
            currentIndex = (currentIndex - 1 + images.length) % images.length;
            goToSlide(currentIndex);
        }
        
        function startAutoPlay() {
            autoPlayInterval = setInterval(nextSlide, 4000);
        }
        
        function resetAutoPlay() {
            clearInterval(autoPlayInterval);
            startAutoPlay();
        }
        
        document.getElementById('prevBtn').addEventListener('click', (e) => {
            e.stopPropagation();
            prevSlide();
        });
        
        document.getElementById('nextBtn').addEventListener('click', (e) => {
            e.stopPropagation();
            nextSlide();
        });
        
        let touchStartX = 0;
        let touchEndX = 0;
        
        track.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });
        
        track.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
        }, { passive: true });
        
        function handleSwipe() {
            if (touchStartX - touchEndX > 50) {
                nextSlide();
            } else if (touchEndX - touchStartX > 50) {
                prevSlide();
            }
        }
        
        galleryGrid.addEventListener('mouseenter', () => {
            clearInterval(autoPlayInterval);
        });
        
        galleryGrid.addEventListener('mouseleave', () => {
            startAutoPlay();
        });
        
        startAutoPlay();
    }
    
    function showPlaceholderMessage() {
        galleryGrid.innerHTML = `
            <div class="loading-placeholder" style="grid-column: 1 / -1;">
                <div class="loading-heart" style="font-size: 5rem;">📷</div>
                <h3 style="color: var(--deep-pink); margin: 20px 0 10px;">Add Your Photos!</h3>
                <p style="color: var(--text-light); max-width: 500px; margin: 0 auto; line-height: 1.8;">
                    Place your anniversary photos in the <strong>./img/</strong> folder.
                </p>
            </div>
        `;
        sliderControls.style.display = 'none';
    }
    
    loadGallery();
}

// ========================================
// Lightbox
// ========================================
let currentLightboxIndex = 0;
let lightboxImages = [];

function initLightbox() {
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.id = 'lightbox';
    lightbox.innerHTML = `
        <span class="lightbox-close">&times;</span>
        <img src="" alt="Full size memory">
    `;
    document.body.appendChild(lightbox);
    
    const closeBtn = lightbox.querySelector('.lightbox-close');
    const lightboxImg = lightbox.querySelector('img');
    
    closeBtn.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });
    
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        
        if (e.key === 'Escape') {
            closeLightbox();
        } else if (e.key === 'ArrowLeft' && lightboxImages.length > 0) {
            showLightboxImage((currentLightboxIndex - 1 + lightboxImages.length) % lightboxImages.length);
        } else if (e.key === 'ArrowRight' && lightboxImages.length > 0) {
            showLightboxImage((currentLightboxIndex + 1) % lightboxImages.length);
        }
    });
}

function openLightbox(src, index) {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = lightbox.querySelector('img');
    
    const galleryItems = document.querySelectorAll('.carousel-slide img');
    lightboxImages = Array.from(galleryItems).map(img => img.src);
    currentLightboxIndex = index;
    
    lightboxImg.src = src;
    lightbox.classList.add('active');
}

function showLightboxImage(index) {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = lightbox.querySelector('img');
    currentLightboxIndex = index;
    lightboxImg.src = lightboxImages[index];
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.classList.remove('active');
}

// ========================================
// Typing Animation for Love Message
// ========================================
function initTypingAnimation() {
    const typingText = document.getElementById('typingText');
    const cursor = document.querySelector('.cursor');
    
    const message = `In your eyes, I found my home.\nIn your heart, I found my love.\nIn your soul, I found my peace.\nHere's to forever, my darling Fahu. 🤍`;
    
    let index = 0;
    let isDeleting = false;
    let isPaused = false;
    
    function type() {
        if (isPaused) {
            setTimeout(type, 100);
            return;
        }
        
        if (!isDeleting) {
            if (index < message.length) {
                const char = message.charAt(index);
                typingText.textContent += char;
                index++;
                
                if (char === '\n') {
                    isPaused = true;
                    setTimeout(() => {
                        isPaused = false;
                        typingText.textContent = typingText.textContent.slice(0, -1);
                        type();
                    }, 500);
                    return;
                }
                
                const speed = Math.random() * 50 + 50;
                setTimeout(type, speed);
            } else {
                setTimeout(() => {
                    isDeleting = true;
                    type();
                }, 3000);
            }
        } else {
            if (index > 0) {
                typingText.textContent = message.substring(0, index - 1);
                index--;
                setTimeout(type, 30);
            } else {
                isDeleting = false;
                setTimeout(type, 500);
            }
        }
    }
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && index === 0) {
                setTimeout(type, 1000);
            }
        });
    }, { threshold: 0.5 });
    
    observer.observe(document.getElementById('loveMessage'));
}

// ========================================
// Parallax Effect
// ========================================
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const hero = document.getElementById('hero');
    if (hero) {
        hero.style.backgroundPositionY = scrolled * 0.5 + 'px';
    }
});

// Console Easter Egg
console.log('%c❤ Happy 1st Anniversary Borhan & Fahu! ❤', 'font-size: 20px; color: #ff6b9d; font-weight: bold;');
console.log('%cMade with love by Borhan for Fahu 🤍', 'font-size: 14px; color: #ffb6c1;');
