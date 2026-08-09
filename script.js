/**
 * SAKHIR MARBLE CONSTRUCTION - INTERACTIVE JAVASCRIPT LOGIC
 * Author: Antigravity AI
 * Features:
 * 1. Mobile navigation
 * 2. Sticky navbar & Active section observer
 * 3. Smooth scrolling
 * 4. IntersectionObserver scroll animations
 * 5. Gallery filtering
 * 6. Fullscreen image lightbox modal with keyboard navigation
 * 7. Testimonial slider
 * 8. Statistics counter animation
 * 9. Contact form validation & Dynamic WhatsApp enquiry generator
 * 10. Service selection pre-filler helper
 * 11. Back-to-top button
 * 12. Subtle tilt & entrance effects
 */

document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initScrollObserver();
    initCounterAnimation();
    initGalleryFilterAndLightbox();
    initTestimonialSlider();
    initContactForm();
    initBackToTop();
    initParallaxEffect();
});

/* ==========================================================================
   1. NAVIGATION & MOBILE MENU
   ========================================================================== */
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Sticky navbar on scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle
    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            const isOpen = navMenu.classList.contains('active');
            if (isOpen) {
                closeMobileMenu();
            } else {
                openMobileMenu();
            }
        });

        // Close menu when clicking link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                closeMobileMenu();
            });
        });

        // Close menu on click outside
        document.addEventListener('click', (e) => {
            if (navMenu.classList.contains('active') && 
                !navMenu.contains(e.target) && 
                !mobileToggle.contains(e.target)) {
                closeMobileMenu();
            }
        });
    }

    function openMobileMenu() {
        navMenu.classList.add('active');
        mobileToggle.classList.add('active');
        mobileToggle.setAttribute('aria-expanded', 'true');
    }

    function closeMobileMenu() {
        navMenu.classList.remove('active');
        mobileToggle.classList.remove('active');
        mobileToggle.setAttribute('aria-expanded', 'false');
    }

    // Scroll active link highlight
    const sections = document.querySelectorAll('section[id]');
    window.addEventListener('scroll', () => {
        const scrollY = window.pageYOffset + 120;

        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 120;
            const sectionId = current.getAttribute('id');
            const targetLink = document.querySelector(`.nav-link[href*="${sectionId}"]`);

            if (targetLink) {
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    navLinks.forEach(l => l.classList.remove('active'));
                    targetLink.classList.add('active');
                }
            }
        });
    });
}

/* ==========================================================================
   2. SCROLL REVEAL OBSERVER
   ========================================================================== */
function initScrollObserver() {
    const revealElements = document.querySelectorAll('.scroll-reveal');

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    obs.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.12,
            rootMargin: '0px 0px -50px 0px'
        });

        revealElements.forEach(el => observer.observe(el));
    } else {
        // Fallback for older browsers
        revealElements.forEach(el => el.classList.add('active'));
    }
}

/* ==========================================================================
   3. STATISTICS COUNTER ANIMATION
   ========================================================================== */
function initCounterAnimation() {
    const counters = document.querySelectorAll('.counter');
    let animated = false;

    const statsSection = document.querySelector('.stats-grid');
    if (!statsSection) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !animated) {
                animated = true;
                counters.forEach(counter => {
                    const target = +counter.getAttribute('data-target');
                    const duration = 1800; // ms
                    const step = Math.ceil(target / (duration / 30));
                    let current = 0;

                    const timer = setInterval(() => {
                        current += step;
                        if (current >= target) {
                            counter.innerText = target;
                            clearInterval(timer);
                        } else {
                            counter.innerText = current;
                        }
                    }, 30);
                });
            }
        });
    }, { threshold: 0.3 });

    observer.observe(statsSection);
}

/* ==========================================================================
   4. GALLERY FILTERING & LIGHTBOX
   ========================================================================== */
