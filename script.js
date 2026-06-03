/* ============================================================
   RAHUL VASHISTH — Portfolio Interactions
   Custom Cursor · Preloader · Scroll Reveals · Parallax Tilt
   ============================================================ */

(function () {
  'use strict';

  /* ---------- Register GSAP Plugins ---------- */
  gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

  /* ==========================================================
     1. CUSTOM CURSOR
     ========================================================== */
  const cursorRing = document.getElementById('cursorRing');
  const cursorDot = document.getElementById('cursorDot');
  const bgSpotlight = document.getElementById('bgSpotlight');
  const body = document.body;

  let mouseX = 0, mouseY = 0;
  let ringX = 0, ringY = 0;
  let dotX = 0, dotY = 0;
  const ringSpeed = 0.15;
  const dotSpeed = 0.45;
  let cursorVisible = false;

  // Track mouse position
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    if (!cursorVisible) {
      cursorVisible = true;
      cursorRing.style.opacity = '1';
      cursorDot.style.opacity = '1';
      if (bgSpotlight) bgSpotlight.classList.add('active');
    }
  });

  document.addEventListener('mouseleave', () => {
    cursorVisible = false;
    cursorRing.style.opacity = '0';
    cursorDot.style.opacity = '0';
    if (bgSpotlight) bgSpotlight.classList.remove('active');
  });

  // Lerp animation loop
  function animateCursor() {
    ringX += (mouseX - ringX) * ringSpeed;
    ringY += (mouseY - ringY) * ringSpeed;
    dotX += (mouseX - dotX) * dotSpeed;
    dotY += (mouseY - dotY) * dotSpeed;

    cursorRing.style.left = ringX + 'px';
    cursorRing.style.top = ringY + 'px';
    cursorDot.style.left = dotX + 'px';
    cursorDot.style.top = dotY + 'px';
    
    if (bgSpotlight) {
      bgSpotlight.style.left = ringX + 'px';
      bgSpotlight.style.top = ringY + 'px';
    }

    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  // Cursor morph on project cards
  document.querySelectorAll('[data-cursor="project"]').forEach((el) => {
    el.addEventListener('mouseenter', () => body.classList.add('cursor--hover'));
    el.addEventListener('mouseleave', () => body.classList.remove('cursor--hover'));
  });

  // Cursor style on links / buttons
  document.querySelectorAll('a, button, [data-cursor="link"]').forEach((el) => {
    el.addEventListener('mouseenter', () => {
      if (!body.classList.contains('cursor--hover')) {
        body.classList.add('cursor--link');
      }
    });
    el.addEventListener('mouseleave', () => body.classList.remove('cursor--link'));
  });


  /* ==========================================================
     2. PRELOADER
     ========================================================== */
  const preloader = document.getElementById('preloader');

  window.addEventListener('load', () => {
    const tl = gsap.timeline({
      onComplete: () => {
        preloader.style.display = 'none';
        initScrollAnimations();
      }
    });

    tl.to(preloader, {
      opacity: 0,
      duration: 0.6,
      delay: 0.8,
      ease: 'power2.inOut'
    })
    .to('.hero__greeting', {
      opacity: 1,
      y: 0,
      duration: 0.6,
      ease: 'power3.out'
    }, '-=0.1')
    .to('.hero__name', {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power3.out'
    }, '-=0.3')
    .to('.hero__title', {
      opacity: 1,
      y: 0,
      duration: 0.6,
      ease: 'power3.out'
    }, '-=0.4')
    .to('.hero__tagline', {
      opacity: 1,
      y: 0,
      duration: 0.6,
      ease: 'power3.out'
    }, '-=0.3')
    .to('.hero__cta', {
      opacity: 1,
      y: 0,
      duration: 0.6,
      ease: 'power3.out'
    }, '-=0.3')
    .to('#heroScroll', {
      opacity: 1,
      duration: 0.8,
      ease: 'power2.out'
    }, '-=0.2');
  });


  /* ==========================================================
     3. SCROLL-TRIGGERED ANIMATIONS
     ========================================================== */
  function initScrollAnimations() {

    // Section labels, titles, subtitles
    gsap.utils.toArray('.section__label, .section__title, .section__subtitle').forEach((el) => {
      gsap.to(el, {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none none'
        }
      });
    });

    // About card
    gsap.to('.about__card', {
      opacity: 1,
      y: 0,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.about__card',
        start: 'top 80%',
        toggleActions: 'play none none none'
      }
    });

    // Education cards — slide in from left, staggered
    gsap.utils.toArray('.edu-card').forEach((card, i) => {
      gsap.to(card, {
        opacity: 1,
        x: 0,
        duration: 0.75,
        delay: i * 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: card,
          start: 'top 85%',
          toggleActions: 'play none none none'
        }
      });
    });

    // Project cards — staggered
    gsap.to('.project-card', {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power3.out',
      stagger: 0.15,
      scrollTrigger: {
        trigger: '.projects__grid',
        start: 'top 80%',
        toggleActions: 'play none none none'
      }
    });

    // Badges — each group triggers independently
    gsap.utils.toArray('.badges-wrapper').forEach((wrapper) => {
      const badges = wrapper.querySelectorAll('.badge');
      gsap.to(badges, {
        opacity: 1,
        y: 0,
        rotateX: 0,
        duration: 0.65,
        ease: 'power3.out',
        stagger: 0.08,
        scrollTrigger: {
          trigger: wrapper,
          start: 'top 82%',
          toggleActions: 'play none none none'
        }
      });
    });

    // Badge group titles — fade up
    gsap.utils.toArray('.badges-group-title').forEach((title) => {
      gsap.from(title, {
        opacity: 0,
        y: 16,
        duration: 0.5,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: title,
          start: 'top 88%',
          toggleActions: 'play none none none'
        }
      });
    });

    // Contact card
    gsap.to('.contact__card', {
      opacity: 1,
      y: 0,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.contact__card',
        start: 'top 80%',
        toggleActions: 'play none none none'
      }
    });
  }


  /* ==========================================================
     4. PARALLAX 3D BADGE TILT
     ========================================================== */
  document.querySelectorAll('[data-tilt]').forEach((badge) => {
    const maxTilt = 18; // degrees

    badge.addEventListener('mousemove', (e) => {
      const rect = badge.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const percentX = (e.clientX - centerX) / (rect.width / 2);
      const percentY = (e.clientY - centerY) / (rect.height / 2);

      const rotateY = percentX * maxTilt;
      const rotateX = -percentY * maxTilt;

      gsap.to(badge, {
        rotateX: rotateX,
        rotateY: rotateY,
        duration: 0.4,
        ease: 'power2.out',
        transformPerspective: 800
      });
    });

    badge.addEventListener('mouseleave', () => {
      gsap.to(badge, {
        rotateX: 0,
        rotateY: 0,
        duration: 0.6,
        ease: 'elastic.out(1, 0.5)',
        transformPerspective: 800
      });
    });
  });


  /* ==========================================================
     5. MOBILE NAVIGATION TOGGLE
     ========================================================== */
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  if (navToggle) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('active');
      navToggle.classList.toggle('open', isOpen);
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    // Close on link click
    navLinks.querySelectorAll('.nav__link').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        navToggle.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }


  /* ==========================================================
     6. SMOOTH SCROLL FOR NAV LINKS
     ========================================================== */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        gsap.to(window, {
          duration: 1,
          scrollTo: { y: target, offsetY: 80 },
          ease: 'power3.inOut'
        });
      }
    });
  });


  /* ==========================================================
     7. NAVBAR SHRINK + SCROLL PROGRESS
     ========================================================== */
  const navbar = document.getElementById('navbar');
  const navProgress = document.getElementById('navProgress');

  ScrollTrigger.create({
    start: 'top -80',
    onUpdate: (self) => {
      const scrolled = self.scroll() > 80;
      navbar.style.padding = scrolled ? '12px 0' : '20px 0';
      navbar.classList.toggle('scrolled', scrolled);

      // Scroll progress bar
      if (navProgress) {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? (self.scroll() / docHeight) * 100 : 0;
        navProgress.style.width = pct + '%';
      }
    }
  });


  /* ==========================================================
     8a. ACTIVE NAV LINK — INTERSECTION OBSERVER
     ========================================================== */
  const sections = document.querySelectorAll('section[id]');
  const navLinkEls = document.querySelectorAll('.nav__link[data-section]');

  if (sections.length && navLinkEls.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            navLinkEls.forEach((link) => {
              link.classList.toggle('active', link.dataset.section === entry.target.id);
            });
          }
        });
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: 0 }
    );

    sections.forEach((sec) => observer.observe(sec));
  }


  /* ==========================================================
     8. CONSTELLATION PARTICLE ANIMATION
     ========================================================== */
  function initConstellation() {
    const canvas = document.getElementById('bgCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let W = window.innerWidth;
    let H = window.innerHeight;
    canvas.width  = W;
    canvas.height = H;

    window.addEventListener('resize', () => {
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width  = W;
      canvas.height = H;
      initParticles();
    });

    // Mouse tracking for mouse-attraction effect
    let mouse = { x: W / 2, y: H / 2 };
    window.addEventListener('mousemove', (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });

    const PARTICLE_COUNT = 70;
    const MAX_DIST       = 140;  // max distance to draw a connecting line
    const MOUSE_DIST     = 180;  // mouse attraction radius
    let particles = [];

    function randomBetween(a, b) {
      return a + Math.random() * (b - a);
    }

    function initParticles() {
      particles = [];
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        particles.push({
          x:   randomBetween(0, W),
          y:   randomBetween(0, H),
          vx:  randomBetween(-0.18, 0.18),
          vy:  randomBetween(-0.18, 0.18),
          r:   randomBetween(1, 2),
          // slight shimmer via individual opacity
          alpha: randomBetween(0.3, 0.9),
          dAlpha: randomBetween(-0.005, 0.005),
        });
      }
    }
    initParticles();

    function draw() {
      ctx.clearRect(0, 0, W, H);

      // Update & draw particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        // Shimmer
        p.alpha += p.dAlpha;
        if (p.alpha > 0.9 || p.alpha < 0.2) p.dAlpha *= -1;

        // Wrap edges
        if (p.x < 0)  p.x = W;
        if (p.x > W)  p.x = 0;
        if (p.y < 0)  p.y = H;
        if (p.y > H)  p.y = 0;

        // Mouse slight attraction
        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const md = Math.sqrt(dx * dx + dy * dy);
        if (md < MOUSE_DIST) {
          const force = (MOUSE_DIST - md) / MOUSE_DIST * 0.012;
          p.vx += dx * force;
          p.vy += dy * force;
          // Cap speed
          const speed = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
          if (speed > 0.6) { p.vx = (p.vx / speed) * 0.6; p.vy = (p.vy / speed) * 0.6; }
        }

        // Draw dot
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 206, 201, ${p.alpha})`;
        ctx.fill();

        // Connect nearby particles
        for (let j = i + 1; j < particles.length; j++) {
          const q   = particles[j];
          const ex  = p.x - q.x;
          const ey  = p.y - q.y;
          const dist = Math.sqrt(ex * ex + ey * ey);
          if (dist < MAX_DIST) {
            const lineAlpha = (1 - dist / MAX_DIST) * 0.18;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(108, 92, 231, ${lineAlpha})`;
            ctx.lineWidth   = 0.7;
            ctx.stroke();
          }
        }
      }

      requestAnimationFrame(draw);
    }

    draw();
  }

  // Delay constellation init for cinematic stagger
  setTimeout(initConstellation, 800);

})();
