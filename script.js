// ============================================
// FireShield Pro - Complete JavaScript
// ============================================

// --- 1. Mobile Hamburger Menu ---
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

if (hamburger && navLinks) {
    hamburger.addEventListener('click', function(e) {
        e.stopPropagation();
        navLinks.classList.toggle('active');
        const icon = this.querySelector('i');
        if (icon) {
            icon.classList.toggle('fa-bars');
            icon.classList.toggle('fa-times');
        }
    });

    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            const icon = hamburger.querySelector('i');
            if (icon) {
                icon.classList.add('fa-bars');
                icon.classList.remove('fa-times');
            }
        });
    });

    document.addEventListener('click', function(e) {
        if (!navLinks.contains(e.target) && !hamburger.contains(e.target)) {
            navLinks.classList.remove('active');
            const icon = hamburger.querySelector('i');
            if (icon) {
                icon.classList.add('fa-bars');
                icon.classList.remove('fa-times');
            }
        }
    });
}

// --- 2. Smooth scrolling for all anchor links ---
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        const target = document.querySelector(targetId);
        if (target) {
            e.preventDefault();
            navLinks?.classList.remove('active');
            const icon = hamburger?.querySelector('i');
            if (icon) {
                icon.classList.add('fa-bars');
                icon.classList.remove('fa-times');
            }
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// --- 3. Contact Form Submission ---
const contactForm = document.querySelector('.contact-form form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = this.querySelector('input[type="text"]')?.value?.trim() || '';
        const email = this.querySelector('input[type="email"]')?.value?.trim() || '';
        const phone = this.querySelector('input[type="tel"]')?.value?.trim() || '';
        const message = this.querySelector('textarea')?.value?.trim() || '';

        if (!name || !email) {
            alert('Please fill in your name and email address.');
            return;
        }

        console.log('📨 Form submitted:');
        console.log('Name:', name);
        console.log('Email:', email);
        console.log('Phone:', phone);
        console.log('Message:', message);

        alert('✅ Thank you! A FireShield Pro representative will contact you shortly.');
        this.reset();
    });
}

// --- 4. Emergency "Call Now" Button ---
const callNowBtn = document.querySelector('.emergency .btn-primary');
if (callNowBtn) {
    callNowBtn.addEventListener('click', function(e) {
        e.preventDefault();
        alert('📞 Calling FireShield Pro Emergency Line: +1 (888) 555-FIRE');
    });
}

// --- 5. "Learn More" Buttons (System Cards) ---
document.querySelectorAll('.system-card .btn-primary.small').forEach(btn => {
    btn.addEventListener('click', function(e) {
        e.preventDefault();
        const productName = this.closest('.system-card')?.querySelector('h3')?.textContent || 'this system';
        alert(`🔍 Learn more about ${productName} — detailed product information would be displayed here.`);
    });
});

// --- 6. Service Card Click ---
document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('click', function() {
        const serviceName = this.querySelector('h3')?.textContent || 'Service';
        console.log(`ℹ️ Service selected: ${serviceName}`);
    });
});

// --- 7. Hero Buttons ---
document.querySelectorAll('.hero-buttons .btn-primary, .hero-buttons .btn-outline').forEach(btn => {
    btn.addEventListener('click', function(e) {
        e.preventDefault();
        const text = this.textContent.trim();
        if (text.includes('Quote')) {
            alert('📋 Quote request form would open here.');
            const contactSection = document.querySelector('.contact');
            if (contactSection) {
                contactSection.scrollIntoView({ behavior: 'smooth' });
            }
        } else if (text.includes('Emergency')) {
            const emergencySection = document.querySelector('.emergency');
            if (emergencySection) {
                emergencySection.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
});

// --- 8. Nav "Request Quote" Button ---
const navQuoteBtn = document.querySelector('.nav-quote');
if (navQuoteBtn) {
    navQuoteBtn.addEventListener('click', function(e) {
        e.preventDefault();
        alert('📋 Quote request form would open here.');
        const contactSection = document.querySelector('.contact');
        if (contactSection) {
            contactSection.scrollIntoView({ behavior: 'smooth' });
        }
    });
}

// --- 9. Footer Social Icons ---
document.querySelectorAll('.socials a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const platform = this.querySelector('i')?.className || 'social';
        console.log(`🔗 ${platform} link clicked (demo).`);
    });
});

// --- 10. Statistics Counter Animation ---
const statNumbers = document.querySelectorAll('.stat-number');
if (statNumbers.length > 0) {
    const observerOptions = {
        threshold: 0.3,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const text = el.textContent;
                const targetNum = parseInt(el.getAttribute('data-target')) || parseInt(text.replace(/[^0-9]/g, ''));
                if (!isNaN(targetNum)) {
                    const isPlus = text.includes('+');
                    const isSlash = text.includes('/');
                    animateNumber(el, targetNum, isPlus, isSlash);
                }
                observer.unobserve(el);
            }
        });
    }, observerOptions);

    statNumbers.forEach(el => observer.observe(el));
}

