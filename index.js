// ===== MOBILE MENU =====
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const body = document.body;
const whatsappFloat = document.querySelector('.whatsapp-float');

if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
        body.classList.toggle('menu-open');
        hamburger.classList.toggle('active');
        if (mobileMenu.classList.contains('active')) {
            if (whatsappFloat) whatsappFloat.style.display = 'none';
        } else {
            if (whatsappFloat) whatsappFloat.style.display = 'flex';
        }
    });

    document.querySelectorAll('.mobile-link').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            body.classList.remove('menu-open');
            hamburger.classList.remove('active');
            if (whatsappFloat) whatsappFloat.style.display = 'flex';
        });
    });

    document.addEventListener('click', (e) => {
        if (!mobileMenu.contains(e.target) && !hamburger.contains(e.target) && mobileMenu.classList.contains('active')) {
            mobileMenu.classList.remove('active');
            body.classList.remove('menu-open');
            hamburger.classList.remove('active');
            if (whatsappFloat) whatsappFloat.style.display = 'flex';
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && mobileMenu.classList.contains('active')) {
            mobileMenu.classList.remove('active');
            body.classList.remove('menu-open');
            hamburger.classList.remove('active');
            if (whatsappFloat) whatsappFloat.style.display = 'flex';
        }
    });
}

document.getElementById('currentYear').textContent = new Date().getFullYear();

// ===== HERO SLIDER =====
const heroSlides = document.querySelectorAll('.slide');
const heroPrevBtn = document.querySelector('.hero-prev');
const heroNextBtn = document.querySelector('.hero-next');
const heroDots = document.querySelectorAll('.hero-dot');

if (heroSlides.length) {
    let heroCurrentSlide = 0, heroInterval = null;
    const HERO_DELAY = 5000;
    function showHeroSlide(index) {
        heroSlides.forEach((slide, i) => {
            slide.classList.toggle('active', i === index);
            slide.style.opacity = i === index ? '1' : '0';
            slide.style.zIndex = i === index ? '2' : '0';
        });
        heroDots.forEach((dot, i) => dot.classList.toggle('active', i === index));
        heroCurrentSlide = index;
    }
    function nextHeroSlide() { showHeroSlide((heroCurrentSlide + 1) % heroSlides.length); }
    function prevHeroSlide() { showHeroSlide((heroCurrentSlide - 1 + heroSlides.length) % heroSlides.length); }
    function startHeroSlider() { if (heroInterval) clearInterval(heroInterval); heroInterval = setInterval(nextHeroSlide, HERO_DELAY); }
    function stopHeroSlider() { if (heroInterval) { clearInterval(heroInterval); heroInterval = null; } }
    if (heroNextBtn) heroNextBtn.addEventListener('click', (e) => { e.preventDefault(); stopHeroSlider(); nextHeroSlide(); startHeroSlider(); });
    if (heroPrevBtn) heroPrevBtn.addEventListener('click', (e) => { e.preventDefault(); stopHeroSlider(); prevHeroSlide(); startHeroSlider(); });
    heroDots.forEach((dot, i) => dot.addEventListener('click', () => { stopHeroSlider(); showHeroSlide(i); startHeroSlider(); }));
    showHeroSlide(0);
    startHeroSlider();
    const heroSlider = document.querySelector('.hero-slider');
    if (heroSlider) { heroSlider.addEventListener('mouseenter', stopHeroSlider); heroSlider.addEventListener('mouseleave', startHeroSlider); }
}

// ===== TESTIMONIALS SLIDER =====
const testimonialsTrack = document.querySelector('.testimonials-track');
const testimonialItems = document.querySelectorAll('.testimonial-item');
const testimonialPrevBtn = document.querySelector('.slider-prev');
const testimonialNextBtn = document.querySelector('.slider-next');

