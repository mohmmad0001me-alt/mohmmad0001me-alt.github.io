/* ===========================================================
   script.js — عرض الموقع من نظام البيانات
   =========================================================== */

const html = document.documentElement;
const langBtn = document.getElementById('langBtn');
const langCurrent = langBtn.querySelector('.lang-current');

let currentLang = localStorage.getItem('site-lang') || 'en';
const L = (obj) => (obj && (obj[currentLang] ?? obj.ar ?? obj.en)) || '';
const $ = (id) => document.getElementById(id);
const el = (tag, cls) => { const n = document.createElement(tag); if (cls) n.className = cls; return n; };

/* ============ أيقونات ============ */
const ICONS = {
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6L9 17l-5-5"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  github: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5a12 12 0 00-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1.1-.7 0-.7 0-.7 1.2.1 1.9 1.2 1.9 1.2 1.1 1.9 2.9 1.4 3.6 1 .1-.8.4-1.4.8-1.7-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 016 0C17.3 4.7 18.3 5 18.3 5c.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0012 .5z"/></svg>',
  linkedin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 11-.02 5 2.5 2.5 0 01.02-5zM3 9h4v12H3zM10 9h3.8v1.7h.1c.5-1 1.8-2 3.7-2 4 0 4.7 2.6 4.7 5.9V21h-4v-5.6c0-1.3 0-3-1.9-3s-2.2 1.4-2.2 2.9V21h-4z"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.9 2H22l-7 8 8.2 12h-6.4l-5-7.3L6 22H2.9l7.5-8.6L2.5 2H9l4.5 6.6zM17.8 20h1.7L7.3 3.9H5.5z"/></svg>'
};

