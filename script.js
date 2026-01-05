// ===== Performance Detection & Theme System =====

// Detect if device is low-performance
function isLowPerformanceDevice() {
    // Check device memory if available
    if (navigator.deviceMemory && navigator.deviceMemory < 4) {
        return true;
    }
    
    // Check if device is running on battery and low battery
    if ('getBattery' in navigator) {
        navigator.getBattery().then(battery => {
            if (battery.level < 0.2 && !battery.charging) {
                return true;
            }
        });
    }
    
    // Check connection speed
    if ('connection' in navigator) {
        const connection = navigator.connection;
        if (connection.effectiveType === '3g' || connection.effectiveType === '4g') {
            return false;
        }
        if (connection.effectiveType === 'slow-2g' || connection.effectiveType === '2g') {
            return true;
        }
    }
    
    return false;
}

const LOW_PERF_MODE = isLowPerformanceDevice();

// Disable background animations on low-performance devices
if (LOW_PERF_MODE) {
    document.body.style.setProperty('--gradient-mesh-1', 'transparent');
    document.body.style.setProperty('--gradient-mesh-2', 'transparent');
    document.body.style.setProperty('--gradient-mesh-3', 'transparent');
}

// ===== Theme Management System =====
class ThemeManager {
    constructor() {
        this.currentTheme = this.loadTheme() || 'dark';
        this.themes = ['dark', 'light', 'hacker'];
        this.init();
    }

    init() {
        this.applyTheme(this.currentTheme);
        this.setupEventListeners();
        this.createDepthParticles();
    }

    loadTheme() {
        const saved = localStorage.getItem('portfolio-theme');
        return saved || null;
    }

    saveTheme(theme) {
        localStorage.setItem('portfolio-theme', theme);
    }

    applyTheme(theme) {
        if (!this.themes.includes(theme)) {
            theme = 'dark';
        }

        // Set data attribute for CSS theme variables
        document.documentElement.setAttribute('data-theme', theme);
        this.currentTheme = theme;

        // Update theme toggle button active state
        document.querySelectorAll('.theme-option').forEach(btn => {
            btn.classList.remove('active');
            if (btn.getAttribute('data-theme') === theme) {
                btn.classList.add('active');
            }
        });

        // Smooth transition by disabling animations briefly
        document.body.style.pointerEvents = 'none';
        setTimeout(() => {
            document.body.style.pointerEvents = 'auto';
        }, 300);
    }

    setTheme(theme) {
        if (!this.themes.includes(theme)) {
            console.warn(`Theme "${theme}" not found`);
            return false;
        }

        this.applyTheme(theme);
        this.saveTheme(theme);
        return true;
    }

    setupEventListeners() {
        const themeBtn = document.getElementById('themeToggle');
        const themeMenu = document.querySelector('.theme-menu');
        const themeOptions = document.querySelectorAll('.theme-option');

        // Toggle menu
        themeBtn.addEventListener('click', () => {
            themeMenu.classList.toggle('active');
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.theme-toggle')) {
                themeMenu.classList.remove('active');
            }
        });

        // Theme option clicks
        themeOptions.forEach(option => {
            option.addEventListener('click', () => {
                const theme = option.getAttribute('data-theme');
                this.setTheme(theme);
                themeMenu.classList.remove('active');
            });
        });
    }

    createDepthParticles() {
        if (LOW_PERF_MODE) return;

        const container = document.createElement('div');
        container.className = 'depth-layer';
        document.body.appendChild(container);

        // Create particles for parallax effect
        const particleCount = 20;
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'depth-particle';
            particle.style.width = Math.random() * 100 + 50 + 'px';
            particle.style.height = particle.style.width;
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = Math.random() * 100 + '%';
            particle.style.opacity = Math.random() * 0.03;
            container.appendChild(particle);
        }

        // Mouse parallax effect
        document.addEventListener('mousemove', (e) => {
            const particles = container.querySelectorAll('.depth-particle');
            const centerX = window.innerWidth / 2;
            const centerY = window.innerHeight / 2;
            const distX = e.clientX - centerX;
            const distY = e.clientY - centerY;

            particles.forEach((particle, index) => {
                const depth = (index + 1) / particleCount;
                const moveX = (distX * depth) * 0.02;
                const moveY = (distY * depth) * 0.02;
                particle.style.transform = `translate(${moveX}px, ${moveY}px)`;
            });
        });
    }
}

// Initialize theme manager
const themeManager = new ThemeManager();

// ===== Custom Cursor Implementation =====
const cursorDot = document.createElement('div');
const cursorLabel = document.createElement('div');

cursorDot.classList.add('cursor-dot');
cursorLabel.classList.add('cursor-label');

document.body.appendChild(cursorDot);
document.body.appendChild(cursorLabel);

let cursorX = 0;
let cursorY = 0;
let targetX = 0;
let targetY = 0;
let isHovering = false;
let currentLabel = '';

// Track actual mouse position
document.addEventListener('mousemove', (e) => {
    targetX = e.clientX;
    targetY = e.clientY;
});

