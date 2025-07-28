// Radio Player Functionality
class RadioPlayer {
    constructor() {
        this.audio = document.getElementById('radioPlayer');
        this.playBtn = document.getElementById('playBtn');
        this.playIcon = document.getElementById('playIcon');
        this.volumeBtn = document.getElementById('volumeBtn');
        this.isPlaying = false;
        this.isMuted = false;
        
        this.init();
    }
    
    init() {
        // Play/Pause button event
        this.playBtn.addEventListener('click', () => {
            this.togglePlay();
        });
        
        // Volume button event
        this.volumeBtn.addEventListener('click', () => {
            this.toggleMute();
        });
        
        // Audio events
        this.audio.addEventListener('loadstart', () => {
            this.showLoading();
        });
        
        this.audio.addEventListener('canplay', () => {
            this.hideLoading();
        });
        
        this.audio.addEventListener('error', () => {
            this.handleError();
        });
        
        this.audio.addEventListener('play', () => {
            this.onPlay();
        });
        
        this.audio.addEventListener('pause', () => {
            this.onPause();
        });
    }
    
    togglePlay() {
        if (this.isPlaying) {
            this.pause();
        } else {
            this.play();
        }
    }
    
    play() {
        this.audio.play().then(() => {
            this.isPlaying = true;
            this.playIcon.className = 'fas fa-pause';
            this.playBtn.innerHTML = '<i class="fas fa-pause"></i> Pause Live';
            this.startVisualizer();
        }).catch((error) => {
            console.error('Error playing audio:', error);
            this.handleError();
        });
    }
    
    pause() {
        this.audio.pause();
        this.isPlaying = false;
        this.playIcon.className = 'fas fa-play';
        this.playBtn.innerHTML = '<i class="fas fa-play"></i> Listen Live';
        this.stopVisualizer();
    }
    
    toggleMute() {
        if (this.isMuted) {
            this.audio.muted = false;
            this.volumeBtn.innerHTML = '<i class="fas fa-volume-up"></i>';
            this.isMuted = false;
        } else {
            this.audio.muted = true;
            this.volumeBtn.innerHTML = '<i class="fas fa-volume-mute"></i>';
            this.isMuted = true;
        }
    }
    
    onPlay() {
        document.querySelector('.live-dot').style.animationPlayState = 'running';
    }
    
    onPause() {
        document.querySelector('.live-dot').style.animationPlayState = 'paused';
    }
    
    startVisualizer() {
        const bars = document.querySelectorAll('.bar');
        bars.forEach(bar => {
            bar.style.animationPlayState = 'running';
        });
    }
    
    stopVisualizer() {
        const bars = document.querySelectorAll('.bar');
        bars.forEach(bar => {
            bar.style.animationPlayState = 'paused';
        });
    }
    
    showLoading() {
        this.playBtn.classList.add('loading');
        this.playBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Loading...';
    }
    
    hideLoading() {
        this.playBtn.classList.remove('loading');
        if (this.isPlaying) {
            this.playBtn.innerHTML = '<i class="fas fa-pause"></i> Pause Live';
        } else {
            this.playBtn.innerHTML = '<i class="fas fa-play"></i> Listen Live';
        }
    }
    
    handleError() {
        this.playBtn.classList.remove('loading');
        this.playBtn.innerHTML = '<i class="fas fa-exclamation-triangle"></i> Connection Error';
        this.playBtn.style.background = '#ef4444';
        
        setTimeout(() => {
            this.playBtn.innerHTML = '<i class="fas fa-play"></i> Listen Live';
            this.playBtn.style.background = '';
        }, 3000);
    }
}

// Prayer Times Functionality
class PrayerTimes {
    constructor() {
        this.times = {
            fajr: '5:30',
            sunrise: '7:15',
            dhuhr: '12:30',
            asr: '15:45',
            maghrib: '18:20',
            isha: '20:00'
        };
        
        this.updateTimes();
        this.updateHijriDate();
        
        // Update every hour
        setInterval(() => {
            this.updateTimes();
        }, 3600000);
    }
    