/* ============ بناء الصفحة ============ */
function renderAll() {
  const S = window.SITE;

  /* --- العلامة --- */
  $('brandText').textContent = L(S.brand.name);
  $('footerName').textContent = L(S.brand.name);
  $('heroSlogan').textContent = L(S.brand.tagline || '');
  $('footerTagline').textContent = L(S.brand.tagline || '');

  /* --- البطل --- */
  $('heroBadge').textContent = L(S.hero.badge);
  $('heroTitle1').textContent = L(S.hero.title1);
  $('heroTitle2').textContent = L(S.hero.title2);
  $('heroSubtitle').textContent = L(S.hero.subtitle);
  $('heroCtaPrimary').textContent = L(S.hero.ctaPrimary);
  $('heroCtaSecondary').textContent = L(S.hero.ctaSecondary);

  const statsBox = $('heroStats');
  statsBox.innerHTML = '';
  statsBox.hidden = !S.hero.stats || S.hero.stats.length === 0;
  S.hero.stats.forEach(st => {
    const d = el('div', 'stat');
    d.innerHTML = `<div class="stat-num" data-count="${st.value}">0</div>
                   <div class="stat-label">${L(st.label)}</div>`;
    statsBox.appendChild(d);
  });

  /* --- شريط التقنيات --- */
  const track = $('marqueeTrack');
  track.innerHTML = '';
  const marqueeItems = Array.isArray(S.marquee) ? S.marquee : [];
  const seq = [...marqueeItems, ...marqueeItems];
  seq.forEach((t, i) => {
    const s = el('span');
    s.textContent = t;
    track.appendChild(s);
    if (i < seq.length - 1) {
      const dot = el('span');
      dot.textContent = '•';
      track.appendChild(dot);
    }
  });

  /* --- عني --- */
  $('aboutEyebrow').textContent = L(S.about.eyebrow);
  $('aboutHeading').textContent = L(S.about.heading);

  const paras = $('aboutParagraphs');
  paras.innerHTML = '';
  S.about.paragraphs.forEach(p => {
    const n = el('p');
    n.textContent = L(p);
    paras.appendChild(n);
  });

  const bullets = $('aboutBullets');
  bullets.innerHTML = '';
  S.about.bullets.forEach(b => {
    const li = el('li');
    li.innerHTML = `${ICONS.check}<span>${L(b)}</span>`;
    bullets.appendChild(li);
  });

  const info = $('aboutInfo');
  info.innerHTML = '';
  S.about.info.forEach(row => {
    const r = el('div', 'info-row');
    r.innerHTML = `<span class="info-label">${L(row.label)}</span>
                   <span class="info-val${row.highlight ? ' ok' : ''}">${L(row.value)}</span>`;
    info.appendChild(r);
  });

  /* --- الخدمات --- */
  $('servicesEyebrow').textContent = L(S.services.eyebrow);
  $('servicesHeading').textContent = L(S.services.heading);
  $('servicesIntro').textContent = L(S.services.intro);

  const sGrid = $('servicesGrid');
  sGrid.innerHTML = '';
  S.services.items.forEach((sv, i) => {
    const card = el('article', 'service-card reveal');
    card.innerHTML = `
      <div class="service-head">
        <span class="service-num">${String(i + 1).padStart(2, '0')}</span>
        <h3>${L(sv.title)}</h3>
      </div>
      <p class="service-desc">${L(sv.desc)}</p>
      <div class="service-tags">${(sv.tags || []).map(t => `<span>${t}</span>`).join('')}</div>`;
    sGrid.appendChild(card);
  });

  /* --- المهارات --- */
  $('skillsEyebrow').textContent = L(S.skills.eyebrow);
  $('skillsHeading').textContent = L(S.skills.heading);

  const grid = $('skillsGrid');
  grid.innerHTML = '';
  S.skills.cards.forEach(c => {
    const path = SKILL_ICONS[c.icon] || SKILL_ICONS.frontend;
    const card = el('div', 'skill-card reveal');
    card.innerHTML = `
      <div class="skill-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7">${path}</svg></div>
      <h3>${L(c.title)}</h3>
      <p>${L(c.desc)}</p>
      <div class="tags">${c.tags.map(t => `<span>${t}</span>`).join('')}</div>`;
    grid.appendChild(card);
  });

  const bars = $('skillsBars');
  bars.innerHTML = '';
  bars.hidden = !S.skills.bars || S.skills.bars.length === 0;
  S.skills.bars.forEach(b => {
    const item = el('div', 'bar-item');
    item.innerHTML = `
      <div class="bar-top"><span>${b.label}</span><span>${b.value}%</span></div>
      <div class="bar"><div class="bar-fill" data-w="${b.value}"></div></div>`;
    bars.appendChild(item);
  });

  /* --- الأعمال --- */
  $('workEyebrow').textContent = L(S.work.eyebrow);
  $('workHeading').textContent = L(S.work.heading);
  const workIntro = $('workIntro');
  if (workIntro) workIntro.textContent = L(S.work.intro);

  const workGrid = $('workGrid');
  workGrid.innerHTML = '';
  S.work.projects.forEach(p => {
    const card = el('article', 'work-card reveal');
    const hasLink = !!(p.link && p.link.trim());
    const thumb = p.image
      ? `<img src="${p.image}" alt="${L(p.title)}" loading="lazy">`
      : mockupHTML(p.mockup || 'chart');
    const thumbInner = `
        ${thumb}
        ${p.tag ? `<span class="work-tag">${p.tag}</span>` : ''}
        ${hasLink ? `<span class="work-hover">${currentLang === 'ar' ? 'زيارة الموقع' : 'Visit site'} ${ICONS.arrow}</span>` : ''}`;

    card.innerHTML = `
      ${hasLink
        ? `<a class="work-thumb" href="${p.link}" target="_blank" rel="noopener noreferrer" aria-label="${L(p.title)}">${thumbInner}</a>`
        : `<div class="work-thumb">${thumbInner}</div>`}
      <div class="work-body">
        <h3>${L(p.title)}</h3>
        <p>${L(p.desc)}</p>
        <div class="work-meta">${(p.tech || []).map(t => `<span>${t}</span>`).join('')}</div>
        ${hasLink ? `<a class="work-link" href="${p.link}" target="_blank" rel="noopener noreferrer">${currentLang === 'ar' ? 'زيارة الموقع' : 'Visit site'} ${ICONS.arrow}</a>` : ''}
      </div>`;
    workGrid.appendChild(card);
  });

  /* --- طريقة العمل --- */
  $('processEyebrow').textContent = L(S.process.eyebrow);
  $('processHeading').textContent = L(S.process.heading);

  const pg = $('processGrid');
  pg.innerHTML = '';
  S.process.steps.forEach((st, i) => {
    const d = el('div', 'process-step reveal');
    d.innerHTML = `<span class="step-num">0${i + 1}</span>
                   <h3>${L(st.title)}</h3>
                   <p>${L(st.desc)}</p>`;
    pg.appendChild(d);
  });

  /* --- الشهادات --- */
  const testimonialsSection = $('testimonials');
  testimonialsSection.hidden = !S.testimonials.items || S.testimonials.items.length === 0;
  $('testimonialsEyebrow').textContent = L(S.testimonials.eyebrow);
  $('testimonialsHeading').textContent = L(S.testimonials.heading);

  const tGrid = $('testimonialsGrid');
  tGrid.innerHTML = '';
  S.testimonials.items.forEach(t => {
    const card = el('figure', 'testimonial reveal');
    card.innerHTML = `
      <svg class="quote-mark" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M9.5 5C6.5 6.4 4.6 9.2 4.6 12.6c0 3.4 2 5.7 4.7 5.7 2.4 0 4.1-1.7 4.1-4 0-2.2-1.5-3.8-3.6-3.8-.4 0-.8 0-1.1.1.4-1.6 1.6-2.9 3.3-3.7L9.5 5zm9.4 0c-3 1.4-4.9 4.2-4.9 7.6 0 3.4 2 5.7 4.7 5.7 2.4 0 4.1-1.7 4.1-4 0-2.2-1.5-3.8-3.6-3.8-.4 0-.8 0-1.1.1.4-1.6 1.6-2.9 3.3-3.7L18.9 5z"/>
      </svg>
      <blockquote>${L(t.quote)}</blockquote>
      <figcaption>
        <span class="t-avatar">${t.initials || ''}</span>
        <span class="t-meta">
          <strong>${L(t.name)}</strong>
          <small>${L(t.role)}</small>
        </span>
      </figcaption>`;
    tGrid.appendChild(card);
  });

  /* --- تواصل --- */
  $('contactEyebrow').textContent = L(S.contact.eyebrow);
  $('contactHeading').textContent = L(S.contact.heading);
  $('contactSubtitle').textContent = L(S.contact.subtitle);

  $('contactEmailText').textContent = S.contact.email;
  $('contactEmailBtn').href = 'mailto:' + S.contact.email;

  /* واتساب — يظهر كـ "قريباً" حتى يُضاف الرقم */
  const waBtn = $('contactWaBtn');
  const waNum = (S.contact.whatsapp || '').replace(/[^\d]/g, '');
  waBtn.hidden = !waNum;
  if (waNum) {
    waBtn.href = 'https://wa.me/' + waNum;
    waBtn.target = '_blank';
    waBtn.rel = 'noopener noreferrer';
    waBtn.classList.remove('is-soon');
    waBtn.removeAttribute('aria-disabled');
    waBtn.querySelector('[data-wa-label]').textContent = currentLang === 'ar' ? 'واتساب' : 'WhatsApp';
  } else {
    waBtn.removeAttribute('href');
    waBtn.removeAttribute('target');
    waBtn.classList.add('is-soon');
    waBtn.setAttribute('aria-disabled', 'true');
    waBtn.querySelector('[data-wa-label]').textContent = currentLang === 'ar' ? 'واتساب — قريباً' : 'WhatsApp — Coming soon';
  }

  /* --- الفوتر --- */
  $('footerCopy').textContent = L(S.footer.copy);

  const adminLink = $('adminLink');
  if (adminLink) {
    adminLink.style.display = S.settings.showAdminLink === false ? 'none' : '';
  }

  /* --- المظهر --- */
  document.documentElement.style.setProperty('--gold', S.settings.accent || '#8b5cf6');
  document.documentElement.style.setProperty('--gold-glow', hexToRgba(S.settings.accent || '#8b5cf6', 0.35));

  /* --- العنوان --- */
  document.title = `${L(S.brand.name)} — ${L(S.brand.tagline) || L(S.hero.title2)}`;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute('content', L(S.hero.subtitle));
  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.setAttribute('content', `${L(S.brand.name)} — ${L(S.hero.title1)} ${L(S.hero.title2)}`);
  const ogDesc = document.querySelector('meta[property="og:description"]');
  if (ogDesc) ogDesc.setAttribute('content', L(S.hero.subtitle));
}

