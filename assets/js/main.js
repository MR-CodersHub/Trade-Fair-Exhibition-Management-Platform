const $ = (s, p = document) => p.querySelector(s);
const $$ = (s, p = document) => [...p.querySelectorAll(s)];

// Theme initialization & toggle (Crisp Light / Midnight Dark)
const themeToggle = $('#themeToggle');
const applyThemeIcon = (theme) => {
  if (themeToggle) {
    themeToggle.textContent = theme === 'dark' ? '☀' : '☾';
    themeToggle.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
  }
};
const savedTheme = localStorage.getItem('expo-theme') || 'light';
document.documentElement.dataset.theme = savedTheme;
applyThemeIcon(savedTheme);

themeToggle?.addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  localStorage.setItem('expo-theme', next);
  applyThemeIcon(next);
});

// Profile dropdown & Mobile drawer
$('#profileToggle')?.addEventListener('click', (e) => {
  e.stopPropagation();
  $('#profileMenu')?.classList.toggle('open');
});
document.addEventListener('click', (e) => {
  const menu = $('#profileMenu');
  if (menu?.classList.contains('open') && !e.target.closest('.profile-wrap')) {
    menu.classList.remove('open');
  }
});
$('#menuToggle')?.addEventListener('click', () => $('#mobilePanel')?.classList.toggle('open'));

// Hero interactive showcase tabs
$$('[data-showcase-tab]').forEach((tab) => {
  tab.addEventListener('click', () => {
    const target = tab.dataset.showcaseTab;
    const card = tab.closest('.hero-showcase-card');
    if (!card) return;
    $$('[data-showcase-tab]', card).forEach((t) => t.classList.remove('active'));
    $$('[data-showcase-pane]', card).forEach((p) => p.classList.remove('active'));
    tab.classList.add('active');
    $(`[data-showcase-pane="${target}"]`, card)?.classList.add('active');
  });
});

// Demo form handler
$$('form[data-demo-form]').forEach((f) => {
  f.addEventListener('submit', (e) => {
    e.preventDefault();
    const msg = $('.success', f);
    if (msg) {
      msg.textContent =
        f.dataset.successMessage ||
        'Thank you! Your registration has been captured for this demo. Our exhibition desk will be in touch shortly.';
      msg.classList.add('show');
    }
    f.reset();
  });
});

// Scoped category filters (supports independent sections like Events & Gallery)
$$('[data-filter]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const group = btn.closest('[data-filter-group]');
    const scope = btn.closest('section') || document;
    $$('[data-filter]', group).forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    const value = btn.dataset.filter;
    $$('[data-category]', scope).forEach((card) => {
      const cats = (card.dataset.category || '').split(',').map((s) => s.trim());
      card.hidden = value !== 'all' && !cats.includes(value);
    });
  });
});

// Search filter
$$('[data-search]').forEach((input) => {
  input.addEventListener('input', () => {
    const q = input.value.toLowerCase();
    const scope = input.closest('section') || document;
    $$('[data-searchable]', scope).forEach((card) => {
      card.hidden = !card.textContent.toLowerCase().includes(q);
    });
  });
});

// Interactive Floor Plan booth selection
$$('[data-booth]').forEach((b) => {
  b.addEventListener('click', () => {
    if (b.classList.contains('taken')) return;
    b.classList.toggle('selected');
    const scope = b.closest('section') || document;
    const out = $('#boothSelection', scope) || $('#boothSelection');
    if (out) {
      const selected = $$('[data-booth].selected', scope).map((x) => x.dataset.booth);
      out.textContent = 'Selected booth: ' + (selected.length ? selected.join(', ') : 'None');
    }
  });
});

// Scroll reveal fallback (enhanced sitewide by initFramerMotionEngine below)
const revealEls = $$('.reveal');

// Animated stat counters
const countEls = $$('[data-count]');
if (countEls.length && 'IntersectionObserver' in window) {
  const countObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.dataset.count, 10);
        const suffix = el.dataset.suffix || '';
        const duration = 1200;
        const start = performance.now();
        const step = (now) => {
          const t = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - t, 3);
          el.textContent = Math.round(target * eased).toLocaleString() + suffix;
          if (t < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
        countObs.unobserve(el);
      });
    },
    { threshold: 0.3 }
  );
  countEls.forEach((el) => countObs.observe(el));
}

// Live Countdown timers (Home 2 featured expo panels)
$$('[data-countdown]').forEach((box) => {
  const target = new Date(box.dataset.countdown).getTime();
  if (Number.isNaN(target)) return;
  const update = () => {
    const diff = Math.max(0, target - Date.now());
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    const set = (k, v) => {
      const el = $(`[data-cd="${k}"]`, box);
      if (el) el.textContent = String(v).padStart(2, '0');
    };
    set('d', d);
    set('h', h);
    set('m', m);
    set('s', s);
  };
  update();
  setInterval(update, 1000);
});

// Hall Navigation tabs (Home 2 Floor Explorer)
$$('[data-hall-tab]').forEach((tab) => {
  tab.addEventListener('click', () => {
    const scope = tab.closest('section') || document;
    $$('[data-hall-tab]', scope).forEach((t) => t.classList.remove('active'));
    tab.classList.add('active');
    const label = $('#hallActiveLabel', scope);
    if (label) label.textContent = tab.dataset.hallTab;
  });
});

// Interactive Story Chapter Switcher (About Us Section 03)
const storyWrap = $('.ab-story-interactive');
if (storyWrap) {
  const tabs = $$('[data-story-tab]', storyWrap);
  const panes = $$('[data-story-pane]', storyWrap);
  let idx = 0;
  const activate = (i) => {
    idx = i;
    tabs.forEach((t, ti) => t.classList.toggle('active', ti === i));
    panes.forEach((p, pi) => p.classList.toggle('active', pi === i));
  };
  tabs.forEach((t, i) => t.addEventListener('click', () => activate(i)));
  if (tabs.length > 1) {
    setInterval(() => {
      if (!storyWrap.matches(':hover')) activate((idx + 1) % tabs.length);
    }, 4500);
  }
}

// Subtle scroll parallax for About Us Hero Showcase background
const abParallaxEl = $('[data-ab-parallax]');
if (abParallaxEl) {
  let ticking = false;
  window.addEventListener(
    'scroll',
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = Math.min(window.scrollY || 0, 700);
        abParallaxEl.style.transform = `translate3d(0, ${(y * 0.12).toFixed(1)}px, 0)`;
        ticking = false;
      });
    },
    { passive: true }
  );
}

// Sitewide Ambient Moving Wireframe Globe + Sticky Section Navigator HUD
(() => {
  const sections = $$('main > section, body > section');
  if (!sections.length) return;

  // Ensure every section has an id and readable label
  const extractLabel = (sec, idx) => {
    const aria = sec.getAttribute('aria-label');
    const eb = $('.eyebrow', sec)?.textContent || '';
    const cleanEb = eb.replace(/^\d+\s*[·•-]\s*/i, '').trim();
    const h = $('h1, h2, h3', sec)?.textContent?.replace(/\s+/g, ' ').trim() || '';

    let raw = sec.dataset.secLabel || (cleanEb && cleanEb.length <= 28 ? cleanEb : '') || aria || h || `Section ${idx + 1}`;
    // Convert all-caps eyebrow to clean Title Case if needed
    if (raw === raw.toUpperCase() && raw.length > 3) {
      raw = raw.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());
    }
    const words = raw.split(/\s+/);
    return words.length > 4 ? `${words.slice(0, 4).join(' ')}` : raw;
  };

  const tracked = sections.map((sec, idx) => {
    if (!sec.id) sec.id = `ex-sec-${idx + 1}`;
    return {
      id: sec.id,
      step: `SECTION ${String(idx + 1).padStart(2, '0')} / ${String(sections.length).padStart(2, '0')}`,
      label: extractLabel(sec, idx)
    };
  });

  // Inject sitewide ambient moving background globe canvas
  let bgCanvas = document.getElementById('evBgGlobeCanvas');
  if (!bgCanvas) {
    bgCanvas = document.createElement('canvas');
    bgCanvas.id = 'evBgGlobeCanvas';
    bgCanvas.className = 'ev-bg-globe-canvas';
    bgCanvas.setAttribute('aria-hidden', 'true');
    document.body.prepend(bgCanvas);
  }

  // Inject sticky section navigator HUD
  let tracker = document.getElementById('evSectionTracker');
  if (!tracker) {
    tracker = document.createElement('aside');
    tracker.id = 'evSectionTracker';
    tracker.className = 'ev-sticky-tracker';
    tracker.setAttribute('aria-label', 'Page Section Navigator');
    tracker.innerHTML = `
      <canvas id="evMiniGlobeCanvas" class="ev-mini-globe" width="46" height="46" aria-hidden="true"></canvas>
      <div class="ev-tracker-info">
        <small id="evTrackerStep">${tracked[0].step}</small>
        <strong id="evTrackerName">${tracked[0].label}</strong>
      </div>
      <div class="ev-tracker-dots" id="evTrackerDots" aria-label="Jump to section">
        ${tracked
          .map(
            (s, i) =>
              `<a href="#${s.id}" class="${i === 0 ? 'active' : ''}" data-track-target="${s.id}" title="${String(i + 1).padStart(2, '0')} · ${s.label}"></a>`
          )
          .join('')}
      </div>
      <button type="button" class="ev-tracker-next" id="evTrackerNextBtn" title="Next section">&darr;</button>
    `;
    document.body.appendChild(tracker);
  }

  const miniCanvas = document.getElementById('evMiniGlobeCanvas');
  const stepEl = document.getElementById('evTrackerStep');
  const nameEl = document.getElementById('evTrackerName');
  const dots = $$('#evTrackerDots [data-track-target]');

  let activeSecIdx = 0;
  let scrollProg = 0;
  let scrollVelocity = 0;
  let lastScrollY = window.scrollY || 0;
  let spin = 0.5;

  const hasCustomHeroGlobe = Boolean($('.home-orbital-hero'));

  const syncActiveSection = () => {
    const y = window.scrollY || 0;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    scrollProg = Math.max(0, Math.min(1, y / maxScroll));
    scrollVelocity = Math.min(0.08, Math.abs(y - lastScrollY) * 0.0014);
    lastScrollY = y;

    if (hasCustomHeroGlobe && bgCanvas) {
      const fade = Math.max(0, Math.min(1, (y - 220) / 260));
      bgCanvas.style.opacity = String((fade * 0.38).toFixed(2));
    }

    const mid = (window.innerHeight || 800) * 0.42;
    let currentIdx = 0;
    tracked.forEach((sec, idx) => {
      const el = document.getElementById(sec.id);
      if (el && el.getBoundingClientRect().top <= mid) currentIdx = idx;
    });

    if (currentIdx !== activeSecIdx || y < 60) {
      activeSecIdx = currentIdx;
      const active = tracked[activeSecIdx];
      if (stepEl) stepEl.textContent = active.step;
      if (nameEl) nameEl.textContent = active.label;
      dots.forEach((d, idx) => d.classList.toggle('active', idx === activeSecIdx));
    }
  };

  document.getElementById('evTrackerNextBtn')?.addEventListener('click', () => {
    const nextIdx = (activeSecIdx + 1) % tracked.length;
    document.getElementById(tracked[nextIdx].id)?.scrollIntoView({ behavior: 'smooth' });
  });

  window.addEventListener('scroll', syncActiveSection, { passive: true });
  syncActiveSection();

  const drawWireGlobe = (ctx, cx, cy, R, angle, opts) => {
    const tilt = 0.28;
    const proj = (lat, lon) => {
      const lam = lon + angle;
      const cl = Math.cos(lat);
      const x = cl * Math.sin(lam);
      const y = Math.sin(lat);
      const z = cl * Math.cos(lam);
      const y1 = y * Math.cos(tilt) - z * Math.sin(tilt);
      const z1 = y * Math.sin(tilt) + z * Math.cos(tilt);
      return { x: cx + x * R, y: cy - y1 * R, z: z1 };
    };

    const halo = ctx.createRadialGradient(cx - R * 0.25, cy - R * 0.25, R * 0.1, cx, cy, R * 1.18);
    halo.addColorStop(0, opts.glowCore);
    halo.addColorStop(0.7, opts.glowMid);
    halo.addColorStop(1, 'rgba(6,19,38,0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(cx, cy, R * 1.18, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.strokeStyle = opts.rim;
    ctx.lineWidth = opts.rimWidth;
    ctx.stroke();
    ctx.clip();

    ctx.lineWidth = opts.gridWidth;
    ctx.strokeStyle = opts.gridColor;
    for (let la = -60; la <= 60; la += 30) {
      ctx.beginPath();
      let started = false;
      for (let lo = -180; lo <= 180; lo += 10) {
        const p = proj((la * Math.PI) / 180, (lo * Math.PI) / 180);
        if (p.z > -0.15) {
          if (!started) { ctx.moveTo(p.x, p.y); started = true; }
          else ctx.lineTo(p.x, p.y);
        } else started = false;
      }
      ctx.stroke();
    }

    for (let lo = 0; lo < 360; lo += 30) {
      ctx.beginPath();
      let started = false;
      for (let la = -85; la <= 85; la += 10) {
        const p = proj((la * Math.PI) / 180, (lo * Math.PI) / 180);
        if (p.z > -0.15) {
          if (!started) { ctx.moveTo(p.x, p.y); started = true; }
          else ctx.lineTo(p.x, p.y);
        } else started = false;
      }
      ctx.stroke();
    }
    ctx.restore();

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-0.24);
    ctx.strokeStyle = opts.coralArc;
    ctx.lineWidth = opts.arcWidth;
    ctx.beginPath();
    ctx.ellipse(0, 0, R * 1.18, R * 0.34, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  };

  const tick = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    spin += 0.0055 + scrollVelocity;
    scrollVelocity *= 0.9;

    if (bgCanvas) {
      const w = window.innerWidth;
      const h = window.innerHeight;
      if (bgCanvas.width !== Math.round(w * dpr) || bgCanvas.height !== Math.round(h * dpr)) {
        bgCanvas.width = Math.round(w * dpr);
        bgCanvas.height = Math.round(h * dpr);
      }
      const bctx = bgCanvas.getContext('2d');
      bctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      bctx.clearRect(0, 0, w, h);

      const gx = w * (0.84 - Math.sin(scrollProg * Math.PI) * 0.62);
      const gy = h * (0.34 + scrollProg * 0.36);
      const gR = Math.min(w, h) * 0.25;
      drawWireGlobe(bctx, gx, gy, gR, spin, {
        glowCore: 'rgba(56, 189, 248, 0.14)',
        glowMid: 'rgba(29, 78, 216, 0.08)',
        rim: 'rgba(56, 189, 248, 0.30)',
        rimWidth: 1.5,
        gridColor: 'rgba(29, 78, 216, 0.24)',
        gridWidth: 1,
        coralArc: 'rgba(255, 94, 43, 0.35)',
        arcWidth: 1.8
      });
    }

    if (miniCanvas) {
      const mw = 46;
      const mh = 46;
      if (miniCanvas.width !== mw * dpr || miniCanvas.height !== mh * dpr) {
        miniCanvas.width = mw * dpr;
        miniCanvas.height = mh * dpr;
      }
      const mctx = miniCanvas.getContext('2d');
      mctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      mctx.clearRect(0, 0, mw, mh);
      drawWireGlobe(mctx, 23, 23, 16, spin * 1.4, {
        glowCore: 'rgba(125, 211, 252, 0.55)',
        glowMid: 'rgba(29, 78, 216, 0.32)',
        rim: 'rgba(125, 211, 252, 0.85)',
        rimWidth: 1.3,
        gridColor: 'rgba(186, 230, 253, 0.45)',
        gridWidth: 0.8,
        coralArc: 'rgba(255, 130, 88, 0.85)',
        arcWidth: 1.3
      });
    }

    requestAnimationFrame(tick);
  };

  requestAnimationFrame(tick);
})();