// Smooth cursor animation
function updateCursor() {
    // Smooth follow for better UX
    cursorX += (targetX - cursorX) * 0.2;
    cursorY += (targetY - cursorY) * 0.2;
    
    cursorDot.style.left = cursorX + 'px';
    cursorDot.style.top = cursorY + 'px';
    
    if (isHovering) {
        cursorLabel.style.left = (cursorX + 15) + 'px';
        cursorLabel.style.top = (cursorY + 15) + 'px';
    }
    
    requestAnimationFrame(updateCursor);
}

updateCursor();

// Hide default cursor
document.documentElement.style.cursor = 'none';

// Detect hoverable elements
const hoverableElements = document.querySelectorAll(
    'a, button, input, textarea, .project-card, .skill-card, .cert-badge, .social-link'
);

hoverableElements.forEach(element => {
    element.addEventListener('mouseenter', () => {
        isHovering = true;
        cursorDot.classList.add('cursor-active');
        
        // Get label from data attribute or use element text
        currentLabel = element.getAttribute('data-cursor') || element.title || '';
        
        if (currentLabel) {
            cursorLabel.textContent = currentLabel;
            cursorLabel.style.opacity = '1';
        }
    });
    
    element.addEventListener('mouseleave', () => {
        isHovering = false;
        cursorDot.classList.remove('cursor-active');
        cursorLabel.style.opacity = '0';
    });
});

// ===== Mobile Menu Toggle =====
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    // Close menu when a link is clicked
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });
}

// ===== Open Terminal Button =====
const openTerminalBtn = document.getElementById('openTerminalBtn');
if (openTerminalBtn) {
    openTerminalBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const terminalSection = document.getElementById('terminal');
        if (terminalSection) {
            // Show the terminal
            terminalSection.classList.remove('terminal-hidden');
            terminalSection.classList.add('terminal-visible');
            
            // Scroll to terminal
            terminalSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            
            // Focus the terminal input after scroll
            setTimeout(() => {
                const terminalInput = document.getElementById('terminalInput');
                if (terminalInput) {
                    terminalInput.focus();
                }
            }, 300);
        }
    });
}

// ===== Smooth Scroll Behavior =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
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

// ===== Navbar Scroll Effect =====
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.boxShadow = 'var(--shadow-md)';
    } else {
        navbar.style.boxShadow = 'var(--shadow-sm)';
    }
});

// ===== Intersection Observer for Scroll-Triggered Animations =====
const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Add appropriate animation class based on element type
            const element = entry.target;
            
            if (element.classList.contains('project-card') || element.classList.contains('skill-card')) {
                element.classList.add('scale-in');
            } else if (element.classList.contains('timeline-item')) {
                element.classList.add('slide-in-left');
            } else {
                element.classList.add('fade-in-up');
            }
            
            observer.unobserve(element);
        }
    });
}, observerOptions);

// Observe all cards and interactive elements for scroll-triggered animations
document.querySelectorAll('.project-card, .skill-card, .timeline-item, .cert-badge, .stat, .about-text, .about-skills-preview').forEach(el => {
    el.classList.remove('fade-in-up', 'scale-in', 'slide-in-left');
    observer.observe(el);
});

// ===== Subtle Parallax Effect on Scroll =====
const parallaxElements = document.querySelectorAll('.hero::before');
if (parallaxElements.length > 0) {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        
        if (hero) {
            const parallaxDepth = 0.3;
            hero.style.backgroundPosition = `0 ${scrolled * parallaxDepth}px`;
        }
    }, { passive: true });
}

// ===== Enhanced Parallax for Hero Section =====
window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero');
    if (hero) {
        const scrolled = window.pageYOffset;
        const heroContent = hero.querySelector('.hero-content');
        if (heroContent) {
            // Subtle parallax - slowed down for sophistication
            heroContent.style.transform = `translateY(${scrolled * 0.25}px)`;
        }
    }
}, { passive: true });

// ===== Contact Form Handling =====
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const formData = new FormData(contactForm);
        const name = contactForm.querySelector('input[placeholder="Your Name"]').value;
        const email = contactForm.querySelector('input[placeholder="Your Email"]').value;
        const message = contactForm.querySelector('textarea').value;

        // Create mailto link as fallback
        const mailtoLink = `mailto:kaziasif2k03@gmail.com?subject=Portfolio Contact from ${encodeURIComponent(name)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)}`;

        // Show success message
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = '✓ Message Prepared!';
        submitBtn.style.backgroundColor = '#10b981';

        // Open email client
        window.location.href = mailtoLink;

        // Reset form and button
        setTimeout(() => {
            contactForm.reset();
            submitBtn.textContent = originalText;
            submitBtn.style.backgroundColor = '';
        }, 2000);
    });
}

// ===== Active Nav Link on Scroll =====
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// ===== Typing Animation for Hero Text =====
const heroTitle = document.querySelector('.hero-title');
if (heroTitle) {
    const text = heroTitle.textContent;
    heroTitle.textContent = '';
    let index = 0;

    const typeWriter = () => {
        if (index < text.length) {
            heroTitle.textContent += text.charAt(index);
            index++;
            setTimeout(typeWriter, 50);
        }
    };

    // Start typing animation after page load
    window.addEventListener('load', () => {
        setTimeout(typeWriter, 300);
    });
}

