/* ================= PROFESSIONAL PORTFOLIO ENGINE ================= */

// ================= DOM Elements =================
const menuToggle = document.querySelector('#menu');
const navbar = document.querySelector('.navbar');
const header = document.querySelector('.header');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section');
const scrollToTop = document.querySelector('.scroll-to-top');
const contactForm = document.querySelector('.contact-form');
const yearElement = document.getElementById('year');
const buttons = document.querySelectorAll('.btn');

// ================= Application State =================
const appState = {
    scrollY: 0,
    menuOpen: false,
    isScrolling: false,
    theme: 'dark'
};

// ================= Initialize Application =================
document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 Professional Portfolio Initialized');
    
    // Set current year
    if (yearElement) yearElement.textContent = new Date().getFullYear();
    
    // Setup event listeners
    setupEventListeners();
    setupIntersectionObserver();
    setupSmoothScroll();
});

// ================= Event Listeners Setup =================
function setupEventListeners() {
    // Menu toggle
    if (menuToggle) menuToggle.addEventListener('click', toggleMenu);
    
    // Navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            handleNavClick(e);
        });
    });
    
    // Scroll events
    window.addEventListener('scroll', () => {
        handleScroll();
    }, { passive: true });
    
    // Scroll to top button
    scrollToTop?.addEventListener('click', scrollToTopFunc);
    
    // Form submission
    contactForm?.addEventListener('submit', handleFormSubmit);
    
    // Button effects
    buttons.forEach(btn => {
        btn.addEventListener('click', createRipple);
    });
    
    // Keyboard navigation
    document.addEventListener('keydown', handleKeyboard);
    document.addEventListener('mousedown', () => {
        document.body.classList.remove('keyboard-nav');
    });
}

// ================= Menu Toggle =================
function toggleMenu() {
    appState.menuOpen = !appState.menuOpen;
    navbar.classList.toggle('active', appState.menuOpen);
    menuToggle.setAttribute('aria-expanded', appState.menuOpen);
    
    // Change icon
    menuToggle.innerHTML = appState.menuOpen 
        ? '<i class="bx bx-x"></i>' 
        : '<i class="bx bx-menu"></i>';
}

// ================= Navigation Click Handler =================
function handleNavClick(e) {
    e.preventDefault();
    
    // Close menu on mobile
    if (appState.menuOpen) {
        toggleMenu();
    }
    
    // Get target section
    const href = e.target.getAttribute('href');
    const target = document.querySelector(href);
    
    if (target) {
        // Update active link
        navLinks.forEach(link => link.classList.remove('active'));
        e.target.classList.add('active');
        
        // Smooth scroll
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// ================= Scroll Handler =================
function handleScroll() {
    appState.scrollY = window.scrollY;
    
    // Header effect
    if (appState.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
    
    // Show/hide scroll to top button
    if (appState.scrollY > 300) {
        scrollToTop?.classList.add('show');
    } else {
        scrollToTop?.classList.remove('show');
    }
    
    // Update active nav link based on scroll position
    updateActiveSection();
}

// ================= Update Active Section =================
function updateActiveSection() {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (appState.scrollY >= sectionTop - 200) {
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

// ================= Scroll to Top =================
function scrollToTopFunc() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// ================= Smooth Scroll Setup =================
function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
}

// ================= Intersection Observer for Animations =================
function setupIntersectionObserver() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                
                // Stagger animations for multiple elements
                const children = entry.target.querySelectorAll('.skill-card, .timeline-item, .detail-item');
                children.forEach((child, index) => {
                    child.style.animation = `fadeInUp 0.6s ease ${index * 0.1}s forwards`;
                    child.style.opacity = '0';
                });
            }
        });
    }, observerOptions);
    
    // Observe all major elements
    document.querySelectorAll('section, .skill-card, .timeline-item, .detail-item').forEach(el => {
        observer.observe(el);
    });
}