// Sponsorship Page Interactive Controls (sponsorship.html)
const spWhyGrid = $('#sp-why');
if (spWhyGrid) {
  const SP_WHY = [
    {
      img: 'assets/images/gallery-keynote.jpg',
      tag: 'C-SUITE & BUYER ACCESS',
      title: 'Direct Executive Networking',
      desc: 'Host invitation-only buyer briefings and executive keynotes attended by global procurement leaders.'
    },
    {
      img: 'assets/images/hero-pavilion.jpg',
      tag: 'MULTI-HALL CONCOURSE DOMINANCE',
      title: 'High-Frequency Brand Visibility',
      desc: 'Dominate main entrance archways, lanyard credentials, plenary screens, and digital wayfinding touchpoints.'
    },
    {
      img: 'assets/images/expo-floor-booths.jpg',
      tag: 'MEASURABLE COMMERCIAL PIPELINE',
      title: 'Accelerated Business Growth',
      desc: 'Convert high-intent international buyers via turnkey activation zones and verified badge-scan leads.'
    },
    {
      img: 'assets/images/industry-tech.jpg',
      tag: 'STAGE, MEDIA & DIGITAL SPOTLIGHT',
      title: 'Exclusive Thought Leadership',
      desc: 'Feature your brand executives on plenary panels, official press releases, and pre-show buyer campaigns.'
    }
  ];

  $$('[data-sp-why]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = SP_WHY[parseInt(btn.dataset.spWhy, 10) || 0];
      $$('[data-sp-why]').forEach((b) => b.classList.toggle('active', b === btn));
      if (!item) return;
      const img = $('#spWhyImg');
      if (img) img.src = item.img;
      const tag = $('#spWhyTag');
      if (tag) tag.textContent = item.tag;
      const title = $('#spWhyTitle');
      if (title) title.textContent = item.title;
      const desc = $('#spWhyDesc');
      if (desc) desc.textContent = item.desc;
    });
  });

  // Select Sponsorship Tier -> Pre-fill & Scroll to Inquiry Form
  $$('[data-pkg]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const sel = $('#spPackage');
      if (sel) sel.value = btn.dataset.pkg;
      $('#sp-inquiry')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // Section 04 Exclusive Branding Activations
  const SP_EXCL = [
    {
      img: 'assets/images/hero-pavilion.jpg',
      tag: '100% ENTRANCE FOOTFALL',
      title: 'Entrance & Plaza Architecture Branding',
      desc: 'Capture every incoming buyer, exhibitor, and media delegate the moment they step onto the convention plaza.'
    },
    {
      img: 'assets/images/gallery-keynote.jpg',
      tag: 'PLENARY AUDITORIUM SPOTLIGHT',
      title: 'LED Stage Branding & Keynote Intros',
      desc: 'Own the widescreen main plenary stage during opening keynotes, industry awards, and executive summits.'
    },
    {
      img: 'assets/images/expo-floor-booths.jpg',
      tag: 'HALLS A – C OVERHEAD REACH',
      title: 'Exhibition Hall Hanging Banners & Aisles',
      desc: 'Deploy 10m suspended trusses and Central Walkway floor medallions guiding buyer traffic cleanly.'
    },
    {
      img: 'assets/images/expo-hall-bright.jpg',
      tag: 'FIRST & CONTINUOUS DELEGATE CONTACT',
      title: 'Registration Desk & Pass Lanyards',
      desc: 'Co-brand every QR check-in kiosk, confirmation pass, and delegate neck lanyard worn throughout all 3 days.'
    },
    {
      img: 'assets/images/industry-tech.jpg',
      tag: 'OMNICHANNEL DIGITAL CAMPAIGN',
      title: 'Digital Floor Plan & App Advertising',
      desc: 'Place sponsored pins on the live Hall Map, pre-event email newsletters, and visitor registration pages.'
    },
    {
      img: 'assets/images/hero-booth-showcase.jpg',
      tag: 'INVITATION-ONLY C-SUITE LOUNGE',
      title: 'VIP Buyer & Speaker Lounge Naming',
      desc: 'Host private deal-making sessions inside the flagship Executive Lounge with full hospitality branding.'
    }
  ];

  let activeExclTitle = SP_EXCL[0].title;
  $$('[data-excl]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = SP_EXCL[parseInt(btn.dataset.excl, 10) || 0];
      $$('[data-excl]').forEach((b) => b.classList.toggle('active', b === btn));
      if (!item) return;
      activeExclTitle = item.title;
      if ($('#spExclImg')) $('#spExclImg').src = item.img;
      if ($('#spExclTag')) $('#spExclTag').textContent = item.tag;
      if ($('#spExclTitle')) $('#spExclTitle').textContent = item.title;
      if ($('#spExclDesc')) $('#spExclDesc').textContent = item.desc;
    });
  });

  $('#spAddExclBtn')?.addEventListener('click', () => {
    const sel = $('#spPackage');
    if (sel) sel.value = 'Custom Activation';
    const notes = $('#spNotes');
    if (notes && !notes.value.includes(activeExclTitle)) {
      notes.value = notes.value ? `${notes.value}\nInterested in: ${activeExclTitle}` : `Interested in exclusive branding activation: ${activeExclTitle}`;
    }
    $('#sp-inquiry')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  // Section 05 Partner Category Filter
  $$('[data-sp-cat]').forEach((tab) => {
    tab.addEventListener('click', () => {
      const cat = tab.dataset.spCat;
      $$('[data-sp-cat]').forEach((t) => t.classList.toggle('active', t === tab));
      $$('[data-partner-cat]').forEach((tile) => {
        tile.hidden = cat !== 'all' && tile.dataset.partnerCat !== cat;
      });
    });
  });
}

// ================================
// GALLERY PAGE ARCHITECTURAL REDESIGN
// ================================
if ($('#glPortraitGrid') || $('#glLightbox')) {
  const lightbox = $('#glLightbox');
  const lbImg = $('#glLbImg');
  const lbCat = $('#glLbCat');
  const lbTitle = $('#glLbTitle');
  const lbEvent = $('#glLbEvent');
  const lbCount = $('#glLbCount');
  let activeLbIndex = 0;

  const getInspectableItems = () => $$('.gl-lb-item').filter((el) => !el.hidden);

  const openLightboxAt = (idx) => {
    const items = getInspectableItems();
    if (!items.length || !lightbox) return;
    activeLbIndex = ((idx % items.length) + items.length) % items.length;
    const tile = items[activeLbIndex];
    const img = tile.querySelector('img');
    if (lbImg && img) {
      lbImg.src = img.getAttribute('src') || '';
      lbImg.alt = img.alt || '';
    }
    if (lbCat) lbCat.textContent = (tile.dataset.glCat || 'GALLERY').toUpperCase();
    if (lbTitle) lbTitle.textContent = tile.dataset.glTitle || 'ExpoSphere Moment';
    if (lbEvent) lbEvent.textContent = tile.dataset.glEvent || 'ExpoSphere Global Edition';
    if (lbCount) lbCount.textContent = `${String(activeLbIndex + 1).padStart(2, '0')} / ${String(items.length).padStart(2, '0')}`;
    lightbox.hidden = false;
  };

  const closeLightbox = () => {
    if (lightbox) lightbox.hidden = true;
  };

  const bindLightboxClicks = () => {
    $$('.gl-lb-item').forEach((tile) => {
      if (tile.dataset.lbBound) return;
      tile.dataset.lbBound = '1';
      tile.addEventListener('click', () => {
        const visible = getInspectableItems();
        const idx = visible.indexOf(tile);
        openLightboxAt(Math.max(0, idx));
      });
    });
  };
  bindLightboxClicks();

  $('#glLbClose')?.addEventListener('click', closeLightbox);
  $('#glLbBackdrop')?.addEventListener('click', closeLightbox);
  $('#glLbPrev')?.addEventListener('click', () => openLightboxAt(activeLbIndex - 1));
  $('#glLbNext')?.addEventListener('click', () => openLightboxAt(activeLbIndex + 1));

  document.addEventListener('keydown', (e) => {
    if (!lightbox || lightbox.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') openLightboxAt(activeLbIndex - 1);
    if (e.key === 'ArrowRight') openLightboxAt(activeLbIndex + 1);
  });

  // Zigzag chapter buttons filter the dark portrait band & scroll smoothly
  $$('[data-gl-jump]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const cat = btn.dataset.glJump || 'all';
      const tab = $(`#glSpeakTabs [data-filter="${cat}"]`);
      if (tab) tab.click();
      $('#gl-speak')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // Section 06 Video Highlights interactive reel theater
  const GL_REELS = [
    {
      img: 'assets/images/gallery-panoramic-expo.jpg',
      tag: 'RECAP FILM · 03:42',
      title: 'Global Industrial Summit 2026 — Official Aftermovie',
      desc: 'Highlights from opening day crowds, robotics demonstrations, and C-suite buyer roundtables.'
    },
    {
      img: 'assets/images/gallery-fanned-robotics.jpg',
      tag: 'FLOOR TOUR · 02:18',
      title: 'Robotics & Mobility Pavilion Tour',
      desc: 'Steadicam walkthrough capturing 40+ live engineering rigs and EV showcase zones.'
    },
    {
      img: 'assets/images/gallery-keynote.jpg',
      tag: 'KEYNOTES · 02:55',
      title: 'Plenary Auditorium Highlights',
      desc: 'Executive panels, industry visionaries, and flagship innovation awards on the main stage.'
    },
    {
      img: 'assets/images/gallery-zig-backstage.jpg',
      tag: 'TIMELAPSE · 01:48',
      title: '72-Hour Floor Transformation Timelapse',
      desc: 'Watch thousands of square meters evolve from bare concrete into illuminated international halls.'
    }
  ];

  const videoStage = $('#glVideoStage');
  const playBtn = $('#glVideoPlayBtn');
  const videoFill = $('#glVideoFill');
  const statusPill = $('#glVideoStatusPill');
  let reelTimer = null;
  let playing = false;

  const stopReelPlayback = () => {
    playing = false;
    clearInterval(reelTimer);
    videoStage?.classList.remove('is-playing');
    if (playBtn) playBtn.innerHTML = '&#9654;';
    if (statusPill) statusPill.innerHTML = '&#9679; HD SHOWCASE REEL';
  };

  $$('[data-gl-reel]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const r = GL_REELS[Number(btn.dataset.glReel)];
      if (!r) return;
      $$('[data-gl-reel]').forEach((b) => b.classList.toggle('active', b === btn));
      const poster = $('#glVideoPoster');
      if (poster) poster.src = r.img;
      const vTag = $('#glVideoTag');
      if (vTag) vTag.textContent = r.tag;
      const vTitle = $('#glVideoTitle');
      if (vTitle) vTitle.textContent = r.title;
      const vDesc = $('#glVideoDesc');
      if (vDesc) vDesc.textContent = r.desc;
      if (videoFill) videoFill.style.width = '18%';
      stopReelPlayback();
    });
  });

  playBtn?.addEventListener('click', () => {
    if (playing) {
      stopReelPlayback();
      return;
    }
    playing = true;
    let pct = 18;
    videoStage?.classList.add('is-playing');
    playBtn.innerHTML = '&#10074;&#10074;';
    if (statusPill) statusPill.innerHTML = '&#9654; PLAYING SHOWCASE PREVIEW';
    reelTimer = setInterval(() => {
      pct = pct >= 100 ? 18 : pct + 4;
      if (videoFill) videoFill.style.width = `${pct}%`;
    }, 280);
  });

  // Section 07 Community Moment Submission (prepends portrait card into #glPortraitGrid)
  $('#glShareForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = $('#glShareName')?.value.trim() || 'Exhibitor Guest';
    const evName = $('#glShareEvent')?.value || 'ExpoSphere Event';
    const caption = $('#glShareCaption')?.value.trim() || 'Memorable moment from the floor';
    const cat = $('#glShareCategory')?.value || 'trade-fairs';
    const grid = $('#glPortraitGrid');
    const status = $('#glShareStatus');

    if (grid) {
      const card = document.createElement('article');
      card.className = 'gl-portrait-card gl-lb-item';
      card.dataset.category = cat;
      card.dataset.glTitle = caption;
      card.dataset.glEvent = `${evName} · Shared by ${name}`;
      card.dataset.glCat = cat.replace('-', ' ').toUpperCase();
      card.innerHTML = `
        <div class="gl-portrait-img">
          <img src="assets/images/gallery-panoramic-expo.jpg" alt="${caption}">
          <span class="gl-portrait-cat">COMMUNITY</span>
        </div>
        <div class="gl-portrait-foot">
          <div>
            <strong>${caption}</strong>
            <span>${name} &middot; Shared Moment</span>
          </div>
          <span class="gl-portrait-pill">Inspect &#8599;</span>
        </div>`;
      grid.prepend(card);
      bindLightboxClicks();
    }
    if (status) {
      status.textContent = `Thank you, ${name}! Your exhibition moment has been added to the Portrait Series above.`;
      status.classList.add('show');
    }
    e.target.reset();
  });
  // Section 08 By the Industry Lens switcher
  const GL_SECTORS = [
    {
      img: 'assets/images/industry-manufacturing.jpg',
      tag: 'MANUFACTURING · 45,000+ VISITORS',
      title: 'Autonomous Assembly & Smart Factory Floors',
      desc: 'Captures high-speed robotic welding demonstrations, CNC tooling bays, and procurement briefings inside Hall A & Hall B.'
    },
    {
      img: 'assets/images/industry-tech.jpg',
      tag: 'ENTERPRISE TECH · 34,000+ DELEGATES',
      title: 'AI Infrastructure & Hardware Launch Pods',
      desc: 'Showcases edge computing clusters, cyber-defense arenas, and interactive cloud booths inside the Dubai Digital Atrium.'
    },
    {
      img: 'assets/images/industry-mobility.jpg',
      tag: 'CLEAN MOBILITY · 29,500+ BUYERS',
      title: 'Next-Gen EV & Fleet Autonomy Concept Halls',
      desc: 'Spotlights zero-emission powertrain displays, live charging bays, and OEM test-track briefings in Munich.'
    },
    {
      img: 'assets/images/industry-healthcare.jpg',
      tag: 'MEDTECH & WELLNESS · 24,000+ SPECIALISTS',
      title: 'Clinical Diagnostics & Digital Health Pavilions',
      desc: 'Editorial frames from robotics-assisted care exhibits and European hospital procurement summits in London.'
    },
    {
      img: 'assets/images/industry-food.jpg',
      tag: 'AGRITECH & FOOD · 31,000+ BUYERS',
      title: 'Automated Packaging & Sustainable Harvest Stands',
      desc: 'Highlights automated sorting lines, cold-chain hardware exhibits, and international culinary taste stages.'
    },
    {
      img: 'assets/images/industry-construction.jpg',
      tag: 'URBAN INFRASTRUCTURE · 26,000+ ARCHITECTS',
      title: 'Modular Prefab & Green Engineering Expos',
      desc: 'Documents architectural material showcases, smart structural steel booths, and city-planning symposiums.'
    }
  ];

  $$('[data-gl-sector]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = GL_SECTORS[Number(btn.dataset.glSector)];
      if (!item) return;
      $$('[data-gl-sector]').forEach((b) => b.classList.toggle('active', b === btn));
      const sImg = $('#glSecImg');
      if (sImg) sImg.src = item.img;
      const sTag = $('#glSecTag');
      if (sTag) sTag.textContent = item.tag;
      const sTitle = $('#glSecTitle');
      if (sTitle) sTitle.textContent = item.title;
      const sDesc = $('#glSecDesc');
      if (sDesc) sDesc.textContent = item.desc;
    });
  });
}