// ===== Hover Effect for Skill Progress Bars =====
document.querySelectorAll('.skill-progress').forEach(bar => {
    const initialWidth = bar.style.width;
    bar.parentElement.addEventListener('mouseenter', () => {
        bar.style.transform = 'scaleX(1.05)';
    });
    bar.parentElement.addEventListener('mouseleave', () => {
        bar.style.transform = 'scaleX(1)';
    });
});

// ===== Skill Module 3D Tilt Effect =====
document.querySelectorAll('.skill-module').forEach(module => {
    module.addEventListener('mousemove', (e) => {
        const rect = module.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        // Calculate rotation angles
        const rotateX = ((y - centerY) / centerY) * 10;
        const rotateY = ((centerX - x) / centerX) * 10;

        module.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
    });

    module.addEventListener('mouseleave', () => {
        module.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
    });
});

// ===== Skills View Toggle =====
document.querySelectorAll('.toggle-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const view = btn.getAttribute('data-view');
        
        // Update active button
        document.querySelectorAll('.toggle-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Update active view
        document.querySelectorAll('.skills-view').forEach(v => v.classList.remove('active'));
        document.querySelector(`.${view}-view`).classList.add('active');
    });
});

// ===== Project Modal Management =====
const projectModal = document.getElementById('projectModal');
const modalClose = document.querySelector('.modal-close');

// Project data with details
const projectsData = {
    'marketing-copilot': {
        title: 'Adaptive Persona-Based Marketing Co-Pilot',
        description: 'Full-stack AI-powered marketing strategy generator',
        tech: ['React', 'Node.js', 'AI/ML', 'MongoDB', 'Express', 'Python'],
        architecture: 'Frontend (React)\n    ↓\nAPI Gateway (Express)\n    ↓\nAI Engine (Python/TensorFlow)\n    ↓\nDatabase (MongoDB)',
        features: [
            'AI-driven persona generation from user input',
            'Dynamic marketing strategy recommendations',
            'Real-time content generation',
            'User behavior analysis',
            'Customizable output templates',
            'Analytics dashboard'
        ]
    },
    'tictactoe': {
        title: 'Tic Tac Toe | Flutter Game',
        description: '2-player interactive game with Firebase backend',
        tech: ['Flutter', 'Dart', 'Firebase', 'Realtime DB'],
        architecture: 'Flutter UI\n    ↓\nGame Logic Engine\n    ↓\nFirebase Realtime DB\n    ↓\nCloud Functions',
        features: [
            '2-player real-time multiplayer',
            'Match history tracking',
            'Scoreboard management',
            'User authentication',
            'Offline play support',
            'Cross-platform compatibility'
        ]
    },
    'cdbl': {
        title: 'CDBL Management System',
        description: 'Desktop application using OOP principles',
        tech: ['Java', 'JavaFX', 'OOP', 'JDBC', 'SQL'],
        architecture: 'JavaFX GUI\n    ↓\nBusiness Logic Layer\n    ↓\nData Access Layer\n    ↓\nDatabase (SQL)',
        features: [
            'Stock portfolio management',
            'Transaction processing',
            'User account management',
            'Complex OOP implementation',
            'Data persistence',
            'Comprehensive error handling'
        ]
    },
    'weed-detection': {
        title: 'Weed Detection & Removal System',
        description: 'IoT system with computer vision capabilities',
        tech: ['Microcontroller', 'Python', 'OpenCV', 'Image Processing', 'IoT'],
        architecture: 'Camera Module\n    ↓\nImage Processing (Python/OpenCV)\n    ↓\nDetection Algorithm\n    ↓\nMicrocontroller',
        features: [
            'Real-time weed detection',
            'Automated removal system',
            'Computer vision pipeline',
            'High accuracy classification',
            'Energy-efficient operation',
            'Field deployment ready'
        ]
    }
};

// Open modal on project card click
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('click', () => {
        const projectKey = card.getAttribute('data-project');
        const project = projectsData[projectKey];
        
        if (project) {
            // Populate modal
            document.getElementById('modalTitle').textContent = project.title;
            document.getElementById('modalDescription').textContent = project.description;
            
            // Tech stack
            const techList = document.getElementById('modalTech');
            techList.innerHTML = project.tech
                .map(tech => `<span class="tech-badge">${tech}</span>`)
                .join('');
            
            // Architecture
            document.getElementById('modalArchitecture').textContent = project.architecture;
            
            // Features
            const featuresList = document.getElementById('modalFeatures');
            featuresList.innerHTML = project.features
                .map(feature => `<li>${feature}</li>`)
                .join('');
            
            // Show modal
            projectModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    });
});

// Close modal
modalClose.addEventListener('click', () => {
    projectModal.classList.remove('active');
    document.body.style.overflow = '';
});

