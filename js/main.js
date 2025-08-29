// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functions
    initNavbar();
    initSkillBars();
    initScrollAnimations();
    initContactForm();
    initSmoothScrolling();
    initTypingAnimation();
    initDemoPages();
    initPDFViewer();
    initProjectFilters();
});

// Navbar scroll effect
function initNavbar() {
    const navbar = document.querySelector('.custom-navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Update active nav link based on scroll position
        updateActiveNavLink();
    });
    
    // Mobile menu close on link click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            const navbarCollapse = document.querySelector('.navbar-collapse');
            if (navbarCollapse.classList.contains('show')) {
                const bsCollapse = new bootstrap.Collapse(navbarCollapse);
                bsCollapse.hide();
            }
        });
    });
}

// Update active navigation link
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.scrollY >= (sectionTop - 200)) {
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

// Skill bars animation
function initSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    
    const animateSkillBars = () => {
        skillBars.forEach(bar => {
            const progress = bar.getAttribute('data-progress');
            const rect = bar.getBoundingClientRect();
            
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                setTimeout(() => {
                    bar.style.width = progress + '%';
                }, 500);
            }
        });
    };
    
    window.addEventListener('scroll', animateSkillBars);
    animateSkillBars(); // Initial call
}

// Scroll animations
function initScrollAnimations() {
    const animateElements = document.querySelectorAll('.stat-item, .project-card, .contact-info');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                
                // Animate stat numbers
                if (entry.target.classList.contains('stat-item')) {
                    animateStatNumber(entry.target);
                }
            }
        });
    }, observerOptions);
    
    animateElements.forEach(el => observer.observe(el));
}

// Animate stat numbers
function animateStatNumber(statItem) {
    const numberElement = statItem.querySelector('.stat-number');
    const target = parseInt(numberElement.textContent);
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;
    
    const updateNumber = () => {
        current += step;
        if (current < target) {
            numberElement.textContent = Math.floor(current) + (numberElement.textContent.includes('+') ? '+' : '') + (numberElement.textContent.includes('%') ? '%' : '');
            requestAnimationFrame(updateNumber);
        } else {
            numberElement.textContent = target + (numberElement.textContent.includes('+') ? '+' : '') + (numberElement.textContent.includes('%') ? '%' : '');
        }
    };
    
    updateNumber();
}

// Contact form handling
function initContactForm() {
    const contactForm = document.querySelector('.contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const name = document.getElementById('contactName').value;
            const email = document.getElementById('contactEmail').value;
            const subject = document.getElementById('contactSubject').value;
            const message = document.getElementById('contactMessage').value;
            
            // Validate form
            if (!name || !email || !subject || !message) {
                showNotification('Please fill in all fields', 'error');
                return;
            }
            
            // Simulate form submission
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Sending...';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                showNotification('Message sent successfully! I\'ll get back to you soon.', 'success');
                contactForm.reset();
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }, 2000);
        });
    }
}

// Show notification
function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `alert alert-${type === 'error' ? 'danger' : 'success'} notification`;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 9999;
        min-width: 300px;
        animation: slideInRight 0.5s ease;
    `;
    notification.innerHTML = `
        <i class="fas fa-${type === 'error' ? 'exclamation-triangle' : 'check-circle'} me-2"></i>
        ${message}
        <button type="button" class="btn-close" onclick="this.parentElement.remove()"></button>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

// Smooth scrolling for anchor links
function initSmoothScrolling() {
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80;
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                // Highlight section briefly
                targetSection.style.transition = 'box-shadow 0.3s ease';
                targetSection.style.boxShadow = '0 0 20px rgba(99, 102, 241, 0.3)';
                setTimeout(() => {
                    targetSection.style.boxShadow = 'none';
                }, 2000);
            }
        });
    });
}

