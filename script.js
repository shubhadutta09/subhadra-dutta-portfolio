// Typing Animation for Hero Section
class TypingAnimation {
    constructor(element, phrases, speed = 100, pause = 2000) {
        this.element = element;
        this.phrases = phrases;
        this.speed = speed;
        this.pause = pause;
        this.phraseIndex = 0;
        this.charIndex = 0;
        this.isDeleting = false;
        this.init();
    }

    init() {
        this.type();
    }

    type() {
        const currentPhrase = this.phrases[this.phraseIndex];
        
        if (this.isDeleting) {
            this.element.textContent = currentPhrase.substring(0, this.charIndex - 1);
            this.charIndex--;
        } else {
            this.element.textContent = currentPhrase.substring(0, this.charIndex + 1);
            this.charIndex++;
        }

        let typeSpeed = this.speed;

        if (this.isDeleting) {
            typeSpeed /= 2;
        }

        // If word is complete
        if (!this.isDeleting && this.charIndex === currentPhrase.length) {
            typeSpeed = this.pause;
            this.isDeleting = true;
        } else if (this.isDeleting && this.charIndex === 0) {
            this.isDeleting = false;
            this.phraseIndex = (this.phraseIndex + 1) % this.phrases.length;
            typeSpeed = 500;
        }

        setTimeout(() => this.type(), typeSpeed);
    }
}

// Scroll Animations
class ScrollAnimations {
    constructor() {
        this.observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        this.init();
    }

    init() {
        this.setupObserver();
        this.animateOnScroll();
    }

    setupObserver() {
        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, this.observerOptions);

        // Observe elements for animation
        const animatedElements = document.querySelectorAll('.about-card, .work-item, .skill-item, .contact-item');
        animatedElements.forEach(el => {
            el.classList.add('fade-in');
            this.observer.observe(el);
        });
    }

    animateOnScroll() {
        window.addEventListener('scroll', () => {
            this.updateNavbar();
            this.animateWorkItems();
        });
    }

    updateNavbar() {
        const navbar = document.getElementById('navbar');
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }

    animateWorkItems() {
        const workItems = document.querySelectorAll('.work-item');
        workItems.forEach((item, index) => {
            const rect = item.getBoundingClientRect();
            const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
            
            if (isVisible && !item.classList.contains('animated')) {
                setTimeout(() => {
                    item.classList.add('fade-in', 'visible');
                    item.classList.add('animated');
                }, index * 100);
            }
        });
    }
}

// Mobile Navigation
class MobileNav {
    constructor() {
        this.hamburger = document.getElementById('hamburger');
        this.navMenu = document.getElementById('nav-menu');
        this.navLinks = document.querySelectorAll('.nav-link');
        this.init();
    }

    init() {
        this.hamburger.addEventListener('click', () => this.toggleMenu());
        this.navLinks.forEach(link => {
            link.addEventListener('click', () => this.closeMenu());
        });
    }

    toggleMenu() {
        this.hamburger.classList.toggle('active');
        this.navMenu.classList.toggle('active');
    }

    closeMenu() {
        this.hamburger.classList.remove('active');
        this.navMenu.classList.remove('active');
    }
}

// Smooth Scrolling for Navigation Links
class SmoothScroll {
    constructor() {
        this.init();
    }

    init() {
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    const offsetTop = targetSection.offsetTop - 80; // Account for navbar height
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            });
        });

        // Scroll to work section from hero button
        const viewWorkBtn = document.querySelector('a[href="#work"]');
        if (viewWorkBtn) {
            viewWorkBtn.addEventListener('click', (e) => {
                e.preventDefault();
                const workSection = document.querySelector('#work');
                if (workSection) {
                    const offsetTop = workSection.offsetTop - 80;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            });
        }
    }
}

// Contact Form Handler
class ContactForm {
    constructor() {
        this.form = document.getElementById('contactForm');
        this.init();
    }

    init() {
        if (this.form) {
            this.form.addEventListener('submit', (e) => this.handleSubmit(e));
        }
    }

    handleSubmit(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(this.form);
        const data = Object.fromEntries(formData);
        
        // Simple validation
        if (!this.validateForm(data)) {
            return;
        }

        // Simulate form submission (since we're not using a backend)
        this.showSubmissionFeedback();
        this.form.reset();
    }

    validateForm(data) {
        const required = ['name', 'email', 'subject', 'message'];
        for (let field of required) {
            if (!data[field] || data[field].trim() === '') {
                this.showError(`Please fill in the ${field} field.`);
                return false;
            }
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(data.email)) {
            this.showError('Please enter a valid email address.');
            return false;
        }

        return true;
    }