// ================================
// CONTACT PAGE SUPPORT FORM, TEAMS & FAQ
// ================================
if ($('#contactSupportForm')) {
  const form = $('#contactSupportForm');
  const status = $('#ctFormStatus');
  const inquirySel = $('#ctInquiryType');

  // Pre-select department from "Connect With the Right Team" section buttons
  $$('[data-ct-team]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (inquirySel) inquirySel.value = btn.dataset.ctTeam || '';
      $('#ct-form-sec')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      $('#ctSubject')?.focus();
    });
  });

  // Explicit inquiry validation + department-routed confirmation
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = $('#ctFullName')?.value.trim();
    const email = $('#ctEmail')?.value.trim();
    const phone = $('#ctPhone')?.value.trim();
    const topic = inquirySel?.value;
    const subject = $('#ctSubject')?.value.trim();
    const message = $('#ctMessage')?.value.trim();

    if (!name || !email || !email.includes('@') || !phone || !topic || !subject || !message) {
      if (status) {
        status.textContent = 'Please complete all required fields including a valid email address and inquiry type.';
        status.classList.add('show');
      }
      return;
    }

    const ticket = `EXP-${Math.floor(1000 + Math.random() * 9000)}`;
    if (status) {
      status.textContent = `Ticket ${ticket} received! Thank you, ${name}. Your "${topic}" inquiry has been routed to our Chennai desk — expect a response at ${email}.`;
      status.classList.add('show');
    }
    form.reset();
  });
}

// Shared FAQ Accordion for Contact (and any page with #ct-faq [data-faq-btn])
$$('#ct-faq [data-faq-btn]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.ed-faq-item');
    item?.classList.toggle('open');
  });
});

// ================================
// AUTH PAGES (LOGIN & REGISTER ROLE FLOW)
// ================================
$$('[data-toggle-pw]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const inp = document.getElementById(btn.dataset.togglePw);
    if (!inp) return;
    const isHidden = inp.type === 'password';
    inp.type = isHidden ? 'text' : 'password';
    btn.textContent = isHidden ? 'Hide' : 'Show';
    btn.setAttribute('aria-label', isHidden ? 'Hide password' : 'Show password');
  });
});

const authParams = new URLSearchParams(window.location.search);
const authReturnUrl = authParams.get('next');
if (authReturnUrl) {
  const toReg = $('#toRegisterLink');
  if (toReg) toReg.href = `register.html?next=${encodeURIComponent(authReturnUrl)}`;
  const toLog = $('#toLoginLink');
  if (toLog) toLog.href = `login.html?next=${encodeURIComponent(authReturnUrl)}`;
}

