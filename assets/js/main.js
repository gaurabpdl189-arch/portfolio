// Portfolio Application
class PortfolioApp {
  constructor() {
    this.currentSection = 'about';
    this.isLoading = true;
    this.init();
  }

  init() {
    // Wait for DOM to be ready
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => this.setup());
    } else {
      this.setup();
    }
  }

  setup() {
    console.log('Setting up portfolio...');
    this.setupLoadingScreen();
    this.setupNavigation();
    this.setupScrollEffects();
    this.setupStatCounters();
    this.setupTechFilter();
    this.setupModal();
    this.setCurrentYear();
    
    // Hide loading screen after setup
    setTimeout(() => this.hideLoadingScreen(), 500);
  }

  // Loading Screen Management
  setupLoadingScreen() {
    this.loadingScreen = document.getElementById('loading-screen');
    console.log('Loading screen found:', !!this.loadingScreen);
  }

  hideLoadingScreen() {
    console.log('Hiding loading screen...');
    if (this.loadingScreen) {
      this.loadingScreen.classList.add('hidden');
      this.isLoading = false;
      this.triggerEntranceAnimations();
    }
  }

  triggerEntranceAnimations() {
    const elementsToAnimate = document.querySelectorAll('.profile-image, .hero-title, .hero-description, .hero-actions');
    elementsToAnimate.forEach((el, index) => {
      setTimeout(() => {
        el.classList.add('fade-in');
      }, index * 200);
    });
  }

  // Navigation Setup
  setupNavigation() {
    this.navLinks = document.querySelectorAll('.nav-link');
    this.header = document.getElementById('header');
    
    this.navLinks.forEach(link => {
      link.addEventListener('click', (e) => this.handleNavClick(e));
    });
    
    window.addEventListener('scroll', () => this.updateNavigation());
  }

  handleNavClick(e) {
    e.preventDefault();
    const targetId = e.currentTarget.getAttribute('href').substring(1);
    const targetElement = document.getElementById(targetId);
    
    if (targetElement) {
      this.scrollToSection(targetElement);
      this.setActiveNavLink(e.currentTarget);
    }
  }

  scrollToSection(element) {
    const headerHeight = this.header ? this.header.offsetHeight : 80;
    const targetPosition = element.offsetTop - headerHeight;
    
    window.scrollTo({
      top: targetPosition,
      behavior: 'smooth'
    });
  }

  setActiveNavLink(activeLink) {
    this.navLinks.forEach(link => link.classList.remove('active'));
    activeLink.classList.add('active');
  }

  updateNavigation() {
    // Update header background based on scroll
    if (this.header) {
      if (window.scrollY > 100) {
        this.header.classList.add('scrolled');
      } else {
        this.header.classList.remove('scrolled');
      }
    }
    
    this.updateActiveSection();
    this.updateProgressBar();
  }

  updateActiveSection() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPosition = window.scrollY + 200;
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');
      
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        if (this.currentSection !== sectionId) {
          this.currentSection = sectionId;
          this.updateNavHighlight(sectionId);
        }
      }
    });
  }

  updateNavHighlight(sectionId) {
    this.navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${sectionId}`) {
        link.classList.add('active');
      }
    });
  }

  // Scroll Effects
  setupScrollEffects() {
    this.setupProgressBar();
    this.setupParallax();
  }

  setupProgressBar() {
    this.progressBar = document.getElementById('progress-bar');
  }

  updateProgressBar() {
    if (this.progressBar) {
      const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = (winScroll / height) * 100;
      this.progressBar.style.width = scrolled + '%';
    }
  }

  setupParallax() {
    const shapes = document.querySelectorAll('.shape');
    window.addEventListener('scroll', () => {
      const scrollTop = window.pageYOffset;
      shapes.forEach((shape, index) => {
        const speed = 0.5 + (index * 0.1);
        shape.style.transform = `translateY(${scrollTop * speed}px) rotate(${scrollTop * 0.1}deg)`;
      });
    });
  }

  // Stat Counters Animation
  setupStatCounters() {
    const statNumbers = document.querySelectorAll('.stat-number');
    const observerOptions = {
      threshold: 0.5,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.animateStatNumber(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    statNumbers.forEach(stat => observer.observe(stat));
  }

  animateStatNumber(element) {
    const target = parseInt(element.getAttribute('data-target'));
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;

    const updateNumber = () => {
      current += step;
      if (current < target) {
        element.textContent = Math.floor(current);
        requestAnimationFrame(updateNumber);
      } else {
        element.textContent = target;
      }
    };

    updateNumber();
  }

  // Tech Filter
  setupTechFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const demoCards = document.querySelectorAll('.demo-card');

    filterButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter');
        
        // Update active button
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        // Filter cards
        demoCards.forEach(card => {
          const category = card.getAttribute('data-category');
          if (filter === 'all' || category === filter) {
            card.style.display = 'block';
            card.style.animation = 'fadeIn 0.5s ease';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  // Modal Setup
  setupModal() {
    this.modal = document.getElementById('previewModal');
    this.setupModalTriggers();
    this.setupModalClose();
  }

  setupModalTriggers() {
    const previewButtons = document.querySelectorAll('[data-action="preview"]');
    previewButtons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const card = btn.closest('.demo-card');
        const demoType = card.getAttribute('data-demo');
        this.openPreviewModal(demoType);
      });
    });
  }

  openPreviewModal(demoType) {
    if (!this.modal) return;
    
    const modalTitle = document.getElementById('modalTitle');
    const previewFrame = document.getElementById('previewFrame');
    const openFullDemo = document.getElementById('openFullDemo');
    
    const demoUrls = {
      'html': 'demos/html-demo.html',
      'css': 'demos/css-demo.html',
      'bootstrap': 'demos/bootstrap-demo.html',
      'javascript': 'demos/javascript-demo.html'
    };
    
    if (modalTitle) modalTitle.textContent = `${demoType.toUpperCase()} Demo Preview`;
    if (previewFrame) previewFrame.src = demoUrls[demoType] || '#';
    if (openFullDemo) openFullDemo.href = demoUrls[demoType] || '#';
    
    this.modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  setupModalClose() {
    const closeButtons = document.querySelectorAll('.modal-close');
    closeButtons.forEach(btn => {
      btn.addEventListener('click', () => this.closeModal());
    });
    
    // Close on backdrop click
    if (this.modal) {
      this.modal.addEventListener('click', (e) => {
        if (e.target === this.modal) {
          this.closeModal();
        }
      });
    }
    
    // Close on escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.modal.classList.contains('active')) {
        this.closeModal();
      }
    });
  }

  closeModal() {
    if (this.modal) {
      this.modal.classList.remove('active');
      document.body.style.overflow = '';
      
      const previewFrame = document.getElementById('previewFrame');
      if (previewFrame) previewFrame.src = '';
    }
  }

  // Utility Functions
  setCurrentYear() {
    const yearElement = document.getElementById('year');
    if (yearElement) {
      yearElement.textContent = new Date().getFullYear();
    }
  }

  // Smooth scroll for all anchor links
  setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector(anchor.getAttribute('href'));
        if (target) {
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      });
    });
  }
}

// Initialize the application
const app = new PortfolioApp();

// Additional utility functions
function showNotification(message, type = 'info') {
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    padding: 1rem 1.5rem;
    background: var(--bg-secondary);
    border: 1px solid var(--gray-700);
    border-radius: var(--border-radius-lg);
    color: var(--text-primary);
    z-index: 10000;
    animation: slideInRight 0.3s ease;
    box-shadow: var(--shadow-lg);
  `;
  
  notification.textContent = message;
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.style.animation = 'slideOutRight 0.3s ease';
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}

// Add notification animations to CSS
const style = document.createElement('style');
style.textContent = `
  @keyframes slideInRight {
    from { transform: translateX(100%); opacity: 0; }
    to { transform: translateX(0); opacity: 1; }
  }
  
  @keyframes slideOutRight {
    from { transform: translateX(0); opacity: 1; }
    to { transform: translateX(100%); opacity: 0; }
  }
`;
document.head.appendChild(style);

// Error handling
window.addEventListener('error', (e) => {
  console.error('Portfolio Error:', e.error);
  if (app.isLoading && app.loadingScreen) {
    app.hideLoadingScreen();
  }
});

// Performance monitoring
if ('performance' in window) {
  window.addEventListener('load', () => {
    const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
    console.log(`Portfolio loaded in ${loadTime}ms`);
  });
}
