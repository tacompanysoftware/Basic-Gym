/**
 * Basic Gym — Main JavaScript
 * Handles: theme toggle, language switching, mobile menu, schedule tabs, smooth scroll
 */

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  // Initialize i18n
  if (window.I18N) {
    window.I18N.initLanguage();
  }

  initThemeToggle();
  initMobileMenu();
  initLanguageSwitcher();
  initScheduleTabs();
  initSmoothScroll();
  initScrollEffects();
});

// Theme Toggle
function initThemeToggle() {
  const themeToggle = document.getElementById('themeToggle');
  if (!themeToggle) return;

  const savedTheme = localStorage.getItem('basicgym-theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
  themeToggle.setAttribute('aria-pressed', savedTheme === 'light');

  themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

    document.documentElement.setAttribute('data-theme', newTheme);
    themeToggle.setAttribute('aria-pressed', newTheme === 'light');
    localStorage.setItem('basicgym-theme', newTheme);

    document.dispatchEvent(new CustomEvent('themeChanged', { detail: { theme: newTheme } }));
  });
}

// Mobile Menu
function initMobileMenu() {
  const menuBtn = document.getElementById('mobileMenuBtn');
  const navLinks = document.getElementById('navLinks');

  if (!menuBtn || !navLinks) return;

  menuBtn.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('active');
    menuBtn.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
      menuBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navLinks.classList.contains('active')) {
      navLinks.classList.remove('active');
      menuBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
      menuBtn.focus();
    }
  });

  document.addEventListener('click', (e) => {
    if (navLinks.classList.contains('active') && !navLinks.contains(e.target) && !menuBtn.contains(e.target)) {
      navLinks.classList.remove('active');
      menuBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  });
}

// Language Switcher
function initLanguageSwitcher() {
  const switcher = document.querySelector('.nav-lang');
  if (switcher) {
    switcher.addEventListener('click', (e) => {
      const btn = e.target.closest('.nav-lang-btn');
      if (btn && window.I18N) {
        window.I18N.setLanguage(btn.getAttribute('data-lang'));
      }
    });
  }
}

// Schedule Tabs (Contact Page)
function initScheduleTabs() {
  const tabs = document.querySelectorAll('.schedule-tab');
  const panels = document.querySelectorAll('.schedule-panel');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const targetId = tab.getAttribute('aria-controls');

      tabs.forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      panels.forEach(panel => {
        if (panel.id === targetId) {
          panel.hidden = false;
          panel.classList.add('active');
        } else {
          panel.hidden = true;
          panel.classList.remove('active');
        }
      });
    });

    tab.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault();
        const index = Array.from(tabs).indexOf(tab);
        const nextIndex = e.key === 'ArrowRight' ? (index + 1) % tabs.length : (index - 1 + tabs.length) % tabs.length;
        tabs[nextIndex].click();
        tabs[nextIndex].focus();
      }
    });
  });
}

// Smooth Scroll for anchor links
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const headerOffset = 80;
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });

        target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
      }
    });
  });
}

// Scroll Effects
function initScrollEffects() {
  const header = document.querySelector('.header');

  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (header) {
      if (currentScroll > 50) {
        header.style.boxShadow = '0 2px 0 var(--border-primary)';
      } else {
        header.style.boxShadow = 'none';
      }
    }
  }, { passive: true });

  const revealElements = document.querySelectorAll('.feature-card, .zone-card, .coaching-card, .pricing-card, .philosophy-card, .gallery-item, .stat-item, .preview-card-large, .slot-card, .schedule-card, .contact-card');

  if (revealElements.length > 0 && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    revealElements.forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(20px)';
      el.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
      observer.observe(el);
    });
  }
}

// Handle language change event
document.addEventListener('languageChanged', (e) => {
  const titleKey = document.querySelector('title')?.getAttribute('data-i18n');
  if (titleKey && window.I18N) {
    document.title = window.I18N.t(titleKey);
  }
});

// Handle theme change event
document.addEventListener('themeChanged', (e) => {
  // Additional theme-dependent logic if needed
});

// Keyboard navigation enhancement for cards
document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    const focusableCard = e.target.closest('.preview-card-large, .zone-card, .feature-card, .philosophy-card, .stat-item, .slot-card, .schedule-card, .contact-card');
    if (focusableCard && focusableCard.tagName === 'A') {
      return;
    }
    if (focusableCard && focusableCard.tagName !== 'A') {
      const link = focusableCard.querySelector('a');
      if (link) {
        e.preventDefault();
        link.click();
      }
    }
  }
});

// Prevent flash of untranslated content
(function() {
  document.documentElement.classList.add('js-loaded');
})();