// Login Page Form (#authLoginForm)
if ($('#authLoginForm')) {
  const loginForm = $('#authLoginForm');
  const loginMsg = $('#authLoginMsg');
  const forgotBtn = $('#forgotPwBtn');
  const forgotBox = $('#forgotPwBox');

  forgotBtn?.addEventListener('click', () => {
    if (forgotBox) forgotBox.hidden = !forgotBox.hidden;
  });

  $('#sendResetBtn')?.addEventListener('click', () => {
    const em = $('#loginEmail')?.value.trim();
    if (!em || !em.includes('@')) {
      if (loginMsg) {
        loginMsg.className = 'auth-msg is-error';
        loginMsg.textContent = 'Enter a valid email address above to receive your password reset link.';
      }
      return;
    }
    if (loginMsg) {
      loginMsg.className = 'auth-msg';
      loginMsg.textContent = `Password recovery instructions dispatched to ${em}.`;
    }
    if (forgotBox) forgotBox.hidden = true;
  });

  const completeSignIn = (email) => {
    let saved = null;
    try {
      saved = JSON.parse(localStorage.getItem('exposphere_user') || 'null');
    } catch {
      saved = null;
    }

    // Automatically classify account role without needing separate login screens
    let role = saved && saved.email === email ? saved.role : 'Visitor';
    const lower = email.toLowerCase();
    if (!saved || saved.email !== email) {
      if (lower.includes('exhibit') || lower.includes('booth') || lower.includes('corp')) role = 'Exhibitor';
      else if (lower.includes('vendor') || lower.includes('supplier')) role = 'Vendor';
    }

    try {
      localStorage.setItem('exposphere_user', JSON.stringify({ email, role, signedInAt: Date.now() }));
    } catch {
      // Ignore storage failures in restricted contexts
    }

    const dest =
      authReturnUrl ||
      (role === 'Exhibitor' ? 'exhibitor-registration.html' : role === 'Vendor' ? 'sponsorship.html' : 'my-bookings.html');

    if (loginMsg) {
      loginMsg.className = 'auth-msg';
      loginMsg.textContent = `Welcome back! Identified as ${role} account — redirecting to ${authReturnUrl ? 'your pending booking' : role === 'Exhibitor' ? 'Exhibitor Workspace' : 'My Bookings'}...`;
    }

    setTimeout(() => {
      window.location.href = dest;
    }, 950);
  };

  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = $('#loginEmail')?.value.trim();
    const pw = $('#loginPassword')?.value || '';
    if (!email || !email.includes('@') || pw.length < 4) {
      if (loginMsg) {
        loginMsg.className = 'auth-msg is-error';
        loginMsg.textContent = 'Please enter a valid email address and password (minimum 4 characters).';
      }
      return;
    }
    completeSignIn(email);
  });

  $('#googleSignInBtn')?.addEventListener('click', () => {
    completeSignIn('delegate@exposphere.example');
  });
}

// Register Page Form (#authRegisterForm)
if ($('#authRegisterForm')) {
  const regForm = $('#authRegisterForm');
  const regRoleInput = $('#regRole');
  const regMsg = $('#authRegMsg');

  $$('[data-reg-role]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const role = btn.dataset.regRole || 'Exhibitor';
      $$('[data-reg-role]').forEach((b) => b.classList.toggle('active', b === btn));
      if (regRoleInput) regRoleInput.value = role;
    });
  });

  regForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const role = regRoleInput?.value || 'Exhibitor';
    const name = $('#regName')?.value.trim();
    const email = $('#regEmail')?.value.trim();
    const phone = $('#regPhone')?.value.trim();
    const pw = $('#regPassword')?.value || '';
    const confirmPw = $('#regConfirmPassword')?.value || '';

    if (!name || !email || !email.includes('@') || !phone || pw.length < 6) {
      if (regMsg) {
        regMsg.className = 'auth-msg is-error';
        regMsg.textContent = 'Please complete all fields with a valid email and password of at least 6 characters.';
      }
      return;
    }

    if (pw !== confirmPw) {
      if (regMsg) {
        regMsg.className = 'auth-msg is-error';
        regMsg.textContent = 'Passwords do not match. Please verify Confirm Password.';
      }
      return;
    }

    try {
      localStorage.setItem('exposphere_user', JSON.stringify({ name, email, phone, role, signedInAt: Date.now() }));
    } catch {
      // Ignore storage failures
    }

    const nextPage =
      authReturnUrl ||
      (role === 'Exhibitor'
        ? `exhibitor-registration.html?name=${encodeURIComponent(name)}&email=${encodeURIComponent(email)}`
        : `visitor-registration.html?name=${encodeURIComponent(name)}&email=${encodeURIComponent(email)}`);

    if (regMsg) {
      regMsg.className = 'auth-msg';
      regMsg.textContent = `Account created for ${name} (${role})! Connecting you to ${role} Registration...`;
    }

    setTimeout(() => {
      window.location.href = nextPage;
    }, 950);
  });
}

// ================================
// EXHIBITOR & VISITOR REGISTRATION + MY BOOKINGS CONNECTIVITY
// ================================
const REG_EVENT_CATALOG = {
  'industry-forward': { title: 'Industry Forward Expo', dates: '18 – 20 March 2027', category: 'Manufacturing', defaultDate: '2027-03-18', demoCompany: 'KronoBotics Precision GmbH' },
  'futuretech-showcase': { title: 'FutureTech Showcase', dates: '09 – 11 April 2027', category: 'Technology', defaultDate: '2027-04-09', demoCompany: 'Synapse Cloud Systems' },
  'global-mobility': { title: 'Global Mobility Forum', dates: '22 – 24 May 2027', category: 'Mobility', defaultDate: '2027-05-22', demoCompany: 'VoltDrive Mobility Ltd.' },
  'medtech-wellness': { title: 'MedTech & Wellness Expo', dates: '12 – 14 June 2027', category: 'Healthcare', defaultDate: '2027-06-12', demoCompany: 'BioCare Diagnostics Inc.' },
  'global-agritech': { title: 'Global Harvest & AgriTech', dates: '19 – 21 August 2027', category: 'Agriculture', defaultDate: '2027-08-19', demoCompany: 'Verdant Harvest AgriTech Ltd.' },
  'urban-build': { title: 'Built Environment & Infra Expo', dates: '08 – 10 October 2027', category: 'Construction', defaultDate: '2027-10-08', demoCompany: 'Meridian Structural Steel' }
};

const readSavedBookings = () => {
  try {
    return JSON.parse(localStorage.getItem('exposphere_bookings') || '[]');
  } catch {
    return [];
  }
};

const saveBookingRecord = (record) => {
  const list = readSavedBookings();
  list.unshift(record);
  try {
    localStorage.setItem('exposphere_bookings', JSON.stringify(list.slice(0, 12)));
  } catch {
    // Ignore storage errors
  }
  return list;
};

const renderBookingsTarget = (containerEl, emptyText) => {
  if (!containerEl) return;
  const list = readSavedBookings();
  if (!list.length) {
    containerEl.innerHTML = `<p class="reg-empty-note">${emptyText}</p>`;
    return;
  }
  containerEl.innerHTML = list
    .map(
      (b) => `
    <div class="reg-booking-item">
      <strong>${b.title}</strong>
      <div>${b.subtitle}</div>
      ${b.slot ? `<div style="font-size:11.5px;color:var(--royal);margin-top:3px">Slot: ${b.slot}</div>` : ''}
      <div class="reg-booking-meta">
        <span>${b.ref} &middot; ${b.status}</span>
        <span>${b.amount}</span>
      </div>
    </div>`
    )
    .join('');
};

