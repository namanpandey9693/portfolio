/**
 * Portfolio Interactive Controller
 * Modular vanilla JS rendering, animations, modals, and live GitHub stats.
 */
document.addEventListener('DOMContentLoaded', () => {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  initThemeToggle();
  initCustomCursor();
  initHeroParticles();
  initTypewriter(data.profile.roles);

  renderAbout(data.profile, data.about);
  renderSkills(data.skillCategories);
  renderProjects(data.projects);
  renderCertifications(data.certifications);
  renderAchievements(data.achievements);
  renderEducation(data.education);
  renderSocials(data.profile.socials);

  initNavigation();
  initScrollProgressAndTop();
  initScrollReveal();
  initCounters();
  initProjectModal(data.projects);
  initContactSection(data.profile.email);
  initGitHubStats(data.profile.githubUsername);
  initLeetCodeStats(data.profile.leetcodeUsername);
});

/* ============================================
   1. THEME TOGGLE
   ============================================ */
function initThemeToggle() {
  const toggleBtn = document.getElementById('themeToggle');
  if (!toggleBtn) return;

  const icon = toggleBtn.querySelector('i');
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  const ghChart = document.getElementById('ghChartImg');

  function applyTheme(mode) {
    const isLight = mode === 'light';
    document.body.classList.toggle('light-mode', isLight);
    if (icon) {
      icon.className = isLight ? 'fas fa-moon' : 'fas fa-sun';
    }
    if (metaTheme) {
      metaTheme.setAttribute('content', isLight ? '#f4f7fb' : '#0a0a0f');
    }
    if (ghChart) {
      const accentHex = isLight ? '0284c7' : '00d4ff';
      const username = window.PORTFOLIO_DATA?.profile?.githubUsername || 'namanpandey9693';
      const targetSrc = `https://ghchart.rshah.org/${accentHex}/${username}`;
      if (ghChart.getAttribute('src') !== targetSrc) {
        ghChart.src = targetSrc;
      }
    }
  }

  const savedTheme = localStorage.getItem('portfolio_theme') || 'dark';
  applyTheme(savedTheme);

  toggleBtn.addEventListener('click', () => {
    const nextTheme = document.body.classList.contains('light-mode') ? 'dark' : 'light';
    localStorage.setItem('portfolio_theme', nextTheme);
    applyTheme(nextTheme);
  });
}

/* ============================================
   2. CUSTOM CURSOR (DESKTOP FINE POINTER)
   ============================================ */
function initCustomCursor() {
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!finePointer || reducedMotion || window.innerWidth <= 768) return;

  const dot = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  if (!dot || !ring) return;

  document.body.classList.add('custom-cursor-active');

  let mx = -100;
  let my = -100;
  let rx = -100;
  let ry = -100;

  document.addEventListener('mousemove', (e) => {
    mx = e.clientX;
    my = e.clientY;
    dot.style.opacity = '1';
    ring.style.opacity = '1';
  });

  document.addEventListener('mouseleave', () => {
    dot.style.opacity = '0';
    ring.style.opacity = '0';
  });

  document.addEventListener('mouseover', (e) => {
    const interactive = e.target.closest('a, button, .skill-chip, .project-card, .social-card');
    ring.classList.toggle('is-hovering', Boolean(interactive));
  });

  function renderCursor() {
    rx += (mx - rx) * 0.16;
    ry += (my - ry) * 0.16;
    dot.style.transform = `translate3d(${mx - 4}px, ${my - 4}px, 0)`;
    const offset = ring.classList.contains('is-hovering') ? 25 : 18;
    ring.style.transform = `translate3d(${rx - offset}px, ${ry - offset}px, 0)`;
    requestAnimationFrame(renderCursor);
  }
  requestAnimationFrame(renderCursor);
}

/* ============================================
   3. HERO PARTICLE NETWORK CANVAS
   ============================================ */
