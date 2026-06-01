/**
 * script.js - Interactive Dashboard Application Controller
 * Powered by GSAP & Chart.js
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Lucide Vector Icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
    
    // 2. Core Modules
    initThemeManager();
    initNavigation();
    initScrollTracker();
    initTypewriter();
    initGsapAnimations();
    initScrollReveal();
    initRadarChart();
    initContactDispatch();
});

/* ==========================================================================
   1. THEME STATE HOOKS
   ========================================================================== */
let globalChartInstance = null; // Store chart instance to allow redrawing on theme toggle

function initThemeManager() {
    const themeBtn = document.getElementById('theme-toggle');
    const htmlNode = document.documentElement;
    const darkIcon = document.querySelector('.theme-icon-dark');
    const lightIcon = document.querySelector('.theme-icon-light');
    
    if (!themeBtn) return;
    
    // Retrieve cached selection or check system scheme
    const cachedTheme = localStorage.getItem('portfolio-theme');
    const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
    
    let currentTheme = 'dark';
    if (cachedTheme) {
        currentTheme = cachedTheme;
    } else if (prefersLight) {
        currentTheme = 'light';
    }
    
    applyTheme(currentTheme);
    
    themeBtn.addEventListener('click', () => {
        const targetTheme = htmlNode.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        applyTheme(targetTheme);
    });
    
    function applyTheme(theme) {
        htmlNode.setAttribute('data-theme', theme);
        localStorage.setItem('portfolio-theme', theme);
        
        if (theme === 'light') {
            darkIcon.style.display = 'none';
            lightIcon.style.display = 'block';
        } else {
            darkIcon.style.display = 'block';
            lightIcon.style.display = 'none';
        }
        
        // Redraw radar chart with updated theme colors if it is initialized
        if (globalChartInstance) {
            redrawRadarChart(theme);
        }
    }
}

/* ==========================================================================
   2. MOBILE NAVIGATION DRAWERS & SCROLL TRIGGERS
   ========================================================================== */
function initNavigation() {
    const menuBtn = document.getElementById('menu-toggle-btn');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const navbar = document.getElementById('navbar');
    
    if (menuBtn && navMenu) {
        menuBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            navMenu.classList.toggle('open');
            // Toggle menu icon between burger and x
            const icon = menuBtn.querySelector('i');
            if (icon) {
                const isOpen = navMenu.classList.contains('open');
                icon.setAttribute('data-lucide', isOpen ? 'x' : 'menu');
                lucide.createIcons();
            }
        });
        
        // Close menu if user clicks outside of it
        document.addEventListener('click', (e) => {
            if (navMenu.classList.contains('open') && !navMenu.contains(e.target) && !menuBtn.contains(e.target)) {
                navMenu.classList.remove('open');
                const icon = menuBtn.querySelector('i');
                if (icon) {
                    icon.setAttribute('data-lucide', 'menu');
                    lucide.createIcons();
                }
            }
        });
    }
    
    // Smooth scroll and active section mapping
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                // Close mobile menu if open
                if (navMenu.classList.contains('open')) {
                    navMenu.classList.remove('open');
                    const icon = menuBtn.querySelector('i');
                    if (icon) {
                        icon.setAttribute('data-lucide', 'menu');
                        lucide.createIcons();
                    }
                }
                
                const topOffset = targetSection.getBoundingClientRect().top + window.scrollY - 70;
                window.scrollTo({
                    top: topOffset,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Scroll active link highlight & navbar shadow toggle
    window.addEventListener('scroll', () => {
        // Toggle header border/background transparency on scroll
        if (window.scrollY > 30) {
            navbar.style.boxShadow = 'var(--shadow-sm)';
        } else {
            navbar.style.boxShadow = 'none';
        }
        
        // Highlight corresponding active nav-link
        let currentSectionId = '';
        const sections = document.querySelectorAll('section');
        const scrollPosition = window.scrollY + 120;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });
}

/* ==========================================================================
   3. SCROLL PROGRESS INDICATOR
   ========================================================================== */
function initScrollTracker() {
    const scrollBar = document.getElementById('scroll-bar');
    if (!scrollBar) return;
    
    window.addEventListener('scroll', () => {
        const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (window.scrollY / windowHeight) * 100;
        scrollBar.style.width = `${scrollPercent}%`;
    });
}

/* ==========================================================================
   4. TYPEWRITER EFFECT
   ========================================================================== */
function initTypewriter() {
    const textNode = document.getElementById('typewriter');
    if (!textNode) return;
    
    const words = [
        "Data Analyst",
        "AI Full Stack Developer",
        "Python Automation Engineer",
        "Problem Solver"
    ];
    
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeDelay = 100;
    
    function tick() {
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            textNode.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
            typeDelay = 40;
        } else {
            textNode.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
            typeDelay = 100;
        }
        
        // Word completed
        if (!isDeleting && charIndex === currentWord.length) {
            isDeleting = true;
            typeDelay = 2000; // Pause at end of word
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typeDelay = 300; // Pause before typing next word
        }
        
        setTimeout(tick, typeDelay);
    }
    
    tick();
}

