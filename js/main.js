document.addEventListener('DOMContentLoaded', () => {
  // ==========================================================================
  // MOBILE NAVIGATION MENU
  // ==========================================================================
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navMenu.classList.toggle('active');
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
      });
    });
  }

  // ==========================================================================
  // STICKY HEADER GLASSMORPHISM
  // ==========================================================================
  const header = document.querySelector('header');
  const backToTop = document.querySelector('.back-to-top');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('sticky');
    } else {
      header.classList.remove('sticky');
    }

    if (window.scrollY > 500) {
      if (backToTop) backToTop.classList.add('active');
    } else {
      if (backToTop) backToTop.classList.remove('active');
    }
  });

  // ==========================================================================
  // CUSTOM CURSOR GLOW
  // ==========================================================================
  const glow = document.createElement('div');
  glow.className = 'cursor-glow';
  document.body.appendChild(glow);

  document.addEventListener('mousemove', (e) => {
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
  });

  // ==========================================================================
  // GSAP TEXT & HERO LOADING TIMELINE
  // ==========================================================================
  if (typeof gsap !== 'undefined') {
    // Register ScrollTrigger plugin
    if (gsap.registerPlugin && typeof ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger);
    }

    const tl = gsap.timeline();

    // Entry Animations
    if (document.querySelector('.hero-title')) {
      tl.from('.hero-title', {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
      })
      .from('.hero-desc', {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out'
      }, '-=0.6')
      .from('.hero-ctas', {
        y: 20,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out'
      }, '-=0.6')
      .from('.hero-banner-inner', {
        scale: 0.95,
        opacity: 0,
        duration: 1.2,
        ease: 'power3.out'
      }, '-=1');
    }

    // Floating SVG shape parallax mouse response
    const floatingShapes = document.querySelectorAll('.floating-tooth-bg');
    if (floatingShapes.length > 0) {
      document.addEventListener('mousemove', (e) => {
        const mouseX = e.clientX / window.innerWidth - 0.5;
        const mouseY = e.clientY / window.innerHeight - 0.5;
        
        floatingShapes.forEach((shape, index) => {
          const factor = (index + 1) * 15;
          gsap.to(shape, {
            x: mouseX * factor,
            y: mouseY * factor,
            duration: 1.5,
            ease: 'power2.out'
          });
        });
      });
    }

    // Scroll-Triggered Counters Animation
    const counters = document.querySelectorAll('.counter-trigger');
    if (counters.length > 0 && typeof ScrollTrigger !== 'undefined') {
      counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'), 10);
        const suffix = counter.getAttribute('data-suffix') || '';
        
        gsap.fromTo(counter, 
          { textContent: 0 },
          {
            textContent: target,
            duration: 2,
            ease: 'power1.out',
            scrollTrigger: {
              trigger: counter,
              start: 'top 85%',
              toggleActions: 'play none none none'
            },
            snap: { textContent: 1 },
            onUpdate: function() {
              counter.textContent = Math.floor(counter.textContent) + suffix;
            }
          }
        );
      });
    }
  }

  // ==========================================================================
  // AOS (ANIMATE ON SCROLL) INITIALIZATION
  // ==========================================================================
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 1000,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    });
  }

  // ==========================================================================
  // NEWSLETTER FORM HANDLER
  // ==========================================================================
  const newsForm = document.querySelector('.newsletter-form');
  if (newsForm) {
    newsForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = newsForm.querySelector('input').value;
      if (email) {
        alert('Thank you for subscribing! We will send you regular dental health tips.');
        newsForm.reset();
      }
    });
  }
});