function initHeroParticles() {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas) return;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let particles = [];
  let animId = null;

  function setupParticles() {
    const parent = canvas.parentElement;
    canvas.width = parent ? parent.offsetWidth : window.innerWidth;
    canvas.height = parent ? parent.offsetHeight : window.innerHeight;

    const count = window.innerWidth < 768 ? 34 : 72;
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      radius: Math.random() * 1.8 + 0.9,
      opacity: Math.random() * 0.45 + 0.15
    }));
  }

  function tick() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const isLight = document.body.classList.contains('light-mode');
    const dotRgb = isLight ? '2, 132, 199' : '0, 212, 255';
    const lineRgb = isLight ? '109, 40, 217' : '0, 212, 255';

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${dotRgb}, ${p.opacity})`;
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dx = p.x - q.x;
        const dy = p.y - q.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 140) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(${lineRgb}, ${0.09 * (1 - dist / 140)})`;
          ctx.lineWidth = 0.7;
          ctx.stroke();
        }
      }
    }

    animId = requestAnimationFrame(tick);
  }

  setupParticles();
  tick();

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      cancelAnimationFrame(animId);
      setupParticles();
      tick();
    }, 150);
  });
}

/* ============================================
   4. TYPEWRITER EFFECT
   ============================================ */
function initTypewriter(roles) {
  const el = document.getElementById('typewriter');
  const prefixEl = document.querySelector('.typewriter-prefix');
  if (!el || !Array.isArray(roles) || roles.length === 0) return;

  function updatePrefix(role) {
    if (!prefixEl) return;
    prefixEl.textContent = /^[aeiou]/i.test(role) ? "I'm an\u00a0" : "I'm a\u00a0";
  }

  updatePrefix(roles[0]);

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) {
    el.textContent = roles[0];
    return;
  }

  let roleIndex = 0;
  let charIndex = roles[0].length;
  let isDeleting = true;

  function step() {
    const current = roles[roleIndex];
    if (isDeleting) {
      charIndex = Math.max(0, charIndex - 1);
      el.textContent = current.slice(0, charIndex);
    } else {
      charIndex = Math.min(current.length, charIndex + 1);
      el.textContent = current.slice(0, charIndex);
    }

    let delay = isDeleting ? 38 : 75;
    if (!isDeleting && charIndex === current.length) {
      isDeleting = true;
      delay = 1900;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      updatePrefix(roles[roleIndex]);
      delay = 360;
    }
    setTimeout(step, delay);
  }

  setTimeout(step, 1600);
}

/* ============================================
   5. MODULAR SECTION RENDERERS
   ============================================ */
function renderAbout(profile, about) {
  const statsContainer = document.getElementById('aboutStats');
  if (statsContainer) {
    statsContainer.innerHTML = profile.stats
      .map(
        (stat) => `
        <div class="stat-item">
          <i class="${stat.icon}" aria-hidden="true"></i>
          <span class="stat-number" data-count="${stat.count}" data-suffix="${stat.suffix}">0${stat.suffix}</span>
          <span class="stat-label">${stat.label}</span>
        </div>`
      )
      .join('');
  }

  const infoGrid = document.getElementById('aboutInfoGrid');
  if (infoGrid) {
    infoGrid.innerHTML = about.details
      .map(
        (item) => `
        <div class="about-info-card">
          <div class="about-info-icon"><i class="${item.icon}" aria-hidden="true"></i></div>
          <div>
            <span class="about-info-label">${item.label}</span>
            <span class="about-info-value">${item.value}</span>
          </div>
        </div>`
      )
      .join('');
  }

  const rolesGrid = document.getElementById('rolesGrid');
  if (rolesGrid) {
    rolesGrid.innerHTML = about.targetRoles
      .map(
        (role) => `
        <div class="role-card">
          <div class="role-icon-wrapper"><i class="${role.icon}" aria-hidden="true"></i></div>
          <div>
            <h4 class="role-name">${role.title}</h4>
            <p class="role-desc">${role.desc}</p>
          </div>
        </div>`
      )
      .join('');
  }
}

