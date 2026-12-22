// ========================================
// FUNCTIONAL PORTFOLIO WEBSITE
// Interactive Features & Dynamic Content
// ========================================

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', () => {
    initWelcomeIntro();
    initHeroBackgroundVideo();
    initScrollAnimations();
    initProjectFilters();
    initFormHandler();
    initBackToTop();
    initMobileMenu();
    initNavHighlight();
    loadProjects();
    loadInsights();
  });

  function initWelcomeIntro() {
    const intro = document.getElementById('welcomeIntro');
    if (!intro) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      intro.remove();
      return;
    }

    const skipButton = document.getElementById('skipWelcomeIntro');
    const enterLink = document.getElementById('enterPortfolio');
    const introVideo = intro.querySelector('video');
    let dismissed = false;
    let dismissTimeout;

    document.body.classList.add('welcome-intro-active');

    if (introVideo) {
      introVideo.addEventListener('error', () => {
        console.error('Welcome intro video failed to load; the poster image will be shown instead.');
      }, { once: true });

      const startVideo = () => {
        if (dismissed) return;
        introVideo.play().catch(error => {
          if (error instanceof DOMException && error.name === 'AbortError') return;
          console.warn('Welcome intro video could not autoplay; the poster image will be shown instead.', error);
        });
      };

      if (introVideo.readyState >= HTMLMediaElement.HAVE_METADATA) {
        startVideo();
      } else {
        introVideo.addEventListener('loadedmetadata', startVideo, { once: true });
      }
    }

    const dismiss = () => {
      if (dismissed) return;
      dismissed = true;
      window.clearTimeout(dismissTimeout);
      introVideo?.pause();
      intro.classList.add('hide');
      document.body.classList.remove('welcome-intro-active');
      window.setTimeout(() => intro.remove(), 500);
    };

    skipButton?.addEventListener('click', dismiss);
    enterLink?.addEventListener('click', dismiss);
    dismissTimeout = window.setTimeout(dismiss, 5000);
  }

  function initHeroBackgroundVideo() {
    const video = document.querySelector('.hero-background__video');
    if (!video || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    video.addEventListener('error', () => {
      console.error('Hero background video failed to load; the poster image will be shown instead.');
    }, { once: true });

    video.play().catch(error => {
      if (error instanceof DOMException && error.name === 'AbortError') return;
      console.warn('Hero background video could not autoplay; the poster image will be shown instead.', error);
    });
  }
  
  // ========================================
  // 4. SCROLL ANIMATIONS (Intersection Observer)
  // ========================================
  function initScrollAnimations() {
    const sections = document.querySelectorAll('.section');
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      sections.forEach(section => section.classList.add('visible'));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          
          // Animate skill bars when skills section becomes visible
          if (entry.target.id === 'skills') {
            animateSkillBars();
          }
        }
      });
    }, { threshold: 0.1 });
    
    sections.forEach(section => observer.observe(section));
  }
  
  function animateSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    skillBars.forEach(bar => {
      const width = bar.style.width;
      bar.style.width = '0';
      setTimeout(() => {
        bar.style.width = width;
      }, 100);
    });
  }
  
  // ========================================
  // 5. PROJECT DATA & FILTERS
  // ========================================
  const projectsData = [
    {
      id: 1,
      title: 'Cobalt Design Language',
      category: 'design-system',
      year: '2025',
      description: 'Zero-radius, monospace-first component library for enterprise scale. Adopted by 4 product teams.',
      link: '#'
    },
    {
      id: 2,
      title: 'Structural UI Migration',
      category: 'frontend',
      year: '2024',
      description: 'Legacy rewrite with strict spacing, semantic tokens and raised accessibility scores to 98%.',
      link: '#'
    },
    {
      id: 3,
      title: 'CLI Component Scaffold',
      category: 'tooling',
      year: '2024',
      description: 'Internal tool that reduced boilerplate time by 40% across monorepo structure.',
      link: '#'
    },
    {
      id: 4,
      title: 'Edge-first CMS',
      category: 'frontend',
      year: '2023',
      description: 'Headless architecture with 0.3s TTI, serving global traffic with structural caching.',
      link: '#'
    },
    {
      id: 5,
      title: 'Fintech Dashboard System',
      category: 'design-system',
      year: '2024',
      description: 'Complete design system for financial data visualization with 50+ components.',
      link: '#'
    },
    {
      id: 6,
      title: 'Monorepo Migration Tool',
      category: 'tooling',
      year: '2025',
      description: 'Automated migration script for moving 12 repositories into a unified monorepo.',
      link: '#'
    }
  ];




  
  function loadProjects() {
    const workGrid = document.getElementById('workGrid');
    if (!workGrid) return;
    
    workGrid.innerHTML = projectsData.map(project => `
      <article class="project-card group rounded-2xl p-6 transition-transform duration-300 sm:p-8" data-category="${project.category}">
        <div class="project-meta">
          <span class="project-category rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wide">${project.category.replace('-', ' ')}</span>
          <span class="project-year">${project.year}</span>
        </div>
        <h3 class="project-title font-sans font-semibold tracking-tight">${project.title}</h3>
        <p class="project-description">${project.description}</p>
        <a href="${project.link}" class="project-link group/link rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300">
          <span>View project</span>
          <i class="fas fa-arrow-right transition-transform group-hover/link:translate-x-1" aria-hidden="true"></i>
        </a>
      </article>
    `).join('');
  }
  
  function initProjectFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        // Update active state
        filterBtns.forEach(b => {
          b.classList.remove('active');
          b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');
        
        const filter = btn.dataset.filter;
        
        // Filter projects
        const projects = document.querySelectorAll('.project-card');
        projects.forEach(project => {
          if (filter === 'all' || project.dataset.category === filter) {
            project.classList.remove('hide');
          } else {
            project.classList.add('hide');
          }
        });
      });
    });
  }
  
  // ========================================
  // 6. INSIGHTS DATA
  // ========================================
  
  
  

  
  // ========================================
  // 6. TRAVEL INSIGHTS & BLOG FUNCTIONALITY
  // ========================================

  const PLACEHOLDER_IMG = 'assets/images/123.PNG';

  function loadInsights() {

    const insightGrid = document.getElementById('insightGrid');

    if (!insightGrid) return;

    // Check whether travel data is available
    if (typeof insightsData === 'undefined' ||
        !Array.isArray(insightsData)) {

        console.error('Travel insights data not found.');
        insightGrid.innerHTML = '<p>Unable to load travel stories.</p>';
        return;
    }

    // Display travel stories
    function displayInsights(posts) {

        insightGrid.innerHTML = posts.map((insight, i) => {

            // Check unique blog ID
            if (!insight.id) {
                console.error('Missing ID for:', insight.title);
                return '';
            }

            const placeholder = insight.placeholder || PLACEHOLDER_IMG;
            const cover = insight.cover ||
                (insight.gallery && insight.gallery[0]) || placeholder;

            return `
                <a href="blog.html?post=${encodeURIComponent(insight.id)}"
                   class="insight-card group rounded-2xl shadow-lg shadow-slate-900/10"
                   aria-label="Read story: ${insight.title}">

                    <div class="insight-media">
                        <img class="transition-transform duration-700 ease-out group-hover:scale-105"
                             src="${cover}"
                             alt="${insight.title}"
                             loading="lazy"
                             onerror="this.onerror=null; this.src='${placeholder}';">
                        <span class="insight-index">${String(i + 1).padStart(2, '0')}</span>
                    </div>

                    <div class="insight-body">

                        <span class="insight-meta">
                            Travel · ${insight.date}
                        </span>

                        <h3 class="insight-title">
                            ${insight.title}
                        </h3>

                        <p class="insight-excerpt">
                            ${insight.excerpt}
                        </p>

                        <span class="insight-location">
                            📍 ${insight.location}
                        </span>

                    </div>

                </a>
            `;

        }).join('');
    }

    // Display first three travel stories
    const initialInsights = insightsData.slice(0, 3);

    displayInsights(initialInsights);

    // View all articles functionality
    const viewAllBtn = document.getElementById('viewAllBtn');

    let showingAll = false;

    if (viewAllBtn) {

        viewAllBtn.addEventListener('click', (e) => {

            e.preventDefault();

            showingAll = !showingAll;

            const buttonText = viewAllBtn.querySelector('span');

            if (showingAll) {

                displayInsights(insightsData);

                if (buttonText) {
                    buttonText.textContent = 'Show less';
                }

            } else {

                displayInsights(initialInsights);

                if (buttonText) {
                    buttonText.textContent = 'View all articles';
                }

            }

        });

    }

    console.log('Travel stories loaded:', insightsData.length);

}



  
  // ========================================
  // 7. FORM HANDLER WITH VALIDATION
  // ========================================
  function initFormHandler() {
    const form = document.getElementById('contactForm');
    if (!form) return;
    
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      // Reset previous errors
      clearErrors();
      
      // Get form values
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const subject = document.getElementById('subject').value.trim();
      const message = document.getElementById('message').value.trim();
      
      // Validation
      let isValid = true;
      
      if (!name) {
        showError('name', 'Name is required');
        isValid = false;
      }
      
      if (!email) {
        showError('email', 'Email is required');
        isValid = false;
      } else if (!isValidEmail(email)) {
        showError('email', 'Please enter a valid email');
        isValid = false;
      }
      
      if (!message) {
        showError('message', 'Message is required');
        isValid = false;
      }
      
      if (!isValid) return;
      
      // Show loading state
      const submitBtn = document.getElementById('submitBtn');
      const originalText = submitBtn.innerHTML;
      submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
      submitBtn.disabled = true;
      
      const formStatus = document.getElementById('formStatus');
      formStatus.className = 'form-status';
      formStatus.textContent = '';

      try {
        const config = window.SUPABASE_CONFIG || {};
        const supabaseUrl = typeof config.url === 'string' ? config.url.replace(/\/+$/, '') : '';
        const publishableKey = typeof config.publishableKey === 'string' ? config.publishableKey : '';

        if (!supabaseUrl || !publishableKey) {
          throw new Error('The contact form is not configured yet. Please email me directly.');
        }

        const response = await fetch(`${supabaseUrl}/rest/v1/contact_messages`, {
          method: 'POST',
          headers: {
            apikey: publishableKey,
            Authorization: `Bearer ${publishableKey}`,
            'Content-Type': 'application/json',
            Prefer: 'return=minimal'
          },
          body: JSON.stringify({
            name,
            email,
            subject: subject || null,
            message
          })
        });

        if (!response.ok) {
          const details = await response.text();
          console.error(`Supabase contact submission failed (${response.status}):`, details);
          throw new Error('Unable to send your message right now. Please try again later.');
        }

        formStatus.className = 'form-status success';
        formStatus.textContent = '✓ Message sent successfully! I\'ll get back to you soon.';
        form.reset();

        setTimeout(() => {
          formStatus.className = 'form-status';
          formStatus.textContent = '';
        }, 5000);
      } catch (error) {
        console.error('Contact form submission failed:', error);
        formStatus.className = 'form-status error';
        formStatus.textContent = error instanceof Error
          ? error.message
          : 'Unable to send your message right now. Please try again later.';
      } finally {
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
      }
    });
  }
  
  function showError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const errorSpan = field.parentElement.querySelector('.error-message');
    field.classList.add('error');
    errorSpan.textContent = message;
  }
  
  function clearErrors() {
    const inputs = document.querySelectorAll('.text-input');
    inputs.forEach(input => {
      input.classList.remove('error');
      const errorSpan = input.parentElement.querySelector('.error-message');
      if (errorSpan) errorSpan.textContent = '';
    });
  }
  
  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }
  
  // ========================================
  // 8. BACK TO TOP BUTTON
  // ========================================
  function initBackToTop() {
    const backBtn = document.getElementById('backToTop');
    if (!backBtn) return;

    const footer = document.querySelector('.site-footer');
    let footerVisible = false;

    const updateVisibility = () => {
      if (window.scrollY > 500 && !footerVisible) {
        backBtn.classList.add('visible');
      } else {
        backBtn.classList.remove('visible');
      }
    };

    if (footer) {
      const footerObserver = new IntersectionObserver(([entry]) => {
        footerVisible = entry.isIntersecting;
        updateVisibility();
      });
      footerObserver.observe(footer);
    }

    window.addEventListener('scroll', updateVisibility);
    updateVisibility();
    
    backBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
  
  // ========================================
  // 9. MOBILE MENU
  // ========================================
  function initMobileMenu() {
    const toggleBtn = document.getElementById('mobileMenuToggle');
    const navMenu = document.querySelector('.primary-nav');
    
    if (toggleBtn && navMenu) {
      const setMenuOpen = (isOpen) => {
        navMenu.classList.toggle('nav-open', isOpen);
        document.body.classList.toggle('no-scroll', isOpen);
        toggleBtn.setAttribute('aria-expanded', String(isOpen));
        toggleBtn.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');

        const lines = document.querySelectorAll('.hamburger-line');
        if (isOpen) {
          lines[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
          lines[1].style.opacity = '0';
          lines[2].style.transform = 'rotate(-45deg) translate(7px, -7px)';
        } else {
          lines[0].style.transform = 'none';
          lines[1].style.opacity = '1';
          lines[2].style.transform = 'none';
        }
      };

      toggleBtn.addEventListener('click', () => {
        setMenuOpen(toggleBtn.getAttribute('aria-expanded') !== 'true');
      });
      
      document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => setMenuOpen(false));
      });

      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && toggleBtn.getAttribute('aria-expanded') === 'true') {
          setMenuOpen(false);
          toggleBtn.focus();
        }
      });
    }
  }
  
  // ========================================
  // 10. NAVIGATION HIGHLIGHT ON SCROLL
  // ========================================
  function initNavHighlight() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    window.addEventListener('scroll', () => {
      let current = '';
      const scrollPosition = window.scrollY + 100;
      
      sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
          current = section.getAttribute('id');
        }
      });
      
      navLinks.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href').substring(1);
        if (href === current) {
          link.classList.add('active');
        }
      });
      
      // Header background change on scroll
      const header = document.getElementById('header');
      if (window.scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });
  }
  
  // ========================================
  // 11. SMOOTH SCROLLING FOR ALL ANCHOR LINKS
  // ========================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#' || href === '') return;
      
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
  
  console.log('🚀 Portfolio website fully loaded and functional!');