// ========================================
// FUNCTIONAL PORTFOLIO WEBSITE
// Interactive Features & Dynamic Content
// ========================================

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', () => {
    initLoader();
    initCustomCursor();
    initTypedText();
    initScrollAnimations();
    initProjectFilters();
    initFormHandler();
    initBackToTop();
    initMobileMenu();
    initNavHighlight();
    loadProjects();
    loadInsights();
  });
  
  // ========================================
  // 1. LOADER ANIMATION
  // ========================================
  function initLoader() {
    const loader = document.getElementById('loader');
    if (loader) {
      setTimeout(() => {
        loader.classList.add('hide');
        setTimeout(() => {
          loader.style.display = 'none';
        }, 500);
      }, 2000);
    }
  }
  
  // ========================================
  // 2. CUSTOM CURSOR
  // ========================================
  function initCustomCursor() {
    const cursor = document.getElementById('customCursor');
    if (!cursor) return;
    
    const isTouch = 'ontouchstart' in window;
    if (isTouch) {
      cursor.style.display = 'none';
      return;
    }
    
    document.addEventListener('mousemove', (e) => {
      cursor.style.left = e.clientX + 'px';
      cursor.style.top = e.clientY + 'px';
    });
    
    const interactiveElements = document.querySelectorAll('a, button, .btn-primary, .btn-secondary, .filter-btn, .project-card');
    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', () => cursor.classList.add('active'));
      el.addEventListener('mouseleave', () => cursor.classList.remove('active'));
    });
  }
  
  // ========================================
  // 3. TYPED TEXT ANIMATION
  // ========================================
  function initTypedText() {
    const typedElement = document.getElementById('typedText');
    if (!typedElement) return;
    
    const phrases = [
      'reliable release checks',
      'automated test suites',
      'clear quality signals',
      'better user experiences'
    ];
    
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let currentText = '';
    
    function type() {
      const currentPhrase = phrases[phraseIndex];
      
      if (isDeleting) {
        currentText = currentPhrase.substring(0, charIndex - 1);
        charIndex--;
      } else {
        currentText = currentPhrase.substring(0, charIndex + 1);
        charIndex++;
      }
      
      typedElement.textContent = currentText;
      
      if (!isDeleting && charIndex === currentPhrase.length) {
        isDeleting = true;
        setTimeout(type, 2000);
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        setTimeout(type, 500);
      } else {
        setTimeout(type, isDeleting ? 50 : 100);
      }
    }
    
    type();
  }
  
  // ========================================
  // 4. SCROLL ANIMATIONS (Intersection Observer)
  // ========================================
  function initScrollAnimations() {
    const sections = document.querySelectorAll('.section');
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
      <article class="project-card" data-category="${project.category}">
        <div class="project-meta">
          <span class="project-category">${project.category.replace('-', ' ')}</span>
          <span class="project-year">${project.year}</span>
        </div>
        <h3 class="project-title">${project.title}</h3>
        <p class="project-description">${project.description}</p>
        <a href="${project.link}" class="project-link">
          <span>View project</span>
          <i class="fas fa-arrow-right"></i>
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
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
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
                   class="insight-card"
                   aria-label="Read story: ${insight.title}">

                    <div class="insight-media">
                        <img src="${cover}"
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
      toggleBtn.addEventListener('click', () => {
        navMenu.classList.toggle('nav-open');
        document.body.classList.toggle('no-scroll');
        
        // Animate hamburger
        const lines = document.querySelectorAll('.hamburger-line');
        if (navMenu.classList.contains('nav-open')) {
          lines[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
          lines[1].style.opacity = '0';
          lines[2].style.transform = 'rotate(-45deg) translate(7px, -7px)';
        } else {
          lines[0].style.transform = 'none';
          lines[1].style.opacity = '1';
          lines[2].style.transform = 'none';
        }
      });
      
      // Close menu when clicking a link
      document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
          navMenu.classList.remove('nav-open');
          document.body.classList.remove('no-scroll');
          const lines = document.querySelectorAll('.hamburger-line');
          lines[0].style.transform = 'none';
          lines[1].style.opacity = '1';
          lines[2].style.transform = 'none';
        });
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
  
  // ========================================
  // 13. ADD HOVER EFFECTS FOR PROJECT CARDS
  // ========================================
  document.addEventListener('mouseover', (e) => {
    if (e.target.closest('.project-card')) {
      const card = e.target.closest('.project-card');
      card.style.transform = 'translateY(-4px)';
    }
  });
  
  document.addEventListener('mouseout', (e) => {
    if (e.target.closest('.project-card')) {
      const card = e.target.closest('.project-card');
      card.style.transform = '';
    }
  });
  
  console.log('🚀 Portfolio website fully loaded and functional!');