// Typing animation for hero section
function initTypingAnimation() {
    const typingElement = document.querySelector('.hero-content h3');
    if (!typingElement) return;
    
    const texts = [
        'Computer Science Student',
        'Web Developer',
        'Frontend Enthusiast',
        'Problem Solver'
    ];
    
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    
    function typeText() {
        const currentText = texts[textIndex];
        
        if (isDeleting) {
            typingElement.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingElement.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
        }
        
        let typeSpeed = isDeleting ? 50 : 100;
        
        if (!isDeleting && charIndex === currentText.length) {
            typeSpeed = 2000; // Pause at end
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % texts.length;
            typeSpeed = 500; // Pause before next text
        }
        
        setTimeout(typeText, typeSpeed);
    }
    
    // Start typing animation after page load
    setTimeout(typeText, 1000);
}

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallax = document.querySelector('.hero-section');
    const speed = scrolled * 0.5;
    
    if (parallax) {
        parallax.style.transform = `translateY(${speed}px)`;
    }
});

// Add loading animation styles
const loadingStyles = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    .notification {
        animation: slideInRight 0.5s ease;
    }
`;

const styleSheet = document.createElement('style');
styleSheet.textContent = loadingStyles;
document.head.appendChild(styleSheet);

// Initialize tooltips and popovers
document.addEventListener('DOMContentLoaded', function() {
    // Initialize Bootstrap tooltips
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function(tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
});

// Back to top button
function createBackToTopButton() {
    const backToTopBtn = document.createElement('button');
    backToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    backToTopBtn.className = 'back-to-top';
    backToTopBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: var(--primary-color);
        color: white;
        border: none;
        border-radius: 50%;
        display: none;
        cursor: pointer;
        z-index: 1000;
        transition: all 0.3s ease;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
    `;
    
    document.body.appendChild(backToTopBtn);
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTopBtn.style.display = 'block';
        } else {
            backToTopBtn.style.display = 'none';
        }
    });
    
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

createBackToTopButton();

// Smooth Scroll for Navbar
const navLinks = document.querySelectorAll('.navbar-nav a');
navLinks.forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const targetId = link.getAttribute('href').substring(1);
    const targetSection = document.getElementById(targetId);
    window.scrollTo({
      top: targetSection.offsetTop - 70,
      behavior: 'smooth'
    });
  });
});

