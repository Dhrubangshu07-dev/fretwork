/* ═══════════════════════════════════════════════════════════
   FRETWORK & FIRE — script.js
   Particles · Cursor · Scroll · Counter · EmailJS · Navbar
   ═══════════════════════════════════════════════════════════ */

'use strict';

/* ── EmailJS Init ───────────────────────────────────────────── */
(function () {
  emailjs.init('YOUR_EMAILJS_PUBLIC_KEY'); // ← Replace with your EmailJS Public Key
})();

/* ══════════════════════════════════════════════════════════════
   1. CUSTOM CURSOR
   ══════════════════════════════════════════════════════════════ */
(function initCursor() {
  const dot  = document.querySelector('.cursor-dot');
  const ring = document.querySelector('.cursor-ring');
  if (!dot || !ring) return;

  let mouseX = 0, mouseY = 0;
  let ringX  = 0, ringY  = 0;
  let raf;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left = mouseX + 'px';
    dot.style.top  = mouseY + 'px';
  });

  function animateRing() {
    ringX += (mouseX - ringX) * 0.12;
    ringY += (mouseY - ringY) * 0.12;
    ring.style.left = ringX + 'px';
    ring.style.top  = ringY + 'px';
    raf = requestAnimationFrame(animateRing);
  }
  animateRing();

  document.addEventListener('mouseleave', () => {
    dot.style.opacity  = '0';
    ring.style.opacity = '0';
  });
  document.addEventListener('mouseenter', () => {
    dot.style.opacity  = '1';
    ring.style.opacity = '1';
  });

  // Scale ring on interactive elements
  const interactives = 'a, button, .offer-card, .why-card, .course-card, .contact-item, .whatsapp-float';
  document.querySelectorAll(interactives).forEach(el => {
    el.addEventListener('mouseenter', () => {
      dot.style.transform  = 'translate(-50%, -50%) scale(2)';
      ring.style.transform = 'translate(-50%, -50%) scale(1.4)';
      ring.style.borderColor = 'var(--fire)';
    });
    el.addEventListener('mouseleave', () => {
      dot.style.transform  = 'translate(-50%, -50%) scale(1)';
      ring.style.transform = 'translate(-50%, -50%) scale(1)';
      ring.style.borderColor = 'rgba(232, 98, 10, 0.6)';
    });
  });
})();

/* ══════════════════════════════════════════════════════════════
   2. NAVBAR — Scroll + Active Link + Hamburger
   ══════════════════════════════════════════════════════════════ */
(function initNavbar() {
  const navbar    = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');
  const links     = navLinks ? navLinks.querySelectorAll('.nav-link') : [];

  if (!navbar) return;

  // Scroll effect
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    updateActiveLink();
  }, { passive: true });

  // Hamburger
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      navLinks.classList.toggle('open');
    });
    // Close on link click
    navLinks.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navLinks.classList.remove('open');
      });
    });
  }

  // Active link on scroll
  const sections = document.querySelectorAll('section[id]');
  function updateActiveLink() {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 100;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });
    links.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  }
})();

/* ══════════════════════════════════════════════════════════════
   3. PARTICLE CANVAS
   ══════════════════════════════════════════════════════════════ */