function renderSkills(categories) {
  const container = document.getElementById('skillsContainer');
  if (!container) return;

  container.innerHTML = categories
    .map(
      (cat) => `
      <article class="skill-category-card glass-card">
        <h3 class="category-title">
          <i class="${cat.icon}" aria-hidden="true"></i>
          <span>${cat.title}</span>
        </h3>
        <p class="category-desc">${cat.description}</p>
        <div class="skill-chips">
          ${cat.items
            .map((skill) => {
              const iconMarkup = skill.badge
                ? `<span class="skill-monogram">${skill.badge}</span>`
                : `<i class="${skill.icon}" style="color: ${skill.color}" aria-hidden="true"></i>`;
              return `<span class="skill-chip">${iconMarkup}<span>${skill.name}</span></span>`;
            })
            .join('')}
        </div>
      </article>`
    )
    .join('');
}

function renderProjects(allProjects) {
  const grid = document.getElementById('projectsGrid');
  const filterWrap = document.getElementById('projectFilters');
  if (!grid) return;

  function draw(filter) {
    const filtered =
      filter === 'all' ? allProjects : allProjects.filter((p) => p.category === filter);

    grid.innerHTML = filtered
      .map((proj) => {
        const tagsHtml = proj.tags.map((t) => `<span class="tag">${t}</span>`).join('');
        const githubOverlay = proj.github
          ? `<a href="${proj.github}" target="_blank" rel="noopener noreferrer" class="project-overlay-btn">
               <i class="fab fa-github"></i> GitHub
             </a>`
          : '';
        const githubAction = proj.github
          ? `<a href="${proj.github}" target="_blank" rel="noopener noreferrer" class="btn-github-sm">
               <i class="fab fa-github"></i>
               <span>GitHub</span>
             </a>`
          : '';
        const liveDemoBtn = proj.demo
          ? `<a href="${proj.demo}" target="_blank" rel="noopener noreferrer" class="btn-launch">
               <i class="fas fa-arrow-up-right-from-square"></i>
               <span>Live Demo</span>
             </a>`
          : '';
        const detailsBtn = `<button type="button" class="btn-github-sm project-details-trigger" data-project-id="${proj.id}">
               <i class="fas fa-circle-info"></i>
               <span>Details</span>
             </button>`;
        const overlayLive = proj.demo
          ? `<a href="${proj.demo}" target="_blank" rel="noopener noreferrer" class="project-overlay-btn">
               <i class="fas fa-arrow-up-right-from-square"></i> Live
             </a>`
          : '';

        return `
          <article class="project-card">
            <div class="project-image">
              <img src="${proj.image}" alt="${proj.alt}" loading="lazy" decoding="async" />
              <span class="project-category-badge">${proj.categoryLabel}</span>
              <div class="project-overlay">
                ${githubOverlay}
                ${overlayLive}
                <button type="button" class="project-overlay-btn project-details-trigger" data-project-id="${proj.id}">
                  <i class="fas fa-eye"></i> Details
                </button>
              </div>
            </div>
            <div class="project-info">
              <h3 class="project-title gradient-text">${proj.title}</h3>
              <p class="project-desc">${proj.shortDesc}</p>
              <div class="project-tags">${tagsHtml}</div>
              <div class="project-actions">
                ${liveDemoBtn}
                ${githubAction}
                ${detailsBtn}
              </div>
            </div>
          </article>`;
      })
      .join('');
  }

  draw('all');

  if (filterWrap) {
    filterWrap.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-pill');
      if (!btn) return;
      filterWrap.querySelectorAll('.filter-pill').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      draw(btn.dataset.filter);
    });
  }
}

function renderCertifications(certs) {
  const grid = document.getElementById('certGrid');
  const filterWrap = document.getElementById('certFilters');
  if (!grid) return;

  function draw(filter) {
    const filtered = filter === 'all' ? certs : certs.filter((c) => c.category === filter);
    grid.innerHTML = filtered
      .map((cert) => {
        const footerAction = cert.url
          ? `<a href="${cert.url}" target="_blank" rel="noopener noreferrer" class="cert-link-btn">
               <span>${cert.linkLabel || 'View Details'}</span>
               <i class="fas fa-arrow-up-right-from-square"></i>
             </a>`
          : `<span class="cert-verified-pill"><i class="fas fa-circle-check" aria-hidden="true"></i> Completed</span>`;

        return `
          <article class="cert-card glass-card">
            <div class="cert-icon"><i class="${cert.icon}" aria-hidden="true"></i></div>
            <span class="cert-status-pill">${cert.badge}</span>
            <h3 class="cert-name">${cert.title}</h3>
            <p class="cert-issuer">${cert.issuer}</p>
            <p class="cert-desc">${cert.description}</p>
            ${footerAction}
          </article>`;
      })
      .join('');
  }

  draw('all');

  if (filterWrap) {
    filterWrap.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-pill');
      if (!btn) return;
      filterWrap.querySelectorAll('.filter-pill').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      draw(btn.dataset.filter);
    });
  }
}