// Exhibitor Registration Controller (#exhibitorRegForm)
if ($('#exhibitorRegForm')) {
  const form = $('#exhibitorRegForm');
  const params = new URLSearchParams(window.location.search);
  const paramEvent = params.get('event');
  const paramBooth = params.get('booth');
  const paramName = params.get('name');
  const paramEmail = params.get('email');

  let savedUser = null;
  let savedReg = null;
  try {
    savedUser = JSON.parse(localStorage.getItem('exposphere_user') || 'null');
    savedReg = JSON.parse(localStorage.getItem('exposphere_exhibitor_reg') || 'null');
  } catch {
    savedUser = null;
    savedReg = null;
  }

  const eventSel = $('#exhEventSelect');
  const dateInp = $('#exhEventDate');
  const catInp = $('#exhEventCat');
  const boothInp = $('#exhBoothCode');
  const boothTypeSel = $('#exhBoothType');
  const boothCountInp = $('#exhBoothCount');
  const boothSizeSel = $('#exhBoothSize');
  const companyInp = $('#exhCompanyName');
  const contactInp = $('#exhContactName');
  const emailInp = $('#exhEmail');
  const mobileInp = $('#exhMobile');
  const msgEl = $('#exhFormMsg');

  // Auto-fill from query params or saved state
  if (paramEvent && REG_EVENT_CATALOG[paramEvent] && eventSel) {
    eventSel.value = paramEvent;
  } else if (savedReg?.event && REG_EVENT_CATALOG[savedReg.event] && eventSel) {
    eventSel.value = savedReg.event;
  }

  const paramSlot = params.get('slot');
  const paramView = params.get('view');

  const focusedSummary = $('#exhFocusedSummary');
  const exhSlotSel = $('#exhSlotSelect');
  const switcherBar = $('#exhSwitcherBar');
  if (paramSlot && exhSlotSel) {
    const matchOpt = Array.from(exhSlotSel.options).find((o) => o.value === paramSlot);
    if (matchOpt) exhSlotSel.value = paramSlot;
  }

  if (paramBooth && boothInp) {
    boothInp.value = paramBooth;
    $('#exhFlowStep2')?.classList.remove('is-active');
    $('#exhFlowStep2')?.classList.add('is-done');
    $('#exhFlowStep3')?.classList.add('is-done');
    $('#exhFlowStep4')?.classList.add('is-active');
    const banner = $('#exhContextBanner');
    if (banner) {
      banner.textContent = `Booth ${paramBooth} selected on Floor Plan — confirm your Booking Summary & Setup Slot below.`;
    }
    if (boothTypeSel) {
      if (paramBooth.startsWith('C')) boothTypeSel.value = 'Island';
      else if (paramBooth.startsWith('B')) boothTypeSel.value = 'Premium';
      else boothTypeSel.value = 'Standard';
    }
  } else if (savedReg?.boothCode && boothInp && paramEvent === savedReg.event) {
    boothInp.value = savedReg.boothCode;
  }

  // Focused Step 4 Summary View when returning from Floor Plan (&view=summary)
  if ((paramView === 'summary' || paramView === 'bookings') && focusedSummary) {
    focusedSummary.hidden = false;
    form.hidden = true;
    $('.reg-layout')?.classList.add('is-summary-mode');
    if (switcherBar) switcherBar.hidden = true;
    if ($('#exhHeroTitle')) {
      $('#exhHeroTitle').innerHTML = paramView === 'bookings'
        ? 'Your Exhibitor <span class="subtopic-orange">Booking Summary.</span>'
        : 'Confirm Your Stand <span class="subtopic-orange">Booking.</span>';
    }
    if ($('#exhHeroSub')) {
      $('#exhHeroSub').textContent = 'Review your selected exhibition, floor booth allocation, and move-in setup slot before locking into My Bookings.';
    }
  }

  $('#exhToggleEditBtn')?.addEventListener('click', () => {
    const showForm = form.hidden;
    form.hidden = !showForm;
    $('.reg-layout')?.classList.toggle('is-summary-mode', !showForm);
    if (switcherBar) switcherBar.hidden = !showForm;
    const toggleBtn = $('#exhToggleEditBtn');
    if (toggleBtn) toggleBtn.textContent = showForm ? 'Hide Company Details' : '← Edit Company Info';
  });

  if (savedReg) {
    if (companyInp && !companyInp.value) companyInp.value = savedReg.companyName || '';
    if (contactInp && !contactInp.value) contactInp.value = savedReg.contactName || '';
    if (emailInp && !emailInp.value) emailInp.value = savedReg.email || '';
    if (mobileInp && !mobileInp.value) mobileInp.value = savedReg.mobile || '';
  }

  // Pre-fill demo sample values cleanly so flow from Events -> Floor Plan -> Reserve works without blocking
  const activeEvMeta = REG_EVENT_CATALOG[eventSel?.value || 'industry-forward'] || REG_EVENT_CATALOG['industry-forward'];
  const fillSampleDefaults = () => {
    if (companyInp && !companyInp.value) companyInp.value = activeEvMeta.demoCompany || 'Verdant Harvest AgriTech Ltd.';
    if ($('#exhRegNumber') && !$('#exhRegNumber').value) $('#exhRegNumber').value = 'EXP-REG-2027-409';
    if ($('#exhIndustry') && !$('#exhIndustry').value) $('#exhIndustry').value = activeEvMeta.category;
    if ($('#exhAddress') && !$('#exhAddress').value) $('#exhAddress').value = '42 Meridian Trade Corridor, Guindy';
    if ($('#exhCountry') && !$('#exhCountry').value) $('#exhCountry').value = 'India';
    if ($('#exhState') && !$('#exhState').value) $('#exhState').value = 'Tamil Nadu';
    if ($('#exhCity') && !$('#exhCity').value) $('#exhCity').value = 'Chennai';
    if (contactInp && !contactInp.value) contactInp.value = paramName || savedUser?.name || 'Arjun Krishnan';
    if ($('#exhDesignation') && !$('#exhDesignation').value) $('#exhDesignation').value = 'Exhibition Lead';
    if (emailInp && !emailInp.value) emailInp.value = paramEmail || savedUser?.email || 'exhibitor@exposphere.example';
    if (mobileInp && !mobileInp.value) mobileInp.value = savedUser?.phone || '+91 98765 43210';
    if ($('#exhProducts') && !$('#exhProducts').value) $('#exhProducts').value = `${activeEvMeta.title} live solutions & interactive demo station`;
  };
  fillSampleDefaults();

  $('#exhClearDemoBtn')?.addEventListener('click', () => {
    const isCleared = !companyInp?.value;
    if (isCleared) {
      fillSampleDefaults();
      if ($('#exhClearDemoBtn')) $('#exhClearDemoBtn').textContent = 'Clear Demo Fields';
    } else {
      form.querySelectorAll('input:not([readonly]), textarea').forEach((el) => {
        if (el.id !== 'exhBoothCount') el.value = '';
      });
      if ($('#exhClearDemoBtn')) $('#exhClearDemoBtn').textContent = 'Fill Sample Data';
    }
    syncSummary();
  });

  const BOOTH_PRICES = { Standard: 2400, Premium: 4200, Island: 6800 };

  const syncSummary = (statusText) => {
    const slug = eventSel?.value || 'industry-forward';
    const meta = REG_EVENT_CATALOG[slug] || REG_EVENT_CATALOG['industry-forward'];
    if (dateInp) dateInp.value = meta.dates;
    if (catInp) catInp.value = meta.category;

    const bType = boothTypeSel?.value || 'Standard';
    const bQty = Math.max(1, Number(boothCountInp?.value || 1));
    const unitPrice = BOOTH_PRICES[bType] || 2400;
    const total = unitPrice * bQty;
    const bCode = boothInp?.value.trim();

    if ($('#exhHeroEvName')) $('#exhHeroEvName').textContent = meta.title;
    if ($('#exhHeroEvMeta')) $('#exhHeroEvMeta').textContent = `${meta.dates} · ${meta.category}`;
    if ($('#sumEvent')) $('#sumEvent').textContent = meta.title;
    if ($('#sumDates')) $('#sumDates').textContent = meta.dates;
    if ($('#sumCompany')) $('#sumCompany').textContent = companyInp?.value.trim() || meta.demoCompany || 'Pending entry';
    if ($('#sumBooth')) $('#sumBooth').textContent = bCode ? `Booth ${bCode}` : 'Select on Floor Plan';
    if ($('#sumType')) $('#sumType').textContent = `${bQty}x ${bType} (${boothSizeSel?.value || '9 sqm'})`;
    if ($('#sumAmount')) $('#sumAmount').textContent = `$${total.toLocaleString()}`;
    if ($('#sumStatus') && statusText) $('#sumStatus').textContent = statusText;
    if ($('#sumPickBoothBtn')) $('#sumPickBoothBtn').href = `floor-plan.html?event=${encodeURIComponent(slug)}&from=exhibitor#fp-interactive`;
    if ($('#sumEventBackBtn')) $('#sumEventBackBtn').href = `event-details.html?event=${encodeURIComponent(slug)}`;

    // Sync Center-Stage Step 4 Summary Card fields
    if ($('#fsEvent')) $('#fsEvent').textContent = meta.title;
    if ($('#fsDates')) $('#fsDates').textContent = `${meta.dates} · ${meta.category}`;
    if ($('#fsCompany')) $('#fsCompany').textContent = companyInp?.value.trim() || meta.demoCompany || 'Demo Exhibitor';
    if ($('#fsContact')) $('#fsContact').textContent = `${contactInp?.value.trim() || 'Representative'} · ${emailInp?.value.trim() || 'exhibitor@exposphere.example'}`;
    if ($('#fsBooth')) $('#fsBooth').textContent = bCode ? `Booth ${bCode}` : `${bQty}x ${bType} Stand`;
    if ($('#fsType')) $('#fsType').textContent = `${bQty}x ${bType} (${boothSizeSel?.value || '9 sqm'})`;
    if ($('#fsAmount')) $('#fsAmount').textContent = `$${total.toLocaleString()} · Status: ${statusText || 'Ready to Confirm'}`;
    if ($('#fsChangeBoothBtn')) $('#fsChangeBoothBtn').href = `floor-plan.html?event=${encodeURIComponent(slug)}&from=exhibitor#fp-interactive`;

    return { slug, meta, bType, bQty, total, bCode };
  };

  [eventSel, boothTypeSel, boothCountInp, boothSizeSel, boothInp, companyInp].forEach((el) => {
    el?.addEventListener('input', () => syncSummary());
    el?.addEventListener('change', () => syncSummary());
  });
  syncSummary(paramBooth ? 'Booth Selected' : 'Draft Registration');
  renderBookingsTarget($('#exhBookingsList'), 'Complete your registration and confirm a booth to view your reservation card here.');

  const validateAndPersist = () => {
    const summary = syncSummary();
    const company = companyInp?.value.trim() || summary.meta.demoCompany || 'ExpoSphere Demo Exhibitor';
    const contact = contactInp?.value.trim() || 'Authorized Representative';
    const email = emailInp?.value.trim() || 'exhibitor@exposphere.example';
    const mobile = mobileInp?.value.trim() || '+91 98765 43210';

    if (!email.includes('@')) {
      if (msgEl) {
        msgEl.textContent = 'Please enter a valid Email Address for confirmation.';
        msgEl.classList.add('show');
      }
      return null;
    }

    const payload = {
      companyName: company,
      contactName: contact,
      email,
      mobile,
      event: summary.slug,
      boothCode: summary.bCode,
      boothType: summary.bType,
      boothCount: summary.bQty,
      amount: `$${summary.total.toLocaleString()}`
    };
    try {
      localStorage.setItem('exposphere_exhibitor_reg', JSON.stringify(payload));
    } catch {
      // Ignore
    }
    return { payload, summary };
  };

  // Primary Submit: Save company info & forward to Floor Plan booth selector (if no booth yet), OR confirm directly
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const res = validateAndPersist();
    if (!res) return;

    if (!res.summary.bCode) {
      if (msgEl) {
        msgEl.textContent = `Registration saved for ${res.payload.companyName}! Opening Floor Plan to pick your booth...`;
        msgEl.classList.add('show');
      }
      setTimeout(() => {
        window.location.href = `floor-plan.html?event=${encodeURIComponent(res.summary.slug)}&from=exhibitor#fp-interactive`;
      }, 850);
    } else {
      $('#exhConfirmNowBtn')?.click();
    }
  });

  const confirmExhibitorBooking = () => {
    const res = validateAndPersist();
    if (!res) return;
    const ref = `EXH-${Math.floor(1000 + Math.random() * 9000)}`;
    const boothLabel = res.summary.bCode ? `Booth ${res.summary.bCode}` : `${res.summary.bQty}x ${res.summary.bType} Stand`;
    const slotLabel = exhSlotSel?.value || 'Morning Setup (08:00 AM - 12:00 PM)';

    saveBookingRecord({
      ref,
      title: `${res.payload.companyName} — ${boothLabel}`,
      subtitle: `${res.summary.meta.title} (${res.summary.meta.dates})`,
      slot: slotLabel,
      amount: res.payload.amount,
      status: 'Confirmed'
    });

    syncSummary('Confirmed');
    $('#exhFlowStep3')?.classList.add('is-done');
    $('#exhFlowStep4')?.classList.add('is-done');
    renderBookingsTarget($('#exhBookingsList'), 'Complete your registration and confirm a booth to view your reservation card here.');

    const confirmText = `Booking Confirmed (${ref})! ${res.payload.companyName} reserved ${boothLabel} for ${res.summary.meta.title} [${slotLabel}]. Added to My Bookings below.`;
    if (msgEl) {
      msgEl.textContent = confirmText;
      msgEl.classList.add('show');
    }
    if ($('#exhFinalMsg')) {
      $('#exhFinalMsg').textContent = confirmText;
      $('#exhFinalMsg').classList.add('show');
    }
    $('#exhMyBookings')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  $('#exhConfirmNowBtn')?.addEventListener('click', confirmExhibitorBooking);
  $('#exhFinalConfirmBtn')?.addEventListener('click', confirmExhibitorBooking);
}