if (testimonialsTrack && testimonialItems.length) {
    let testimonialCurrentIndex = 0;
    const total = testimonialItems.length;
    function updateTestimonialSlider() {
        const perView = window.innerWidth < 768 ? 1 : window.innerWidth < 1024 ? 2 : 3;
        const maxIndex = Math.max(0, total - perView);
        testimonialCurrentIndex = Math.min(testimonialCurrentIndex, maxIndex);
        testimonialsTrack.style.transform = `translateX(-${testimonialCurrentIndex * (100 / perView)}%)`;
    }
    if (testimonialNextBtn) testimonialNextBtn.addEventListener('click', () => {
        const perView = window.innerWidth < 768 ? 1 : window.innerWidth < 1024 ? 2 : 3;
        const maxIndex = Math.max(0, total - perView);
        if (testimonialCurrentIndex < maxIndex) { testimonialCurrentIndex++; updateTestimonialSlider(); }
    });
    if (testimonialPrevBtn) testimonialPrevBtn.addEventListener('click', () => {
        if (testimonialCurrentIndex > 0) { testimonialCurrentIndex--; updateTestimonialSlider(); }
    });
    window.addEventListener('resize', updateTestimonialSlider);
    updateTestimonialSlider();
}

// ===== FAQ TOGGLE =====
document.querySelectorAll('.faq-question').forEach(q => {
    q.addEventListener('click', () => {
        const parent = q.parentElement;
        const isActive = parent.classList.contains('active');
        document.querySelectorAll('.faq-item').forEach(item => item.classList.remove('active'));
        if (!isActive) parent.classList.add('active');
    });
});

// ===== POPUP MODAL =====
const popupClose = document.getElementById('popupClose');
const newsletterForm = document.getElementById('newsletterForm');
const popupOverlay = document.getElementById('popupOverlay');
let popupShown = false;
function showPopup() { if (!popupOverlay || popupShown) return; popupOverlay.classList.add('active'); document.body.classList.add('popup-open'); popupShown = true; sessionStorage.setItem('popupShown', 'true'); }
function hidePopup() { if (popupOverlay) { popupOverlay.classList.remove('active'); document.body.classList.remove('popup-open'); } }
if (popupClose) popupClose.addEventListener('click', hidePopup);
if (popupOverlay) popupOverlay.addEventListener('click', hidePopup);
if (newsletterForm) {
    newsletterForm.addEventListener('click', e => e.stopPropagation());
    newsletterForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const formData = new FormData(newsletterForm);
        const btn = newsletterForm.querySelector('button[type="submit"]');
        if (btn) { btn.disabled = true; btn.textContent = 'Subscribing...'; }
        try {
            const res = await fetch(newsletterForm.action, { method: 'POST', body: formData, headers: { 'Accept': 'application/json' } });
            if (res.ok) {
                newsletterForm.innerHTML = `<div class="success-message"><i class="fas fa-check-circle"></i><h3>Thank You for Subscribing!</h3><p>You have successfully joined our tribe.</p><p>Look out for the latest news and updates in your inbox.</p><p><strong><span class="hash-white">#</span><span class="join-green">JOIN</span><span class="the-white">THE</span><span class="tribe-green">TRIBE</span></strong></p></div>`;
                setTimeout(hidePopup, 5000);
            } else throw new Error();
        } catch (err) {
            newsletterForm.innerHTML = `<div class="success-message"><i class="fas fa-check-circle"></i><h3>Thank You!</h3><p>Your subscription has been received.</p></div>`;
            setTimeout(hidePopup, 5000);
        }
    });
}
if (!sessionStorage.getItem('popupShown')) setTimeout(showPopup, 15000);