// Active Link Highlight
window.addEventListener('scroll', () => {
  const scrollPosition = window.scrollY + 75;
  navLinks.forEach(link => {
    const section = document.querySelector(link.hash);
    if (section.offsetTop <= scrollPosition && section.offsetTop + section.offsetHeight > scrollPosition) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
});

// Demo Pages Functionality
function initDemoPages() {
    const demoCards = document.querySelectorAll('.project-card');
    const demoModal = createDemoModal();
    
    demoCards.forEach(card => {
        const tryButton = card.querySelector('.btn-primary');
        const demoTitle = card.querySelector('.project-title').textContent;
        
        // Add preview button
        const previewBtn = document.createElement('button');
        previewBtn.className = 'btn btn-outline-primary btn-sm ms-2';
        previewBtn.innerHTML = '<i class="fas fa-eye me-1"></i>Preview';
        previewBtn.onclick = () => showDemoPreview(demoTitle, card);
        
        tryButton.parentNode.appendChild(previewBtn);
        
        // Enhanced try button with analytics
        tryButton.addEventListener('click', (e) => {
            e.preventDefault();
            trackDemoUsage(demoTitle);
            openDemoPage(tryButton.href, demoTitle);
        });
    });
}

// Create demo modal for previews
function createDemoModal() {
    const modalHTML = `
        <div class="modal fade" id="demoModal" tabindex="-1">
            <div class="modal-dialog modal-xl">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title">Demo Preview</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body p-0">
                        <div class="demo-preview-container">
                            <div class="demo-loading">
                                <i class="fas fa-spinner fa-spin fa-2x"></i>
                                <p>Loading demo...</p>
                            </div>
                            <iframe id="demoFrame" src="" style="width: 100%; height: 600px; border: none;"></iframe>
                        </div>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                        <button type="button" class="btn btn-primary" id="openFullDemo">
                            <i class="fas fa-external-link-alt me-1"></i>Open Full Demo
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    return document.getElementById('demoModal');
}

// Show demo preview in modal
function showDemoPreview(title, card) {
    const modal = new bootstrap.Modal(document.getElementById('demoModal'));
    const iframe = document.getElementById('demoFrame');
    const loading = document.querySelector('.demo-loading');
    const fullDemoBtn = document.getElementById('openFullDemo');
    const tryButton = card.querySelector('.btn-primary');
    
    document.querySelector('.modal-title').textContent = `${title} - Preview`;
    
    // Show loading
    loading.style.display = 'block';
    iframe.style.display = 'none';
    
    // Load demo in iframe
    iframe.onload = () => {
        loading.style.display = 'none';
        iframe.style.display = 'block';
    };
    
    iframe.src = tryButton.href;
    
    // Full demo button handler
    fullDemoBtn.onclick = () => {
        window.open(tryButton.href, '_blank');
        modal.hide();
    };
    
    modal.show();
}

// Track demo usage analytics
function trackDemoUsage(demoName) {
    const usage = JSON.parse(localStorage.getItem('demoUsage') || '{}');
    usage[demoName] = (usage[demoName] || 0) + 1;
    localStorage.setItem('demoUsage', JSON.stringify(usage));
    
    // Update usage counter
    updateDemoStats();
}

// Update demo statistics
function updateDemoStats() {
    const usage = JSON.parse(localStorage.getItem('demoUsage') || '{}');
    const totalViews = Object.values(usage).reduce((sum, count) => sum + count, 0);
    
    // Update stats if element exists
    const statsElement = document.querySelector('.demo-stats');
    if (statsElement) {
        statsElement.innerHTML = `
            <div class="text-center text-muted">
                <small><i class="fas fa-eye me-1"></i>Total Demo Views: ${totalViews}</small>
            </div>
        `;
    }
}

// Open demo page with enhanced features
function openDemoPage(url, title) {
    const newWindow = window.open(url, '_blank', 'width=1200,height=800,scrollbars=yes,resizable=yes');
    
    if (newWindow) {
        showNotification(`Opening ${title} demo in new window`, 'success');
        
        // Add demo instructions overlay (if demo supports it)
        newWindow.addEventListener('load', () => {
            try {
                addDemoInstructions(newWindow, title);
            } catch (e) {
                console.log('Cross-origin restrictions prevent demo enhancement');
            }
        });
    } else {
        showNotification('Please allow popups to view demos', 'error');
    }
}

// Add instructions overlay to demo pages
function addDemoInstructions(demoWindow, title) {
    const instructionsHTML = `
        <div id="demoInstructions" style="
            position: fixed;
            top: 10px;
            right: 10px;
            background: rgba(0,0,0,0.9);
            color: white;
            padding: 15px;
            border-radius: 10px;
            z-index: 10000;
            max-width: 300px;
            font-size: 14px;
        ">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
                <strong>${title} Demo</strong>
                <button onclick="this.parentElement.parentElement.remove()" style="
                    background: none;
                    border: none;
                    color: white;
                    font-size: 18px;
                    cursor: pointer;
                ">&times;</button>
            </div>
            <p style="margin: 0; font-size: 12px;">
                This is a live demonstration. Interact with the elements to see the features in action.
            </p>
        </div>
    `;
    
    demoWindow.document.body.insertAdjacentHTML('beforeend', instructionsHTML);
    
    // Auto-hide after 5 seconds
    setTimeout(() => {
        const instructions = demoWindow.document.getElementById('demoInstructions');
        if (instructions) {
            instructions.style.transition = 'opacity 0.5s';
            instructions.style.opacity = '0';
            setTimeout(() => instructions.remove(), 500);
        }
    }, 5000);
}

// PDF Viewer Enhancement
function initPDFViewer() {
    const pdfContainer = document.querySelector('.pdf-container');
    if (!pdfContainer) return;
    
    const pdfFrame = pdfContainer.querySelector('iframe');
    const pdfUrl = pdfFrame.src;
    
    // Add PDF controls
    const pdfControls = document.createElement('div');
    pdfControls.className = 'pdf-controls mb-3';
    pdfControls.innerHTML = `
        <div class="row align-items-center">
            <div class="col-md-6">
                <div class="btn-group" role="group">
                    <button class="btn btn-outline-primary btn-sm" onclick="togglePDFSize()">
                        <i class="fas fa-expand-arrows-alt me-1"></i>Fullscreen
                    </button>
                    <button class="btn btn-outline-primary btn-sm" onclick="printPDF()">
                        <i class="fas fa-print me-1"></i>Print
                    </button>
                    <button class="btn btn-outline-primary btn-sm" onclick="sharePDF()">
                        <i class="fas fa-share-alt me-1"></i>Share
                    </button>
                </div>
            </div>
            <div class="col-md-6 text-md-end">
                <div class="pdf-info text-muted">
                    <small><i class="fas fa-file-pdf me-1"></i>PDF Document</small>
                </div>
            </div>
        </div>
    `;
    
    pdfFrame.parentNode.insertBefore(pdfControls, pdfFrame);
    
    // Add PDF loading indicator
    addPDFLoadingIndicator(pdfFrame);
    
    // Track PDF interactions
    trackPDFUsage();
}

// Add loading indicator for PDF
function addPDFLoadingIndicator(iframe) {
    const loadingDiv = document.createElement('div');
    loadingDiv.className = 'pdf-loading text-center py-5';
    loadingDiv.innerHTML = `
        <div class="spinner-border text-primary" role="status">
            <span class="visually-hidden">Loading PDF...</span>
        </div>
        <p class="mt-3 text-muted">Loading PDF document...</p>
    `;
    
    iframe.parentNode.insertBefore(loadingDiv, iframe);
    iframe.style.display = 'none';
    
    iframe.onload = () => {
        loadingDiv.remove();
        iframe.style.display = 'block';
        showNotification('PDF loaded successfully', 'success');
    };
    
    iframe.onerror = () => {
        loadingDiv.innerHTML = `
            <div class="alert alert-warning">
                <i class="fas fa-exclamation-triangle me-2"></i>
                Unable to load PDF. <a href="${iframe.src}" target="_blank">Click here to view in new tab</a>
            </div>
        `;
    };
}

// PDF control functions
window.togglePDFSize = function() {
    const iframe = document.querySelector('.pdf-viewer iframe');
    if (iframe.style.height === '100vh') {
        iframe.style.height = '600px';
        iframe.style.position = 'static';
        iframe.style.zIndex = 'auto';
    } else {
        iframe.style.height = '100vh';
        iframe.style.position = 'fixed';
        iframe.style.top = '0';
        iframe.style.left = '0';
        iframe.style.width = '100vw';
        iframe.style.zIndex = '9999';
    }
};

window.printPDF = function() {
    const iframe = document.querySelector('.pdf-viewer iframe');
    try {
        iframe.contentWindow.print();
    } catch (e) {
        window.open(iframe.src, '_blank');
        showNotification('Opening PDF in new tab for printing', 'info');
    }
};

window.sharePDF = function() {
    const pdfUrl = document.querySelector('.pdf-viewer iframe').src;
    if (navigator.share) {
        navigator.share({
            title: 'Mukti Bharal - Resume',
            text: 'Check out my professional resume',
            url: pdfUrl
        });
    } else {
        navigator.clipboard.writeText(window.location.origin + '/' + pdfUrl);
        showNotification('PDF link copied to clipboard', 'success');
    }
};

// Track PDF usage
function trackPDFUsage() {
    const pdfViews = parseInt(localStorage.getItem('pdfViews') || '0') + 1;
    localStorage.setItem('pdfViews', pdfViews.toString());
    
    // Update PDF stats
    const pdfInfo = document.querySelector('.pdf-info');
    if (pdfInfo) {
        pdfInfo.innerHTML += ` | <small>Views: ${pdfViews}</small>`;
    }
}

// Project Filter Functionality
function initProjectFilters() {
    // Add filter buttons above projects
    const projectsSection = document.getElementById('projects');
    if (!projectsSection) return;
    
    const filterHTML = `
        <div class="project-filters text-center mb-4">
            <div class="btn-group" role="group">
                <button class="btn btn-outline-primary active" data-filter="all">All Demos</button>
                <button class="btn btn-outline-primary" data-filter="frontend">Frontend</button>
                <button class="btn btn-outline-primary" data-filter="framework">Frameworks</button>
                <button class="btn btn-outline-primary" data-filter="interactive">Interactive</button>
            </div>
        </div>
    `;
    
    const projectsContainer = projectsSection.querySelector('.container .row').parentElement;
    projectsContainer.insertAdjacentHTML('afterbegin', filterHTML);
    
    // Add filter functionality
    const filterButtons = document.querySelectorAll('[data-filter]');
    const projectCards = document.querySelectorAll('.project-card');
    
    // Add data attributes to project cards
    projectCards.forEach((card, index) => {
        const title = card.querySelector('.project-title').textContent.toLowerCase();
        if (title.includes('html')) card.setAttribute('data-category', 'frontend');
        else if (title.includes('css')) card.setAttribute('data-category', 'frontend');
        else if (title.includes('bootstrap')) card.setAttribute('data-category', 'framework');
        else if (title.includes('javascript')) card.setAttribute('data-category', 'interactive');
    });
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            const filter = button.getAttribute('data-filter');
            
            // Filter projects
            projectCards.forEach(card => {
                const cardParent = card.closest('.col-lg-3, .col-md-6');
                if (filter === 'all' || card.getAttribute('data-category') === filter) {
                    cardParent.style.display = 'block';
                    card.style.animation = 'fadeInUp 0.5s ease';
                } else {
                    cardParent.style.display = 'none';
                }
            });
        });
    });
}

// Enhanced notification system with demo-specific messages
function showDemoNotification(demoType, action) {
    const messages = {
        'html': {
            'open': 'Explore semantic HTML structures and modern markup!',
            'preview': 'Preview HTML demo with live code examples'
        },
        'css': {
            'open': 'Experience CSS animations and styling magic!',
            'preview': 'Preview CSS demo with interactive effects'
        },
        'bootstrap': {
            'open': 'Discover responsive Bootstrap components!',
            'preview': 'Preview Bootstrap demo with responsive layouts'
        },
        'javascript': {
            'open': 'Interact with dynamic JavaScript features!',
            'preview': 'Preview JavaScript demo with live interactions'
        }
    };
    
    const message = messages[demoType] && messages[demoType][action] 
        ? messages[demoType][action] 
        : `${action.charAt(0).toUpperCase() + action.slice(1)} demo successfully!`;
    
    showNotification(message, 'success');
}

// Demo usage analytics dashboard
function createDemoAnalytics() {
    const analyticsHTML = `
        <div class="demo-analytics mt-4 p-3 bg-light rounded">
            <h6><i class="fas fa-chart-bar me-2"></i>Demo Analytics</h6>
            <div id="analyticsContent">
                <p class="text-muted mb-0">Loading analytics...</p>
            </div>
        </div>
    `;
    
    const projectsSection = document.getElementById('projects');
    if (projectsSection) {
        projectsSection.insertAdjacentHTML('beforeend', analyticsHTML);
        updateAnalytics();
    }
}

function updateAnalytics() {
    const usage = JSON.parse(localStorage.getItem('demoUsage') || '{}');
    const pdfViews = localStorage.getItem('pdfViews') || '0';
    const analyticsContent = document.getElementById('analyticsContent');
    
    if (analyticsContent) {
        analyticsContent.innerHTML = `
            <div class="row text-center">
                <div class="col-6 col-md-3">
                    <small class="text-muted">PDF Views</small>
                    <div class="fw-bold text-primary">${pdfViews}</div>
                </div>
                ${Object.entries(usage).map(([demo, count]) => `
                    <div class="col-6 col-md-3">
                        <small class="text-muted">${demo}</small>
                        <div class="fw-bold text-success">${count}</div>
                    </div>
                `).join('')}
            </div>
        `;
    }
}

// Initialize analytics
setTimeout(createDemoAnalytics, 1000);