function initGalleryFilterAndLightbox() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    // Lightbox elements
    const lightboxModal = document.getElementById('lightbox-modal');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxTitle = document.getElementById('lightbox-caption-title');
    const lightboxDesc = document.getElementById('lightbox-caption-desc');
    const lightboxClose = document.getElementById('lightbox-close');
    const lightboxOverlay = document.getElementById('lightbox-overlay');
    const lightboxPrev = document.getElementById('lightbox-prev');
    const lightboxNext = document.getElementById('lightbox-next');

    let visibleItems = Array.from(galleryItems);
    let currentIndex = 0;

    // Filter Click Logic
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            visibleItems = [];
            galleryItems.forEach(item => {
                const category = item.getAttribute('data-category');
                if (filterValue === 'all' || category === filterValue) {
                    item.classList.remove('hide');
                    visibleItems.push(item);
                } else {
                    item.classList.add('hide');
                }
            });
        });
    });

    // Lightbox Open Logic
    galleryItems.forEach(item => {
        const viewBtn = item.querySelector('.view-btn');
        const img = item.querySelector('img');

        const openHandler = () => {
            currentIndex = visibleItems.indexOf(item);
            if (currentIndex === -1) currentIndex = 0;
            showLightbox(currentIndex);
        };

        if (viewBtn) viewBtn.addEventListener('click', (e) => { e.stopPropagation(); openHandler(); });
        item.addEventListener('click', openHandler);
    });

    function showLightbox(index) {
        if (!visibleItems[index]) return;

        const targetItem = visibleItems[index];
        const img = targetItem.querySelector('img');
        const title = targetItem.getAttribute('data-title') || targetItem.querySelector('.gallery-item-title').innerText;
        const desc = targetItem.getAttribute('data-desc') || targetItem.querySelector('.gallery-cat').innerText;

        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightboxTitle.innerText = title;
        lightboxDesc.innerText = desc;

        lightboxModal.classList.add('active');
        lightboxModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        lightboxModal.classList.remove('active');
        lightboxModal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    function nextLightbox() {
        if (visibleItems.length === 0) return;
        currentIndex = (currentIndex + 1) % visibleItems.length;
        showLightbox(currentIndex);
    }

    function prevLightbox() {
        if (visibleItems.length === 0) return;
        currentIndex = (currentIndex - 1 + visibleItems.length) % visibleItems.length;
        showLightbox(currentIndex);
    }

    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    if (lightboxOverlay) lightboxOverlay.addEventListener('click', closeLightbox);
    if (lightboxNext) lightboxNext.addEventListener('click', nextLightbox);
    if (lightboxPrev) lightboxPrev.addEventListener('click', prevLightbox);

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (!lightboxModal.classList.contains('active')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowRight') nextLightbox();
        if (e.key === 'ArrowLeft') prevLightbox();
    });
}

/* ==========================================================================
   5. TESTIMONIAL SLIDER
   ========================================================================== */
function initTestimonialSlider() {
    const track = document.getElementById('testimonial-track');
    const slides = document.querySelectorAll('.testimonial-slide');
    const prevBtn = document.getElementById('slider-prev');
    const nextBtn = document.getElementById('slider-next');
    const dotsContainer = document.getElementById('slider-dots');

    if (!track || slides.length === 0) return;

    let currentIndex = 0;
    let autoSlideInterval;

    // Build dot indicators
    slides.forEach((_, idx) => {
        const dot = document.createElement('span');
        dot.classList.add('dot');
        if (idx === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(idx));
        dotsContainer.appendChild(dot);
    });

    const dots = dotsContainer.querySelectorAll('.dot');

    function goToSlide(index) {
        currentIndex = index;
        track.style.transform = `translateX(-${currentIndex * 100}%)`;
        
        dots.forEach((dot, i) => {
            if (i === currentIndex) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    }

    function nextSlide() {
        const nextIndex = (currentIndex + 1) % slides.length;
        goToSlide(nextIndex);
    }

    function prevSlide() {
        const prevIndex = (currentIndex - 1 + slides.length) % slides.length;
        goToSlide(prevIndex);
    }

    if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); resetTimer(); });
    if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); resetTimer(); });

    function startTimer() {
        autoSlideInterval = setInterval(nextSlide, 5000);
    }

    function resetTimer() {
        clearInterval(autoSlideInterval);
        startTimer();
    }

    // Pause on hover
    const wrapper = document.querySelector('.testimonial-slider-wrapper');
    if (wrapper) {
        wrapper.addEventListener('mouseenter', () => clearInterval(autoSlideInterval));
        wrapper.addEventListener('mouseleave', startTimer);
    }

    startTimer();
}