// ===== COOKIE CONSENT =====
const cookieAcceptAll = document.getElementById('cookieAcceptAll');
const cookieCustomize = document.getElementById('cookieCustomize');
const cookieDecline = document.getElementById('cookieDecline');
const cookieSettingsClose = document.getElementById('cookieSettingsClose');
const cookieSaveSettings = document.getElementById('cookieSaveSettings');
const cookieAcceptAllSettings = document.querySelector('.cookie-accept-all-settings');
const cookieConsentOverlay = document.getElementById('cookieConsentOverlay');
const cookieSettingsModal = document.getElementById('cookieSettingsModal');
setTimeout(() => { if (!localStorage.getItem('cookiesAccepted') && cookieConsentOverlay) cookieConsentOverlay.classList.add('active'); }, 2000);
if (cookieAcceptAll) cookieAcceptAll.addEventListener('click', () => { localStorage.setItem('cookiesAccepted', 'all'); localStorage.setItem('analyticsCookies', 'true'); localStorage.setItem('marketingCookies', 'true'); if (cookieConsentOverlay) cookieConsentOverlay.classList.remove('active'); });
if (cookieCustomize) cookieCustomize.addEventListener('click', () => { if (cookieSettingsModal) cookieSettingsModal.classList.add('active'); });
if (cookieDecline) cookieDecline.addEventListener('click', () => { localStorage.setItem('cookiesAccepted', 'none'); if (cookieConsentOverlay) cookieConsentOverlay.classList.remove('active'); });
if (cookieSettingsClose) cookieSettingsClose.addEventListener('click', () => { if (cookieSettingsModal) cookieSettingsModal.classList.remove('active'); });
if (cookieSaveSettings) cookieSaveSettings.addEventListener('click', () => {
    const analytics = document.getElementById('analyticsCookies')?.checked ?? true;
    const marketing = document.getElementById('marketingCookies')?.checked ?? true;
    localStorage.setItem('cookiesAccepted', 'custom');
    localStorage.setItem('analyticsCookies', analytics);
    localStorage.setItem('marketingCookies', marketing);
    if (cookieSettingsModal) cookieSettingsModal.classList.remove('active');
    if (cookieConsentOverlay) cookieConsentOverlay.classList.remove('active');
});
if (cookieAcceptAllSettings) cookieAcceptAllSettings.addEventListener('click', () => {
    localStorage.setItem('cookiesAccepted', 'all');
    localStorage.setItem('analyticsCookies', 'true');
    localStorage.setItem('marketingCookies', 'true');
    if (cookieSettingsModal) cookieSettingsModal.classList.remove('active');
    if (cookieConsentOverlay) cookieConsentOverlay.classList.remove('active');
});

// ===== SCROLL ANIMATIONS =====
const floatElements = document.querySelectorAll('.float-up');
function checkFloatUp() {
    floatElements.forEach(el => {
        if (el.getBoundingClientRect().top < window.innerHeight - 100) {
            el.classList.add('visible');
        }
    });
}
window.addEventListener('scroll', checkFloatUp);
window.addEventListener('load', checkFloatUp);

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href === '#' || href === '#home') return;
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
            const headerHeight = document.querySelector('.header')?.offsetHeight || 0;
            window.scrollTo({ top: target.getBoundingClientRect().top + window.pageYOffset - headerHeight, behavior: 'smooth' });
        }
    });
});

// ===== IMAGE LAZY LOADING =====
if ('IntersectionObserver' in window) {
    const lazyImages = document.querySelectorAll('img[loading="lazy"]');
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => { if (entry.isIntersecting) { entry.target.src = entry.target.dataset.src || entry.target.src; observer.unobserve(entry.target); } });
    });
    lazyImages.forEach(img => observer.observe(img));
}

// ===== WHATSAPP BUTTON ANIMATIONS =====
if (whatsappFloat) {
    setInterval(() => {
        whatsappFloat.style.animation = 'floatWhatsApp 3s ease-in-out infinite, pulseWhatsApp 2s infinite';
        setTimeout(() => { whatsappFloat.style.animation = 'floatWhatsApp 3s ease-in-out infinite'; }, 2000);
    }, 8000);
}