function animateNumber(el, target, isPlus, isSlash) {
    let current = 0;
    const increment = Math.ceil(target / 40);
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        let display = current;
        if (isPlus) display = current + '+';
        if (isSlash) display = current + '/7';
        el.textContent = display;
    }, 30);
}

// --- 11. Scroll-triggered fade-in animations ---
const animateElements = document.querySelectorAll(
    '.service-card, .system-card, .industry-card, .feature, .testimonial-card, .stat-item'
);

if (animateElements.length > 0) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.15 });

    animateElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = `opacity 0.6s ease ${index * 0.08}s, transform 0.6s ease ${index * 0.08}s`;
        observer.observe(el);
    });
}

// --- 12. Hero Slider Functionality (FIXED) ---
document.addEventListener('DOMContentLoaded', function() {
    // Get the slides wrapper (NOT the individual slides)
    const slidesWrapper = document.getElementById('slidesWrapper');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const totalSlides = 3;
    let currentIndex = 0;
    let autoPlayInterval;

    // Function to go to a specific slide
    function goToSlide(index) {
        if (index < 0) index = totalSlides - 1;
        if (index >= totalSlides) index = 0;
        currentIndex = index;
        
        // Move the wrapper - each slide is 100% width
        slidesWrapper.style.transform = 'translateX(-' + (currentIndex * 100) + '%)';
        
        // Update dots
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === currentIndex);
        });
    }

    // Next slide
    function nextSlide() {
        goToSlide(currentIndex + 1);
    }

    // Previous slide
    function prevSlide() {
        goToSlide(currentIndex - 1);
    }

    // Start auto-play
    function startAutoPlay() {
        stopAutoPlay();
        autoPlayInterval = setInterval(nextSlide, 4000);
    }

    // Stop auto-play
    function stopAutoPlay() {
        if (autoPlayInterval) {
            clearInterval(autoPlayInterval);
            autoPlayInterval = null;
        }
    }

    // Event listeners for dots
    dots.forEach((dot, index) => {
        dot.addEventListener('click', function() {
            stopAutoPlay();
            goToSlide(index);
            startAutoPlay();
        });
    });

    // Event listeners for arrows
    if (prevBtn && nextBtn) {
        prevBtn.addEventListener('click', function() {
            stopAutoPlay();
            prevSlide();
            startAutoPlay();
        });

        nextBtn.addEventListener('click', function() {
            stopAutoPlay();
            nextSlide();
            startAutoPlay();
        });
    }

    // Pause on hover
    const slider = document.getElementById('heroSlider');
    if (slider) {
        slider.addEventListener('mouseenter', stopAutoPlay);
        slider.addEventListener('mouseleave', startAutoPlay);
    }

    // Touch support for mobile
    let touchStartX = 0;
    let touchEndX = 0;

    if (slider) {
        slider.addEventListener('touchstart', function(e) {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        slider.addEventListener('touchend', function(e) {
            touchEndX = e.changedTouches[0].screenX;
            const diff = touchStartX - touchEndX;
            if (Math.abs(diff) > 50) {
                if (diff > 0) {
                    stopAutoPlay();
                    nextSlide();
                    startAutoPlay();
                } else {
                    stopAutoPlay();
                    prevSlide();
                    startAutoPlay();
                }
            }
        }, { passive: true });
    }

    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (e.key === 'ArrowRight') {
            stopAutoPlay();
            nextSlide();
            startAutoPlay();
        } else if (e.key === 'ArrowLeft') {
            stopAutoPlay();
            prevSlide();
            startAutoPlay();
        }
    });

    // Initialize slider - start at slide 0
    if (slidesWrapper && dots.length > 0) {
        goToSlide(0);
        startAutoPlay();
    }
});

// --- 13. Console Welcome ---
console.log('🔥 FireShield Pro — Protecting Critical Equipment Before Disaster Strikes.');
console.log('📌 Website interactive features loaded successfully.');
console.log('📞 Emergency: +1 (888) 555-FIRE');