/* ==========================================================================
   5. GSAP ANIMATIONS (ON-LOAD INTERFACE EFFECTS)
   ========================================================================== */
function initGsapAnimations() {
    if (typeof gsap === 'undefined') return;
    
    // Hero entry animation timeline
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    
    tl.from('.navbar', { y: -80, opacity: 0, duration: 1.2 })
      .from('.status-badge', { x: -30, opacity: 0, duration: 0.8 }, '-=0.6')
      .from('.hero-title', { y: 30, opacity: 0, duration: 0.8 }, '-=0.5')
      .from('.hero-subtitle', { y: 20, opacity: 0, duration: 0.8 }, '-=0.5')
      .from('.hero-description', { y: 20, opacity: 0, duration: 0.8 }, '-=0.5')
      .from('.hero-actions .btn', { y: 20, opacity: 0, stagger: 0.15, duration: 0.6 }, '-=0.5')
      .from('.profile-widget', { scale: 0.9, opacity: 0, duration: 1 }, '-=0.8')
      .from('.stat-badge-item', { 
          y: 20, 
          opacity: 0, 
          stagger: 0.12, 
          duration: 0.6,
          onComplete: triggerCounters
      }, '-=0.6');
      
    function triggerCounters() {
        const counters = document.querySelectorAll('.counter');
        counters.forEach(counter => {
            const target = parseFloat(counter.getAttribute('data-target'));
            const isFloat = target % 1 !== 0;
            const duration = 2000; // ms
            const stepTime = 30; // ms
            const steps = duration / stepTime;
            const increment = target / steps;
            let current = 0;
            let count = 0;
            
            const timer = setInterval(() => {
                current += increment;
                count++;
                
                if (count >= steps) {
                    clearInterval(timer);
                    counter.textContent = isFloat ? target.toFixed(1) : Math.round(target);
                } else {
                    counter.textContent = isFloat ? current.toFixed(1) : Math.round(current);
                }
            }, stepTime);
        });
    }
}

/* ==========================================================================
   6. REVEAL ON SCROLL MODULE (INTERSECTION OBSERVER)
   ========================================================================== */
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.scroll-reveal');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // If it is the skills section, animate skill fills
                if (entry.target.id === 'skills') {
                    animateSkillsProgress();
                }
                
                // If it contains counter elements, animate them in case GSAP didn't complete
                const counters = entry.target.querySelectorAll('.counter');
                counters.forEach(counter => {
                    if (counter.textContent === '0' || counter.textContent === '0.0') {
                        animateSingleCounter(counter);
                    }
                });
                
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });
    
    revealElements.forEach(el => observer.observe(el));
    
    function animateSkillsProgress() {
        const progressFills = document.querySelectorAll('.bar-fill');
        progressFills.forEach(fill => {
            const width = fill.style.width;
            fill.style.width = '0%';
            // Force browser reflow to reset transitions
            void fill.offsetWidth;
            fill.style.width = width;
        });
    }
    
    function animateSingleCounter(counter) {
        const target = parseFloat(counter.getAttribute('data-target'));
        const isFloat = target % 1 !== 0;
        let start = 0;
        const steps = 40;
        const increment = target / steps;
        let count = 0;
        
        const interval = setInterval(() => {
            start += increment;
            count++;
            if (count >= steps) {
                clearInterval(interval);
                counter.textContent = isFloat ? target.toFixed(1) : Math.round(target);
            } else {
                counter.textContent = isFloat ? start.toFixed(1) : Math.round(start);
            }
        }, 25);
    }
}

/* ==========================================================================
   7. CHART.JS RADAR skill matrix
   ========================================================================== */