// Visitor Registration Controller (#visitorRegForm)
if ($('#visitorRegForm')) {
  const form = $('#visitorRegForm');
  const params = new URLSearchParams(window.location.search);
  const pEvent = params.get('event');
  const pPass = params.get('pass');
  const pQty = params.get('qty');
  const pName = params.get('name');
  const pEmail = params.get('email');

  let savedUser = null;
  try {
    savedUser = JSON.parse(localStorage.getItem('exposphere_user') || 'null');
  } catch {
    savedUser = null;
  }

  const nameInp = $('#visFullName');
  const emailInp = $('#visEmail');
  const phoneInp = $('#visPhone');
  const compInp = $('#visCompany');
  const evSel = $('#visEventSelect');
  const passSel = $('#visPassType');
  const qtyInp = $('#visPassQty');
  const dateInp = $('#visVisitDate');
  const slotSel = $('#visArrivalSlot');
  const msgEl = $('#visFormMsg');
  const qrStage = $('#visConfirmedStage');
  const visLayout = $('#visLayoutGrid');
  const switcherBar = $('#visSwitcherBar');

  if (pEvent && REG_EVENT_CATALOG[pEvent] && evSel) evSel.value = pEvent;
  if (pPass && passSel && ['1-day-trade', '1-day-guided', 'vip-executive'].includes(pPass)) passSel.value = pPass;
  if (pQty && qtyInp) qtyInp.value = String(Math.max(1, Math.min(20, Number(pQty) || 1)));

  const fillVisDemoDefaults = () => {
    if (nameInp && !nameInp.value) nameInp.value = pName || savedUser?.name || 'Meera Subramanian';
    if (emailInp && !emailInp.value) emailInp.value = pEmail || savedUser?.email || 'visitor@exposphere.example';
    if (phoneInp && !phoneInp.value) phoneInp.value = savedUser?.phone || '+91 98765 11220';
    if (compInp && !compInp.value) compInp.value = 'Meridian Sourcing Group';
  };
  fillVisDemoDefaults();

  $('#visClearDemoBtn')?.addEventListener('click', () => {
    const empty = !nameInp?.value;
    if (empty) {
      fillVisDemoDefaults();
      if ($('#visClearDemoBtn')) $('#visClearDemoBtn').textContent = 'Clear Demo Fields';
    } else {
      [nameInp, emailInp, phoneInp, compInp].forEach((el) => {
        if (el) el.value = '';
      });
      if ($('#visClearDemoBtn')) $('#visClearDemoBtn').textContent = 'Fill Sample Data';
    }
  });

  const PASS_CATALOG = {
    '1-day-trade': { label: '1-Day Trade Pass', price: 0 },
    '1-day-guided': { label: '1-Day Ticket (+ Guided Tour)', price: 49 },
    'vip-executive': { label: '3-Day VIP Executive Pass', price: 149 }
  };

  const syncTierPills = (tierKey) => {
    $$('[data-vis-tier]').forEach((b) => b.classList.toggle('active', b.dataset.visTier === tierKey));
  };

  $$('[data-vis-tier]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (passSel) passSel.value = btn.dataset.visTier || '1-day-trade';
      syncVisitorSummary();
    });
  });

  const syncVisitorSummary = (statusText) => {
    const slug = evSel?.value || 'industry-forward';
    const ev = REG_EVENT_CATALOG[slug] || REG_EVENT_CATALOG['industry-forward'];
    const pKey = passSel?.value || '1-day-trade';
    const passInfo = PASS_CATALOG[pKey] || PASS_CATALOG['1-day-trade'];
    const qty = Math.max(1, Number(qtyInp?.value || 1));
    const total = passInfo.price * qty;
    const slotText = slotSel?.value || 'Morning Entry (09:30 AM - 12:30 PM)';

    syncTierPills(pKey);
    if (dateInp && (!dateInp.value || dateInp.dataset.auto === '1')) {
      dateInp.value = ev.defaultDate;
      dateInp.dataset.auto = '1';
    }
    if ($('#visHeroEvName')) $('#visHeroEvName').textContent = ev.title;
    if ($('#visHeroEvMeta')) $('#visHeroEvMeta').textContent = `${ev.dates} · ${ev.category}`;
    if ($('#visSumEvent')) $('#visSumEvent').textContent = ev.title;
    if ($('#visSumTier')) $('#visSumTier').textContent = passInfo.label;
    if ($('#visSumQty')) $('#visSumQty').textContent = `${qty} ${qty === 1 ? 'Pass' : 'Passes'}`;
    if ($('#visSumSlot')) $('#visSumSlot').textContent = slotText.split(' (')[0];
    if ($('#visSumTotal')) $('#visSumTotal').textContent = total === 0 ? '$0 (Complimentary)' : `$${total.toLocaleString()}`;
    if ($('#visSumStatus') && statusText) $('#visSumStatus').textContent = statusText;
    if ($('#visBackEventBtn')) $('#visBackEventBtn').href = `event-details.html?event=${encodeURIComponent(slug)}`;
    return { slug, ev, passInfo, qty, total, slotText };
  };

  [evSel, passSel, qtyInp, slotSel].forEach((el) => el?.addEventListener('change', () => syncVisitorSummary()));
  dateInp?.addEventListener('change', () => {
    if (dateInp) dateInp.dataset.auto = '0';
  });
  syncVisitorSummary('Ready to Book');
  renderBookingsTarget($('#visBookingsList'), 'Booked visitor passes appear here automatically with confirmation status.');

  $('#visBookAnotherBtn')?.addEventListener('click', () => {
    if (qrStage) qrStage.hidden = true;
    form.hidden = false;
    visLayout?.classList.remove('is-summary-mode');
    if (switcherBar) switcherBar.hidden = false;
    $('#visFlowStep2')?.classList.add('is-active');
    $('#visFlowStep2')?.classList.remove('is-done');
    $('#visFlowStep3')?.classList.remove('is-done');
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const sum = syncVisitorSummary('Confirmed Pass');
    const fullName = nameInp?.value.trim() || 'ExpoSphere Delegate';
    const email = emailInp?.value.trim() || 'visitor@exposphere.example';
    const org = compInp?.value.trim() || $('#visType')?.value || 'Trade Visitor';

    if (!email.includes('@')) {
      if (msgEl) {
        msgEl.textContent = 'Please enter a valid Email Address for pass delivery.';
        msgEl.classList.add('show');
      }
      return;
    }

    const ref = `VIS-${Math.floor(1000 + Math.random() * 9000)}`;
    const feeText = sum.total === 0 ? 'Complimentary ($0)' : `$${sum.total.toLocaleString()}`;

    saveBookingRecord({
      ref,
      title: `${sum.qty}x ${sum.passInfo.label}`,
      subtitle: `${sum.ev.title} (${sum.ev.dates}) · ${fullName}`,
      slot: sum.slotText,
      amount: feeText,
      status: 'Confirmed'
    });

    renderBookingsTarget($('#visBookingsList'), 'Booked visitor passes appear here automatically with confirmation status.');

    // Reveal Digital QR Pass Stage
    if ($('#visConfRef')) $('#visConfRef').textContent = ref;
    if ($('#visConfName')) $('#visConfName').textContent = fullName;
    if ($('#visConfOrg')) $('#visConfOrg').textContent = `${org} · ${email}`;
    if ($('#visConfEvent')) $('#visConfEvent').textContent = sum.ev.title;
    if ($('#visConfDates')) $('#visConfDates').textContent = `${sum.ev.dates} · ${sum.ev.category}`;
    if ($('#visConfTier')) $('#visConfTier').textContent = `${sum.qty}x ${sum.passInfo.label}`;
    if ($('#visConfSlot')) $('#visConfSlot').textContent = sum.slotText;
    if ($('#visConfFee')) $('#visConfFee').textContent = feeText;
    if ($('#visConfFloorLink')) $('#visConfFloorLink').href = `floor-plan.html?event=${encodeURIComponent(sum.slug)}`;

    if (qrStage) qrStage.hidden = false;
    form.hidden = true;
    visLayout?.classList.add('is-summary-mode');
    if (switcherBar) switcherBar.hidden = true;
    $('#visFlowStep2')?.classList.remove('is-active');
    $('#visFlowStep2')?.classList.add('is-done');
    $('#visFlowStep3')?.classList.add('is-done');
    $('#visConfirmedStage')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}

// ================================
// MY BOOKINGS DASHBOARD CONTROLLER (my-bookings.html)
// ================================
if ($('#mbBookingsGrid')) {
  const grid = $('#mbBookingsGrid');
  const qrModal = $('#mbQrModal');
  let activeTab = 'all';

  const readShortlist = () => {
    try {
      return JSON.parse(localStorage.getItem('exposphere_booth_bookings') || '[]');
    } catch {
      return [];
    }
  };

  const renderMyBookings = () => {
    const allBookings = readSavedBookings();
    const shortlist = readShortlist();
    const exhList = allBookings.filter((b) => String(b.ref || '').startsWith('EXH'));
    const visList = allBookings.filter((b) => String(b.ref || '').startsWith('VIS'));

    if ($('#mbTotalCount')) $('#mbTotalCount').textContent = String(allBookings.length);
    if ($('#mbExhibitorCount')) $('#mbExhibitorCount').textContent = String(exhList.length);
    if ($('#mbVisitorCount')) $('#mbVisitorCount').textContent = String(visList.length);
    if ($('#mbShortlistCount')) $('#mbShortlistCount').textContent = String(shortlist.length);

    const cards = [];
    allBookings.forEach((b, idx) => {
      const isExh = String(b.ref || '').startsWith('EXH');
      if (activeTab === 'exhibitor' && !isExh) return;
      if (activeTab === 'visitor' && isExh) return;
      if (activeTab === 'shortlist') return;

      cards.push(`
        <article class="mb-card">
          <div>
            <div class="mb-card-top">
              <span class="mb-type-pill ${isExh ? 'is-exh' : ''}">${isExh ? 'EXHIBITOR BOOTH' : 'VISITOR QR PASS'}</span>
              <span class="mb-status-pill">&#10003; ${b.status || 'Confirmed'}</span>
            </div>
            <h3 style="margin-top:12px">${b.title}</h3>
            <p class="mb-card-sub">${b.subtitle}</p>
          </div>
          <div class="mb-card-meta">
            <div><small>Reference</small><strong>${b.ref}</strong></div>
            <div><small>${isExh ? 'Setup Slot' : 'Entry Slot'}</small><strong>${(b.slot || 'Standard Slot').split(' (')[0]}</strong></div>
            <div><small>Amount</small><strong>${b.amount || '$0'}</strong></div>
          </div>
          <div class="mb-card-foot">
            ${
              isExh
                ? `<a class="btn" style="padding:9px 14px;font-size:12px" href="floor-plan.html#fp-interactive">View Floor Plan &rarr;</a>`
                : `<button type="button" class="btn mb-open-qr" data-qr-idx="${idx}" style="padding:9px 14px;font-size:12px">Show QR Pass</button>`
            }
            <button type="button" class="btn btn-outline-dark mb-remove-btn" data-rm-booking="${idx}" style="padding:9px 14px;font-size:12px">Remove</button>
          </div>
        </article>
      `);
    });

    if (activeTab === 'all' || activeTab === 'shortlist') {
      shortlist.forEach((boothId) => {
        cards.push(`
          <article class="mb-card">
            <div>
              <div class="mb-card-top">
                <span class="mb-type-pill is-short">FLOOR PLAN SHORTLIST</span>
                <span class="mb-status-pill" style="background:rgba(56,189,248,0.16);color:#38bdf8">Bookmarked</span>
              </div>
              <h3 style="margin-top:12px">Booth ${boothId}</h3>
              <p class="mb-card-sub">Bookmarked exhibition space from interactive Floor Plan</p>
            </div>
            <div class="mb-card-meta">
              <div><small>Booth ID</small><strong>${boothId}</strong></div>
              <div><small>Next Step</small><strong>Complete Summary</strong></div>
              <div><small>Status</small><strong>Hold</strong></div>
            </div>
            <div class="mb-card-foot">
              <a class="btn" style="padding:9px 14px;font-size:12px" href="exhibitor-registration.html?booth=${encodeURIComponent(boothId)}&view=summary#exhFocusedSummary">Complete Reservation &rarr;</a>
              <button type="button" class="btn btn-outline-dark mb-rm-shortlist" data-rm-booth="${boothId}" style="padding:9px 14px;font-size:12px">Unbookmark</button>
            </div>
          </article>
        `);
      });
    }

    if (!cards.length) {
      grid.innerHTML = `
        <div class="mb-empty-card">
          <span class="eyebrow">NO BOOKINGS SAVED YET</span>
          <h3>Your reservation dashboard is empty.</h3>
          <p>Register as an Exhibitor to reserve a Floor Plan booth, book a Visitor Pass, or load sample bookings to preview how My Bookings tracks your reservations.</p>
          <div style="display:flex;justify-content:center;gap:12px;flex-wrap:wrap">
            <a class="btn" href="exhibitor-registration.html">Book Exhibitor Booth &rarr;</a>
            <a class="btn btn-outline-dark" href="visitor-registration.html">Book Visitor Pass</a>
          </div>
        </div>`;
    } else {
      grid.innerHTML = cards.join('');
    }

    grid.querySelectorAll('[data-rm-booking]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const list = readSavedBookings();
        list.splice(Number(btn.dataset.rmBooking), 1);
        localStorage.setItem('exposphere_bookings', JSON.stringify(list));
        renderMyBookings();
      });
    });

    grid.querySelectorAll('[data-rm-booth]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = readShortlist().filter((id) => id !== btn.dataset.rmBooth);
        localStorage.setItem('exposphere_booth_bookings', JSON.stringify(next));
        renderMyBookings();
      });
    });

    grid.querySelectorAll('.mb-open-qr').forEach((btn) => {
      btn.addEventListener('click', () => {
        const b = readSavedBookings()[Number(btn.dataset.qrIdx)];
        if (!b || !qrModal) return;
        if ($('#mbQrTitle')) $('#mbQrTitle').textContent = b.title;
        if ($('#mbQrSub')) $('#mbQrSub').textContent = b.subtitle;
        if ($('#mbQrRef')) $('#mbQrRef').textContent = b.ref;
        if ($('#mbQrSlot')) $('#mbQrSlot').textContent = b.slot || 'Standard Entry Slot';
        qrModal.hidden = false;
      });
    });
  };

  $$('[data-mb-tab]').forEach((tab) => {
    tab.addEventListener('click', () => {
      activeTab = tab.dataset.mbTab || 'all';
      $$('[data-mb-tab]').forEach((t) => t.classList.toggle('active', t === tab));
      renderMyBookings();
    });
  });

  $('#mbSeedDemoBtn')?.addEventListener('click', () => {
    saveBookingRecord({
      ref: `VIS-${Math.floor(1000 + Math.random() * 9000)}`,
      title: '2x 1-Day Ticket (+ Guided Tour)',
      subtitle: 'FutureTech Showcase (09 – 11 April 2027) · Meera Subramanian',
      slot: 'Morning Entry (09:30 AM - 12:30 PM)',
      amount: '$98',
      status: 'Confirmed'
    });
    saveBookingRecord({
      ref: `EXH-${Math.floor(1000 + Math.random() * 9000)}`,
      title: 'Verdant Harvest AgriTech Ltd. — Booth A-04',
      subtitle: 'Global Harvest & AgriTech (19 – 21 August 2027)',
      slot: 'Morning Setup (08:00 AM - 12:00 PM)',
      amount: '$4,200',
      status: 'Confirmed'
    });
    renderMyBookings();
  });

  $('#mbClearAllBtn')?.addEventListener('click', () => {
    localStorage.removeItem('exposphere_bookings');
    localStorage.removeItem('exposphere_booth_bookings');
    renderMyBookings();
  });

  $('#mbQrClose')?.addEventListener('click', () => {
    if (qrModal) qrModal.hidden = true;
  });
  $('#mbQrBackdrop')?.addEventListener('click', () => {
    if (qrModal) qrModal.hidden = true;
  });

  renderMyBookings();
}