// ===== SERVICE CARDS HOVER =====
if (window.innerWidth > 768) {
    document.querySelectorAll('.detailed-service-card').forEach(card => {
        card.addEventListener('mouseenter', () => { card.style.transform = 'translateY(-10px)'; card.style.boxShadow = '0 20px 40px rgba(161, 203, 56, 0.2)'; });
        card.addEventListener('mouseleave', () => { card.style.transform = 'translateY(-5px)'; card.style.boxShadow = '0 10px 25px rgba(161, 203, 56, 0.2)'; });
    });
}

// ===== LEADERBOARD & SNAKE GAME (UPDATED FOR FORMIZEE) =====
const LEADERBOARD_KEY = 'mambaSnakeLeaderboard';
const MAX_ENTRIES = 10;

// Formizee endpoint
const FORM_ENDPOINT = 'https://api.formizee.com/v1/f/enp_3NtcVMMF45eL2BnQVQkV1FYs7Dbz';

// ===== LEADERBOARD FUNCTIONS =====
function loadLeaderboard() {
    const stored = localStorage.getItem(LEADERBOARD_KEY);
    return stored ? JSON.parse(stored) : [];
}

function saveLeaderboard(leaderboard) {
    localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(leaderboard));
}

/**
 * Send player data to Formizee.
 * @param {string} playerId   Unique identifier (name + timestamp)
 * @param {string} name       Player's name
 * @param {string} phone      Player's phone number
 * @param {number} score      New high score
 */
async function sendToFormizee(playerId, name, phone, score) {
    try {
        const formData = new FormData();
        formData.append('playerId', playerId);
        formData.append('name', name);
        formData.append('phone', phone);
        formData.append('score', score);
        formData.append('timestamp', new Date().toISOString());

        const response = await fetch(FORM_ENDPOINT, {
            method: 'POST',
            body: formData,
            headers: { 'Accept': 'application/json' }
        });

        if (response.ok) {
            console.log('Score submitted to Formizee');
        } else {
            console.warn('Formizee submission failed:', response.status);
        }
    } catch (err) {
        console.error('Error submitting to Formizee:', err);
    }
}

/**
 * Update or add a player's high score. 
 * Returns true if the score was a new high (and submitted), false otherwise.
 */
function addOrUpdateScore(name, phone, score) {
    if (!name || !phone || score <= 0) return false;

    const phoneRegex = /^[\d\s\+\-\(\)]{10,20}$/;
    if (!phoneRegex.test(phone)) {
        alert("Please enter a valid phone number.");
        return false;
    }

    let leaderboard = loadLeaderboard();
    let existingIndex = -1;

    // Find existing entry for this player (name + phone)
    for (let i = 0; i < leaderboard.length; i++) {
        const entry = leaderboard[i];
        if (entry.name === name.trim() && entry.phone === phone.trim()) {
            existingIndex = i;
            break;
        }
    }

    let isNewHighScore = false;
    let playerId = null;

    if (existingIndex !== -1) {
        // Existing player – check score
        if (score > leaderboard[existingIndex].score) {
            leaderboard[existingIndex].score = score;
            playerId = leaderboard[existingIndex].playerId; // reuse existing ID
            isNewHighScore = true;
        }
    } else {
        // New player – generate unique ID (name + timestamp)
        playerId = `${name.trim()}_${Date.now()}`;
        leaderboard.push({
            playerId: playerId,
            name: name.trim(),
            phone: phone.trim(),
            score: score
        });
        isNewHighScore = true;
    }

    if (isNewHighScore) {
        // Sort and keep top entries
        leaderboard.sort((a, b) => b.score - a.score);
        if (leaderboard.length > MAX_ENTRIES) leaderboard = leaderboard.slice(0, MAX_ENTRIES);
        saveLeaderboard(leaderboard);
        renderLeaderboard();

        // Send to Formizee with the unique ID
        sendToFormizee(playerId, name.trim(), phone.trim(), score);
        return true;
    }
    return false;
}