(function initParticles() {
  const canvas = document.getElementById('particleCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let W, H, particles = [];

  const PARTICLE_COUNT = window.innerWidth < 600 ? 40 : 80;
  const MUSIC_CHARS    = ['♩', '♪', '♫', '♬', '𝄞', '♭', '♮', '♯', '𝄢', '𝄠'];

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resize, { passive: true });
  resize();

  class Particle {
    constructor() { this.reset(true); }

    reset(init = false) {
      this.x       = Math.random() * W;
      this.y       = init ? Math.random() * H : H + 20;
      this.size    = Math.random() * 12 + 8;
      this.speed   = Math.random() * 0.5 + 0.2;
      this.opacity = Math.random() * 0.25 + 0.05;
      this.char    = MUSIC_CHARS[Math.floor(Math.random() * MUSIC_CHARS.length)];
      this.rotate  = Math.random() * Math.PI * 2;
      this.rotateSpeed = (Math.random() - 0.5) * 0.02;
      this.drift   = (Math.random() - 0.5) * 0.4;
      this.hue     = Math.random() > 0.5 ? '#e8620a' : '#d4af37';
      this.life    = 0;
      this.maxLife = Math.random() * 300 + 200;
    }

    update() {
      this.y       -= this.speed;
      this.x       += this.drift;
      this.rotate  += this.rotateSpeed;
      this.life++;

      // Fade in/out
      const progress = this.life / this.maxLife;
      if (progress < 0.1)      this.opacity = progress * 10 * 0.25;
      else if (progress > 0.8) this.opacity = (1 - progress) * 5 * 0.25;

      if (this.life > this.maxLife || this.y < -30) this.reset();
    }

    draw() {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate(this.rotate);
      ctx.globalAlpha = this.opacity;
      ctx.fillStyle   = this.hue;
      ctx.font        = `${this.size}px serif`;
      ctx.textAlign   = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(this.char, 0, 0);
      ctx.restore();
    }
  }

  for (let i = 0; i < PARTICLE_COUNT; i++) {
    particles.push(new Particle());
  }

  // Star-like sparkles
  class Sparkle {
    constructor() { this.reset(); }
    reset() {
      this.x  = Math.random() * W;
      this.y  = Math.random() * H;
      this.r  = Math.random() * 1.5 + 0.3;
      this.op = Math.random();
      this.speed = Math.random() * 0.02 + 0.005;
      this.dir   = Math.random() > 0.5 ? 1 : -1;
    }
    update() {
      this.op += this.speed * this.dir;
      if (this.op >= 1 || this.op <= 0) this.dir *= -1;
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(212, 175, 55, ${this.op * 0.4})`;
      ctx.fill();
    }
  }

  const sparkles = Array.from({ length: 60 }, () => new Sparkle());

  let raf;
  function animate() {
    ctx.clearRect(0, 0, W, H);
    sparkles.forEach(s => { s.update(); s.draw(); });
    particles.forEach(p => { p.update(); p.draw(); });
    raf = requestAnimationFrame(animate);
  }
  animate();

  // Pause when not visible
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) cancelAnimationFrame(raf);
    else animate();
  });
})();

/* ══════════════════════════════════════════════════════════════
   4. INTERSECTION OBSERVER — Fade In
   ══════════════════════════════════════════════════════════════ */
(function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        entry.target.style.transitionDelay = (i % 4) * 0.08 + 's';
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
})();

/* ══════════════════════════════════════════════════════════════
   5. COUNTER ANIMATION (Hero Stats)
   ══════════════════════════════════════════════════════════════ */
(function initCounters() {
  const counters = document.querySelectorAll('.stat-num[data-count]');
  if (!counters.length) return;

  const ease = (t) => t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;

  function animateCounter(el) {
    const target   = parseInt(el.dataset.count, 10);
    const duration = 2000;
    const start    = performance.now();

    function step(now) {
      const elapsed  = now - start;
      const progress = Math.min(elapsed / duration, 1);
      el.textContent = Math.floor(ease(progress) * target);
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target;
    }
    requestAnimationFrame(step);
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
})();

/* ══════════════════════════════════════════════════════════════
   6. EMAILJS CONTACT FORM
   ══════════════════════════════════════════════════════════════ */
(function initContactForm() {
  const form      = document.getElementById('contactForm');
  const submitBtn = document.getElementById('submitBtn');
  const btnText   = document.getElementById('btnText');
  const btnArrow  = document.getElementById('btnArrow');
  const btnLoader = document.getElementById('btnLoader');
  const status    = document.getElementById('formStatus');

  if (!form) return;

  function setLoading(loading) {
    submitBtn.disabled = loading;
    btnText.style.display  = loading ? 'none' : 'inline';
    btnArrow.style.display = loading ? 'none' : 'inline';
    btnLoader.style.display = loading ? 'flex' : 'none';
  }

  function showStatus(type, message) {
    status.textContent  = message;
    status.className    = 'form-status ' + type;
    status.style.display = 'block';
    setTimeout(() => {
      status.style.opacity = '0';
      status.style.transition = 'opacity 0.5s';
      setTimeout(() => {
        status.className = 'form-status';
        status.style.display = 'none';
        status.style.opacity = '1';
      }, 500);
    }, 5000);
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name    = document.getElementById('name').value.trim();
    const email   = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    // Basic validation
    if (!name || !email || !message) {
      showStatus('error', '⚠️ Please fill in all fields before sending.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showStatus('error', '⚠️ Please enter a valid email address.');
      return;
    }

    setLoading(true);

    const templateParams = {
      from_name:    name,
      from_email:   email,
      message:      message,
      to_email_1:   'sourajitacharyya@gmail.com',
      to_email_2:   'sahadhrubo07@gmail.com',
      reply_to:     email,
    };

    try {
      /* ─────────────────────────────────────────────────
         Replace these with your actual EmailJS IDs:
         - Service ID  → from EmailJS dashboard
         - Template ID → from EmailJS dashboard
         ───────────────────────────────────────────────── */
      await emailjs.send(
        'YOUR_SERVICE_ID',    // ← Replace with your EmailJS Service ID
        'YOUR_TEMPLATE_ID',   // ← Replace with your EmailJS Template ID
        templateParams
      );

      showStatus('success', '✅ Message sent! We\'ll get back to you within 24 hours.');
      form.reset();
    } catch (err) {
      console.error('EmailJS error:', err);
      showStatus('error', '❌ Something went wrong. Please try WhatsApp or email us directly.');
    } finally {
      setLoading(false);
    }
  });
})();

/* ══════════════════════════════════════════════════════════════
   7. SMOOTH SCROLL (for older browsers)
   ══════════════════════════════════════════════════════════════ */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const target = document.querySelector(link.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = 72; // navbar height
      const top    = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();

/* ══════════════════════════════════════════════════════════════
   8. GUITAR STRING VIBRATION — hover on course cards
   ══════════════════════════════════════════════════════════════ */
(function initCardEffects() {
  // Ripple effect on primary button clicks
  document.querySelectorAll('.btn-primary, .btn-course, .btn-ghost').forEach(btn => {
    btn.addEventListener('click', function (e) {
      const ripple = document.createElement('span');
      const rect   = this.getBoundingClientRect();
      const size   = Math.max(rect.width, rect.height);
      ripple.style.cssText = `
        position: absolute;
        width: ${size}px; height: ${size}px;
        top: ${e.clientY - rect.top - size / 2}px;
        left: ${e.clientX - rect.left - size / 2}px;
        border-radius: 50%;
        background: rgba(255,255,255,0.15);
        transform: scale(0);
        animation: rippleOut 0.6s ease-out forwards;
        pointer-events: none;
      `;
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });

  // Inject ripple keyframe
  const style = document.createElement('style');
  style.textContent = `
    @keyframes rippleOut {
      to { transform: scale(3); opacity: 0; }
    }
  `;
  document.head.appendChild(style);
})();

/* ══════════════════════════════════════════════════════════════
   9. TILT EFFECT ON GLASS CARDS
   ══════════════════════════════════════════════════════════════ */
(function initTilt() {
  const cards = document.querySelectorAll('.offer-card, .why-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect   = card.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top  + rect.height / 2;
      const deltaX  = (e.clientX - centerX) / (rect.width / 2);
      const deltaY  = (e.clientY - centerY) / (rect.height / 2);
      const rotX    = deltaY * -5;
      const rotY    = deltaX * 5;

      card.style.transform = `
        translateY(-4px)
        perspective(800px)
        rotateX(${rotX}deg)
        rotateY(${rotY}deg)
      `;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.transition = 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
    });
    card.addEventListener('mouseenter', () => {
      card.style.transition = 'none';
    });
  });
})();

/* ══════════════════════════════════════════════════════════════
   10. PARALLAX — Subtle hero background movement
   ══════════════════════════════════════════════════════════════ */
(function initParallax() {
  const heroBg = document.querySelector('.hero-bg-img');
  const guitar = document.querySelector('.guitar-float');

  if (!heroBg) return;

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const y = window.scrollY;
        heroBg.style.transform = `translateY(${y * 0.25}px)`;
        if (guitar) guitar.style.transform = `translateY(calc(-50% + ${y * 0.15}px))`;
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
})();

/* ══════════════════════════════════════════════════════════════
   11. SOUNDWAVE INTERACTION — mouse-driven amplitude
   ══════════════════════════════════════════════════════════════ */
(function initSoundWaveInteraction() {
  const hero = document.querySelector('.hero');
  const paths = document.querySelectorAll('.wave-path');
  if (!hero || !paths.length) return;

  hero.addEventListener('mousemove', (e) => {
    const rect = hero.getBoundingClientRect();
    const xRatio = (e.clientX - rect.left) / rect.width;
    const yRatio = (e.clientY - rect.top)  / rect.height;
    const amp    = Math.round(yRatio * 50 + 20);

    paths[0].setAttribute('d', `M0,60 C150,${60-amp} 350,${60+amp} 600,60 C850,${60-amp} 1050,${60+amp} 1200,60`);
    paths[1].setAttribute('d', `M0,60 C200,${60+amp*0.7} 400,${60-amp*0.7} 600,60 C800,${60+amp*0.7} 1000,${60-amp*0.7} 1200,60`);
  });
})();

/* ══════════════════════════════════════════════════════════════
   12. GSAP SCROLL ANIMATIONS (if GSAP loaded)
   ══════════════════════════════════════════════════════════════ */
(function initGSAP() {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

  gsap.registerPlugin(ScrollTrigger);

  // Section titles
  document.querySelectorAll('.section-title').forEach(title => {
    gsap.fromTo(title,
      { opacity: 0, y: 40 },
      {
        opacity: 1, y: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: title,
          start: 'top 85%',
          toggleActions: 'play none none none',
        }
      }
    );
  });

  // Staggered cards
  gsap.utils.toArray('.offer-card').forEach((card, i) => {
    gsap.fromTo(card,
      { opacity: 0, y: 50, scale: 0.96 },
      {
        opacity: 1, y: 0, scale: 1,
        duration: 0.8,
        delay: i * 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: card,
          start: 'top 88%',
          toggleActions: 'play none none none',
        }
      }
    );
  });

  gsap.utils.toArray('.why-card').forEach((card, i) => {
    gsap.fromTo(card,
      { opacity: 0, x: i % 2 === 0 ? -30 : 30 },
      {
        opacity: 1, x: 0,
        duration: 0.8,
        delay: i * 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: card,
          start: 'top 88%',
          toggleActions: 'play none none none',
        }
      }
    );
  });

  gsap.utils.toArray('.course-card').forEach((card, i) => {
    gsap.fromTo(card,
      { opacity: 0, y: 60, rotateX: 10 },
      {
        opacity: 1, y: 0, rotateX: 0,
        duration: 0.9,
        delay: i * 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: card,
          start: 'top 90%',
          toggleActions: 'play none none none',
        }
      }
    );
  });

  // Horizontal scroll decorative text (eyebrows)
  gsap.utils.toArray('.section-eyebrow').forEach(el => {
    gsap.fromTo(el,
      { opacity: 0, x: -20 },
      {
        opacity: 1, x: 0,
        duration: 0.6,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 90%',
          toggleActions: 'play none none none',
        }
      }
    );
  });
})();

/* ══════════════════════════════════════════════════════════════
   13. PAGE LOAD — Fire Up
   ══════════════════════════════════════════════════════════════ */
(function initPageLoad() {
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.4s ease';
  window.addEventListener('load', () => {
    document.body.style.opacity = '1';
  });
})();

/* ══════════════════════════════════════════════════════════════
   EMAILJS SETUP GUIDE
   ══════════════════════════════════════════════════════════════
   1. Go to https://www.emailjs.com/ and create a free account
   2. Create a new Email Service (Gmail) → note your SERVICE_ID
   3. Create an Email Template with these variables:
      {{from_name}}, {{from_email}}, {{message}}, {{reply_to}}
      → note your TEMPLATE_ID
   4. Go to Account → API Keys → copy your PUBLIC KEY
   5. Replace in this file:
      - 'YOUR_EMAILJS_PUBLIC_KEY' → your Public Key
      - 'YOUR_SERVICE_ID'        → your Service ID
      - 'YOUR_TEMPLATE_ID'       → your Template ID
   6. In your EmailJS Template settings, add two recipient emails:
      sourajitacharyya@gmail.com  &  sahadhrubo07@gmail.com
   ══════════════════════════════════════════════════════════════ */