// ================================
// FAQ PAGE SEARCH & CATEGORY FILTER (faq.html)
// ================================
if ($('#faqAccordionList')) {
  let faqCat = 'all';
  let faqQuery = '';
  const items = $$('#faqAccordionList .ed-faq-item');
  const emptyMsg = $('#faqEmptyMsg');

  const syncFaqs = () => {
    let shown = 0;
    items.forEach((item) => {
      const catOk = faqCat === 'all' || item.dataset.faqGroup === faqCat;
      const text = item.textContent.toLowerCase();
      const qOk = !faqQuery || text.includes(faqQuery);
      const visible = catOk && qOk;
      item.hidden = !visible;
      if (visible) shown++;
    });
    if (emptyMsg) emptyMsg.hidden = shown > 0;
  };

  $$('[data-faq-cat]').forEach((tab) => {
    tab.addEventListener('click', () => {
      faqCat = tab.dataset.faqCat || 'all';
      $$('[data-faq-cat]').forEach((b) => b.classList.toggle('active', b === tab));
      syncFaqs();
    });
  });

  $('#faqSearchInput')?.addEventListener('input', (e) => {
    faqQuery = e.target.value.trim().toLowerCase();
    syncFaqs();
  });

  $$('#faqAccordionList [data-faq-btn]').forEach((btn) => {
    btn.addEventListener('click', () => {
      btn.closest('.ed-faq-item')?.classList.toggle('open');
    });
  });
}

// Dynamic copyright year
const year = $('#year');
if (year) year.textContent = new Date().getFullYear();