// ================= Form Submission =================
function handleFormSubmit(e) {
    e.preventDefault();
    
    // Get form elements
    const inputs = contactForm.querySelectorAll('input, textarea');
    let isValid = true;
    
    // Validate form
    inputs.forEach(input => {
        if (!validateInput(input)) {
            isValid = false;
            input.classList.add('error');
        } else {
            input.classList.remove('error');
        }
    });
    
    if (!isValid) {
        showToast('Please fill all required fields correctly', 'error');
        return;
    }
    
    // Disable submit button
    const submitBtn = contactForm.querySelector('[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="bx bx-loader-alt" style="animation: spin 1s linear infinite;"></i> Sending...';
    
    // Simulate form submission
    setTimeout(() => {
        contactForm.reset();
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
        
        // Remove error styles
        inputs.forEach(input => input.classList.remove('error'));
        
        showToast('✅ Message sent successfully! I\'ll get back to you soon.', 'success');
    }, 1500);
}

// ================= Form Input Validation =================
function validateInput(input) {
    const value = input.value.trim();
    
    if (!value) return false;
    
    if (input.type === 'email') {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(value);
    }
    
    if (input.type === 'text' && input.placeholder.toLowerCase().includes('name')) {
        return value.length >= 2;
    }
    
    if (input.type === 'tel') {
        return value.length >= 10 || value === '';
    }
    
    return true;
}

// ================= Toast Notification =================
function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `<span>${message}</span>`;
    
    // Add styles if not already present
    if (!document.querySelector('style[data-toast]')) {
        const style = document.createElement('style');
        style.setAttribute('data-toast', 'true');
        style.textContent = `
            .toast {
                position: fixed;
                bottom: 30px;
                right: 30px;
                padding: 16px 24px;
                border-radius: 8px;
                font-weight: 500;
                z-index: 1000;
                animation: slideInRight 0.3s ease forwards;
                max-width: 400px;
                box-shadow: 0 8px 32px rgba(0, 255, 200, 0.2);
                font-size: 1rem;
            }
            
            .toast-success {
                background: linear-gradient(135deg, #00ffc8, #64c8ff);
                color: #0a0e27;
            }
            
            .toast-error {
                background: linear-gradient(135deg, #ff006e, #ff4da6);
                color: white;
            }
            
            .toast-info {
                background: rgba(100, 200, 255, 0.9);
                color: white;
            }
            
            @keyframes slideInRight {
                from {
                    opacity: 0;
                    transform: translateX(100px);
                }
                to {
                    opacity: 1;
                    transform: translateX(0);
                }
            }
            
            @keyframes slideOutRight {
                from {
                    opacity: 1;
                    transform: translateX(0);
                }
                to {
                    opacity: 0;
                    transform: translateX(100px);
                }
            }
            
            @keyframes spin {
                to { transform: rotate(360deg); }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(toast);
    
    // Remove toast after 3 seconds
    setTimeout(() => {
        toast.style.animation = 'slideOutRight 0.3s ease forwards';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// ================= Ripple Effect =================
function createRipple(e) {
    const button = e.currentTarget;
    const ripple = document.createElement('span');
    
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.className = 'ripple';
    
    // Add ripple styles if not already present
    if (!document.querySelector('style[data-ripple]')) {
        const style = document.createElement('style');
        style.setAttribute('data-ripple', 'true');
        style.textContent = `
            .ripple {
                position: absolute;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.5);
                transform: scale(0);
                animation: ripple-animation 0.6s ease-out;
                pointer-events: none;
            }
            
            @keyframes ripple-animation {
                to {
                    transform: scale(4);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    button.appendChild(ripple);
    
    setTimeout(() => ripple.remove(), 600);
}

// ================= Keyboard Navigation =================
function handleKeyboard(e) {
    // Close menu on Escape
    if (e.key === 'Escape' && appState.menuOpen) {
        toggleMenu();
    }
    
    // Tab navigation
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-nav');
    }
}

// ================= Parallax Effect on Images =================
function setupParallax() {
    const images = document.querySelectorAll('img:not(.hero-image img):not(.about-image img)');
    
    window.addEventListener('scroll', () => {
        images.forEach(img => {
            const scrollY = window.scrollY;
            const rect = img.getBoundingClientRect();
            
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                const offset = (scrollY - img.offsetTop) * 0.2;
                img.style.transform = `translateY(${offset}px)`;
            }
        });
    }, { passive: true });
}

// ================= Performance Optimization =================
window.addEventListener('load', () => {
    console.log('✅ All resources loaded - Portfolio ready');
    setupParallax();
});

// ================= Prevent Memory Leaks =================
window.addEventListener('beforeunload', () => {
    // Cleanup if needed
    document.removeEventListener('DOMContentLoaded', setupEventListeners);
});

// Add keyboard nav styles
if (!document.querySelector('style[data-keyboard]')) {
    const style = document.createElement('style');
    style.setAttribute('data-keyboard', 'true');
    style.textContent = `
        .keyboard-nav *:focus {
            outline: 2px solid #00ffc8;
            outline-offset: 2px;
        }
        
        input.error,
        textarea.error {
            animation: shake 0.3s ease !important;
            border-color: #ff006e !important;
        }
        
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-5px); }
            75% { transform: translateX(5px); }
        }
    `;
    document.head.appendChild(style);
}

console.log('✨ Professional Portfolio Engine Ready');
