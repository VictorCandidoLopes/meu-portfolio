// DigitalBoost Landing Page JavaScript - Fixed Version

document.addEventListener('DOMContentLoaded', function() {
    console.log('Initializing DigitalBoost landing page...');
    
    // DOM Elements
    const header = document.getElementById('header');
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const backToTopBtn = document.getElementById('back-to-top');
    const leadForm = document.getElementById('lead-form');
    const submitBtn = document.getElementById('submit-btn');
    const successModal = document.getElementById('success-modal');
    const modalClose = document.getElementById('modal-close');
    const modalOverlay = document.getElementById('modal-overlay');

    // Mobile Navigation Toggle
    function initMobileNav() {
        if (!navToggle || !navMenu) return;
        
        navToggle.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            console.log('Nav toggle clicked');
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
            
            // Prevent body scroll when menu is open
            if (navMenu.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        });

        // Close mobile menu when clicking on nav links
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navToggle.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });

        // Close mobile menu when clicking outside
        document.addEventListener('click', function(e) {
            if (navMenu.classList.contains('active') && 
                !navMenu.contains(e.target) && 
                !navToggle.contains(e.target)) {
                navToggle.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }

    // Smooth Scrolling for Navigation Links
    function initSmoothScrolling() {
        console.log('Initializing smooth scrolling...');
        
        // Handle all navigation links
        const allNavLinks = document.querySelectorAll('a[href^="#"]');
        
        allNavLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                console.log('Nav link clicked:', href);
                
                if (href && href.startsWith('#') && href !== '#') {
                    e.preventDefault();
                    
                    const targetId = href.substring(1);
                    const targetElement = document.getElementById(targetId);
                    
                    console.log('Target element:', targetElement);
                    
                    if (targetElement) {
                        const headerHeight = header ? header.offsetHeight : 70;
                        const targetPosition = targetElement.offsetTop - headerHeight - 20;
                        
                        console.log('Scrolling to position:', targetPosition);
                        
                        window.scrollTo({
                            top: Math.max(0, targetPosition),
                            behavior: 'smooth'
                        });
                        
                        // Close mobile menu if open
                        if (navToggle && navMenu) {
                            navToggle.classList.remove('active');
                            navMenu.classList.remove('active');
                            document.body.style.overflow = '';
                        }
                    }
                }
            });
        });
    }

    // Header Scroll Effect
    function initHeaderScroll() {
        if (!header) return;
        
        window.addEventListener('scroll', function() {
            const currentScrollY = window.scrollY;
            
            if (currentScrollY > 50) {
                header.style.background = 'rgba(255, 255, 255, 0.98)';
                header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
            } else {
                header.style.background = 'rgba(255, 255, 255, 0.95)';
                header.style.boxShadow = 'none';
            }
        });
    }

    // Back to Top Button
    function initBackToTop() {
        if (!backToTopBtn) return;
        
        window.addEventListener('scroll', function() {
            if (window.scrollY > 300) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        });

        backToTopBtn.addEventListener('click', function(e) {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // Form Validation
    function validateField(field) {
        if (!field) return true;
        
        const value = field.value.trim();
        const fieldName = field.name;
        const errorElement = document.getElementById(fieldName + '-error');
        let isValid = true;
        let errorMessage = '';

        // Clear previous error state
        field.classList.remove('error');
        if (errorElement) errorElement.textContent = '';

        // Validation logic based on field name
        switch (fieldName) {
            case 'nome':
                if (!value) {
                    errorMessage = 'Nome é obrigatório';
                    isValid = false;
                } else if (value.length < 2) {
                    errorMessage = 'Nome deve ter pelo menos 2 caracteres';
                    isValid = false;
                } else if (!/^[a-zA-ZÀ-ÿ\u00C0-\u017F\s]+$/.test(value)) {
                    errorMessage = 'Nome deve conter apenas letras e espaços';
                    isValid = false;
                }
                break;

            case 'email':
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!value) {
                    errorMessage = 'E-mail é obrigatório';
                    isValid = false;
                } else if (!emailRegex.test(value)) {
                    errorMessage = 'Por favor, insira um e-mail válido';
                    isValid = false;
                }
                break;

            case 'telefone':
                // Phone is optional, but if provided should be valid
                if (value && !/^[\d\s\(\)\-\+]+$/.test(value.replace(/\D/g, ''))) {
                    errorMessage = 'Por favor, insira um telefone válido';
                    isValid = false;
                }
                break;

            case 'negocio':
                if (!value || value === '') {
                    errorMessage = 'Por favor, selecione o tipo de negócio';
                    isValid = false;
                }
                break;
        }

        // Apply error state
        if (!isValid) {
            field.classList.add('error');
            if (errorElement) {
                errorElement.textContent = errorMessage;
            }
        }

        return isValid;
    }

    // Phone Mask
    function initPhoneMask() {
        const phoneField = document.getElementById('telefone');
        if (!phoneField) return;
        
        phoneField.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            
            // Format phone number
            if (value.length <= 11) {
                if (value.length > 2) {
                    value = value.replace(/^(\d{2})(\d)/g, '($1) $2');
                }
                if (value.length > 9) {
                    value = value.replace(/(\d)(\d{4})$/, '$1-$2');
                }
            }
            
            e.target.value = value;
        });
        
        phoneField.addEventListener('keypress', function(e) {
            // Allow only numbers and control keys
            if (!/[\d\(\)\s\-]/.test(e.key) && !['Backspace', 'Delete', 'Tab', 'Enter'].includes(e.key)) {
                e.preventDefault();
            }
        });
    }

    // Form Submission
    function initFormSubmission() {
        if (!leadForm) return;
        
        const formFields = leadForm.querySelectorAll('input, select');
        
        // Real-time validation on blur
        formFields.forEach(field => {
            if (field.hasAttribute('required') || field.name === 'telefone') {
                field.addEventListener('blur', function() {
                    validateField(this);
                });

                field.addEventListener('input', function() {
                    // Clear error state on input
                    if (this.classList.contains('error')) {
                        validateField(this);
                    }
                });
            }
        });

        leadForm.addEventListener('submit', function(e) {
            e.preventDefault();
            console.log('Form submitted');
            
            // Validate all required fields
            let isFormValid = true;
            const requiredFields = leadForm.querySelectorAll('input[required], select[required]');
            const phoneField = document.getElementById('telefone'); // Optional but validate if filled
            
            // Add phone field to validation if it has a value
            const fieldsToValidate = Array.from(requiredFields);
            if (phoneField && phoneField.value.trim()) {
                fieldsToValidate.push(phoneField);
            }
            
            fieldsToValidate.forEach(field => {
                if (!validateField(field)) {
                    isFormValid = false;
                }
            });

            if (!isFormValid) {
                console.log('Form validation failed');
                // Focus on first error field
                const firstError = leadForm.querySelector('.error');
                if (firstError) {
                    firstError.focus();
                    firstError.scrollIntoView({ 
                        behavior: 'smooth', 
                        block: 'center' 
                    });
                }
                return;
            }

            console.log('Form is valid, submitting...');
            
            // Show loading state
            submitBtn.classList.add('loading');
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';

            // Simulate form submission
            setTimeout(() => {
                console.log('Form submission complete');
                
                // Reset button
                submitBtn.classList.remove('loading');
                submitBtn.disabled = false;
                submitBtn.innerHTML = '<i class="fas fa-rocket"></i> Quero Minha Análise Gratuita';

                // Show success modal
                showSuccessModal();

                // Reset form
                leadForm.reset();
                
                // Clear any error states
                const errorFields = leadForm.querySelectorAll('.error');
                errorFields.forEach(field => field.classList.remove('error'));
                
                const errorMessages = leadForm.querySelectorAll('.form-error');
                errorMessages.forEach(error => error.textContent = '');

                // Track conversion
                trackConversion();

            }, 2000);
        });
    }

    // Success Modal Functions
    function showSuccessModal() {
        if (!successModal) return;
        
        console.log('Showing success modal');
        successModal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
        
        // Focus on close button
        if (modalClose) {
            modalClose.focus();
        }
    }

    function hideSuccessModal() {
        if (!successModal) return;
        
        console.log('Hiding success modal');
        successModal.classList.add('hidden');
        document.body.style.overflow = '';
    }

    function initModal() {
        if (!successModal) return;
        
        // Close button
        if (modalClose) {
            modalClose.addEventListener('click', function(e) {
                e.preventDefault();
                hideSuccessModal();
            });
        }
        
        // Overlay click
        if (modalOverlay) {
            modalOverlay.addEventListener('click', hideSuccessModal);
        }
        
        // Escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && !successModal.classList.contains('hidden')) {
                hideSuccessModal();
            }
        });
    }

    // Conversion Tracking
    function trackConversion() {
        console.log('Lead conversion tracked successfully!');
        
        // Google Analytics 4
        if (typeof gtag !== 'undefined') {
            gtag('event', 'generate_lead', {
                currency: 'BRL',
                value: 100
            });
        }

        // Facebook Pixel
        if (typeof fbq !== 'undefined') {
            fbq('track', 'Lead');
        }
    }

    // Scroll Animations
    function initScrollAnimations() {
        const animatedElements = document.querySelectorAll('.benefit-card, .testimonial-card');
        
        if (!window.IntersectionObserver) return;
        
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-on-scroll', 'animated');
                }
            });
        }, observerOptions);

        animatedElements.forEach(element => {
            element.classList.add('animate-on-scroll');
            observer.observe(element);
        });
    }

    // Analytics Integration
    function initAnalytics() {
        // Track scroll depth
        let maxScroll = 0;
        const milestones = [25, 50, 75, 100];
        const trackedMilestones = new Set();

        const trackScroll = throttle(function() {
            const scrollPercent = Math.round((window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100);
            
            if (scrollPercent > maxScroll) {
                maxScroll = scrollPercent;
                
                milestones.forEach(milestone => {
                    if (scrollPercent >= milestone && !trackedMilestones.has(milestone)) {
                        trackedMilestones.add(milestone);
                        console.log(`Scroll milestone: ${milestone}%`);
                        
                        if (typeof gtag !== 'undefined') {
                            gtag('event', 'scroll', {
                                event_category: 'engagement',
                                event_label: `${milestone}%`,
                                value: milestone
                            });
                        }
                    }
                });
            }
        }, 250);

        window.addEventListener('scroll', trackScroll);

        // Track CTA clicks
        const ctaButtons = document.querySelectorAll('.btn--primary');
        ctaButtons.forEach((button, index) => {
            button.addEventListener('click', function() {
                console.log(`CTA clicked: ${button.textContent.trim()}`);
                
                if (typeof gtag !== 'undefined') {
                    gtag('event', 'click', {
                        event_category: 'cta',
                        event_label: button.textContent.trim(),
                        event_position: index + 1
                    });
                }
            });
        });
    }

    // Error Handling
    window.addEventListener('error', function(e) {
        console.error('JavaScript error:', e.error);
        
        if (typeof gtag !== 'undefined') {
            gtag('event', 'exception', {
                description: e.error?.message || 'Unknown error',
                fatal: false
            });
        }
    });

    // Initialize all modules
    try {
        console.log('Starting initialization...');
        
        initMobileNav();
        console.log('✓ Mobile navigation initialized');
        
        initSmoothScrolling();
        console.log('✓ Smooth scrolling initialized');
        
        initHeaderScroll();
        console.log('✓ Header scroll effect initialized');
        
        initBackToTop();
        console.log('✓ Back to top button initialized');
        
        initPhoneMask();
        console.log('✓ Phone mask initialized');
        
        initFormSubmission();
        console.log('✓ Form submission initialized');
        
        initModal();
        console.log('✓ Modal initialized');
        
        initScrollAnimations();
        console.log('✓ Scroll animations initialized');
        
        initAnalytics();
        console.log('✓ Analytics initialized');
        
        console.log('🚀 DigitalBoost landing page initialized successfully!');
        
    } catch (error) {
        console.error('❌ Error initializing landing page:', error);
    }
});

// Utility Functions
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

function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Additional safety checks
if (document.readyState === 'loading') {
    console.log('Document still loading, waiting for DOMContentLoaded...');
} else {
    console.log('Document already loaded');
}