function renderAchievements(achievements) {
  const grid = document.getElementById('achievementsGrid');
  if (!grid) return;

  grid.innerHTML = achievements
    .map(
      (item) => `
      <article class="achievement-card glass-card">
        <div class="achievement-icon">
          <i class="${item.icon}" aria-hidden="true"></i>
        </div>
        <div class="achievement-body">
          <span class="achievement-badge">${item.badge}</span>
          <h3 class="achievement-title">${item.title}</h3>
          <p class="achievement-desc">${item.description}</p>
        </div>
      </article>`
    )
    .join('');
}

function renderEducation(items) {
  const timeline = document.getElementById('educationTimeline');
  if (!timeline) return;

  timeline.innerHTML = items
    .map(
      (edu) => `
      <div class="timeline-item">
        <div class="timeline-dot" aria-hidden="true"></div>
        <article class="timeline-content glass-card">
          <div class="timeline-date"><i class="far fa-calendar-alt" aria-hidden="true"></i> ${edu.period}</div>
          <h3 class="timeline-title">${edu.degree}</h3>
          <p class="timeline-institution">
            <i class="${edu.icon}" aria-hidden="true"></i>
            <span>${edu.institution}</span>
          </p>
          <p class="timeline-desc">${edu.description}</p>
          <span class="timeline-badge">${edu.status}</span>
        </article>
      </div>`
    )
    .join('');
}

function renderSocials(socials) {
  const contactSocials = document.getElementById('contactSocials');
  if (contactSocials) {
    contactSocials.innerHTML = socials
      .map(
        (s) => `
        <a href="${s.url}" target="_blank" rel="noopener noreferrer" class="social-card ${s.brandClass}">
          <i class="${s.icon}" aria-hidden="true"></i>
          <span class="social-name">${s.name}</span>
          <span class="social-username">${s.handle}</span>
        </a>`
      )
      .join('');
  }

  const footerSocials = document.getElementById('footerSocials');
  if (footerSocials) {
    footerSocials.innerHTML = socials
      .map(
        (s) => `
        <a href="${s.url}" target="_blank" rel="noopener noreferrer" aria-label="${s.name}" title="${s.name}">
          <i class="${s.icon}" aria-hidden="true"></i>
        </a>`
      )
      .join('');
  }
}

/* ============================================
   6. NAVIGATION, SCROLL SPY & PROGRESS
   ============================================ */