function mockupHTML(type) {
  if (type === 'phone') {
    return `<div class="thumb-art art-2"><div class="mock-phone"><div class="mock-notch"></div>
      <div class="mock-rows"><i></i><i></i><i></i></div></div></div>`;
  }
  if (type === 'grid') {
    return `<div class="thumb-art art-3"><div class="mock-grid"><i></i><i></i><i></i><i></i><i></i><i></i></div></div>`;
  }
  return `<div class="thumb-art art-1"><div class="mock-window"><div class="mock-bar"></div>
    <div class="mock-chart"><i></i><i></i><i></i><i></i><i></i></div></div></div>`;
}

function hexToRgba(hex, a) {
  const h = hex.replace('#', '');
  const n = h.length === 3 ? h.split('').map(c => c + c).join('') : h;
  const r = parseInt(n.substring(0, 2), 16);
  const g = parseInt(n.substring(2, 4), 16);
  const b = parseInt(n.substring(4, 6), 16);
  return `rgba(${r},${g},${b},${a})`;
}

/* ============ اللغة ============ */
function applyLanguage(lang) {
  currentLang = lang;
  const isAr = lang === 'ar';
  html.setAttribute('lang', lang);
  html.setAttribute('dir', isAr ? 'rtl' : 'ltr');
  langCurrent.textContent = isAr ? 'EN' : 'ع';
  localStorage.setItem('site-lang', lang);

  // عناصر data-ar/data-en الثابتة
  document.querySelectorAll('[data-ar][data-en]').forEach(n => {
    const v = n.dataset[lang];
    if (v) n.textContent = v;
  });

  renderAll();
  bindObservers();
  onScroll();
}

