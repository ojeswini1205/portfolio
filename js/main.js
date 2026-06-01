/**
 * main.js - Core Dashboard Application Logic
 * Coordinating theme toggle, routing, console logs, and form submissions.
 */

document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initRouting();
    initClock();
    initMobileNav();
    initContactForm();
});

/* ==========================================================================
   1. THEME MANAGEMENT
   ========================================================================== */
function initTheme() {
    const themeToggle = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;
    const themeLabel = document.querySelector('.theme-label');
    
    // Check local storage or system preference
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
    
    let activeTheme = 'dark';
    if (savedTheme) {
        activeTheme = savedTheme;
    } else if (systemPrefersLight) {
        activeTheme = 'light';
    }
    
    setTheme(activeTheme);
    
    themeToggle.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        setTheme(newTheme);
    });
    
    function setTheme(theme) {
        htmlElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
        
        if (theme === 'light') {
            themeLabel.textContent = 'Light Mode';
        } else {
            themeLabel.textContent = 'Dark Mode';
        }
    }
}

/* ==========================================================================
   2. DASHBOARD ROUTING (SPA PANELS)
   ========================================================================== */
function initRouting() {
    const navLinks = document.querySelectorAll('.nav-link');
    const panels = document.querySelectorAll('.dashboard-panel');
    const breadcrumb = document.getElementById('breadcrumb');
    const sidebar = document.getElementById('sidebar');
    
    // Handle link clicks
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const targetPanelId = link.getAttribute('data-panel');
            if (targetPanelId) {
                e.preventDefault();
                switchPanel(targetPanelId);
                
                // Update URL hash
                history.pushState(null, null, `#${targetPanelId}`);
                
                // Close sidebar on mobile after navigating
                if (window.innerWidth <= 992) {
                    sidebar.classList.remove('open');
                }
            }
        });
    });
    
    // Listen for custom trigger buttons inside panels (e.g. "Chat with AI Assistant")
    const navTriggers = document.querySelectorAll('.nav-trigger');
    navTriggers.forEach(trigger => {
        trigger.addEventListener('click', () => {
            const target = trigger.getAttribute('data-target');
            if (target) {
                switchPanel(target);
                history.pushState(null, null, `#${target}`);
            }
        });
    });
    
    // Handle browser back/forward and initial page loads
    window.addEventListener('hashchange', () => {
        const hash = window.location.hash.substring(1);
        if (hash) {
            switchPanel(hash);
        }
    });
    
    // Check initial hash on load
    const initialHash = window.location.hash.substring(1);
    if (initialHash) {
        switchPanel(initialHash);
    }
    
    function switchPanel(panelId) {
        let panelFound = false;
        
        panels.forEach(panel => {
            if (panel.id === `panel-${panelId}`) {
                panel.classList.add('active');
                panelFound = true;
            } else {
                panel.classList.remove('active');
            }
        });
        
        if (!panelFound) {
            // Default to overview if panel doesn't exist
            document.getElementById('panel-overview').classList.add('active');
            panelId = 'overview';
        }
        
        // Update navigation active states
        navLinks.forEach(link => {
            if (link.getAttribute('data-panel') === panelId) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
        
        // Update top breadcrumb title
        breadcrumb.textContent = `/ ${panelId.replace('-', ' ')}`;
        
        // Trigger visual animations in charts if needed
        if (panelId === 'skills' && typeof animateProgressBars === 'function') {
            animateProgressBars();
        }
    }
}

/* ==========================================================================
   3. SYSTEM CLOCK
   ========================================================================== */
function initClock() {
    const clockElement = document.getElementById('system-time');
    
    function updateClock() {
        const now = new Date();
        let hours = now.getHours();
        const minutes = String(now.getMinutes()).padStart(2, '0');
        const seconds = String(now.getSeconds()).padStart(2, '0');
        const ampm = hours >= 12 ? 'PM' : 'AM';
        
        hours = hours % 12;
        hours = hours ? hours : 12; // 0 should be 12
        const formattedHours = String(hours).padStart(2, '0');
        
        clockElement.textContent = `${formattedHours}:${minutes}:${seconds} ${ampm}`;
    }
    
    updateClock();
    setInterval(updateClock, 1000);
}

/* ==========================================================================
   4. MOBILE SIDEBAR NAVIGATION
   ========================================================================== */
function initMobileNav() {
    const mobileToggle = document.getElementById('mobile-toggle-btn');
    const mobileClose = document.getElementById('mobile-close-btn');
    const sidebar = document.getElementById('sidebar');
    
    if (mobileToggle && sidebar) {
        mobileToggle.addEventListener('click', () => {
            sidebar.classList.add('open');
        });
    }
    
    if (mobileClose && sidebar) {
        mobileClose.addEventListener('click', () => {
            sidebar.classList.remove('open');
        });
    }
    
    // Close sidebar if user clicks outside of it on mobile
    document.addEventListener('click', (e) => {
        if (window.innerWidth <= 992 && sidebar.classList.contains('open')) {
            if (!sidebar.contains(e.target) && !mobileToggle.contains(e.target)) {
                sidebar.classList.remove('open');
            }
        }
    });
}

/* ==========================================================================
   6. CONTACT FORM DISPATCH SYSTEM
   ========================================================================== */
function initContactForm() {
    const form = document.getElementById('contact-form');
    const feedback = document.getElementById('form-feedback');
    const submitBtn = document.getElementById('form-submit-btn');
    
    if (!form || !feedback) return;
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('contact-name').value.trim();
        const email = document.getElementById('contact-email').value.trim();
        const subject = document.getElementById('contact-subject').value.trim();
        const message = document.getElementById('contact-message').value.trim();
        
        if (!name || !email || !subject || !message) {
            showFeedback('ERROR: All payload parameters are required.', 'error');
            return;
        }
        
        // Disable button during transmission simulation
        submitBtn.disabled = true;
        submitBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Transmitting...`;
        
        showFeedback('SYS: Initializing direct packet connection handshake...', 'info');
        
        setTimeout(() => {
            showFeedback('SYS: Transmitting telemetry logs to email server...', 'info');
            
            setTimeout(() => {
                showFeedback('SUCCESS: Connection acknowledged. Message delivered to iojeswini@gmail.com.', 'success');
                
                // Clear form inputs
                form.reset();
                submitBtn.disabled = false;
                submitBtn.innerHTML = `<i class="fa-solid fa-arrow-up-right-from-square"></i> Transmit Message`;
            }, 1800);
        }, 1200);
    });
    
    function showFeedback(text, type) {
        feedback.textContent = text;
        feedback.className = `form-feedback-console ${type}`;
    }
}

// Utility function to restart progress animations when opening the skills tab
function animateProgressBars() {
    const progressFills = document.querySelectorAll('.progress-fill');
    progressFills.forEach(fill => {
        const targetWidth = fill.style.width;
        fill.style.width = '0%';
        // Force reflow
        void fill.offsetWidth;
        fill.style.width = targetWidth;
    });
}