function initNavigation() {
  const navbar = document.getElementById('navbar');
  const toggle = document.getElementById('navToggle');
  const navLinksWrap = document.getElementById('navLinks');
  const overlay = document.getElementById('navOverlay');
  const links = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');

  function closeMenu() {
    if (!toggle || !navLinksWrap || !overlay) return;
    toggle.classList.remove('active');
    toggle.setAttribute('aria-expanded', 'false');
    navLinksWrap.classList.remove('open');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  function openMenu() {
    if (!toggle || !navLinksWrap || !overlay) return;
    toggle.classList.add('active');
    toggle.setAttribute('aria-expanded', 'true');
    navLinksWrap.classList.add('open');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  if (toggle && navLinksWrap) {
    toggle.addEventListener('click', () => {
      if (navLinksWrap.classList.contains('open')) closeMenu();
      else openMenu();
    });
  }

  if (overlay) {
    overlay.addEventListener('click', closeMenu);
  }

  document.querySelectorAll('#navLinks a').forEach((a) => {
    a.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
  });

  function updateActiveNav() {
    if (navbar) {
      navbar.classList.toggle('scrolled', window.scrollY > 40);
    }

    let currentId = 'home';
    const scrollPos = window.scrollY + 130;
    sections.forEach((sec) => {
      if (scrollPos >= sec.offsetTop) {
        currentId = sec.id;
      }
    });

    links.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav();
}

function initScrollProgressAndTop() {
  const progressBar = document.getElementById('scrollProgress');
  const scrollTopBtn = document.getElementById('scrollTop');

  function onScroll() {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(100, (window.scrollY / docHeight) * 100) : 0;
    if (progressBar) {
      progressBar.style.width = `${progress}%`;
    }
    if (scrollTopBtn) {
      scrollTopBtn.classList.toggle('visible', window.scrollY > 480);
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

/* ============================================
   7. SCROLL REVEAL & COUNTERS
   ============================================ */
function initScrollReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
  );

  els.forEach((el) => observer.observe(el));
}

function initCounters() {
  const stats = document.getElementById('aboutStats');
  if (!stats) return;

  const animate = (el, target, suffix) => {
    const duration = 1100;
    const start = performance.now();
    function frame(now) {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = `${Math.floor(eased * target)}${suffix}`;
      if (progress < 1) requestAnimationFrame(frame);
      else el.textContent = `${target}${suffix}`;
    }
    requestAnimationFrame(frame);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          stats.querySelectorAll('[data-count]').forEach((el) => {
            animate(el, parseInt(el.dataset.count, 10), el.dataset.suffix || '');
          });
          observer.unobserve(stats);
        }
      });
    },
    { threshold: 0.35 }
  );

  observer.observe(stats);
}

/* ============================================
   8. PROJECT DETAILS MODAL
   ============================================ */
function openModal(overlay) {
  if (!overlay) return;
  overlay.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeModal(overlay) {
  if (!overlay) return;
  overlay.hidden = true;
  document.body.style.overflow = '';
}

function initProjectModal(projects) {
  const modal = document.getElementById('projectModal');
  const closeBtn = document.getElementById('closeProjectModal');
  if (!modal) return;

  const imgEl = document.getElementById('projectModalImg');
  const catEl = document.getElementById('projectModalCategory');
  const titleEl = document.getElementById('projectModalTitle');
  const descEl = document.getElementById('projectModalDesc');
  const highlightsEl = document.getElementById('projectModalHighlights');
  const tagsEl = document.getElementById('projectModalTags');
  const actionsEl = document.getElementById('projectModalActions');

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('.project-details-trigger');
    if (!trigger) return;
    const proj = projects.find((p) => p.id === trigger.dataset.projectId);
    if (!proj) return;

    if (imgEl) {
      imgEl.src = proj.image;
      imgEl.alt = proj.alt;
    }
    if (catEl) catEl.textContent = proj.categoryLabel;
    if (titleEl) titleEl.textContent = proj.title;
    if (descEl) descEl.textContent = proj.shortDesc;
    if (highlightsEl) {
      highlightsEl.innerHTML = proj.highlights.map((h) => `<li>${h}</li>`).join('');
    }
    if (tagsEl) {
      tagsEl.innerHTML = proj.tags.map((t) => `<span class="tag">${t}</span>`).join('');
    }
    if (actionsEl) {
      const githubBtn = proj.github
        ? `<a href="${proj.github}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm"><i class="fab fa-github"></i><span>View on GitHub</span></a>`
        : '';
      const demoBtn = proj.demo
        ? `<a href="${proj.demo}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm"><i class="fas fa-arrow-up-right-from-square"></i><span>Live Demo</span></a>`
        : '';
      actionsEl.innerHTML = `${demoBtn}${githubBtn}`;
    }

    openModal(modal);
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => closeModal(modal));
  }
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal(modal);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) closeModal(modal);
  });
}

/* ============================================
   9. CONTACT FORM & EMAIL COPY
   ============================================ */