    showError(message) {
        // Create temporary error message
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.style.cssText = `
            background: #ff6b6b;
            color: white;
            padding: 1rem;
            border-radius: 5px;
            margin-bottom: 1rem;
            animation: slideIn 0.3s ease;
        `;
        errorDiv.textContent = message;
        
        this.form.insertBefore(errorDiv, this.form.firstChild);
        
        setTimeout(() => errorDiv.remove(), 5000);
    }

    showSubmissionFeedback() {
        // Create success message
        const successDiv = document.createElement('div');
        successDiv.className = 'success-message';
        successDiv.style.cssText = `
            background: var(--primary-color);
            color: white;
            padding: 1rem;
            border-radius: 5px;
            margin-bottom: 1rem;
            animation: slideIn 0.3s ease;
        `;
        successDiv.textContent = 'Thank you for your message! I\'ll get back to you soon.';
        
        this.form.insertBefore(successDiv, this.form.firstChild);
        
        setTimeout(() => successDiv.remove(), 5000);
    }
}

// Work Item Interactions
class WorkInteractions {
    constructor() {
        this.workItems = document.querySelectorAll('.work-item');
        this.init();
    }

    init() {
        this.workItems.forEach(item => {
            item.addEventListener('mouseenter', () => this.onHover(item));
            item.addEventListener('mouseleave', () => this.onLeave(item));
            item.addEventListener('click', () => this.onClick(item));
        });
    }

    onHover(item) {
        const placeholder = item.querySelector('.work-placeholder');
        if (placeholder) {
            placeholder.style.transform = 'scale(1.1) rotate(5deg)';
        }
    }

    onLeave(item) {
        const placeholder = item.querySelector('.work-placeholder');
        if (placeholder) {
            placeholder.style.transform = 'scale(1) rotate(0deg)';
        }
    }

    onClick(item) {
        // Add a subtle bounce effect
        item.style.transform = 'scale(0.98)';
        setTimeout(() => {
            item.style.transform = '';
        }, 150);

        // You could expand this to show more details, open modals, etc.
        console.log('Clicked work item:', item.querySelector('h3').textContent);
    }
}

// Parallax Effects for Hero Section
class ParallaxEffects {
    constructor() {
        this.floatingElements = document.querySelectorAll('.float-element');
        this.init();
    }

    init() {
        if (window.innerWidth > 768) {
            window.addEventListener('scroll', () => this.updateParallax());
            window.addEventListener('mousemove', (e) => this.updateMouseParallax(e));
        }
    }

    updateParallax() {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        
        this.floatingElements.forEach((element, index) => {
            const speed = (index + 1) * 0.2;
            element.style.transform = `translateY(${rate * speed}px) rotate(${scrolled * 0.01}deg)`;
        });
    }

    updateMouseParallax(e) {
        const mouseX = e.clientX / window.innerWidth;
        const mouseY = e.clientY / window.innerHeight;
        
        this.floatingElements.forEach((element, index) => {
            const speed = (index + 1) * 10;
            const x = (mouseX - 0.5) * speed;
            const y = (mouseY - 0.5) * speed;
            
            element.style.transform += ` translate(${x}px, ${y}px)`;
        });
    }
}

// Active Navigation Indicator
class ActiveNavIndicator {
    constructor() {
        this.sections = document.querySelectorAll('section[id]');
        this.navLinks = document.querySelectorAll('.nav-link');
        this.init();
    }

    init() {
        window.addEventListener('scroll', () => this.updateActiveNav());
    }

    updateActiveNav() {
        let currentSection = '';
        
        this.sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.clientHeight;
            
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });

        this.navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    }
}

// Page Load Animations
class PageLoadAnimations {
    constructor() {
        this.init();
    }