// ============================================================================
// FRAMER MOTION SITEWIDE CHOREOGRAPHY ENGINE (Every Page, Every Section)
// Powered by Motion (Framer Motion DOM ESM) with built-in Spring WAAPI fallback
// ============================================================================
(function initFramerMotionSitewide() {
  const prefersReduced =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReduced) {
    $$('.reveal').forEach((el) => el.classList.add('is-visible'));
    return;
  }

  document.documentElement.classList.add('fm-ready');

  // Physics-accurate damped spring WAAPI fallback when offline or over file://
  const buildSpringFallback = () => {
    const springCubic = 'cubic-bezier(0.22, 1, 0.36, 1)';
    const animate = (target, keyframes, options = {}) => {
      const els =
        typeof target === 'string'
          ? $$(target)
          : target instanceof Element
            ? [target]
            : [...(target || [])];
      const baseDelay = typeof options.delay === 'number' ? options.delay : 0;
      const durationMs = Math.round((options.duration || 0.62) * 1000);
      const easing = options.type === 'spring' ? springCubic : options.ease || springCubic;

      const anims = [];
      els.forEach((el, idx) => {
        if (!el || !el.animate) return;
        const delaySec =
          typeof options.delay === 'function' ? options.delay(idx, els.length) : baseDelay;
        const kf = {};
        if (keyframes.opacity !== undefined) kf.opacity = keyframes.opacity;
        if (keyframes.transform !== undefined) kf.transform = keyframes.transform;
        else if (keyframes.y !== undefined || keyframes.x !== undefined || keyframes.scale !== undefined) {
          const fromX = Array.isArray(keyframes.x) ? keyframes.x[0] : 0;
          const toX = Array.isArray(keyframes.x) ? keyframes.x[1] : keyframes.x ?? 0;
          const fromY = Array.isArray(keyframes.y) ? keyframes.y[0] : 0;
          const toY = Array.isArray(keyframes.y) ? keyframes.y[1] : keyframes.y ?? 0;
          const fromS = Array.isArray(keyframes.scale) ? keyframes.scale[0] : 1;
          const toS = Array.isArray(keyframes.scale) ? keyframes.scale[1] : keyframes.scale ?? 1;
          kf.transform = [
            `translate3d(${fromX}px, ${fromY}px, 0) scale(${fromS})`,
            `translate3d(${toX}px, ${toY}px, 0) scale(${toS})`
          ];
        }
        const a = el.animate(kf, {
          duration: durationMs,
          delay: Math.max(0, Math.round(delaySec * 1000)),
          easing,
          fill: 'forwards'
        });
        a.finished
          .then(() => {
            if (kf.opacity) el.style.opacity = String(Array.isArray(kf.opacity) ? kf.opacity.at(-1) : kf.opacity);
            if (kf.transform) {
              const lastT = Array.isArray(kf.transform) ? kf.transform.at(-1) : kf.transform;
              el.style.transform = /translate3d\(0px,\s*0px,\s*0px\)\s*scale\(1\)/.test(lastT) ? 'none' : lastT;
            }
            try { a.cancel(); } catch (_) {}
          })
          .catch(() => {});
        anims.push(a);
      });
      return {
        finished: Promise.all(anims.map((a) => a.finished.catch(() => {})))
      };
    };

    const stagger = (step = 0.05, opts = {}) => {
      const start = opts.startDelay || 0;
      return (i) => start + i * step;
    };

    const inView = (target, cb, opts = {}) => {
      const els =
        typeof target === 'string'
          ? $$(target)
          : target instanceof Element
            ? [target]
            : [...(target || [])];
      if (!('IntersectionObserver' in window)) {
        els.forEach((el) => cb(el));
        return () => {};
      }
      const threshold = typeof opts.amount === 'number' ? opts.amount : 0.04;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              cb(entry.target, entry);
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold, rootMargin: '0px 0px -30px 0px' }
      );
      els.forEach((el) => obs.observe(el));
      return () => obs.disconnect();
    };

    const scroll = (cb) => {
      let ticking = false;
      const onScroll = () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
          ticking = false;
          const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
          cb(Math.min(1, Math.max(0, window.scrollY / max)));
        });
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
      return () => window.removeEventListener('scroll', onScroll);
    };

    return { animate, inView, scroll, stagger, isFallback: true };
  };

  // Synchronous pre-hide for below-the-fold sections & items so scrolling never flashes unstyled states
  const HERO_SEL = '.home-orbital-hero, .hero-ref, .ed-hero, .page-hero, .gl-pano-hero, .auth-split';
  const ITEM_SEL = [
    '.section-head', '.panoramic-head', '.fp-center-head', '.ab-impact-head',
    '.ev-flagship-editorial', '.ev-ticket-shell', '.reg-focused-summary', '.reg-switcher',
    '.reg-multi-form', '.reg-summary-card', '.pp-toc', '.pp-card', '.fp-flow-banner',
    '.fp-board', '.fp-inspector', '.fp-wayfind-map', '.fp-brand-preview', '.form-panel',
    '.ct-support-card', '.ct-addr-card', '.ct-map-frame', '.ct-plan-shell', '.ct-polaroid-box',
    '.ab-story-interactive', '.ab-plan-inner', '.ev-cal-box', '.cal-spot-card',
    '.sp-why-visual', '.sp-excl-stage', '.sp-consult-card', '.gl-sector-stage',
    '.gl-zig-row', '.gl-share-copy', '.cta', '.mb-toolbar',
    '.quad-card', '.mini-expo-card', '.event-card', '.industry-panel', '.expertise-row',
    '.steps-promo-card', '.step-pill-item', '.steps-right-showcase', '.tier-card', '.gallery-tile',
    '.ab-halo-circle', '.ab-mv-card', '.ab-diff-row', '.ab-impact-card', '.hub-card', '.why-node',
    '.ab-member-card', '.ab-ref-vcard', '.ab-polaroid', '.ab-journal-card',
    '.ev-industry-chip', '.ev-discover-card', '.ev-pin-node', '.ev-why-item',
    '.ev-stub-card', '.ev-phys-ticket', '.ev-cta-tile',
    '.ed-purpose-box', '.ed-dossier-card', '.ed-ov-box', '.ed-zone-item',
    '.ed-sched-item', '.ed-partner-card', '.ed-faq-item', '.ed-cta-box',
    '.fp-finder-card', '.fp-status-card', '.fp-type-card', '.fp-hall-card',
    '.fp-amenity-card', '.fp-timeline-step', '.fp-brand-option',
    '.sp-why-pillar', '.sp-tier', '.sp-excl-item', '.sp-logo-tile',
    '.gl-pano-card', '.gl-portrait-card', '.gl-video-card', '.gl-sector-btn', '.gl-voice-card',
    '.ct-info-block', '.ct-team-row', '.vis-tier-card', '.mb-kpi', '.mb-card',
    '.footer-grid > *'
  ].join(', ');

  // Skip elements whose transform/opacity are driven by continuous CSS keyframes or JS zoom/drag
  const isProtectedMotion = (el) =>
    el.closest('.gl-film-track, .ab-marquee-track, .fp-canvas, .home-building-layer, .ab-montage-layer, .ab-orbit-stage, .home-sphere-stage') ||
    el.classList.contains('collage-side-left') ||
    el.classList.contains('collage-side-right') ||
    el.classList.contains('collage-center-circle');

  const sections = $$('main > section, body > section, footer.footer');
  const vh = window.innerHeight || 800;

  // Immediate 0ms one-by-one Hero Choreography Engine (runs synchronously on load, never waits on network)
  const springFallback = buildSpringFallback();
  const hero = $(HERO_SEL);
  if (hero) {
    hero.classList.add('is-visible');

    // Ordered one-by-one sequence from top-left reading flow -> buttons -> cards/panels
    const heroSequenceSelectors = [
      '.home-hero-pill, .hero-ref-eyebrow, .gl-pano-kicker, .breadcrumbs, .eyebrow, .auth-gold-kicker, .reg-flow-steps, .auth-visual-top, .auth-panel-top',
      '.home-hero-copy > h1, .hero-ref-copy > h1, .gl-pano-title, .ed-hero h1, .page-hero h1, .auth-visual-copy > h2, .auth-header h1',
      '.home-hero-copy > p, .hero-ref-copy > p, .gl-pano-sub, .ed-hero p, .page-hero p, .auth-visual-copy > p, .auth-header p',
      '.faq-search-bar, .hero-ref-actions > *, .gl-pano-actions > *, .cta-actions > *, .reg-hero-cta > *',
      '.home-feat-item, .sp-stat-pill, .ed-hero-stat, .hero-spotlight-card, .hero-pillar, .hero-learn-bar, .trio-card, .ed-poster-card, .mb-kpi, .gl-pano-slice, .auth-role-tabs, .auth-field, .auth-meta-row, .auth-panel .btn, .auth-divider, .auth-oauth-btn, .auth-footer'
    ];

    const seen = new Set();
    const heroQueue = [];
    heroSequenceSelectors.forEach((sel) => {
      $$(sel, hero).forEach((el) => {
        if (!el || el.hidden || seen.has(el)) return;
        seen.add(el);
        heroQueue.push(el);
      });
    });

    // Synchronously prepare initial state before compositor paint so every item animates visibly one-by-one
    heroQueue.forEach((el) => {
      el.dataset.fmHeroItem = '1';
      el.style.transition = 'none';
      el.style.opacity = '0';
      if (el.classList.contains('gl-pano-slice')) {
        const idx = [...el.parentElement.children].indexOf(el);
        const rot = idx === 0 ? 'rotateY(7deg)' : idx === 3 ? 'rotateY(-7deg)' : 'rotateY(0deg)';
        el.style.transform = `perspective(1100px) ${rot} translate3d(0, 38px, 0) scale(0.92)`;
      } else {
        el.style.transform = 'translate3d(0, 26px, 0) scale(0.965)';
      }
    });

    // Launch crisp sequential spring reveal on the very next animation frame
    requestAnimationFrame(() => {
      let textOrder = 0;
      let cardOrder = 0;
      const nonCardCount = heroQueue.filter(
        (item) => !item.matches('.gl-pano-slice, .home-feat-item, .sp-stat-pill, .ed-hero-stat, .hero-spotlight-card, .hero-pillar, .trio-card, .ed-poster-card, .mb-kpi')
      ).length;
      const cardBaseDelay = Math.min(0.48, Math.max(0.28, nonCardCount * 0.095));

      heroQueue.forEach((el) => {
        const isCard = el.matches('.gl-pano-slice, .home-feat-item, .sp-stat-pill, .ed-hero-stat, .hero-spotlight-card, .hero-pillar, .trio-card, .ed-poster-card, .mb-kpi');
        const delaySec = isCard
          ? cardBaseDelay + cardOrder++ * 0.105
          : textOrder++ * 0.105;
        const clampedDelay = Math.min(delaySec, 1.15);

        let endTransform = 'translate3d(0px, 0px, 0px) scale(1)';
        const startTransform = el.style.transform || 'translate3d(0px, 26px, 0px) scale(0.965)';
        if (el.classList.contains('gl-pano-slice')) {
          const sliceIdx = [...el.parentElement.children].indexOf(el);
          const rot = sliceIdx === 0 ? 'rotateY(7deg)' : sliceIdx === 3 ? 'rotateY(-7deg)' : 'rotateY(0deg)';
          endTransform = `perspective(1100px) ${rot} translate3d(0px, 0px, 0px) scale(1)`;
        }

        const ctrl = springFallback.animate(
          el,
          { opacity: [0, 1], transform: [startTransform, endTransform] },
          { type: 'spring', duration: 0.68, delay: clampedDelay }
        );
        ctrl.finished.then(() => {
          el.style.transition = '';
          el.style.opacity = '';
          el.style.transform = '';
          delete el.dataset.fmHeroItem;
        }).catch(() => {});
      });
    });

    // Hero failsafe in case tab was backgrounded
    setTimeout(() => {
      heroQueue.forEach((el) => {
        if (el.dataset.fmHeroItem) {
          el.style.transition = '';
          el.style.opacity = '';
          el.style.transform = '';
          delete el.dataset.fmHeroItem;
        }
      });
    }, 1800);
  }

  // Arm non-hero below-the-fold sections cleanly right away
  sections.forEach((sec) => {
    if (sec.matches(HERO_SEL)) return;
    const rect = sec.getBoundingClientRect();
    const isBelowFold = rect.top > vh * 0.94;
    if (isBelowFold && !sec.classList.contains('is-visible')) {
      sec.style.opacity = '0';
      sec.style.transform = 'translate3d(0, 26px, 0)';
      sec.dataset.fmPending = '1';
      $$(ITEM_SEL, sec).forEach((item) => {
        if (item.hidden || isProtectedMotion(item)) return;
        item.style.transition = 'none';
        item.style.opacity = '0';
        item.style.transform = 'translate3d(0, 20px, 0) scale(0.98)';
        item.dataset.fmItem = '1';
      });
    }
  });

  // Inject Framer Motion top scroll progress bar
  let progressBar = $('.fm-scroll-progress');
  if (!progressBar) {
    progressBar = document.createElement('div');
    progressBar.className = 'fm-scroll-progress';
    progressBar.setAttribute('aria-hidden', 'true');
    document.body.prepend(progressBar);
  }

  const runMotion = (Motion) => {
    const { animate, inView, scroll, stagger } = Motion;
    const springOpts = { type: 'spring', stiffness: 215, damping: 24, mass: 0.9 };

    // 1. Scroll progress bar synced via Motion scroll()
    scroll((info) => {
      const p = typeof info === 'number' ? info : (info?.y?.progress ?? 0);
      progressBar.style.transform = `scaleX(${Math.min(1, Math.max(0, p))})`;
    });

    // Helper: clean animation restoring hover transitions afterward
    const springIn = (els, fromTransform, delayVal, extraOpts = {}) => {
      const list = [...(els || [])].filter((el) => el && !el.hidden && !isProtectedMotion(el));
      if (!list.length) return;
      const { opacity: customOpacity, ...animOpts } = extraOpts;
      list.forEach((el) => {
        el.style.transition = 'none';
      });
      const ctrl = animate(
        list,
        {
          opacity: customOpacity || [0, 1],
          transform: [fromTransform, 'translate3d(0px, 0px, 0px) scale(1)']
        },
        {
          ...springOpts,
          duration: 0.65,
          delay: delayVal,
          ...animOpts
        }
      );
      if (ctrl && ctrl.finished) {
        ctrl.finished.then(() => {
          list.forEach((el) => {
            el.style.transition = '';
            el.style.opacity = '';
            el.style.transform = '';
            delete el.dataset.fmItem;
          });
        }).catch(() => {});
      } else {
        setTimeout(() => {
          list.forEach((el) => {
            el.style.transition = '';
            el.style.opacity = '';
            el.style.transform = '';
            delete el.dataset.fmItem;
          });
        }, 900);
      }
    };

    // 2. Hero Scroll Parallax Backdrop (Entrance already ran synchronously one-by-one at t=0ms)
    if (hero) {
      const heroBackdrop = $('.hero-top-bg, .ed-hero-bg, .home-hero-cosmos', hero);
      if (heroBackdrop) {
        scroll((info) => {
          const p = typeof info === 'number' ? info : (info?.y?.progress ?? 0);
          const shift = Math.min(48, Math.round(p * 140));
          heroBackdrop.style.transform = `translate3d(0, ${shift}px, 0)`;
        });
      }
    }

    // 3. Every Content Section & Footer Viewport Choreography
    const triggerSection = (sec) => {
      if (sec.dataset.fmDone) return;
      sec.dataset.fmDone = '1';
      delete sec.dataset.fmPending;
      sec.classList.add('is-visible');

      sec.style.transition = 'none';
      const secCtrl = animate(
        sec,
        {
          opacity: [parseFloat(getComputedStyle(sec).opacity) < 0.9 ? 0 : 1, 1],
          transform: [
            sec.style.transform && sec.style.transform !== 'none'
              ? sec.style.transform
              : 'translate3d(0px, 22px, 0px)',
            'translate3d(0px, 0px, 0px)'
          ]
        },
        { ...springOpts, duration: 0.58 }
      );
      const clearSec = () => {
        sec.style.transition = '';
        sec.style.opacity = '';
        sec.style.transform = '';
      };
      if (secCtrl?.finished) secCtrl.finished.then(clearSec).catch(clearSec);
      else setTimeout(clearSec, 700);

      const items = $$(ITEM_SEL, sec).filter((el) => !el.hidden && !isProtectedMotion(el));
      if (items.length) {
        springIn(
          items.slice(0, 28),
          'translate3d(0px, 22px, 0px) scale(0.975)',
          stagger(0.045, { startDelay: 0.04 })
        );
        // Any remaining items beyond 28 reveal cleanly without huge delays
        if (items.length > 28) {
          springIn(items.slice(28), 'translate3d(0px, 16px, 0px) scale(0.985)', 0.18);
        }
      }
    };

    sections.forEach((sec) => {
      if (sec.matches(HERO_SEL)) return;
      const rect = sec.getBoundingClientRect();
      if (rect.top <= vh * 0.94) {
        triggerSection(sec);
      } else {
        inView(sec, () => triggerSection(sec), { amount: 0.04 });
      }
    });

    // Safety net: ensure hash-jumps or rapid scrolls never leave a visible section unrevealed
    let safetyTimer = null;
    const sweepVisibleSections = () => {
      const viewH = window.innerHeight || 800;
      sections.forEach((sec) => {
        if (sec.dataset.fmDone) return;
        const r = sec.getBoundingClientRect();
        if (r.top < viewH * 0.98) {
          triggerSection(sec);
        }
      });
    };
    window.addEventListener('scroll', () => {
      clearTimeout(safetyTimer);
      safetyTimer = setTimeout(sweepVisibleSections, 120);
    }, { passive: true });
    setTimeout(sweepVisibleSections, 900);

    // 4. Tactile Spring Hover & Tap Micro-Interactions on Buttons & Filter Chips
    const interactiveEls = $$(
      '.btn, .btn-pill-coral, .btn-pill-glass, .filter-btn, .ev-cat-btn, .tab-btn, .fp-hall-tab, .gl-sector-btn'
    );
    interactiveEls.forEach((btn) => {
      btn.addEventListener('pointerenter', () => {
        animate(btn, { transform: 'translate3d(0px, -2px, 0px) scale(1.02)' }, { type: 'spring', stiffness: 420, damping: 24, duration: 0.28 });
      });
      btn.addEventListener('pointerleave', () => {
        animate(btn, { transform: 'translate3d(0px, 0px, 0px) scale(1)' }, { type: 'spring', stiffness: 360, damping: 24, duration: 0.28 });
      });
      btn.addEventListener('pointerdown', () => {
        animate(btn, { transform: 'translate3d(0px, 0px, 0px) scale(0.96)' }, { type: 'spring', stiffness: 520, damping: 28, duration: 0.16 });
      });
      btn.addEventListener('pointerup', () => {
        animate(btn, { transform: 'translate3d(0px, -2px, 0px) scale(1.02)' }, { type: 'spring', stiffness: 450, damping: 22, duration: 0.24 });
      });
    });

    // 5. Filter & Tab Switch Spring Pop
    document.addEventListener('click', (e) => {
      const trigger = e.target.closest('[data-filter], [data-mb-tab], [data-faq-cat], [data-tab]');
      if (!trigger) return;
      const scope = trigger.closest('section') || document;
      requestAnimationFrame(() => {
        const shown = $$(
          '.event-card:not([hidden]), .mb-card, .ed-faq-item:not([hidden]), .gl-pano-card, .ev-discover-card:not([hidden])',
          scope
        ).slice(0, 12);
        if (shown.length) {
          animate(
            shown,
            { opacity: [0.55, 1], transform: ['translate3d(0px, 12px, 0px) scale(0.975)', 'translate3d(0px, 0px, 0px) scale(1)'] },
            { ...springOpts, duration: 0.42, delay: stagger(0.03) }
          );
        }
      });
    });
  };

  // Load real Framer Motion DOM engine (motion@12 ESM) with fast fallback guarantee
  const loadMotionWithFallback = async () => {
    const canFetchESM = location.protocol === 'http:' || location.protocol === 'https:';
    if (!canFetchESM) return springFallback;
    try {
      const motionPromise = import('https://cdn.jsdelivr.net/npm/motion@12/+esm');
      const timeoutPromise = new Promise((_, reject) =>
        setTimeout(() => reject(new Error('Motion CDN timeout')), 450)
      );
      const fm = await Promise.race([motionPromise, timeoutPromise]);
      if (fm && typeof fm.animate === 'function' && typeof fm.inView === 'function') {
        return fm;
      }
    } catch (_) {
      // Offline or blocked CDN: seamlessly use calibrated spring fallback
    }
    return springFallback;
  };

  loadMotionWithFallback().then(runMotion);
})();