// Close modal on background click
projectModal.addEventListener('click', (e) => {
    if (e.target === projectModal) {
        projectModal.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && projectModal.classList.contains('active')) {
        projectModal.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// ===== Scroll Progress Indicator =====
function createScrollProgress() {
    const progressContainer = document.createElement('div');
    progressContainer.className = 'scroll-progress';
    progressContainer.innerHTML = '<div class="scroll-progress-bar"></div>';
    document.body.appendChild(progressContainer);

    const progressBar = progressContainer.querySelector('.scroll-progress-bar');

    window.addEventListener('scroll', () => {
        const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrolled = (window.scrollY / windowHeight) * 100;
        progressBar.style.height = scrolled + '%';
    });
}

createScrollProgress();

// ===== Scroll to Top Button (Optional Enhancement) =====
const scrollToTopBtn = document.createElement('button');
scrollToTopBtn.innerHTML = '↑';
scrollToTopBtn.className = 'scroll-to-top';
scrollToTopBtn.style.cssText = `
    position: fixed;
    bottom: 2rem;
    right: 2rem;
    width: 50px;
    height: 50px;
    background: linear-gradient(135deg, #3b82f6, #10b981);
    color: white;
    border: none;
    border-radius: 50%;
    cursor: pointer;
    display: none;
    align-items: center;
    justify-content: center;
    font-size: 1.5rem;
    font-weight: bold;
    z-index: 999;
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
    transition: all 0.3s ease;
`;

document.body.appendChild(scrollToTopBtn);

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollToTopBtn.style.display = 'flex';
    } else {
        scrollToTopBtn.style.display = 'none';
    }
});

scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

scrollToTopBtn.addEventListener('mouseenter', () => {
    scrollToTopBtn.style.transform = 'scale(1.1)';
});

scrollToTopBtn.addEventListener('mouseleave', () => {
    scrollToTopBtn.style.transform = 'scale(1)';
});

// ===== Counter Animation for Stats =====
const animateCounter = (element, target, duration = 2000) => {
    let current = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = current.toFixed(2);
        }
    }, 16);
};

// Trigger counter animation when stats section is visible
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.hasAttribute('data-animated')) {
            entry.target.setAttribute('data-animated', 'true');
            const value = parseFloat(entry.target.textContent);
            // Only animate if the value is a number
            if (!isNaN(value)) {
                animateCounter(entry.target, value);
            }
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-value').forEach(el => {
    statsObserver.observe(el);
});

// ===== Project Card Hover Glow Effect =====
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
    });
});

// ===== Parallax Effect on Hero Section =====
window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero');
    if (hero) {
        const scrolled = window.pageYOffset;
        const heroContent = hero.querySelector('.hero-content');
        if (heroContent) {
            heroContent.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    }
});

// ===== Keyboard Navigation Support =====
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        navLinks?.classList.remove('active');
    }
});

// ===== Performance: Lazy Load Images =====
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

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ===== Add Ripple Effect to Buttons =====
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            left: ${x}px;
            top: ${y}px;
            background: rgba(255, 255, 255, 0.7);
            border-radius: 50%;
            animation: ripple 0.6s ease-out;
            pointer-events: none;
        `;

        if (!document.querySelector('style[data-ripple]')) {
            const style = document.createElement('style');
            style.setAttribute('data-ripple', 'true');
            style.textContent = `
                @keyframes ripple {
                    from {
                        transform: scale(0);
                        opacity: 1;
                    }
                    to {
                        transform: scale(4);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
        }

        this.appendChild(ripple);
        setTimeout(() => ripple.remove(), 600);
    });
});

// ===== Print Styles Enhancement =====
window.addEventListener('beforeprint', () => {
    document.body.style.backgroundColor = 'white';
});

window.addEventListener('afterprint', () => {
    document.body.style.backgroundColor = '';
});

// ===== Interactive Terminal =====
class PortfolioTerminal {
    constructor() {
        this.input = document.getElementById('terminalInput');
        this.output = document.getElementById('terminalOutput');
        this.commandHistory = [];
        this.historyIndex = -1;
        this.initialized = false;
        this.terminal = document.querySelector('.terminal');
        this.bootSequenceCompleted = false;

        if (this.input && this.output) {
            this.init();
        }
    }

    init() {
        this.input.addEventListener('keydown', (e) => this.handleKeydown(e));
        this.input.addEventListener('focus', () => {
            this.terminal.classList.add('terminal-active');
            this.terminal.style.boxShadow = '0 20px 50px rgba(59, 130, 246, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.05)';
        });
        this.input.addEventListener('blur', () => {
            this.terminal.classList.remove('terminal-active');
            this.terminal.style.boxShadow = '0 20px 50px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.05)';
        });
        this.initialized = true;
    }

    async bootSequence() {
        if (this.bootSequenceCompleted) return;
        
        this.output.innerHTML = '';
        
        // Boot messages with realistic typing
        const messages = [
            'Initializing portfolio...',
            'Loading modules...',
            'Ready.'
        ];

        for (const msg of messages) {
            await this.typeMessage(msg);
            await new Promise(resolve => setTimeout(resolve, 400));
        }

        this.bootSequenceCompleted = true;
        this.input.focus();
    }

    async typeMessage(text) {
        const line = document.createElement('div');
        line.className = 'terminal-line';
        const promptSpan = document.createElement('span');
        promptSpan.className = 'terminal-prompt';
        promptSpan.textContent = '$';
        const textSpan = document.createElement('span');
        textSpan.className = 'terminal-text';
        
        line.appendChild(promptSpan);
        line.appendChild(textSpan);
        this.output.appendChild(line);

        // Realistic typing speed (40-80ms per character)
        for (let i = 0; i < text.length; i++) {
            textSpan.textContent += text[i];
            await new Promise(resolve => setTimeout(resolve, 30 + Math.random() * 40));
        }

        this.scrollToBottom();
    }