langBtn.addEventListener('click', () => {
  applyLanguage(currentLang === 'ar' ? 'en' : 'ar');
});

/* ============ المراقبات والحركات ============ */
let revealObserver, counterObserver, barObserver;

function bindObservers() {
  if (revealObserver) revealObserver.disconnect();
  if (counterObserver) counterObserver.disconnect();
  if (barObserver) barObserver.disconnect();

  revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const siblings = [...entry.target.parentElement.children].filter(x => x.classList.contains('reveal'));
      const idx = siblings.indexOf(entry.target);
      entry.target.style.transitionDelay = Math.min(idx, 6) * 80 + 'ms';
      entry.target.classList.add('in');
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
  document.querySelectorAll('.reveal:not(.in)').forEach(n => revealObserver.observe(n));

  counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const node = entry.target;
      const target = +node.dataset.count;
      const dur = 1500;
      const start = performance.now();
      (function tick(now) {
        const p = Math.min((now - start) / dur, 1);
        node.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(tick);
      })(start);
      counterObserver.unobserve(node);
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('[data-count]').forEach(n => counterObserver.observe(n));

  barObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.style.width = entry.target.dataset.w + '%';
      barObserver.unobserve(entry.target);
    });
  }, { threshold: 0.3 });
  document.querySelectorAll('.bar-fill').forEach(n => barObserver.observe(n));
}

/* ============ الهيدر والقائمة ============ */
const nav = $('nav');
const sections = () => [...document.querySelectorAll('section[id]')];
const navLinks = [...document.querySelectorAll('.nav-links a')];

function updateActiveNav() {
  const y = window.scrollY + 140;
  let active = 'home';
  sections().forEach(s => { if (s.offsetTop <= y) active = s.id; });
  navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + active));
}

function onScroll() {
  nav.classList.toggle('scrolled', window.scrollY > 30);
  updateActiveNav();

  const bar = $('scrollProgress');
  if (bar) {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? Math.min(window.scrollY / max, 1) : 0})`;
  }
}
window.addEventListener('scroll', onScroll, { passive: true });

const menuBtn = $('menuBtn');
const mobileMenu = $('mobileMenu');
menuBtn.addEventListener('click', () => {
  const open = mobileMenu.classList.toggle('open');
  menuBtn.classList.toggle('open', open);
  document.body.style.overflow = open ? 'hidden' : '';
});
mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  mobileMenu.classList.remove('open');
  menuBtn.classList.remove('open');
  document.body.style.overflow = '';
}));

/* ============ توهج المؤشر ============ */
const glow = $('glow');
let gx = innerWidth / 2, gy = innerHeight / 2, cx = gx, cy = gy;
window.addEventListener('mousemove', e => { gx = e.clientX; gy = e.clientY; });
(function loop() {
  cx += (gx - cx) * 0.09;
  cy += (gy - cy) * 0.09;
  glow.style.transform = `translate(${cx - 260}px, ${cy - 260}px)`;
  requestAnimationFrame(loop);
})();

/* ============ التحميل ============ */
window.addEventListener('load', () => {
  setTimeout(() => $('loader').classList.add('done'), 350);
});

applyLanguage(currentLang);

/* تحديث فوري إذا تغيّر المحتوى من لوحة الأدمن (تبويب آخر) */
window.addEventListener('storage', (e) => {
  if (e.key === STORAGE_KEY) {
    window.SITE = loadContent();
    renderAll();
    bindObservers();
  }
});
window.addEventListener('content:updated', (e) => {
  window.SITE = e.detail;
  renderAll();
  bindObservers();
});