/* ==========================================================================
   6. CONTACT FORM & WHATSAPP ENQUIRY GENERATOR
   ========================================================================== */
function initContactForm() {
    const form = document.getElementById('enquiry-form');
    if (!form) return;

    const nameInput = document.getElementById('fullName');
    const phoneInput = document.getElementById('phoneNumber');
    const emailInput = document.getElementById('emailAddress');
    const projectSelect = document.getElementById('projectType');
    const messageInput = document.getElementById('message');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        let isValid = true;

        // Reset errors
        document.querySelectorAll('.error-msg').forEach(el => el.classList.remove('show'));
        document.querySelectorAll('.form-input, .form-select, .form-textarea').forEach(el => el.classList.remove('invalid'));

        // Validate Name
        if (!nameInput.value.trim() || nameInput.value.trim().length < 2) {
            showError('fullName');
            isValid = false;
        }

        // Validate Phone (Indian standard: 10 digits starting 6-9 or with +91)
        const phoneClean = phoneInput.value.trim().replace(/[\s\-]/g, '');
        const phoneRegex = /^(\+91)?[6-9]\d{9}$/;
        if (!phoneRegex.test(phoneClean)) {
            showError('phoneNumber');
            isValid = false;
        }

        // Validate Email if entered
        if (emailInput.value.trim() !== '') {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(emailInput.value.trim())) {
                showError('emailAddress');
                isValid = false;
            }
        }

        // Validate Service Select
        if (!projectSelect.value) {
            showError('projectType');
            isValid = false;
        }

        // Validate Message
        if (!messageInput.value.trim() || messageInput.value.trim().length < 5) {
            showError('message');
            isValid = false;
        }

        if (isValid) {
            // Generate WhatsApp Redirect Link
            const name = nameInput.value.trim();
            const phone = phoneInput.value.trim();
            const email = emailInput.value.trim() || 'Not Provided';
            const service = projectSelect.value;
            const message = messageInput.value.trim();

            const textMessage = `Hello Sakhir Marble Construction,\nI would like to enquire about your services.\n\n` +
                                `*Name:* ${name}\n` +
                                `*Phone:* ${phone}\n` +
                                `*Email:* ${email}\n` +
                                `*Project Service:* ${service}\n` +
                                `*Message:* ${message}`;

            const encodedMessage = encodeURIComponent(textMessage);
            const whatsappURL = `https://wa.me/917872020484?text=${encodedMessage}`;

            // Open WhatsApp in new tab
            window.open(whatsappURL, '_blank');
        }
    });

    function showError(fieldId) {
        const input = document.getElementById(fieldId);
        const errEl = document.getElementById(`err-${fieldId}`);
        if (input) input.classList.add('invalid');
        if (errEl) errEl.classList.add('show');
    }
}

/**
 * Helper to pre-select service when clicking "Learn More" in service cards
 */
function setSelectService(serviceName) {
    const projectSelect = document.getElementById('projectType');
    if (!projectSelect) return;

    for (let i = 0; i < projectSelect.options.length; i++) {
        if (projectSelect.options[i].value.toLowerCase().includes(serviceName.toLowerCase())) {
            projectSelect.selectedIndex = i;
            break;
        }
    }
}

/* ==========================================================================
   7. BACK TO TOP BUTTON
   ========================================================================== */
function initBackToTop() {
    const backToTopBtn = document.getElementById('back-to-top');
    if (!backToTopBtn) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

/* ==========================================================================
   8. SUBTLE PARALLAX / MOUSE INTERACTION
   ========================================================================== */
function initParallaxEffect() {
    const hero = document.getElementById('hero');
    const heroContent = document.querySelector('.hero-content');

    if (hero && heroContent && window.innerWidth > 992) {
        hero.addEventListener('mousemove', (e) => {
            const { clientX, clientY } = e;
            const xPos = (clientX / window.innerWidth - 0.5) * 15;
            const yPos = (clientY / window.innerHeight - 0.5) * 15;

            heroContent.style.transform = `translate3d(${xPos}px, ${yPos}px, 0)`;
        });

        hero.addEventListener('mouseleave', () => {
            heroContent.style.transform = 'translate3d(0, 0, 0)';
            heroContent.style.transition = 'transform 0.5s ease';
        });
    }
}