    shakeTerminal() {
        // Subtle shake on invalid command
        this.terminal.style.animation = 'terminal-shake 0.3s ease-in-out';
        setTimeout(() => {
            this.terminal.style.animation = '';
        }, 300);
    }

    handleKeydown(e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            const command = this.input.value.trim();
            if (command) {
                this.executeCommand(command);
                this.commandHistory.push(command);
                this.historyIndex = -1;
            }
            this.input.value = '';
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            if (this.commandHistory.length > 0) {
                this.historyIndex = Math.min(this.historyIndex + 1, this.commandHistory.length - 1);
                this.input.value = this.commandHistory[this.commandHistory.length - 1 - this.historyIndex];
            }
        } else if (e.key === 'ArrowDown') {
            e.preventDefault();
            if (this.historyIndex > 0) {
                this.historyIndex--;
                this.input.value = this.commandHistory[this.commandHistory.length - 1 - this.historyIndex];
            } else if (this.historyIndex === 0) {
                this.historyIndex = -1;
                this.input.value = '';
            }
        } else if (e.key === 'Tab') {
            e.preventDefault();
            this.autocomplete();
        }
    }

    autocomplete() {
        const commands = ['help', 'about', 'skills', 'projects', 'project', 'education', 'contact', 'clear', 'resume', 'whoami', 'date', 'theme', 'sudo'];
        const input = this.input.value.toLowerCase();
        const matches = commands.filter(cmd => cmd.startsWith(input));
        if (matches.length === 1) {
            this.input.value = matches[0];
        }
    }

    printLine(text, type = 'default', asCommand = false) {
        const line = document.createElement('div');
        line.className = 'terminal-line';
        line.innerHTML = `<span class="terminal-prompt">$</span><span class="terminal-text ${type === 'default' ? '' : type}">${text}</span>`;
        this.output.appendChild(line);
        this.scrollToBottom();
    }

    printHelp() {
        const helpText = `
Available Commands:

<span class="terminal-command">help</span> - Show this help message
<span class="terminal-command">about</span> - Short bio and introduction
<span class="terminal-command">skills</span> - List all skills by category
<span class="terminal-command">projects</span> - List featured projects
<span class="terminal-command">project [name]</span> - Get details about a specific project
<span class="terminal-command">education</span> - Education details
<span class="terminal-command">experience</span> - Professional experience
<span class="terminal-command">contact</span> - Contact information
<span class="terminal-command">whoami</span> - Show current user info
<span class="terminal-command">date</span> - Show current date and time
<span class="terminal-command">resume</span> - Download CV (opens in new tab)
<span class="terminal-command">set theme [dark|light|hacker]</span> - Change website theme
<span class="terminal-command">clear</span> - Clear terminal output
<span class="terminal-command">ls</span> - List portfolio sections
<span class="terminal-command">cd [section]</span> - Navigate to section`;
        
        const line = document.createElement('div');
        line.className = 'terminal-line';
        line.innerHTML = `<span class="terminal-prompt">$</span><span class="terminal-text">${helpText}</span>`;
        this.output.appendChild(line);
        this.scrollToBottom();
    }

    executeCommand(command) {
        this.printLine(command);
        const cmd = command.toLowerCase().split(' ');
        const action = cmd[0];
        const args = cmd.slice(1).join(' ');

        switch (action) {
            case 'help':
                this.printHelp();
                break;
            case 'about':
                this.printLine('CSE Graduate & Programmer passionate about building software, web apps, and solving problems.', 'info');
                break;
            case 'whoami':
                this.printLine('asif — CSE Graduate | Software Developer', 'success');
                break;
            case 'skills':
                this.printSkills();
                break;
            case 'projects':
                this.printProjects();
                break;
            case 'project':
                this.printProjectDetails(args);
                break;
            case 'education':
                this.printEducation();
                break;
            case 'experience':
                this.printExperience();
                break;
            case 'contact':
                this.printContact();
                break;
            case 'resume':
                this.printLine('Opening resume...', 'success');
                window.open('mailto:kaziasif2k03@gmail.com?subject=Resume Request', '_blank');
                break;
            case 'date':
                this.printLine(new Date().toString(), 'info');
                break;
            case 'clear':
                this.output.innerHTML = '';
                break;
            case 'set':
                if (cmd[1] === 'theme') {
                    const themeArg = cmd.slice(2).join(' ');
                    this.toggleTheme(themeArg);
                } else {
                    this.printLine(`set: unknown option "${cmd[1]}"`, 'error');
                }
                break;
            case 'theme':
                this.toggleTheme(args);
                break;
            case 'sudo':
                this.printLine('sudo: command not found', 'error');
                if (command.toLowerCase() === 'sudo hire me') {
                    this.printLine('Permission granted. Redirecting to contact section...', 'success');
                    setTimeout(() => {
                        document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' });
                    }, 500);
                }
                break;
            case 'ls':
                this.printLine('about/  skills/  projects/  experience/  contact/  resume');
                break;
            case 'cd':
                this.navigateTo(args);
                break;
            default:
                if (action) {
                    this.printLine(`command not found: ${action}`, 'error');
                    this.shakeTerminal();
                }
        }
    }

    printSkills() {
        const skills = `
Programming Languages:
  • Python (90%)  • C++ (85%)  • Java (80%)
  • JavaScript (85%)  • Dart (75%)

Frameworks & Libraries:
  • React (82%)  • Flutter (80%)
  • HTML & CSS (90%)  • Firebase (85%)

Core Concepts:
  • Data Structures  • Algorithms  • OOP
  • DBMS  • Operating Systems  • System Design

Tools & Platforms:
  • Git & GitHub (88%)  • MATLAB (75%)
  • Figma (70%)  • SQL (85%)`;
        
        const line = document.createElement('div');
        line.className = 'terminal-line';
        line.innerHTML = `<span class="terminal-prompt">$</span><span class="terminal-text">${skills}</span>`;
        this.output.appendChild(line);
        this.scrollToBottom();
    }

    printProjects() {
        const projects = `
[1] Adaptive Persona-Based Marketing Co-Pilot
    Tech: React, Node.js, AI/ML, MongoDB

[2] Tic Tac Toe | Flutter Game
    Tech: Flutter, Dart, Firebase

[3] CDBL Management System
    Tech: Java, JavaFX, OOP

[4] Weed Detection & Removal System
    Tech: Microcontroller, Image Processing, IoT

Type 'project <name>' for more details about a project.`;
        
        const line = document.createElement('div');
        line.className = 'terminal-line';
        line.innerHTML = `<span class="terminal-prompt">$</span><span class="terminal-text">${projects}</span>`;
        this.output.appendChild(line);
        this.scrollToBottom();
    }

    printProjectDetails(name) {
        const projects = {
            'marketing': `
Adaptive Persona-Based Marketing Co-Pilot
─────────────────────────────────────────────
Description: Full-stack web application generating
adaptive, persona-based marketing strategies.

Tech Stack:
  • React - Frontend framework
  • Node.js - Backend runtime
  • AI/ML - Intelligent recommendations
  • MongoDB - Data persistence

Features:
  • Dynamic content generation
  • Intelligent user input handling
  • AI-driven recommendations
  • Real-time strategy updates`,
            'tic': `
Tic Tac Toe | Flutter Game
──────────────────────────
Description: 2-player interactive game with real-time
logic, scoreboard, and match history.

Tech Stack:
  • Flutter - Mobile framework
  • Dart - Programming language
  • Firebase - Real-time backend

Features:
  • Real-time game logic
  • Scoreboard management
  • Match history tracking
  • Cross-platform support`,
            'cdbl': `
CDBL Management System
──────────────────────
Description: Desktop application simulating CDBL
operations with strong OOP principles.

Tech Stack:
  • Java - Core language
  • JavaFX - UI framework
  • OOP - Design patterns

Features:
  • Data management
  • User interactions
  • Complex system logic
  • Professional UI/UX`,
            'weed': `
Weed Detection & Removal System
────────────────────────────────
Description: IoT system for automated weed detection
and removal using computer vision.

Tech Stack:
  • Microcontroller - Hardware control
  • Image Processing - Vision algorithms
  • IoT - Connectivity

Features:
  • Computer vision detection
  • Automated removal mechanism
  • Real-time processing
  • Sensor integration`
        };

        const nameLC = name.toLowerCase();
        let found = false;

        for (const [key, details] of Object.entries(projects)) {
            if (nameLC.includes(key) || nameLC === key) {
                const line = document.createElement('div');
                line.className = 'terminal-line';
                line.innerHTML = `<span class="terminal-prompt">$</span><span class="terminal-text">${details}</span>`;
                this.output.appendChild(line);
                found = true;
                break;
            }
        }

        if (!found) {
            this.printLine(`Project not found: ${name}. Try 'projects' to list all.`, 'error');
        }
        this.scrollToBottom();
    }

    printEducation() {
        const education = `
Bachelor of Computer Science & Engineering
Independent University, Bangladesh
Expected Graduation: 2026
CGPA: 3.61

Focus Areas:
  • Software Development
  • Algorithms & Data Structures
  • Full-Stack Web Development
  • Database Management

HSC - Science Stream
Bangladesh Navy College, Dhaka
GPA: 5.00
Achievements: Dean's Honour List Champion 2ndRunner Up`;
        
        const line = document.createElement('div');
        line.className = 'terminal-line';
        line.innerHTML = `<span class="terminal-prompt">$</span><span class="terminal-text">${education}</span>`;
        this.output.appendChild(line);
        this.scrollToBottom();
    }

    printExperience() {
        const experience = `
Student on Duty - Tutor
Independent University, Bangladesh
10/2023 – Present
  Teaching Data Structures & Algorithms in Python

General Secretary - Navians' Science Club
Bangladesh Navy College, Dhaka
02/2019 – 04/2020
  Led robotics team to 3rd Place at UIU Robotics Fest 2019
  Organized technical workshops and events`;
        
        const line = document.createElement('div');
        line.className = 'terminal-line';
        line.innerHTML = `<span class="terminal-prompt">$</span><span class="terminal-text">${experience}</span>`;
        this.output.appendChild(line);
        this.scrollToBottom();
    }

    printContact() {
        const contact = `
Email:
  kaziasif2k03@gmail.com

Phone:
  +88 01609-948068

Location:
  Dhaka, Bangladesh

Social Links:
  GitHub: https://github.com/KaziAsif406
  LinkedIn: https://linkedin.com/in/kazi-asif-raihan

Type 'cd contact' to navigate to contact section.`;
        
        const line = document.createElement('div');
        line.className = 'terminal-line';
        line.innerHTML = `<span class="terminal-prompt">$</span><span class="terminal-text">${contact}</span>`;
        this.output.appendChild(line);
        this.scrollToBottom();
    }

    toggleTheme(theme) {
        const validThemes = ['dark', 'light', 'hacker'];
        const lowerTheme = theme.toLowerCase();
        
        if (validThemes.includes(lowerTheme)) {
            this.printLine(`Switching to ${lowerTheme} theme...`, 'success');
            setTimeout(() => {
                themeManager.setTheme(lowerTheme);
                this.printLine(`✓ Theme switched to ${lowerTheme}`, 'success');
            }, 300);
        } else {
            this.printLine(`Usage: set theme <dark|light|hacker>`, 'error');
        }
    }

    navigateTo(section) {
        const sections = {
            'about': '#about',
            'skills': '#skills',
            'projects': '#projects',
            'experience': '#experience',
            'contact': '#contact'
        };

        const sectionLC = section.toLowerCase();
        if (sections[sectionLC]) {
            this.printLine(`Navigating to ${section}...`, 'success');
            setTimeout(() => {
                document.querySelector(sections[sectionLC]).scrollIntoView({ behavior: 'smooth' });
            }, 300);
        } else {
            this.printLine(`Section not found: ${section}`, 'error');
            this.printLine('Available sections: about, skills, projects, experience, contact');
        }
    }

    scrollToBottom() {
        setTimeout(() => {
            this.output.parentElement.scrollTop = this.output.parentElement.scrollHeight;
        }, 0);
    }
}