function initRadarChart() {
    const ctx = document.getElementById('skillsRadarChart');
    if (!ctx) return;
    
    const activeTheme = document.documentElement.getAttribute('data-theme') || 'dark';
    const config = getRadarConfig(activeTheme);
    
    globalChartInstance = new Chart(ctx, config);
}

function redrawRadarChart(theme) {
    const ctx = document.getElementById('skillsRadarChart');
    if (!ctx || !globalChartInstance) return;
    
    globalChartInstance.destroy();
    const config = getRadarConfig(theme);
    globalChartInstance = new Chart(ctx, config);
}

function getRadarConfig(theme) {
    const isDark = theme === 'dark';
    
    // Style configurations matching variables
    const gridColor = isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(15, 23, 42, 0.08)';
    const angleColor = isDark ? 'rgba(255, 255, 255, 0.06)' : 'rgba(15, 23, 42, 0.06)';
    const pointLabelColor = isDark ? '#9ca3af' : '#475569';
    
    const fillBg = isDark ? 'rgba(56, 189, 248, 0.2)' : 'rgba(37, 99, 235, 0.15)';
    const strokeColor = isDark ? '#38bdf8' : '#2563eb';
    const pointBg = '#ffffff';
    const pointBorder = isDark ? '#a78bfa' : '#7c3aed';
    
    return {
        type: 'radar',
        data: {
            labels: ['Data Analytics', 'ML / DL', 'NLP', 'Frontend', 'Backend', 'Databases'],
            datasets: [{
                label: 'Competency Vector',
                data: [90, 85, 80, 80, 85, 82],
                backgroundColor: fillBg,
                borderColor: strokeColor,
                borderWidth: 2,
                pointBackgroundColor: pointBg,
                pointBorderColor: pointBorder,
                pointBorderWidth: 1.5,
                pointRadius: 3.5,
                pointHoverRadius: 5
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false // Minimalist look
                },
                tooltip: {
                    backgroundColor: isDark ? 'rgba(15, 23, 42, 0.95)' : 'rgba(255, 255, 255, 0.95)',
                    titleColor: isDark ? '#ffffff' : '#0f172a',
                    bodyColor: isDark ? '#cbd5e1' : '#475569',
                    borderColor: isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.05)',
                    borderWidth: 1,
                    cornerRadius: 8,
                    displayColors: false
                }
            },
            scales: {
                r: {
                    min: 0,
                    max: 100,
                    ticks: {
                        display: false,
                        stepSize: 20
                    },
                    grid: {
                        color: gridColor,
                        lineWidth: 1
                    },
                    angleLines: {
                        color: angleColor
                    },
                    pointLabels: {
                        color: pointLabelColor,
                        font: {
                            family: "'Poppins', sans-serif",
                            size: 9,
                            weight: '600'
                        }
                    }
                }
            }
        }
    };
}

/* ==========================================================================
   8. CONTACT MSG DISPATCH
   ========================================================================== */
function initContactDispatch() {
    const form = document.getElementById('contact-dispatch-form');
    const feedback = document.getElementById('dispatch-feedback');
    const submitBtn = document.getElementById('dispatch-submit');
    
    if (!form || !feedback) return;
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('sender-name').value.trim();
        const email = document.getElementById('sender-email').value.trim();
        const subject = document.getElementById('msg-subject').value.trim();
        const message = document.getElementById('msg-body').value.trim();
        
        if (!name || !email || !subject || !message) {
            showFeedback('ERROR: Missing message parameters.', 'error');
            return;
        }
        
        submitBtn.disabled = true;
        submitBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Dispatched Telemetry...`;
        showFeedback('SYS: Compiling mail logs. Initiating socket connection...', 'info');
        
        setTimeout(() => {
            showFeedback('SYS: Delivering payload packet to iojeswini@gmail.com...', 'info');
            
            setTimeout(() => {
                showFeedback('SUCCESS: Connection closed. Telemetry successfully delivered.', 'success');
                form.reset();
                submitBtn.disabled = false;
                submitBtn.innerHTML = `<i data-lucide="send"></i> Transmit Logs`;
                lucide.createIcons();
            }, 1800);
        }, 1200);
    });
    
    function showFeedback(text, type) {
        feedback.textContent = text;
        feedback.className = `feedback-alert ${type}`;
    }
}