    init() {
        window.addEventListener('load', () => {
            // Animate hero elements on load
            const heroTitle = document.querySelector('.hero-title');
            const heroDescription = document.querySelector('.hero-description');
            const heroButtons = document.querySelector('.hero-buttons');
            
            if (heroTitle) {
                heroTitle.style.opacity = '0';
                heroTitle.style.transform = 'translateY(30px)';
                
                setTimeout(() => {
                    heroTitle.style.transition = 'all 0.8s ease';
                    heroTitle.style.opacity = '1';
                    heroTitle.style.transform = 'translateY(0)';
                }, 200);
            }
            
            if (heroDescription) {
                heroDescription.style.opacity = '0';
                heroDescription.style.transform = 'translateY(30px)';
                
                setTimeout(() => {
                    heroDescription.style.transition = 'all 0.8s ease';
                    heroDescription.style.opacity = '1';
                    heroDescription.style.transform = 'translateY(0)';
                }, 400);
            }
            
            if (heroButtons) {
                heroButtons.style.opacity = '0';
                heroButtons.style.transform = 'translateY(30px)';
                
                setTimeout(() => {
                    heroButtons.style.transition = 'all 0.8s ease';
                    heroButtons.style.opacity = '1';
                    heroButtons.style.transform = 'translateY(0)';
                }, 600);
            }
        });
    }
}

// Fun Interactive Cursor Effects
class FunCursor {
    constructor() {
        this.cursor = null;
        this.trails = [];
        this.init();
    }

    init() {
        // Create custom cursor
        this.cursor = document.createElement('div');
        this.cursor.className = 'custom-cursor';
        document.body.appendChild(this.cursor);

        // Mouse move event
        document.addEventListener('mousemove', (e) => {
            this.cursor.style.left = e.clientX + 'px';
            this.cursor.style.top = e.clientY + 'px';
            
            // Create trail effect
            this.createTrail(e.clientX, e.clientY);
        });

        // Click effect
        document.addEventListener('click', (e) => {
            this.createClickRipple(e.clientX, e.clientY);
        });
    }

    createTrail(x, y) {
        const trail = document.createElement('div');
        trail.className = 'cursor-trail';
        trail.style.left = x + 'px';
        trail.style.top = y + 'px';
        document.body.appendChild(trail);
        
        setTimeout(() => {
            trail.remove();
        }, 800);
    }

    createClickRipple(x, y) {
        const ripple = document.createElement('div');
        ripple.style.cssText = `
            position: fixed;
            left: ${x}px;
            top: ${y}px;
            width: 0;
            height: 0;
            border-radius: 50%;
            background: radial-gradient(circle, rgba(255,107,107,0.6) 0%, transparent 70%);
            pointer-events: none;
            z-index: 9999;
            animation: rippleEffect 0.6s ease-out;
        `;
        document.body.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    }
}

// Interactive Skills with Click Effects
class InteractiveSkills {
    constructor() {
        this.skills = document.querySelectorAll('.skill-item');
        this.init();
    }

    init() {
        this.skills.forEach(skill => {
            skill.addEventListener('click', () => this.handleSkillClick(skill));
            skill.addEventListener('mouseenter', () => this.handleSkillHover(skill));
        });
    }

    handleSkillClick(skill) {
        // Add bounce animation
        skill.classList.add('clicked');
        
        // Create celebration particles
        this.createCelebrationParticles(skill);
        
        // Play sound effect (if you want to add audio later)
        // this.playClickSound();
        
        setTimeout(() => {
            skill.classList.remove('clicked');
        }, 600);
    }

    handleSkillHover(skill) {
        const icon = skill.querySelector('.skill-icon');
        if (icon) {
            icon.style.transform = 'scale(1.3) rotate(10deg)';
            setTimeout(() => {
                icon.style.transform = 'scale(1) rotate(0deg)';
            }, 200);
        }
    }