// Initialize terminal when DOM is ready
let terminalInstance = null;
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        terminalInstance = new PortfolioTerminal();
    });
} else {
    terminalInstance = new PortfolioTerminal();
}

// Trigger boot sequence when terminal becomes visible
const openTerminalBtnClick = document.getElementById('openTerminalBtn');
if (openTerminalBtnClick) {
    const originalClickHandler = openTerminalBtnClick.onclick;
    openTerminalBtnClick.addEventListener('click', () => {
        if (terminalInstance && !terminalInstance.bootSequenceCompleted) {
            setTimeout(() => {
                terminalInstance.bootSequence();
            }, 300);
        }
    });
}

// ===== Console Easter Egg =====
console.log(
    '%cHey, curious about the code? 👀',
    'font-size: 16px; color: #3b82f6; font-weight: bold;'
);
console.log(
    '%cCheck out the source code on GitHub: https://github.com/KaziAsif406',
    'font-size: 12px; color: #10b981;'
);

// ===== Performance Monitoring (Optional) =====
if (performance.getEntriesByType) {
    window.addEventListener('load', () => {
        const perfData = performance.getEntriesByType('navigation')[0];
        if (perfData) {
            console.log(
                `%cPage loaded in ${Math.round(perfData.loadEventEnd - perfData.loadEventStart)}ms`,
                'font-size: 12px; color: #a855f7;'
            );
        }
    });
}