function renderLeaderboard() {
    const leaderboardDiv = document.getElementById('leaderboardList');
    if (!leaderboardDiv) return;

    const leaderboard = loadLeaderboard();
    if (leaderboard.length === 0) {
        leaderboardDiv.innerHTML = '<div class="leaderboard-empty">No scores yet. Be the first!</div>';
        return;
    }

    let html = '';
    leaderboard.forEach((entry, idx) => {
        html += `<div class="leaderboard-item">
                    <span class="rank">${idx + 1}</span>
                    <span class="name">${escapeHtml(entry.name)}</span>
                    <span class="score">${entry.score}</span>
                 </div>`;
    });
    leaderboardDiv.innerHTML = html;
}

function escapeHtml(str) {
    return str.replace(/[&<>]/g, m => {
        if (m === '&') return '&amp;';
        if (m === '<') return '&lt;';
        if (m === '>') return '&gt;';
        return m;
    });
}

// ========================
//  SNAKE GAME (WITH UPDATED SCORE HANDLING)
// ========================
(function() {
    const canvas = document.getElementById('snakeCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const scoreSpan = document.getElementById('score');
    const timerSpan = document.getElementById('timer');
    const levelSpan = document.getElementById('level');
    const overlay = document.getElementById('canvasOverlay');
    const overlayContent = document.getElementById('overlayContent');
    const savedStartButtonDiv = document.getElementById('savedStartButton');
    const savedStartBtn = document.getElementById('savedStartGameBtn');

    const GRID_SIZE = 20;
    const CELL_SIZE = canvas.width / GRID_SIZE;
    const TARGET_SCORE = 10000;
    const BASE_SPEED = 200;
    const SPEED_DECREMENT = 15;
    const TIME_PER_CATCH = 5;
    const START_TIME = 60;

    let snake = [{ x: 10, y: 10 }, { x: 9, y: 10 }, { x: 8, y: 10 }];
    let direction = { x: 1, y: 0 };
    let nextDirection = { x: 1, y: 0 };
    let food = { x: 15, y: 10 };
    let score = 0;
    let level = 1;
    let timeLeft = START_TIME;
    let gameActive = false;
    let gameLoopInterval = null;
    let timerInterval = null;
    let gameOverFlag = false;

    let touchStartX = 0, touchStartY = 0;
    const MIN_SWIPE_DISTANCE = 30;

    const robberImg = new Image();
    robberImg.src = 'robber.png';
    let robberLoaded = false;
    robberImg.onload = () => { robberLoaded = true; };

    // Player data stored separately (name, phone, bestScore)
    let savedName = '', savedPhone = '';
    const savedPlayer = localStorage.getItem('mambaPlayer');
    if (savedPlayer) {
        try {
            const parsed = JSON.parse(savedPlayer);
            savedName = parsed.name || '';
            savedPhone = parsed.phone || '';
        } catch(e) {}
    }

    function showInputForm() {
        overlayContent.innerHTML = `
            <h3><i class="fas fa-trophy"></i> Enter Your Details to Compete</h3>
            <div class="overlay-input-group">
                <label for="playerName"><i class="fas fa-user"></i> Full Name:</label>
                <input type="text" id="playerName" placeholder="Enter your full name" maxlength="50" required>
            </div>
            <div class="overlay-input-group">
                <label for="playerPhone"><i class="fas fa-phone-alt"></i> Phone Number:</label>
                <input type="tel" id="playerPhone" placeholder="e.g. 083 123 4567" maxlength="20" required>
            </div>
            <p class="contact-note">* We'll contact the winner using this number. Must be valid to qualify.</p>
            <button id="startGameBtn" class="btn btn-primary canvas-btn">Start The Chase</button>
        `;
        const startBtn = document.getElementById('startGameBtn');
        if (startBtn) startBtn.addEventListener('click', startWithNewDetails);
        overlay.classList.remove('hidden');
        savedStartButtonDiv.style.display = 'none';
    }

    function showPlayAgainButton() {
        overlayContent.innerHTML = `
            <h3><i class="fas fa-gamepad"></i> Game Over!</h3>
            <p>Your score: ${score}</p>
            <button id="playAgainBtn" class="btn btn-primary canvas-btn">Play Again</button>
        `;
        const playAgainBtn = document.getElementById('playAgainBtn');
        if (playAgainBtn) playAgainBtn.addEventListener('click', () => resetGame());
        overlay.classList.remove('hidden');
        savedStartButtonDiv.style.display = 'none';
    }

    function showStartButton() {
        overlay.classList.add('hidden');
        savedStartButtonDiv.style.display = 'block';
    }

    function generateFood() {
        for (let i = 0; i < 1000; i++) {
            const x = Math.floor(Math.random() * GRID_SIZE);
            const y = Math.floor(Math.random() * GRID_SIZE);
            if (!snake.some(seg => seg.x === x && seg.y === y)) return { x, y };
        }
        return null;
    }

    function updateStats() {
        scoreSpan.textContent = score;
        levelSpan.textContent = level;
        timerSpan.textContent = timeLeft + 's';
    }

    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        // Grid
        ctx.strokeStyle = '#222';
        ctx.lineWidth = 0.5;
        for (let i = 0; i <= GRID_SIZE; i++) {
            ctx.beginPath();
            ctx.moveTo(i * CELL_SIZE, 0);
            ctx.lineTo(i * CELL_SIZE, canvas.height);
            ctx.stroke();
            ctx.moveTo(0, i * CELL_SIZE);
            ctx.lineTo(canvas.width, i * CELL_SIZE);
            ctx.stroke();
        }
        // Snake
        snake.forEach((seg, i) => {
            if (i === 0) {
                ctx.fillStyle = '#ccff66';
                ctx.shadowColor = '#99ff00';
                ctx.shadowBlur = 15;
                ctx.fillRect(seg.x * CELL_SIZE, seg.y * CELL_SIZE, CELL_SIZE - 1, CELL_SIZE - 1);
                ctx.shadowBlur = 0;
                // Eyes
                ctx.fillStyle = 'white';
                const headX = seg.x * CELL_SIZE, headY = seg.y * CELL_SIZE;
                let eye1X, eye1Y, eye2X, eye2Y;
                if (direction.x === 1) {
                    eye1X = headX + CELL_SIZE - 8; eye1Y = headY + 6;
                    eye2X = headX + CELL_SIZE - 8; eye2Y = headY + CELL_SIZE - 12;
                } else if (direction.x === -1) {
                    eye1X = headX + 5; eye1Y = headY + 6;
                    eye2X = headX + 5; eye2Y = headY + CELL_SIZE - 12;
                } else if (direction.y === -1) {
                    eye1X = headX + 6; eye1Y = headY + 5;
                    eye2X = headX + CELL_SIZE - 12; eye2Y = headY + 5;
                } else {
                    eye1X = headX + 6; eye1Y = headY + CELL_SIZE - 8;
                    eye2X = headX + CELL_SIZE - 12; eye2Y = headY + CELL_SIZE - 8;
                }
                ctx.beginPath(); ctx.arc(eye1X, eye1Y, 3, 0, 2*Math.PI); ctx.fill();
                ctx.beginPath(); ctx.arc(eye2X, eye2Y, 3, 0, 2*Math.PI); ctx.fill();
                ctx.fillStyle = 'black';
                ctx.beginPath(); ctx.arc(eye1X+1, eye1Y-1, 1.5, 0, 2*Math.PI); ctx.fill();
                ctx.beginPath(); ctx.arc(eye2X+1, eye2Y-1, 1.5, 0, 2*Math.PI); ctx.fill();
            } else {
                ctx.fillStyle = '#99ff00';
                ctx.shadowColor = '#99ff00';
                ctx.shadowBlur = 10;
                ctx.fillRect(seg.x * CELL_SIZE, seg.y * CELL_SIZE, CELL_SIZE - 1, CELL_SIZE - 1);
                if (i === snake.length - 1) {
                    ctx.fillStyle = '#66cc00';
                    ctx.fillRect(seg.x * CELL_SIZE + 2, seg.y * CELL_SIZE + 2, CELL_SIZE - 5, CELL_SIZE - 5);
                }
            }
        });
        ctx.shadowBlur = 0;
        // Robber
        if (food) {
            const cellCenterX = food.x * CELL_SIZE + CELL_SIZE/2;
            const cellCenterY = food.y * CELL_SIZE + CELL_SIZE/2;
            const size = CELL_SIZE * 1.5;
            const drawX = cellCenterX - size/2;
            const drawY = cellCenterY - size/2;
            if (robberLoaded) ctx.drawImage(robberImg, drawX, drawY, size, size);
            else {
                ctx.fillStyle = '#ff3b30';
                ctx.shadowColor = '#ff3b30';
                ctx.shadowBlur = 15;
                ctx.fillRect(drawX, drawY, size, size);
                ctx.shadowBlur = 0;
            }
        }
    }

    function gameOver(win = false) {
        if (gameOverFlag) return;
        gameOverFlag = true;
        gameActive = false;
        clearInterval(gameLoopInterval);
        clearInterval(timerInterval);

        // Save score only if valid and player exists
        if (score > 0 && savedName && savedPhone) {
            addOrUpdateScore(savedName, savedPhone, score);
        }

        if (savedName && savedPhone) {
            showPlayAgainButton();
        } else {
            showInputForm();
        }
    }

    function updateGame() {
        if (!gameActive) return;
        const newDir = { ...nextDirection };
        const isOpposite = (direction.x === -newDir.x && direction.y === -newDir.y);
        if (!isOpposite) direction = newDir;
        const head = snake[0];
        const newHead = { x: head.x + direction.x, y: head.y + direction.y };
        if (newHead.x < 0 || newHead.x >= GRID_SIZE || newHead.y < 0 || newHead.y >= GRID_SIZE) { gameOver(false); return; }
        if (snake.some(seg => seg.x === newHead.x && seg.y === newHead.y)) { gameOver(false); return; }
        snake.unshift(newHead);
        if (newHead.x === food.x && newHead.y === food.y) {
            score++;
            timeLeft += TIME_PER_CATCH;
            updateStats();
            if (score % 5 === 0) {
                level++;
                updateStats();
                if (gameLoopInterval) {
                    clearInterval(gameLoopInterval);
                    const speed = Math.max(50, BASE_SPEED - (level-1)*SPEED_DECREMENT);
                    gameLoopInterval = setInterval(updateGame, speed);
                }
            }
            if (score >= TARGET_SCORE) { gameOver(true); return; }
            const newFood = generateFood();
            if (newFood) food = newFood;
            else gameOver(true);
        } else { snake.pop(); }
        draw();
    }

    function resetGame() {
        if (gameLoopInterval) clearInterval(gameLoopInterval);
        if (timerInterval) clearInterval(timerInterval);
        gameOverFlag = false;
        snake = [{ x: 10, y: 10 }, { x: 9, y: 10 }, { x: 8, y: 10 }];
        direction = { x: 1, y: 0 };
        nextDirection = { x: 1, y: 0 };
        score = 0;
        level = 1;
        timeLeft = START_TIME;
        food = generateFood() || { x: 15, y: 10 };
        gameActive = true;
        updateStats();
        draw();
        overlay.classList.add('hidden');
        savedStartButtonDiv.style.display = 'none';
        gameLoopInterval = setInterval(updateGame, BASE_SPEED);
        timerInterval = setInterval(() => {
            if (!gameActive) return;
            timeLeft--;
            updateStats();
            if (timeLeft <= 0) { timeLeft = 0; updateStats(); gameOver(false); }
        }, 1000);
    }

    function startWithNewDetails() {
        const name = document.getElementById('playerName').value.trim();
        const phone = document.getElementById('playerPhone').value.trim();
        if (!name) { alert("Please enter your full name."); return; }
        if (!phone) { alert("Please enter your phone number."); return; }
        const phoneRegex = /^[\d\s\+\-\(\)]{10,20}$/;
        if (!phoneRegex.test(phone)) { alert("Please enter a valid phone number."); return; }
        localStorage.setItem('mambaPlayer', JSON.stringify({ name, phone }));
        savedName = name;
        savedPhone = phone;
        resetGame();
    }

    function startWithSavedDetails() {
        if (savedName && savedPhone) resetGame();
    }

    function changePlayer() {
        localStorage.removeItem('mambaPlayer');
        savedName = '';
        savedPhone = '';
        if (gameLoopInterval) clearInterval(gameLoopInterval);
        if (timerInterval) clearInterval(timerInterval);
        gameActive = false;
        gameOverFlag = false;
        showInputForm();
    }

    if (savedName && savedPhone) {
        showStartButton();
        savedStartBtn.addEventListener('click', startWithSavedDetails);
    } else {
        showInputForm();
    }

    const changePlayerBtn = document.getElementById('changePlayerBtn');
    if (changePlayerBtn) changePlayerBtn.addEventListener('click', changePlayer);

    window.addEventListener('keydown', (e) => {
        if (!gameActive) return;
        const key = e.key;
        if (key.startsWith('Arrow') || ['w','W','a','A','s','S','d','D'].includes(key)) e.preventDefault();
        switch(key) {
            case 'ArrowUp': case 'w': case 'W': if (direction.y === 0) nextDirection = { x:0, y:-1 }; break;
            case 'ArrowDown': case 's': case 'S': if (direction.y === 0) nextDirection = { x:0, y:1 }; break;
            case 'ArrowLeft': case 'a': case 'A': if (direction.x === 0) nextDirection = { x:-1, y:0 }; break;
            case 'ArrowRight': case 'd': case 'D': if (direction.x === 0) nextDirection = { x:1, y:0 }; break;
        }
    });

    canvas.addEventListener('touchstart', (e) => {
        e.preventDefault();
        const rect = canvas.getBoundingClientRect();
        const touch = e.touches[0];
        const scaleX = canvas.width / rect.width;
        const scaleY = canvas.height / rect.height;
        touchStartX = (touch.clientX - rect.left) * scaleX;
        touchStartY = (touch.clientY - rect.top) * scaleY;
    }, { passive: false });
    canvas.addEventListener('touchend', (e) => {
        if (!gameActive || (touchStartX===0 && touchStartY===0)) return;
        e.preventDefault();
        const rect = canvas.getBoundingClientRect();
        const touch = e.changedTouches[0];
        const scaleX = canvas.width / rect.width;
        const scaleY = canvas.height / rect.height;
        const endX = (touch.clientX - rect.left) * scaleX;
        const endY = (touch.clientY - rect.top) * scaleY;
        const dx = endX - touchStartX, dy = endY - touchStartY;
        if (Math.abs(dx) < MIN_SWIPE_DISTANCE && Math.abs(dy) < MIN_SWIPE_DISTANCE) { touchStartX=0; touchStartY=0; return; }
        if (Math.abs(dx) > Math.abs(dy)) {
            if (dx > 0 && direction.x === 0) nextDirection = { x:1, y:0 };
            else if (dx < 0 && direction.x === 0) nextDirection = { x:-1, y:0 };
        } else {
            if (dy > 0 && direction.y === 0) nextDirection = { x:0, y:1 };
            else if (dy < 0 && direction.y === 0) nextDirection = { x:0, y:-1 };
        }
        touchStartX=0; touchStartY=0;
    });
    canvas.addEventListener('touchmove', e => e.preventDefault(), { passive: false });

    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    renderLeaderboard();
})();