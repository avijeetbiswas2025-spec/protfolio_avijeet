/* ==========================================================================
   Avijeet Biswas — Portfolio Interactions & Animations
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Dynamic Year
  const yearEl = document.getElementById('yearNow');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // 2. Light / Dark Mode Toggle
  const htmlEl = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const themeLabel = document.getElementById('themeLabel');
  const savedTheme = localStorage.getItem('avijeet_theme') || 'light';
  htmlEl.setAttribute('data-theme', savedTheme);
  if (themeLabel) themeLabel.textContent = savedTheme === 'dark' ? 'Light' : 'Dark';

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const next = htmlEl.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      htmlEl.setAttribute('data-theme', next);
      localStorage.setItem('avijeet_theme', next);
      if (themeLabel) themeLabel.textContent = next === 'dark' ? 'Light' : 'Dark';
    });
  }

  // 3. Hero Photo B&W / Color Toggle
  const heroPhoto = document.getElementById('heroPhoto');
  const bwToggle = document.getElementById('bwToggle');
  const bwLabel = document.getElementById('bwLabel');
  let isBW = false;

  if (bwToggle) {
    bwToggle.addEventListener('click', () => {
      isBW = !isBW;
      if (heroPhoto) heroPhoto.classList.toggle('bw-mode', isBW);
      bwToggle.classList.toggle('active', isBW);
      if (bwLabel) bwLabel.textContent = isBW ? 'Color' : 'B&W';
    });
  }

  // 4. Hero Background Mode Toggle (Group Photo vs. Full Animated IT Tech Mesh)
  const heroEl = document.getElementById('hero');
  const heroModeToggle = document.getElementById('heroModeToggle');
  const heroModeLabel = document.getElementById('heroModeLabel');
  let techOnly = false;

  if (heroModeToggle && heroEl) {
    heroModeToggle.addEventListener('click', () => {
      techOnly = !techOnly;
      heroEl.classList.toggle('tech-only', techOnly);
      heroModeToggle.classList.toggle('active', techOnly);
      if (heroModeLabel) heroModeLabel.textContent = techOnly ? 'Photo BG' : 'Tech BG';
    });
  }

  // 5. Hero Typing Effect (CSE + UI/UX + Website & Brand Focus)
  const roles = [
    'UI/UX Designer',
    'AI Specialist & Prompt Engineer',
    'Python & Programming Specialist',
    'Website & Product Designer',
    'Brand Identity Specialist',
    'B.Sc. in CSE Student'
  ];
  let roleIdx = 0, charIdx = 0, deleting = false;
  const typedEl = document.getElementById('typedText');

  function typeLoop() {
    if (!typedEl) return;
    const current = roles[roleIdx];
    typedEl.textContent = deleting ? current.slice(0, charIdx--) : current.slice(0, charIdx++);
    let delay = deleting ? 50 : 88;
    if (!deleting && charIdx > current.length) {
      deleting = true;
      delay = 1600;
    } else if (deleting && charIdx < 0) {
      deleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
      charIdx = 0;
      delay = 320;
    }
    setTimeout(typeLoop, delay);
  }
  typeLoop();

  // 6. About Portrait Switcher (2 Crisp Portraits)
  const aboutPhoto = document.getElementById('aboutPhoto');
  document.querySelectorAll('.photo-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.photo-tab').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      if (aboutPhoto) aboutPhoto.src = btn.dataset.src;
    });
  });

  // 7. Mobile Sidebar Navigation
  const sideNav = document.getElementById('sideNav');
  const mobileNavBtn = document.getElementById('mobileNavBtn');
  if (mobileNavBtn && sideNav) {
    mobileNavBtn.addEventListener('click', () => sideNav.classList.toggle('open'));
    document.querySelectorAll('.nav-pill').forEach(link => {
      link.addEventListener('click', () => sideNav.classList.remove('open'));
    });
  }

  // 8. Active Nav Highlight & Back-to-Top
  const navLinks = document.querySelectorAll('.nav-pill');
  const sections = ['hero', 'about', 'resume', 'portfolio', 'services', 'contact'].map(id => document.getElementById(id));
  const backToTop = document.getElementById('backToTop');

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (backToTop) backToTop.classList.toggle('visible', y > 360);
    let currentId = 'hero';
    sections.forEach(sec => {
      if (sec && y >= sec.offsetTop - 220) currentId = sec.id;
    });
    navLinks.forEach(l => l.classList.toggle('active', l.dataset.section === currentId));
  });

  if (backToTop) {
    backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  // 9. Animate Skills Bars on Scroll
  const skillsGrid = document.getElementById('skillsGrid');
  const skillFills = document.querySelectorAll('.skill-fill');
  if (skillsGrid) {
    const skillObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          skillFills.forEach(bar => bar.style.width = bar.dataset.width);
          skillObserver.disconnect();
        }
      });
    }, { threshold: 0.25 });
    skillObserver.observe(skillsGrid);
  }

  // 10. Continuously Animated Stats / Facts (Re-animates on scroll + periodic live cycle + tap ripple)
  function animateCounter(el, duration = 1200) {
    const target = parseFloat(el.dataset.target);
    const suffix = el.dataset.suffix || '';
    const decimals = parseInt(el.dataset.decimals || '0', 10);
    const startTime = performance.now();

    function step(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = target * eased;
      el.textContent = (decimals > 0 ? value.toFixed(decimals) : Math.round(value)) + suffix;
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  const factsGrid = document.getElementById('factsGrid');
  if (factsGrid) {
    let factsInView = false;
    let factCycleTimer = null;

    function runAllCounters(duration = 1200) {
      factsGrid.querySelectorAll('.fact-num').forEach(numEl => animateCounter(numEl, duration));
    }

    // Re-trigger every time the Facts section enters view + periodic gentle re-count while visible
    const factObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        factsInView = entry.isIntersecting;
        if (factsInView) {
          runAllCounters(1250);
          clearInterval(factCycleTimer);
          factCycleTimer = setInterval(() => {
            if (factsInView) runAllCounters(1100);
          }, 7000);
        } else {
          clearInterval(factCycleTimer);
        }
      });
    }, { threshold: 0.25 });
    factObserver.observe(factsGrid);

    factsGrid.querySelectorAll('.fact-card').forEach(card => {
      function triggerCardInteraction(evt) {
        const rect = card.getBoundingClientRect();
        const ripple = document.createElement('span');
        ripple.className = 'fact-ripple';
        const size = Math.max(rect.width, rect.height) * 0.6;
        ripple.style.width = ripple.style.height = size + 'px';
        const x = evt && evt.clientX ? evt.clientX - rect.left - size / 2 : rect.width / 2 - size / 2;
        const y = evt && evt.clientY ? evt.clientY - rect.top - size / 2 : rect.height / 2 - size / 2;
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        card.appendChild(ripple);
        setTimeout(() => ripple.remove(), 650);

        card.classList.remove('popped');
        void card.offsetWidth;
        card.classList.add('popped');
        const numEl = card.querySelector('.fact-num');
        if (numEl) animateCounter(numEl, 850);
        setTimeout(() => card.classList.remove('popped'), 520);
      }

      card.addEventListener('click', triggerCardInteraction);
      card.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          triggerCardInteraction();
        }
      });
    });
  }

  // 11. Portfolio Category Filter
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      projectCards.forEach(card => {
        const cats = card.dataset.category.split(' ');
        card.classList.toggle('hidden', filter !== 'all' && !cats.includes(filter));
      });
    });
  });

  // 12. Portfolio Lightbox Modal
  const modal = document.getElementById('projectModal');
  const modalImg = document.getElementById('modalImg');
  const modalTitle = document.getElementById('modalTitle');
  const modalCat = document.getElementById('modalCat');
  const modalDesc = document.getElementById('modalDesc');
  const modalTags = document.getElementById('modalTags');
  const modalImgWrap = document.getElementById('modalImgWrap');
  const modalScrollHint = document.getElementById('modalScrollHint');

  projectCards.forEach(card => {
    card.addEventListener('click', () => {
      modalImg.src = card.dataset.img;
      modalImg.alt = card.dataset.title;
      modalTitle.textContent = card.dataset.title;
      modalCat.textContent = card.dataset.cat;
      modalDesc.textContent = card.dataset.desc;
      modalTags.innerHTML = card.dataset.tags.split(',').map(t => `<span class="modal-tag">${t.trim()}</span>`).join('');
      if (modalScrollHint) modalScrollHint.classList.toggle('show', card.dataset.tall === 'true');
      if (modalImgWrap) modalImgWrap.scrollTop = 0;
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
    });
  });

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  }
  const modalClose = document.getElementById('modalClose');
  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modal) modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

  // 13. Contact Form -> Direct WhatsApp
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      const name = document.getElementById('cfName').value.trim();
      const email = document.getElementById('cfEmail').value.trim();
      const subject = document.getElementById('cfSubject').value.trim();
      const msg = document.getElementById('cfMessage').value.trim();
      const text = `Hi Avijeet, my name is ${name} (${email}).\nSubject: ${subject}\n\n${msg}`;
      window.open(`https://wa.me/8801708647100?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
    });
  }

  // 14. Scroll Reveal for Cards & Timeline
  const revealTargets = document.querySelectorAll('.project-card, .service-card, .timeline-item');
  revealTargets.forEach(el => el.classList.add('reveal-item'));
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  revealTargets.forEach(el => revealObserver.observe(el));

  // 15. Animated CSE / IT Tech Network Canvas
  const canvas = document.getElementById('techCanvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let W, H, nodes = [];

    function resize() {
      W = canvas.width = canvas.offsetWidth;
      H = canvas.height = canvas.offsetHeight;
      const count = Math.min(48, Math.max(22, Math.floor((W * H) / 26000)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        r: Math.random() * 1.8 + 1.2
      }));
    }

    function draw() {
      ctx.clearRect(0, 0, W, H);
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      const dotColor = isDark ? 'rgba(59, 147, 247, 0.55)' : 'rgba(5, 99, 187, 0.35)';
      const lineRgb = isDark ? '59, 147, 247' : '5, 99, 187';

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > W) n.vx *= -1;
        if (n.y < 0 || n.y > H) n.vy *= -1;

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = dotColor;
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dx = n.x - m.x;
          const dy = n.y - m.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 135) {
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = `rgba(${lineRgb}, ${(1 - dist / 135) * 0.22})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(draw);
    }

    window.addEventListener('resize', resize);
    resize();
    draw();
  }
});
