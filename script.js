/* ========================================
   INITIALIZATION & DOM READY
   ======================================== */

document.addEventListener('DOMContentLoaded', function() {
    initializeTyped();
    initializeAOS();
    initializeNavbar();
    initializeScrollToTop();
    initializeContactForm();
    initializeSmoothScroll();
    updateActiveNavLink();
});

/* ========================================
   TYPED.JS - TYPING ANIMATION
   ======================================== */

function initializeTyped() {
    const typed = new Typed('#typed', {
        strings: [
            'UI/UX Designer',
            'Frontend Enthusiast',
            'Graphic Designer'
        ],
        typeSpeed: 50,
        backSpeed: 30,
        backDelay: 2000,
        loop: true,
        cursorChar: '|',
        showCursor: true
    });
}

/* ========================================
   AOS - ANIMATE ON SCROLL
   ======================================== */

function initializeAOS() {
    AOS.init({
        duration: 800,
        offset: 100,
        delay: 0,
        easing: 'ease-in-out-cubic',
        once: false,
        mirror: false
    });
}

/* ========================================
   NAVBAR FUNCTIONALITY
   ======================================== */

function initializeNavbar() {
    const navbar = document.querySelector('.navbar-scroll');
    const navbarCollapse = document.querySelector('.navbar-collapse');

    // Smooth background transition on scroll
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Close mobile menu when link is clicked
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            // Remove active class from all links
            navLinks.forEach(l => l.classList.remove('active'));
            
            // Add active class to clicked link
            this.classList.add('active');
            
            // Close the menu
            const bsCollapse = new bootstrap.Collapse(navbarCollapse, {
                toggle: false
            });
            bsCollapse.hide();
        });
    });
}

/* ========================================
   SMOOTH SCROLLING
   ======================================== */

function initializeSmoothScroll() {
    // Update active nav link on scroll
    window.addEventListener('scroll', updateActiveNavLink);
}

function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');

    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
}

/* ========================================
   SCROLL TO TOP BUTTON
   ======================================== */

function initializeScrollToTop() {
    const scrollToTopButton = document.getElementById('scrollToTop');

    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            scrollToTopButton.classList.add('show');
        } else {
            scrollToTopButton.classList.remove('show');
        }
    });

    scrollToTopButton.addEventListener('click', function(e) {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

/* ========================================
   CONTACT FORM VALIDATION
   ======================================== */

function initializeContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const subject = document.getElementById('subject').value.trim();
            const message = document.getElementById('message').value.trim();

            // Clear previous errors
            clearFormErrors();

            // Validate form
            let isValid = true;

            if (name === '') {
                showError('nameError');
                isValid = false;
            }

            if (email === '' || !isValidEmail(email)) {
                showError('emailError');
                isValid = false;
            }

            if (subject === '') {
                showError('subjectError');
                isValid = false;
            }

            if (message === '') {
                showError('messageError');
                isValid = false;
            }

            // If form is valid, show success message
            if (isValid) {
                // Show success message
                const successMessage = document.getElementById('successMessage');
                successMessage.classList.remove('d-none');
                
                // Scroll to success message
                successMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                
                // Reset form
                contactForm.reset();

                // Hide success message after 5 seconds
                setTimeout(function() {
                    successMessage.classList.add('d-none');
                }, 5000);
            }
        });
    }
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showError(errorId) {
    const errorElement = document.getElementById(errorId);
    if (errorElement) {
        errorElement.classList.remove('d-none');
    }
}

function clearFormErrors() {
    const errors = document.querySelectorAll('.text-danger');
    errors.forEach(error => {
        error.classList.add('d-none');
    });
}

/* ========================================
   ADDITIONAL INTERACTIONS
   ======================================== */

// Prevent default link behavior for #
document.addEventListener('click', function(e) {
    if (e.target.tagName === 'A' && e.target.getAttribute('href') === '#') {
        e.preventDefault();
    }
});

// Optional: Add custom scroll animations
window.addEventListener('scroll', function() {
    // You can add additional scroll-based effects here if needed
});

/* ========================================
   PERFORMANCE OPTIMIZATIONS
   ======================================== */

// Debounce function for scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Optional: Lazy load images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => imageObserver.observe(img));
}

/* ========================================
   ACCESSIBILITY ENHANCEMENTS
   ======================================== */

// Keyboard navigation for dropdown menus
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        // Close any open menus
        const navbarCollapse = document.querySelector('.navbar-collapse');
        if (navbarCollapse.classList.contains('show')) {
            const bsCollapse = new bootstrap.Collapse(navbarCollapse, {
                toggle: false
            });
            bsCollapse.hide();
        }
    }
});

/* ========================================
   LOG INITIALIZATION
   ======================================== */

console.log('Portfolio website initialized successfully');