function initContactSection(emailAddress) {
  const copyBtn = document.getElementById('copyEmailBtn');
  if (copyBtn && navigator.clipboard) {
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(emailAddress);
        const icon = copyBtn.querySelector('i');
        if (icon) icon.className = 'fas fa-check';
        setTimeout(() => {
          if (icon) icon.className = 'far fa-copy';
        }, 2000);
      } catch {
        // Ignore clipboard permission denial
      }
    });
  }

  const form = document.getElementById('contactForm');
  const feedback = document.getElementById('formFeedback');
  const submitBtn = document.getElementById('sendMsgBtn');
  if (!form || !feedback || !submitBtn) return;

  function showFeedback(type, message) {
    feedback.className = `form-feedback show ${type}`;
    feedback.textContent = message;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const subject = form.subject.value.trim() || 'Portfolio Inquiry';
    const message = form.message.value.trim();

    if (!name || !email || !message) {
      showFeedback('error', 'Please fill out your name, email address, and message.');
      return;
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailValid) {
      showFeedback('error', 'Please enter a valid email address.');
      return;
    }

    const btnText = submitBtn.querySelector('span');
    const btnIcon = submitBtn.querySelector('i');
    if (btnText) btnText.textContent = 'Opening Mail Draft...';
    if (btnIcon) btnIcon.className = 'fas fa-check';
    submitBtn.disabled = true;

    const mailtoUrl = `mailto:${encodeURIComponent(emailAddress)}?subject=${encodeURIComponent(
      `[Portfolio] ${subject}`
    )}&body=${encodeURIComponent(`Hi Naman,\n\nFrom: ${name} (${email})\n\n${message}`)}`;

    showFeedback(
      'success',
      `Thanks ${name}! Your message draft is ready — opening your mail app to send to ${emailAddress}.`
    );

    window.location.href = mailtoUrl;

    setTimeout(() => {
      if (btnText) btnText.textContent = 'Send Message';
      if (btnIcon) btnIcon.className = 'fas fa-paper-plane';
      submitBtn.disabled = false;
      form.reset();
    }, 2200);
  });
}

/* ============================================
   10. LIVE GITHUB STATS & CONTRIBUTION GRAPH
   ============================================ */
async function initGitHubStats(username) {
  const reposEl = document.getElementById('ghRepos');
  const followersEl = document.getElementById('ghFollowers');
  const followingEl = document.getElementById('ghFollowing');
  const badgeEl = document.getElementById('ghLiveBadge');
  const chartImg = document.getElementById('ghChartImg');
  const chartFallback = document.getElementById('ghChartFallback');

  if (chartImg && chartFallback) {
    chartImg.addEventListener('error', () => {
      chartImg.hidden = true;
      chartFallback.hidden = false;
    });
  }

  try {
    const res = await fetch(`https://api.github.com/users/${encodeURIComponent(username)}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const user = await res.json();

    if (reposEl) reposEl.textContent = user.public_repos ?? '—';
    if (followersEl) followersEl.textContent = user.followers ?? '—';
    if (followingEl) followingEl.textContent = user.following ?? '—';
  } catch {
    if (reposEl) reposEl.textContent = '—';
    if (followersEl) followersEl.textContent = '—';
    if (followingEl) followingEl.textContent = '—';
    if (badgeEl) badgeEl.textContent = 'GITHUB';
  }
}

/* ============================================
   11. LIVE LEETCODE STATS
   ============================================ */
async function initLeetCodeStats(username) {
  const totalEl = document.getElementById('lcTotalSolved');
  const easyEl = document.getElementById('lcEasy');
  const mediumEl = document.getElementById('lcMedium');
  const hardEl = document.getElementById('lcHard');
  const badgeEl = document.getElementById('lcLiveBadge');

  if (!username) return;

  try {
    const res = await fetch(
      `https://alfa-leetcode-api.onrender.com/${encodeURIComponent(username)}/solved`
    );
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();

    if (typeof data.solvedProblem !== 'number') {
      throw new Error('Unexpected LeetCode payload');
    }

    if (totalEl) totalEl.textContent = data.solvedProblem;
    if (easyEl) easyEl.textContent = data.easySolved ?? '—';
    if (mediumEl) mediumEl.textContent = data.mediumSolved ?? '—';
    if (hardEl) hardEl.textContent = data.hardSolved ?? '—';
  } catch {
    if (totalEl) totalEl.textContent = '—';
    if (easyEl) easyEl.textContent = '—';
    if (mediumEl) mediumEl.textContent = '—';
    if (hardEl) hardEl.textContent = '—';
    if (badgeEl) badgeEl.textContent = 'LEETCODE';
  }
}