// ===== Footer Interactions =====
class FooterManager {
    constructor() {
        this.footer = document.getElementById('footer');
        this.clockElement = document.getElementById('footerClock');
        this.uptimeElement = document.getElementById('footerUptime');
        this.pageLoadTime = Date.now();
        this.init();
    }

    init() {
        this.updateClock();
        this.updateUptime();
        
        // Update clock every second
        setInterval(() => this.updateClock(), 1000);
        
        // Update uptime every second
        setInterval(() => this.updateUptime(), 1000);
        
        // Add cursor movement listener for footer reaction
        document.addEventListener('mousemove', (e) => this.handleFooterCursorReaction(e));
    }

    updateClock() {
        const now = new Date();
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        const seconds = String(now.getSeconds()).padStart(2, '0');
        
        this.clockElement.textContent = `${hours}:${minutes}:${seconds}`;
    }

    updateUptime() {
        const elapsed = Math.floor((Date.now() - this.pageLoadTime) / 1000);
        
        if (elapsed < 60) {
            this.uptimeElement.textContent = `${elapsed}s uptime`;
        } else if (elapsed < 3600) {
            const minutes = Math.floor(elapsed / 60);
            const seconds = elapsed % 60;
            this.uptimeElement.textContent = `${minutes}m ${seconds}s uptime`;
        } else {
            const hours = Math.floor(elapsed / 3600);
            const minutes = Math.floor((elapsed % 3600) / 60);
            this.uptimeElement.textContent = `${hours}h ${minutes}m uptime`;
        }
    }