    createCelebrationParticles(element) {
        const rect = element.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7', '#FD79A8'];
        
        for (let i = 0; i < 8; i++) {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: fixed;
                left: ${centerX}px;
                top: ${centerY}px;
                width: 8px;
                height: 8px;
                background: ${colors[Math.floor(Math.random() * colors.length)]};
                border-radius: 50%;
                pointer-events: none;
                z-index: 9999;
                animation: particleExplode 1s ease-out forwards;
                animation-delay: ${i * 0.1}s;
            `;
            
            const angle = (i / 8) * Math.PI * 2;
            const velocity = 100 + Math.random() * 50;
            particle.style.setProperty('--dx', Math.cos(angle) * velocity + 'px');
            particle.style.setProperty('--dy', Math.sin(angle) * velocity + 'px');
            
            document.body.appendChild(particle);
            setTimeout(() => particle.remove(), 1000);
        }
    }
}

// Animated Achievement Counters
class AnimatedCounters {
    constructor() {
        this.init();
    }

    init() {
        // Add counters to hero section
        this.addCountersToHero();
    }

    addCountersToHero() {
        const heroDescription = document.querySelector('.hero-description');
        if (heroDescription) {
            const countersHTML = `
                <div class="achievement-counters">
                    <div class="counter-item">
                        <div class="counter-number" data-target="12">0</div>
                        <div class="counter-label">Years Experience</div>
                    </div>
                    <div class="counter-item">
                        <div class="counter-number" data-target="50">0</div>
                        <div class="counter-label">Projects Completed</div>
                    </div>
                    <div class="counter-item">
                        <div class="counter-number" data-target="100">0</div>
                        <div class="counter-label">AI Insights Generated</div>
                    </div>
                </div>
            `;
            
            heroDescription.insertAdjacentHTML('afterend', countersHTML);
            this.animateCounters();
        }
    }

    animateCounters() {
        const counters = document.querySelectorAll('.counter-number');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.countUp(entry.target);
                }
            });
        });

        counters.forEach(counter => observer.observe(counter));
    }

    countUp(element) {
        const target = parseInt(element.dataset.target);
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;
        
        const timer = setInterval(() => {
            current += increment;
            element.textContent = Math.floor(current);
            
            if (current >= target) {
                element.textContent = target;
                clearInterval(timer);
            }
        }, 16);
    }
}

// Interactive Work Cards with Flip Effect
class InteractiveWorkCards {
    constructor() {
        this.workItems = document.querySelectorAll('.work-item');
        this.init();
    }

    init() {
        this.workItems.forEach(item => {
            item.addEventListener('click', () => this.flipCard(item));
            item.addEventListener('dblclick', () => this.showDetails(item));
        });
    }

    flipCard(item) {
        item.classList.add('flip');
        setTimeout(() => {
            item.classList.remove('flip');
        }, 800);
    }

    showDetails(item) {
        const title = item.querySelector('h3').textContent;
        const description = item.querySelector('p').textContent;
        
        // Create modal or expanded view
        const modal = document.createElement('div');
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.8);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
            opacity: 0;
            transition: opacity 0.3s ease;
        `;
        
        modal.innerHTML = `
            <div style="
                background: white;
                padding: 2rem;
                border-radius: 20px;
                max-width: 500px;
                margin: 2rem;
                transform: scale(0.8);
                transition: transform 0.3s ease;
            ">
                <h2 style="color: #FF6B6B; margin-bottom: 1rem;">${title}</h2>
                <p style="line-height: 1.6; color: #2D3436;">${description}</p>
                <button style="
                    margin-top: 1rem;
                    padding: 0.5rem 1rem;
                    background: linear-gradient(135deg, #FF6B6B, #4ECDC4);
                    color: white;
                    border: none;
                    border-radius: 25px;
                    cursor: pointer;
                ">Close</button>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        setTimeout(() => {
            modal.style.opacity = '1';
            modal.querySelector('div').style.transform = 'scale(1)';
        }, 10);
        
        modal.addEventListener('click', (e) => {
            if (e.target === modal || e.target.tagName === 'BUTTON') {
                modal.style.opacity = '0';
                setTimeout(() => modal.remove(), 300);
            }
        });
    }
}

// Fun Facts Interactive Section
class FunFactsBubbles {
    constructor() {
        this.bubbles = document.querySelectorAll('.fact-bubble');
        this.display = document.getElementById('fact-display');
        this.init();
    }

    init() {
        this.bubbles.forEach(bubble => {
            bubble.addEventListener('click', () => this.showFact(bubble));
        });
    }

    showFact(bubble) {
        const fact = bubble.dataset.fact;
        
        // Add click animation
        bubble.style.transform = 'scale(0.95)';
        setTimeout(() => {
            bubble.style.transform = '';
        }, 150);
        
        // Update display
        this.display.innerHTML = `<p>${fact}</p>`;
        this.display.classList.add('active');
        
        // Create sparkle effect
        this.createSparkles(bubble);
        
        setTimeout(() => {
            this.display.classList.remove('active');
        }, 3000);
    }

    createSparkles(element) {
        const rect = element.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        for (let i = 0; i < 6; i++) {
            const sparkle = document.createElement('div');
            sparkle.innerHTML = '✨';
            sparkle.style.cssText = `
                position: fixed;
                left: ${centerX}px;
                top: ${centerY}px;
                pointer-events: none;
                z-index: 9999;
                font-size: 1.5rem;
                animation: sparkleFloat 2s ease-out forwards;
                animation-delay: ${i * 0.1}s;
            `;
            
            const angle = (i / 6) * Math.PI * 2;
            const distance = 80 + Math.random() * 40;
            sparkle.style.setProperty('--dx', Math.cos(angle) * distance + 'px');
            sparkle.style.setProperty('--dy', Math.sin(angle) * distance + 'px');
            
            document.body.appendChild(sparkle);
            setTimeout(() => sparkle.remove(), 2000);
        }
    }
}

// Floating Message Function (Global)
function showFloatMessage(message) {
    const messageEl = document.getElementById('float-message');
    const event = window.event;
    
    messageEl.textContent = message;
    messageEl.style.left = event.pageX - 125 + 'px';
    messageEl.style.top = event.pageY - 80 + 'px';
    messageEl.classList.add('show');
    
    // Create ripple effect at click point
    const ripple = document.createElement('div');
    ripple.style.cssText = `
        position: fixed;
        left: ${event.clientX}px;
        top: ${event.clientY}px;
        width: 0;
        height: 0;
        border-radius: 50%;
        background: radial-gradient(circle, rgba(78, 205, 196, 0.6) 0%, transparent 70%);
        pointer-events: none;
        z-index: 9999;
        animation: rippleEffect 0.8s ease-out;
    `;
    document.body.appendChild(ripple);
    
    setTimeout(() => {
        messageEl.classList.remove('show');
        ripple.remove();
    }, 2500);
}

// Enhanced Page Load with Celebration
class CelebrationLoader {
    constructor() {
        this.init();
    }

    init() {
        window.addEventListener('load', () => {
            // Wait a moment then show celebration
            setTimeout(() => {
                this.showWelcomeCelebration();
            }, 1000);
        });
    }

    showWelcomeCelebration() {
        const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7', '#FD79A8'];
        
        for (let i = 0; i < 15; i++) {
            setTimeout(() => {
                const confetti = document.createElement('div');
                confetti.style.cssText = `
                    position: fixed;
                    left: ${Math.random() * 100}vw;
                    top: -20px;
                    width: 10px;
                    height: 10px;
                    background: ${colors[Math.floor(Math.random() * colors.length)]};
                    border-radius: 50%;
                    pointer-events: none;
                    z-index: 9999;
                    animation: confettiFall 3s ease-out forwards;
                `;
                
                const rotation = Math.random() * 360;
                const drift = (Math.random() - 0.5) * 100;
                confetti.style.setProperty('--rotation', rotation + 'deg');
                confetti.style.setProperty('--drift', drift + 'px');
                
                document.body.appendChild(confetti);
                setTimeout(() => confetti.remove(), 3000);
            }, i * 100);
        }
    }
}

// Initialize all components when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize typing animation
    const typingElement = document.getElementById('typing-text');
    if (typingElement) {
        const phrases = [
            "Director, People Science & Analytics",
            "Enterprise Analytics Architecture Leader", 
            "AI-Driven Workforce Intelligence Expert",
            "Predictive Modeling & Strategic Insights",
            "C-Suite People Strategy Advisor",
            "Global Analytics Function Builder"
        ];
        new TypingAnimation(typingElement, phrases);
    }

    // Initialize all other components
    new ScrollAnimations();
    new MobileNav();
    new SmoothScroll();
    new ContactForm();
    new WorkInteractions();
    new ParallaxEffects();
    new ActiveNavIndicator();
    new PageLoadAnimations();
    
    // Initialize new fun features
    new FunCursor();
    new InteractiveSkills();
    new AnimatedCounters();
    new InteractiveWorkCards();
    new FunFactsBubbles();
    new CelebrationLoader();

    // Add some custom interactions
    
    // Skills hover effects
    const skillItems = document.querySelectorAll('.skill-item');
    skillItems.forEach(skill => {
        skill.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(15px) scale(1.05)';
        });
        
        skill.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(10px) scale(1)';
        });
    });

    // About cards stagger animation
    const aboutCards = document.querySelectorAll('.about-card');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('slide-in-left', 'visible');
                }, index * 200);
            }
        });
    }, { threshold: 0.1 });

    aboutCards.forEach(card => {
        observer.observe(card);
    });

    // Add dynamic year to footer
    const footer = document.querySelector('.footer-content p');
    if (footer) {
        const currentYear = new Date().getFullYear();
        footer.innerHTML = footer.innerHTML.replace('2024', currentYear);
    }
});

// Performance optimization: Throttle scroll events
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
    }
}

// Apply throttling to scroll-heavy operations
window.addEventListener('scroll', throttle(function() {
    // Any additional scroll-based animations can go here
}, 16)); // ~60fps
