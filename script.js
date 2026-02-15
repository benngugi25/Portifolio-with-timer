/**
 * Developer Portfolio - Interactive JavaScript
 * Professional portfolio with productivity tools
 */

// ==================== TIMER FUNCTIONALITY ====================
const timer = {
    minutes: 25,
    seconds: 0,
    isRunning: false,
    interval: null,
    sessionType: 25
};

function startTimer() {
    if (!timer.isRunning) {
        timer.isRunning = true;
        timer.interval = setInterval(() => {
            if (timer.seconds === 0) {
                if (timer.minutes === 0) {
                    pauseTimer();
                    timerComplete();
                    return;
                }
                timer.minutes--;
                timer.seconds = 59;
            } else {
                timer.seconds--;
            }
            updateTimerDisplay();
        }, 1000);
    }
}

function pauseTimer() {
    timer.isRunning = false;
    clearInterval(timer.interval);
    updateTimerDisplay();
}

function resetTimer() {
    pauseTimer();
    timer.minutes = timer.sessionType;
    timer.seconds = 0;
    updateTimerDisplay();
}

function setSession(minutes) {
    pauseTimer();
    timer.sessionType = minutes;
    timer.minutes = minutes;
    timer.seconds = 0;
    updateTimerDisplay();
    
    // Update active button
    document.querySelectorAll('.session-selector button').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
}

function updateTimerDisplay() {
    const display = document.getElementById('timerDisplay');
    if (display) {
        const mins = timer.minutes.toString().padStart(2, '0');
        const secs = timer.seconds.toString().padStart(2, '0');
        display.textContent = `${mins}:${secs}`;
        
        // Update document title with timer
        document.title = timer.isRunning ? `${mins}:${secs} - Focus` : 'Developer Portfolio';
    }
}

function timerComplete() {
    // Play notification sound
    playNotificationSound();
    
    // Show browser notification if permitted
    if (Notification.permission === 'granted') {
        new Notification('Focus Session Complete', {
            body: 'Great work! Take a short break.',
            icon: '⚡'
        });
    } else if (Notification.permission !== 'denied') {
        Notification.requestPermission().then(permission => {
            if (permission === 'granted') {
                new Notification('Focus Session Complete', {
                    body: 'Great work! Take a short break.',
                    icon: '⚡'
                });
            }
        });
    }
    
    // Show completion message
    alert('🎉 Focus session complete! Great work!');
}

function playNotificationSound() {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.value = 800;
        oscillator.type = 'sine';
        
        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.5);
    } catch (e) {
        console.log('Audio not supported');
    }
}

// ==================== HABITS FUNCTIONALITY ====================
function updateHabits() {
    const checkboxes = document.querySelectorAll('.habit-checkbox-mini input');
    let checkedCount = 0;
    
    checkboxes.forEach(checkbox => {
        if (checkbox.checked) checkedCount++;
    });
    
    // Save to localStorage
    const habitsState = Array.from(checkboxes).map(cb => cb.checked);
    localStorage.setItem('portfolioHabits', JSON.stringify(habitsState));
    
    return checkedCount;
}

function loadHabitsState() {
    const saved = localStorage.getItem('portfolioHabits');
    if (saved) {
        const habitsState = JSON.parse(saved);
        const checkboxes = document.querySelectorAll('.habit-checkbox-mini input');
        checkboxes.forEach((checkbox, index) => {
            if (habitsState[index]) {
                checkbox.checked = true;
            }
        });
    }
}

// ==================== WIDGET TOGGLE ====================
function toggleWidget() {
    const widget = document.getElementById('productivityWidget');
    widget.classList.toggle('active');
}

// ==================== MOBILE MENU ====================
function toggleMobileMenu() {
    const navLinks = document.querySelector('.nav-links');
    navLinks.classList.toggle('mobile-active');
}

// ==================== FORM HANDLING ====================
function submitForm(event) {
    event.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;
    
    // In a real application, you would send this data to a server
    // For now, we'll show a success message
    alert(`Thank you, ${name}! Your message has been sent.\n\nI'll get back to you at ${email} soon.`);
    
    // Reset the form
    event.target.reset();
}

// ==================== NAVBAR SCROLL EFFECT ====================
function handleScroll() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
}

// ==================== SMOOTH SCROLL ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ==================== ANIMATION ON SCROLL ====================
function revealOnScroll() {
    const elements = document.querySelectorAll('.project-card, .skill-category, .timeline-item');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    elements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// ==================== QUICK NOTES ====================
const quickNotes = document.getElementById('quickNotes');

if (quickNotes) {
    // Load saved notes
    const savedNotes = localStorage.getItem('portfolioQuickNotes');
    if (savedNotes) {
        quickNotes.value = savedNotes;
    }
    
    // Save notes on input
    quickNotes.addEventListener('input', () => {
        localStorage.setItem('portfolioQuickNotes', quickNotes.value);
    });
}

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', () => {
    // Load saved states
    loadHabitsState();
    
    // Initialize scroll handling
    window.addEventListener('scroll', handleScroll);
    
    // Initialize animations
    revealOnScroll();
    
    // Request notification permission
    if (Notification.permission === 'default') {
        Notification.requestPermission();
    }
    
    console.log('Developer Portfolio loaded successfully');
});

// ==================== SKILL BAR ANIMATION ====================
function animateSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const width = entry.target.style.width;
                entry.target.style.width = '0';
                setTimeout(() => {
                    entry.target.style.width = width;
                }, 100);
            }
        });
    }, { threshold: 0.5 });
    
    skillBars.forEach(bar => observer.observe(bar));
}

// Initialize skill bar animation
document.addEventListener('DOMContentLoaded', animateSkillBars);

// ==================== PROJECT CARD HOVER ====================
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0)';
    });
});

// ==================== SOCIAL LINKS ====================
document.querySelectorAll('.social-link, .social-icon').forEach(link => {
    link.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href && href.startsWith('http')) {
            // External link - could add analytics tracking here
            console.log('External link clicked:', href);
        }
    });
});

// ==================== KEYBOARD SHORTCUTS ====================
document.addEventListener('keydown', (e) => {
    // Space to toggle timer (when not typing in input)
    if (e.code === 'Space' && !e.target.matches('input, textarea')) {
        e.preventDefault();
        if (timer.isRunning) {
            pauseTimer();
        } else {
            startTimer();
        }
    }
    
    // 'R' to reset timer
    if (e.code === 'KeyR' && !e.target.matches('input, textarea')) {
        resetTimer();
    }
    
    // 'W' to toggle widget
    if (e.code === 'KeyW' && !e.target.matches('input, textarea')) {
        toggleWidget();
    }
});

// ==================== EXPORT/PRINT FUNCTIONALITY ====================
function exportPortfolio() {
    window.print();
}

// Add print styles
const printStyles = `
    @media print {
        .navbar, .productivity-widget, .scroll-indicator, .footer, .hero-cta, .hero-social {
            display: none !important;
        }
        .hero {
            padding-top: 20px;
        }
        .section {
            padding: 30px 0;
        }
        body {
            background: white;
        }
    }
`;

const styleSheet = document.createElement('style');
styleSheet.textContent = printStyles;
document.head.appendChild(styleSheet);