    handleFooterCursorReaction(e) {
        // Check if cursor is near footer (within 150px vertically)
        const footerRect = this.footer.getBoundingClientRect();
        const distanceToFooter = footerRect.top - e.clientY;
        
        if (distanceToFooter < 150 && distanceToFooter > 0) {
            // Calculate intensity based on proximity
            const intensity = 1 - (distanceToFooter / 150);
            
            // Remove active class if it exists
            this.footer.classList.remove('active');
            
            // Trigger reflow to restart animation
            void this.footer.offsetWidth;
            
            // Add active class to trigger glow animation
            this.footer.classList.add('active');
            
            // Slight scale and shadow effect based on proximity
            const scale = 1 + (intensity * 0.02);
            const shadowIntensity = intensity * 0.15;
            this.footer.style.transform = `scaleY(${scale})`;
            this.footer.style.boxShadow = `0 -8px ${20 + intensity * 10}px rgba(59, 130, 246, ${0.1 + shadowIntensity})`;
        } else {
            // Reset styles when cursor moves away
            this.footer.classList.remove('active');
            this.footer.style.transform = 'scaleY(1)';
            this.footer.style.boxShadow = '0 -4px 20px rgba(59, 130, 246, 0.1)';
        }
    }
}

// Initialize footer manager when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        new FooterManager();
        new TicTacToeGame();
    });
} else {
    new FooterManager();
    new TicTacToeGame();
}

// ===== Tic Tac Toe Game =====
class TicTacToeGame {
    constructor() {
        this.board = Array(9).fill(null);
        this.currentPlayer = 'X';
        this.gameActive = true;
        this.scoreX = localStorage.getItem('tictactoe_X') ? parseInt(localStorage.getItem('tictactoe_X')) : 0;
        this.scoreO = localStorage.getItem('tictactoe_O') ? parseInt(localStorage.getItem('tictactoe_O')) : 0;
        
        this.gameBoard = document.getElementById('gameBoard');
        this.gameStatus = document.getElementById('gameStatus');
        this.gameScore = document.getElementById('gameScore');
        this.resetBtn = document.getElementById('resetBtn');
        this.resetScoreBtn = document.getElementById('resetScoreBtn');
        
        if (this.gameBoard) {
            this.init();
        }
    }

    init() {
        this.renderBoard();
        this.updateScore();
        this.attachEventListeners();
    }

    attachEventListeners() {
        const cells = document.querySelectorAll('.game-cell');
        cells.forEach(cell => {
            cell.addEventListener('click', (e) => this.handleCellClick(e));
        });

        this.resetBtn.addEventListener('click', () => this.resetGame());
        this.resetScoreBtn.addEventListener('click', () => this.resetScore());
    }

    handleCellClick(e) {
        const cell = e.target;
        const index = parseInt(cell.dataset.index);

        if (this.board[index] !== null || !this.gameActive) {
            return;
        }

        this.board[index] = this.currentPlayer;
        this.renderBoard();

        const winner = this.checkWinner();
        if (winner) {
            this.endGame(winner);
        } else if (this.board.every(cell => cell !== null)) {
            this.endGame('draw');
        } else {
            this.currentPlayer = this.currentPlayer === 'X' ? 'O' : 'X';
            this.updateStatus();
        }
    }

    checkWinner() {
        const winningCombinations = [
            [0, 1, 2],
            [3, 4, 5],
            [6, 7, 8],
            [0, 3, 6],
            [1, 4, 7],
            [2, 5, 8],
            [0, 4, 8],
            [2, 4, 6]
        ];

        for (let combo of winningCombinations) {
            const [a, b, c] = combo;
            if (this.board[a] && this.board[a] === this.board[b] && this.board[a] === this.board[c]) {
                return { winner: this.board[a], combination: combo };
            }
        }
        return null;
    }

    endGame(result) {
        this.gameActive = false;

        if (result === 'draw') {
            this.gameStatus.textContent = "It's a Draw!";
        } else {
            const player = result.winner;
            this.gameStatus.textContent = `Player ${player} Wins!`;
            
            // Update score
            if (player === 'X') {
                this.scoreX++;
                localStorage.setItem('tictactoe_X', this.scoreX);
            } else {
                this.scoreO++;
                localStorage.setItem('tictactoe_O', this.scoreO);
            }
            this.updateScore();

            // Highlight winning cells
            if (result.combination) {
                result.combination.forEach(index => {
                    const cell = document.querySelector(`[data-index="${index}"]`);
                    cell.classList.add('winner');
                });
            }
        }

        // Show reset option in status
        setTimeout(() => {
            this.gameStatus.textContent += ' - Click "New Game" to play again';
        }, 500);
    }

    resetGame() {
        this.board = Array(9).fill(null);
        this.currentPlayer = 'X';
        this.gameActive = true;
        this.renderBoard();
        this.updateStatus();
    }

    resetScore() {
        if (confirm('Are you sure you want to reset the score?')) {
            this.scoreX = 0;
            this.scoreO = 0;
            localStorage.setItem('tictactoe_X', 0);
            localStorage.setItem('tictactoe_O', 0);
            this.updateScore();
            this.resetGame();
        }
    }

    renderBoard() {
        const cells = document.querySelectorAll('.game-cell');
        cells.forEach((cell, index) => {
            const value = this.board[index];
            cell.textContent = value ? value : '';
            cell.classList.remove('x', 'o', 'winner');
            if (value === 'X') {
                cell.classList.add('x');
            } else if (value === 'O') {
                cell.classList.add('o');
            }
        });
    }

    updateStatus() {
        this.gameStatus.textContent = `Player ${this.currentPlayer} Turn`;
    }

    updateScore() {
        this.gameScore.textContent = `X: ${this.scoreX} | O: ${this.scoreO}`;
    }
}