    updateTimes() {
        const now = new Date();
        const currentTime = now.getHours() * 60 + now.getMinutes();
        
        // Highlight current prayer time
        document.querySelectorAll('.prayer-item').forEach(item => {
            item.classList.remove('current-prayer');
        });
        
        // Find current prayer
        const prayerElements = document.querySelectorAll('.prayer-item');
        for (let i = 0; i < prayerElements.length; i++) {
            const timeText = prayerElements[i].querySelector('.prayer-time').textContent;
            const prayerTime = this.timeToMinutes(timeText);
            
            if (currentTime >= prayerTime) {
                prayerElements[i].classList.add('current-prayer');
            }
        }
    }
    
    timeToMinutes(timeStr) {
        const [time, period] = timeStr.split(' ');
        let [hours, minutes] = time.split(':').map(Number);
        
        if (period === 'PM' && hours !== 12) hours += 12;
        if (period === 'AM' && hours === 12) hours = 0;
        
        return hours * 60 + minutes;
    }
    
    updateHijriDate() {
        // This would typically connect to an API for accurate Hijri dates
        const hijriMonths = [
            'Muharram', 'Safar', 'Rabi al-Awwal', 'Rabi al-Thani',
            'Jumada al-Awwal', 'Jumada al-Thani', 'Rajab', 'Shaban',
            'Ramadan', 'Shawwal', 'Dhu al-Qidah', 'Dhu al-Hijjah'
        ];
        
        // Placeholder date - in real implementation, use Hijri calendar API
        const hijriDate = `15 ${hijriMonths[6]} 1446`;
        document.querySelector('.hijri-date').textContent = hijriDate;
    }
}

// Navigation Functionality
class Navigation {
    constructor() {
        this.init();
    }
    
    init() {
        // Smooth scrolling for navigation links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(anchor.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
        
        // Mobile menu toggle
        const mobileToggle = document.querySelector('.mobile-menu-toggle');
        const navMenu = document.querySelector('.nav-menu');
        
        if (mobileToggle && navMenu) {
            mobileToggle.addEventListener('click', () => {
                navMenu.classList.toggle('active');
            });
        }
        
        // Active navigation highlighting
        window.addEventListener('scroll', () => {
            this.updateActiveNav();
        });
    }
    
    updateActiveNav() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-menu a[href^="#"]');
        
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.clientHeight;
            
            if (window.pageYOffset >= sectionTop && 
                window.pageYOffset < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }
}

// News Ticker Functionality
class NewsTicker {
    constructor() {
        this.ticker = document.querySelector('.news-ticker');
        this.init();
    }
    
    init() {
        // Pause animation on hover
        if (this.ticker) {
            this.ticker.addEventListener('mouseenter', () => {
                this.ticker.style.animationPlayState = 'paused';
            });
            
            this.ticker.addEventListener('mouseleave', () => {
                this.ticker.style.animationPlayState = 'running';
            });
        }
    }
}

// Form Handling
class FormHandler {
    constructor() {
        this.init();
    }
    
    init() {
        const contactForm = document.querySelector('.contact-form form');
        if (contactForm) {
            contactForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleFormSubmit(contactForm);
            });
        }
    }
    
    handleFormSubmit(form) {
        const formData = new FormData(form);
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        
        // Show loading state
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;
        
        // Simulate form submission (replace with actual endpoint)
        setTimeout(() => {
            // Show success message
            this.showMessage('Thank you for your message! We will get back to you soon.', 'success');
            form.reset();
            
            // Reset button
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }, 2000);
    }
    
    showMessage(message, type) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${type}`;
        messageDiv.textContent = message;
        messageDiv.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: ${type === 'success' ? '#10b981' : '#ef4444'};
            color: white;
            padding: 1rem 2rem;
            border-radius: 8px;
            box-shadow: 0 4px 20px rgba(0,0,0,0.2);
            z-index: 1001;
            animation: slideIn 0.3s ease;
        `;
        
        document.body.appendChild(messageDiv);
        
        setTimeout(() => {
            messageDiv.remove();
        }, 5000);
    }
}

// Schedule Functionality
class Schedule {
    constructor() {
        this.currentTime = new Date();
        this.highlightCurrentProgram();
        
        // Update every minute
        setInterval(() => {
            this.currentTime = new Date();
            this.highlightCurrentProgram();
        }, 60000);
    }
    
    highlightCurrentProgram() {
        const currentHour = this.currentTime.getHours();
        const currentDay = this.currentTime.getDay(); // 0 = Sunday, 1 = Monday, etc.
        
        // Remove previous highlights
        document.querySelectorAll('.program.current').forEach(el => {
            el.classList.remove('current');
        });
        
        // Find and highlight current program
        const scheduleRows = document.querySelectorAll('.schedule-row');
        scheduleRows.forEach(row => {
            const timeSlot = row.querySelector('.time-slot').textContent;
            const hour = parseInt(timeSlot.split(':')[0]);
            
            if (hour === currentHour) {
                const programs = row.querySelectorAll('.program');
                if (programs[currentDay]) {
                    programs[currentDay].classList.add('current');
                }
            }
        });
    }
}

// Intersection Observer for Animations
class AnimationObserver {
    constructor() {
        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });
        
        this.observeElements();
    }
    
    observeElements() {
        const elements = document.querySelectorAll('.show-card, .heritage-card, .stat, .social-card');
        elements.forEach(el => {
            this.observer.observe(el);
        });
    }
}

// Theme Toggle (if needed)
class ThemeToggle {
    constructor() {
        this.theme = localStorage.getItem('theme') || 'light';
        this.init();
    }
    
    init() {
        document.documentElement.setAttribute('data-theme', this.theme);
        
        // Add theme toggle button if needed
        const themeBtn = document.getElementById('themeToggle');
        if (themeBtn) {
            themeBtn.addEventListener('click', () => {
                this.toggleTheme();
            });
        }
    }
    
    toggleTheme() {
        this.theme = this.theme === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', this.theme);
        localStorage.setItem('theme', this.theme);
    }
}

// Utility Functions
const Utils = {
    // Format time
    formatTime(date) {
        return date.toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: true
        });
    },
    
    // Get current Islamic date (placeholder)
    getIslamicDate() {
        // This would typically use a proper Islamic calendar API
        return "15 Rajab 1446";
    },
    
    // Debounce function
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },
    
    // Get prayer time for location (placeholder)
    getPrayerTimes(lat, lng) {
        // This would typically use a prayer times API
        return {
            fajr: '5:30 AM',
            sunrise: '7:15 AM',
            dhuhr: '12:30 PM',
            asr: '3:45 PM',
            maghrib: '6:20 PM',
            isha: '8:00 PM'
        };
    }
};

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize all components
    const radioPlayer = new RadioPlayer();
    const prayerTimes = new PrayerTimes();
    const navigation = new Navigation();
    const newsTicker = new NewsTicker();
    const formHandler = new FormHandler();
    const schedule = new Schedule();
    const animationObserver = new AnimationObserver();
    
    // Add animation styles
    const style = document.createElement('style');
    style.textContent = `
        .animate-in {
            animation: fadeInUp 0.6s ease forwards;
        }
        
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        @keyframes slideIn {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        .current-prayer {
            background: rgba(251, 191, 36, 0.2) !important;
            border: 2px solid #fbbf24;
        }
        
        .program.current {
            background: #eff6ff !important;
            color: #1e40af !important;
            font-weight: 700 !important;
            border: 2px solid #3b82f6;
        }
        
        .nav-menu.active {
            display: block !important;
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background: linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%);
            padding: 1rem;
            box-shadow: 0 4px 20px rgba(0,0,0,0.2);
        }
        
        .nav-menu.active ul {
            flex-direction: column;
            gap: 1rem;
        }
        
        .message {
            animation: slideIn 0.3s ease;
        }
    `;
    document.head.appendChild(style);
    
    // Add loading indicator
    window.addEventListener('load', () => {
        const loader = document.getElementById('loader');
        if (loader) {
            loader.style.display = 'none';
        }
    });
    
    // Handle online/offline status
    window.addEventListener('online', () => {
        console.log('Connection restored');
    });
    
    window.addEventListener('offline', () => {
        console.log('Connection lost');
    });
    
    console.log('Crescent Radio website initialized successfully!');
});

// Service Worker Registration (for PWA capabilities)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then((registration) => {
                console.log('SW registered: ', registration);
            })
            .catch((registrationError) => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}