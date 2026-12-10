(() => {
  const HALL_DATA = {
    A: {
      name: 'Hall A',
      sector: 'HALL A · MANUFACTURING & ROBOTICS',
      subtitle: 'Hall A · Demo exhibition space',
      north: [
        { id: 'A-01', type: 'Corner', size: '6m × 4m (24 sqm)', price: '$4,200', status: 'available', infra: '2-side open corner near Main Entrance, 32A power & fascia signage.' },
        { id: 'A-02', type: 'Standard', size: '3m × 3m (9 sqm)', price: '$1,850', status: 'available', infra: 'Modular shell walls, 15A socket, 2 spotlights & reception desk.' },
        { id: 'A-03', type: 'Standard', size: '3m × 3m (9 sqm)', price: '$1,850', status: 'booked', brand: 'Helios Drives', infra: 'Confirmed inline machinery shell stand.' },
        { id: 'A-04', type: 'Corner', size: '6m × 4m (24 sqm)', price: '$4,200', status: 'available', infra: 'Corner intersection on Main Entrance & Central Walkway corridor.' },
        { id: 'A-05', type: 'Premium', size: '6m × 3m (18 sqm)', price: '$3,200', status: 'reserved', brand: 'Pending: Apex CNC', infra: 'Held pending contract execution (72h window).' },
        { id: 'A-06', type: 'Corner', size: '6m × 4m (24 sqm)', price: '$4,200', status: 'available', infra: 'Prime corner position facing Information Desk atrium.' }
      ],
      south: [
        { id: 'A-07', type: 'Island', size: '8m × 6m (48 sqm)', price: '$7,900', status: 'booked', brand: 'KronoBotics GmbH', infra: '4-side open live robotics arena with overhead truss.' },
        { id: 'A-08', type: 'Premium', size: '6m × 3m (18 sqm)', price: '$3,200', status: 'available', infra: 'Turnkey wide inline booth adjacent to Food Court corridor.' },
        { id: 'A-09', type: 'Standard', size: '3m × 3m (9 sqm)', price: '$1,850', status: 'available', infra: 'Standard shell build with graphic header & visitor Wi-Fi.' },
        { id: 'A-10', type: 'Corner', size: '6m × 4m (24 sqm)', price: '$4,200', status: 'available', infra: 'Walkway-facing corner booth with 32A machinery drop.' },
        { id: 'A-11', type: 'Custom', size: '10m × 8m (80 sqm)', price: '$14,500', status: 'reserved', brand: 'Pending: VeloChain', infra: 'Double-deck bare floor footprint near South Freight Dock.' },
        { id: 'A-12', type: 'Island', size: '8m × 6m (48 sqm)', price: '$7,900', status: 'available', infra: 'Open 4-side peninsula space ideal for machinery demos.' }
      ]
    },
    B: {
      name: 'Hall B',
      sector: 'HALL B · ENTERPRISE AI & CLOUD',
      subtitle: 'Hall B · Digital Atrium demo space',
      north: [
        { id: 'B-01', type: 'Corner', size: '6m × 4m (24 sqm)', price: '$4,400', status: 'available', infra: 'Glass atrium corner directly opposite QR Badge Check-In.' },
        { id: 'B-02', type: 'Premium', size: '6m × 3m (18 sqm)', price: '$3,350', status: 'booked', brand: 'Synapse Cloud', infra: 'High-bandwidth fiber drop & LED screen mount.' },
        { id: 'B-03', type: 'Standard', size: '3m × 3m (9 sqm)', price: '$1,950', status: 'available', infra: 'Startup showcase pod with 55" display mount & counter.' },
        { id: 'B-04', type: 'Corner', size: '6m × 4m (24 sqm)', price: '$4,400', status: 'available', infra: 'Dual-aisle visibility next to AI Sandbox Stage.' },
        { id: 'B-05', type: 'Standard', size: '3m × 3m (9 sqm)', price: '$1,950', status: 'reserved', brand: 'Pending: PulseData', infra: '72h contract hold for enterprise analytics demo.' },
        { id: 'B-06', type: 'Premium', size: '6m × 3m (18 sqm)', price: '$3,350', status: 'available', infra: 'Wide inline booth with semi-private CIO meeting nook.' }
      ],
      south: [
        { id: 'B-07', type: 'Island', size: '8m × 6m (48 sqm)', price: '$8,200', status: 'available', infra: '4-side flagship AI deployment island with truss power.' },
        { id: 'B-08', type: 'Standard', size: '3m × 3m (9 sqm)', price: '$1,950', status: 'booked', brand: 'CipherCore', infra: 'Confirmed cybersecurity demonstration booth.' },
        { id: 'B-09', type: 'Corner', size: '6m × 4m (24 sqm)', price: '$4,400', status: 'available', infra: 'Walkway corner steps from Executive Buyer Lounge.' },
        { id: 'B-10', type: 'Premium', size: '6m × 3m (18 sqm)', price: '$3,350', status: 'reserved', brand: 'Pending: Veridian AI', infra: 'Reserved for cloud hardware demonstration rack.' },
        { id: 'B-11', type: 'Standard', size: '3m × 3m (9 sqm)', price: '$1,950', status: 'available', infra: 'Turnkey shell stand with custom backlit fascia.' },
        { id: 'B-12', type: 'Custom', size: '10m × 8m (80 sqm)', price: '$14,800', status: 'available', infra: 'Custom national tech pavilion or double-deck footprint.' }
      ]
    },
    C: {
      name: 'Hall C',
      sector: 'HALL C · MOBILITY & GREEN BUILD',
      subtitle: 'Hall C · East Wing showcase space',
      north: [
        { id: 'C-01', type: 'Corner', size: '6m × 4m (24 sqm)', price: '$4,100', status: 'booked', brand: 'VoltDrive Motors', infra: 'Primary EV chassis corner at East Entrance.' },
        { id: 'C-02', type: 'Standard', size: '3m × 3m (9 sqm)', price: '$1,800', status: 'available', infra: 'Modular inline stand for battery & charging components.' },
        { id: 'C-03', type: 'Premium', size: '6m × 3m (18 sqm)', price: '$3,100', status: 'available', infra: 'Wide structural material showcase with floor reinforcement.' },
        { id: 'C-04', type: 'Corner', size: '6m × 4m (24 sqm)', price: '$4,100', status: 'reserved', brand: 'Pending: EcoCrete', infra: 'Temporary architectural allocation hold.' },
        { id: 'C-05', type: 'Standard', size: '3m × 3m (9 sqm)', price: '$1,800', status: 'available', infra: 'Standard booth adjacent to Urban Planning Theatre.' },
        { id: 'C-06', type: 'Premium', size: '6m × 3m (18 sqm)', price: '$3,100', status: 'available', infra: 'Turnkey corner-adjacent booth near Food Court.' }
      ],
      south: [
        { id: 'C-07', type: 'Custom', size: '10m × 8m (80 sqm)', price: '$14,200', status: 'booked', brand: 'ArchForm Studio', infra: 'Full-scale sustainable pavilion with drive-in access.' },
        { id: 'C-08', type: 'Island', size: '8m × 6m (48 sqm)', price: '$7,800', status: 'available', infra: 'Open 4-side island suitable for two concept vehicles.' },
        { id: 'C-09', type: 'Standard', size: '3m × 3m (9 sqm)', price: '$1,800', status: 'reserved', brand: 'Pending: GridCharge', infra: 'Reserved for ultra-fast DC charger showcase.' },
        { id: 'C-10', type: 'Corner', size: '6m × 4m (24 sqm)', price: '$4,100', status: 'available', infra: 'Corner booth overlooking East Test Track.' },
        { id: 'C-11', type: 'Premium', size: '6m × 3m (18 sqm)', price: '$3,100', status: 'available', infra: 'Heavy floor load support & 32A power hookup.' },
        { id: 'C-12', type: 'Standard', size: '3m × 3m (9 sqm)', price: '$1,800', status: 'available', infra: 'Standard exhibitor stand near East Emergency Exit.' }
      ]
    }
  };

  let activeHall = 'A';
  let activeFilter = 'all';
  let activeTypeFilter = null;
  let searchQuery = '';
  let zoomLevel = 1;
  let activeInspectId = 'A-04';
  const shortlistedIds = new Set(['A-04']);

  const EVENT_LABELS = {
    'industry-forward': 'Industry Forward Expo · Singapore',
    'futuretech-showcase': 'FutureTech Showcase · Dubai',
    'global-mobility': 'Global Mobility Forum · Tokyo',
    'medtech-wellness': 'MedTech & Healthcare · London',
    'global-agritech': 'Global Harvest & AgriTech · Amsterdam',
    'urban-build': 'Built Environment Expo · Frankfurt'
  };

  const fpParams = new URLSearchParams(window.location.search);
  let activeEventSlug = fpParams.get('event') || 'industry-forward';
  if (!EVENT_LABELS[activeEventSlug]) activeEventSlug = 'industry-forward';
  const isExhibitorFlow = fpParams.get('from') === 'exhibitor';
  const eventSelect = document.getElementById('fpEventSelect');
  if (eventSelect) eventSelect.value = activeEventSlug;

  const slotSelect = document.getElementById('fpSlotSelect');
  const flowNotice = document.getElementById('fpFlowNotice');
  if (flowNotice && isExhibitorFlow) {
    flowNotice.hidden = false;
    flowNotice.innerHTML = `<strong>STEP 3 OF 4 &middot; SELECT BOOTH &amp; SETUP SLOT:</strong> Choosing space for <b>${EVENT_LABELS[activeEventSlug]}</b>. Click any open green booth below, pick your setup slot, then press <em>Continue to Summary</em>.`;
  }

  const syncEventLinks = () => {
    const labelEl = document.getElementById('fpHeroEventLabel');
    if (labelEl) labelEl.textContent = EVENT_LABELS[activeEventSlug];
    const heroBook = document.getElementById('fpHeroBookBtn');
    if (heroBook) {
      heroBook.href = `exhibitor-registration.html?event=${encodeURIComponent(activeEventSlug)}&booth=${encodeURIComponent(activeInspectId)}`;
    }
    const ctaReg = document.getElementById('fpCtaRegBtn');
    if (ctaReg) {
      ctaReg.href = `exhibitor-registration.html?event=${encodeURIComponent(activeEventSlug)}&booth=${encodeURIComponent(activeInspectId)}`;
    }
    document.querySelectorAll('[data-select-event]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.selectEvent === activeEventSlug);
    });
  };

  const northGrid = document.getElementById('fpNorthGrid');
  const southGrid = document.getElementById('fpSouthGrid');
  if (!northGrid || !southGrid) return;

  const findBooth = (id) => {
    for (const h of Object.keys(HALL_DATA)) {
      const found = [...HALL_DATA[h].north, ...HALL_DATA[h].south].find((b) => b.id === id);
      if (found) return { booth: found, hall: h };
    }
    return null;
  };

  const getAllBooths = () =>
    Object.values(HALL_DATA).flatMap((h) => [...h.north, ...h.south]);

  const updateCounts = () => {
    const all = getAllBooths();
    const open = all.filter((b) => b.status === 'available');
    const reserved = all.filter((b) => b.status === 'reserved');
    const booked = all.filter((b) => b.status === 'booked');
    const corners = open.filter((b) => b.type === 'Corner');

    const set = (id, txt) => {
      const el = document.getElementById(id);
      if (el) el.textContent = txt;
    };

    set('fpHeroAvailCount', `${open.length} Open`);
    set('fpOverviewAvail', `${open.length} Open Spaces`);
    set('fpCountAvailable', `${open.length} Booths`);
    set('fpCountCorner', `${corners.length} Booths`);
    set('fpCountReserved', `${reserved.length} Booths`);
    set('fpCountBooked', `${booked.length} Booths`);

    ['A', 'B', 'C'].forEach((h) => {
      const hOpen = [...HALL_DATA[h].north, ...HALL_DATA[h].south].filter((b) => b.status === 'available').length;
      set(`fpHall${h}Avail`, `${hOpen} Booths Available`);
      const quickEl = document.querySelector(`[data-jump-hall="${h}"] b`);
      if (quickEl) quickEl.textContent = `${hOpen} Open →`;
    });
  };

  const renderInspector = () => {
    const match = findBooth(activeInspectId) || { booth: HALL_DATA.A.north[3], hall: 'A' };
    const { booth, hall } = match;
    const isSelected = shortlistedIds.has(booth.id);

    document.getElementById('fpInspTitle').textContent = `Selected booth: ${booth.id}`;
    document.getElementById('fpInspSub').textContent = HALL_DATA[hall].subtitle;

    const badge = document.getElementById('fpInspBadge');
    const availText = document.getElementById('fpInspAvailText');
    let label = 'Available';
    let cls = 'is-available';

    if (booth.status === 'booked') {
      label = 'Booked';
      cls = 'is-booked';
    } else if (booth.status === 'reserved') {
      label = 'Reserved';
      cls = 'is-reserved';
    } else if (isSelected) {
      label = 'Selected';
      cls = 'is-selected';
    } else if (booth.type === 'Corner') {
      label = 'Available · Corner';
      cls = 'is-corner';
    }

    badge.className = `fp-status-pill ${cls}`;
    badge.textContent = label;
    availText.textContent = booth.status === 'available' ? (isSelected ? 'Selected for Enquiry' : 'Available') : `${label}${booth.brand ? ` (${booth.brand})` : ''}`;
    document.getElementById('fpInspType').textContent = `${booth.type} Booth`;
    document.getElementById('fpInspSize').textContent = booth.size;
    document.getElementById('fpInspPrice').textContent = booth.price;
    document.getElementById('fpInspInfra').textContent = booth.infra;

    const slotVal = slotSelect ? slotSelect.value : 'Morning Setup (08:00 AM - 12:00 PM)';
    const resBtn = document.getElementById('fpReserveBtn');
    if (booth.status === 'available') {
      resBtn.textContent = isExhibitorFlow
        ? `Confirm Booth ${booth.id} & View Summary →`
        : `Reserve Booth ${booth.id} →`;
      resBtn.href = `exhibitor-registration.html?event=${encodeURIComponent(activeEventSlug)}&booth=${encodeURIComponent(booth.id)}&slot=${encodeURIComponent(slotVal)}&view=summary#exhFocusedSummary`;
      resBtn.style.pointerEvents = '';
      resBtn.style.opacity = '1';
    } else {
      resBtn.textContent = `${booth.id} Unavailable (${label})`;
      resBtn.href = '#fp-interactive';
      resBtn.style.opacity = '0.68';
    }
    syncEventLinks();

    const chipsEl = document.getElementById('fpShortlistChips');
    document.getElementById('fpShortlistCount').textContent = String(shortlistedIds.size);
    if (shortlistedIds.size === 0) {
      chipsEl.innerHTML = '<span style="font-size:12px;color:var(--muted)">No available booths shortlisted yet</span>';
    } else {
      chipsEl.innerHTML = Array.from(shortlistedIds)
        .map((id) => `<button type="button" class="fp-chip" data-remove-booth="${id}">${id} &times;</button>`)
        .join('');
    }
  };

  const boothMatchesFilter = (b) => {
    if (searchQuery) {
      const hay = `${b.id} ${b.type} ${b.status} ${b.brand || ''} ${b.infra}`.toLowerCase();
      if (!hay.includes(searchQuery)) return false;
    }
    if (activeTypeFilter && b.type !== activeTypeFilter) return false;
    if (activeFilter === 'all') return true;
    if (activeFilter === 'selected') return shortlistedIds.has(b.id);
    if (activeFilter === 'corner') return b.type === 'Corner' && b.status === 'available';
    return b.status === activeFilter;
  };

  const makeBoothCard = (b) => {
    const isSelected = shortlistedIds.has(b.id);
    const dim = !boothMatchesFilter(b) ? 'is-dimmed' : '';
    const cornerCls = b.type === 'Corner' ? 'is-corner' : '';
    const stateCls = isSelected ? 'is-selected' : `is-${b.status}`;
    const spanCls = b.type === 'Island' || b.type === 'Custom' ? 'is-wide' : '';
    const tag = b.status === 'booked' ? 'Booked' : b.status === 'reserved' ? 'Hold' : b.type;

    return `
      <button type="button" class="fp-booth ${stateCls} ${cornerCls} ${spanCls} ${dim}" data-fp-booth="${b.id}" aria-pressed="${isSelected}">
        <span class="fp-booth-top">
          <strong>${b.id}</strong>
          ${b.type === 'Corner' ? '<i class="fp-corner-pip" title="Premium Corner">★</i>' : ''}
        </span>
        <span class="fp-booth-meta">${b.size.split('(')[0].trim()} · ${tag}</span>
      </button>`;
  };

  const renderHall = () => {
    const data = HALL_DATA[activeHall];
    document.getElementById('fpHallSectorLabel').textContent = data.sector;
    const availInHall = [...data.north, ...data.south].filter((b) => b.status === 'available').length;
    document.getElementById('fpHallQuickCount').textContent = `${data.name} · ${availInHall} of 12 Booths Open`;

    northGrid.innerHTML = data.north.map(makeBoothCard).join('');
    southGrid.innerHTML = data.south.map(makeBoothCard).join('');

    document.querySelectorAll('.fp-hall-tab').forEach((btn) => {
      const on = btn.dataset.fpHall === activeHall;
      btn.classList.toggle('active', on);
      btn.setAttribute('aria-selected', on ? 'true' : 'false');
    });

    renderInspector();
    updateCounts();
  };

  // Click booth tile
  document.getElementById('fpCanvas').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-fp-booth]');
    if (!btn) return;
    const id = btn.dataset.fpBooth;
    const found = findBooth(id);
    if (!found) return;

    activeInspectId = id;
    if (found.booth.status === 'available') {
      if (shortlistedIds.has(id) && shortlistedIds.size > 1) {
        shortlistedIds.delete(id);
      } else {
        shortlistedIds.add(id);
      }
    }
    renderHall();
  });

  // Remove chip in shortlist
  document.getElementById('fpShortlistChips').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-remove-booth]');
    if (!btn) return;
    shortlistedIds.delete(btn.dataset.removeBooth);
    if (activeInspectId === btn.dataset.removeBooth && shortlistedIds.size > 0) {
      activeInspectId = Array.from(shortlistedIds)[0];
    }
    renderHall();
  });

  // Switch hall tabs
  const switchHall = (hallKey, scrollToMap = false) => {
    if (!HALL_DATA[hallKey]) return;
    activeHall = hallKey;
    const firstOpen = [...HALL_DATA[hallKey].north, ...HALL_DATA[hallKey].south].find((b) => b.status === 'available');
    if (firstOpen) {
      activeInspectId = firstOpen.id;
      shortlistedIds.add(firstOpen.id);
    }
    renderHall();
    if (scrollToMap) {
      document.getElementById('fp-interactive').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  document.querySelectorAll('[data-fp-hall]').forEach((b) => {
    b.addEventListener('click', () => switchHall(b.dataset.fpHall, false));
  });

  document.querySelectorAll('[data-jump-hall]').forEach((b) => {
    b.addEventListener('click', () => switchHall(b.dataset.jumpHall, true));
  });

  // Status filter buttons (Section 03 & Section 04)
  const setStatusFilter = (filter, scrollToMap = false) => {
    activeTypeFilter = null;
    activeFilter = filter;
    document.querySelectorAll('[data-fp-filter]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.fpFilter === filter);
    });
    renderHall();
    if (scrollToMap) {
      document.getElementById('fp-interactive').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  document.querySelectorAll('[data-fp-filter]').forEach((btn) => {
    btn.addEventListener('click', () => setStatusFilter(btn.dataset.fpFilter, false));
  });

  document.querySelectorAll('[data-jump-filter]').forEach((btn) => {
    btn.addEventListener('click', () => setStatusFilter(btn.dataset.jumpFilter, true));
  });

  // Booth type filter links from Section 05
  document.querySelectorAll('[data-type-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = 'all';
      activeTypeFilter = btn.dataset.typeFilter;
      document.querySelectorAll('[data-fp-filter]').forEach((b) => b.classList.toggle('active', b.dataset.fpFilter === 'all'));
      renderHall();
      document.getElementById('fp-interactive').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // Zoom controls
  const canvas = document.getElementById('fpCanvas');
  const zoomLabel = document.getElementById('fpZoomLabel');
  const applyZoom = () => {
    canvas.style.transform = `scale(${zoomLevel.toFixed(2)})`;
    zoomLabel.textContent = `${Math.round(zoomLevel * 100)}%`;
  };

  document.getElementById('fpZoomIn')?.addEventListener('click', () => {
    zoomLevel = Math.min(1.35, +(zoomLevel + 0.1).toFixed(2));
    applyZoom();
  });
  document.getElementById('fpZoomOut')?.addEventListener('click', () => {
    zoomLevel = Math.max(0.8, +(zoomLevel - 0.1).toFixed(2));
    applyZoom();
  });
  document.getElementById('fpZoomReset')?.addEventListener('click', () => {
    zoomLevel = 1;
    activeFilter = 'all';
    activeTypeFilter = null;
    document.querySelectorAll('[data-fp-filter]').forEach((b) => b.classList.toggle('active', b.dataset.fpFilter === 'all'));
    applyZoom();
    renderHall();
  });

  // Bookmark booth to localStorage
  document.getElementById('fpSaveDemoBtn')?.addEventListener('click', () => {
    const feedback = document.getElementById('fpDemoFeedback');
    const saved = Array.from(shortlistedIds);
    try {
      localStorage.setItem('exposphere_booth_bookings', JSON.stringify(saved));
    } catch (_) {}
    if (feedback) {
      feedback.hidden = false;
      feedback.textContent = `Saved ${saved.join(', ')} to My Bookings on this browser.`;
    }
  });

  // Booth search input inside floor board
  document.getElementById('fpBoothSearch')?.addEventListener('input', (e) => {
    searchQuery = e.target.value.trim().toLowerCase();
    renderHall();
  });

  // Event selector updates map flavor subtitle & query connectivity
  document.getElementById('fpEventSelect')?.addEventListener('change', (e) => {
    const val = e.target.value;
    activeEventSlug = val;
    if (val === 'futuretech-showcase' || val === 'medtech-wellness') switchHall('B', false);
    else if (val === 'global-mobility' || val === 'urban-build') switchHall('C', false);
    else switchHall('A', false);
    syncEventLinks();
  });

  slotSelect?.addEventListener('change', () => {
    renderInspector();
  });

  // Apply URL ?event= hall preset on initial page load
  if (activeEventSlug === 'futuretech-showcase' || activeEventSlug === 'medtech-wellness') activeHall = 'B';
  else if (activeEventSlug === 'global-mobility' || activeEventSlug === 'urban-build') activeHall = 'C';

  // Section 06 Wayfinding Markers + Animated SVG Route
  const ROUTES = {
    entrance: {
      path: 'M 96 62 L 96 170 L 300 170',
      title: 'Main Entrance → Concourse Starting Gate',
      meta: '0m starting point · Direct covered gateway straight into Hall A'
    },
    registration: {
      path: 'M 96 62 L 288 62',
      title: 'Main Entrance → Visitor QR Registration',
      meta: '~40m · 1 min walk · 24 badge self-print kiosks inside North Atrium'
    },
    info: {
      path: 'M 96 62 L 96 170 L 300 170',
      title: 'Main Entrance → Central Information Desk',
      meta: '~65m · 1.5 min walk · Bilingual concierges, maps & accessibility hub'
    },
    food: {
      path: 'M 96 62 L 96 170 L 480 170',
      title: 'Main Entrance → Food Court & Dining Mezzanine',
      meta: '~110m · 2.5 min walk · 12 international culinary counters along Central Walkway'
    },
    restrooms: {
      path: 'M 96 62 L 96 265 L 126 265',
      title: 'Main Entrance → Accessible Restrooms & Care Suites',
      meta: '~75m · 2 min walk · Step-free suites located on South Hall perimeter'
    },
    exits: {
      path: 'M 96 62 L 96 170 L 492 170 L 492 272',
      title: 'Main Entrance → East Emergency Exit & EMT Station',
      meta: '~145m · 3 min walk · Staffed medical desk & rapid perimeter evacuation gate'
    }
  };

  document.querySelectorAll('[data-wf-id]').forEach((el) => {
    el.addEventListener('click', () => {
      const id = el.dataset.wfId;
      document.querySelectorAll('[data-wf-id]').forEach((node) => {
        node.classList.toggle('active', node.dataset.wfId === id);
      });
      const route = ROUTES[id];
      const pathEl = document.getElementById('fpRoutePath');
      if (route && pathEl) {
        pathEl.setAttribute('d', route.path);
        pathEl.style.animation = 'none';
        void pathEl.getBoundingClientRect();
        pathEl.style.animation = '';
        document.getElementById('fpHudTitle').textContent = route.title;
        document.getElementById('fpHudMeta').textContent = route.meta;
      }
    });
  });

  // Section 10 CTA Quick Space Hold Form
  const holdForm = document.getElementById('fpQuickHoldForm');
  if (holdForm) {
    holdForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const company = document.getElementById('fpHoldCompany')?.value.trim();
      const target = document.getElementById('fpHoldBooth')?.value.trim();
      const out = document.getElementById('fpHoldFeedback');
      if (out) {
        out.hidden = false;
        out.textContent = `Hold request logged for ${company || 'your brand'} (${target || activeInspectId}). Our floor team will follow up with hall CAD specs.`;
      }
      holdForm.reset();
    });
  }

  // Continuous glowing beacon gliding along active wayfinding SVG path
  const beaconEl = document.getElementById('fpRouteBeacon');
  const pathEl = document.getElementById('fpRoutePath');
  if (beaconEl && pathEl && typeof pathEl.getTotalLength === 'function') {
    let bt = 0;
    const stepBeacon = () => {
      bt = (bt + 0.008) % 1;
      const len = pathEl.getTotalLength();
      if (len > 0) {
        const pt = pathEl.getPointAtLength(bt * len);
        beaconEl.setAttribute('cx', pt.x.toFixed(1));
        beaconEl.setAttribute('cy', pt.y.toFixed(1));
      }
      requestAnimationFrame(stepBeacon);
    };
    requestAnimationFrame(stepBeacon);
  }

  // Interactive Amenities cards detail banner
  const AMENITIES = {
    parking: { title: 'Underground Smart Parking', desc: 'Open 07:00 – 22:00 daily · 3,200 spaces with license-plate entry & 60 EV rapid chargers.', wf: 'entrance' },
    dining: { title: 'International Food Court & Espresso Bars', desc: 'East Atrium Mezzanine · 12 global dining kitchens, halal/vegan counters & express barista pods.', wf: 'food' },
    meetings: { title: 'Private Soundproof Meeting Suites', desc: '22 acoustic executive boardrooms equipped with 4K displays for pre-booked B2B deal signing.', wf: 'info' },
    wifi: { title: 'Venue-Wide Multi-Gigabit Wi-Fi 6E', desc: 'Complimentary seamless delegate SSID + dedicated hardline Ethernet VLAN drops for exhibitors.', wf: 'registration' },
    access: { title: 'Universal Barrier-Free Accessibility', desc: 'Step-free ramped concourses, elevator banks, wheelchair loans at Info Desk & quiet sensory rooms.', wf: 'restrooms' },
    lounges: { title: 'Business & Executive VIP Lounges', desc: 'Quiet co-working pods, private baggage cloakroom, charging lockers & bilateral concierge.', wf: 'exits' }
  };

  document.querySelectorAll('[data-amenity]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const info = AMENITIES[btn.dataset.amenity];
      document.querySelectorAll('[data-amenity]').forEach((b) => b.classList.toggle('active', b === btn));
      if (!info) return;
      document.getElementById('fpAmenTitle').textContent = info.title;
      document.getElementById('fpAmenDesc').textContent = info.desc;
      document.querySelectorAll(`[data-wf-id]`).forEach((node) => node.classList.toggle('active', node.dataset.wfId === info.wf));
    });
  });

  // Interactive 5-Step Booking Process selector
  const STEPS = [
    { tag: 'STEP 01 CHECKLIST', title: 'Confirm Event Edition & Open Dates', desc: 'Choose your target trade fair in the Edition selector or inspect event schedules on the Events page.', cta: 'Explore Events →', href: 'events.html' },
    { tag: 'STEP 02 CHECKLIST', title: 'Compare Hall A, B & C Sector Fit', desc: 'Hall A focuses on Industrial & Robotics, Hall B hosts Enterprise AI & Cloud, and Hall C showcases Mobility & Architecture.', cta: 'Compare Halls ↑', href: '#fp-halls' },
    { tag: 'STEP 03 CHECKLIST', title: 'Lock Preferred Stand Location on Floor Map', desc: 'Use zoom & availability filters in the Interactive Floor Plan to inspect dimensions, corner frontage, and power specs.', cta: 'Pick Booth ↑', href: '#fp-interactive' },
    { tag: 'STEP 04 CHECKLIST', title: 'Complete Exhibitor Company Application', desc: 'Submit brand contacts, stand fascia name, and utility needs; selected booth codes transfer automatically.', cta: 'Go to Registration ↗', href: 'exhibitor-registration.html' },
    { tag: 'STEP 05 CHECKLIST', title: 'Receive Contract & Build Dossier', desc: 'Our exhibition operations team issues floor CAD blueprints, contractor passes, and freight dock windows within 24 hours.', cta: 'Contact Operations →', href: 'contact.html' }
  ];

  document.querySelectorAll('[data-fp-step]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.fpStep, 10) || 0;
      const item = STEPS[idx] || STEPS[0];
      document.querySelectorAll('[data-fp-step]').forEach((b) => b.classList.toggle('active', b === btn));
      document.getElementById('fpProcStepTag').textContent = item.tag;
      document.getElementById('fpProcTitle').textContent = item.title;
      document.getElementById('fpProcDesc').textContent = item.desc;
      const cta = document.getElementById('fpProcCta');
      cta.textContent = item.cta;
      cta.href = idx === 3 ? `exhibitor-registration.html?event=${encodeURIComponent(activeEventSlug)}&booth=${encodeURIComponent(activeInspectId)}` : item.href;
    });
  });

  // Section 08 Interactive Brand Presence Customizer
  const BRAND_OPTS = [
    {
      img: 'assets/images/hero-booth-showcase.jpg',
      tag: 'TURNKEY & BESPOKE STAND ARCHITECTURE',
      title: 'Custom Booth Branding & Facade',
      desc: 'Seamless illuminated fascia boards, LED wall integration, and acoustic meeting walls tailored to your selected stand footprint.'
    },
    {
      img: 'assets/images/industry-manufacturing.jpg',
      tag: 'ARENA & HEAVY-LOAD FLOOR SUPPORT',
      title: 'Live Product Demonstrations',
      desc: 'Reinforced concrete floorplates supporting live machinery, robotics runs, and dedicated high-amperage three-phase power drops.'
    },
    {
      img: 'assets/images/gallery-keynote.jpg',
      tag: 'PRIVATE DEAL ROOMS & HOSPITALITY',
      title: 'Business Networking Hospitality',
      desc: 'Integrated acoustic buyer lounges, espresso service stations, and digital lead-capture check-in counters.'
    },
    {
      img: 'assets/images/exhibition-production.jpg',
      tag: 'OVERHEAD RIGGING & ARCHITECTURAL HEIGHT',
      title: 'Overhead Truss & Ceiling Rigging',
      desc: '14-meter hall clear ceiling clearance for suspended illuminated halo banners visible from every concourse aisle.'
    },
    {
      img: 'assets/images/expo-floor-booths.jpg',
      tag: 'PRIME CORRIDOR & SPONSOR PLACEMENT',
      title: 'Cross-Hall Brand Visibility',
      desc: 'High-footfall Main Entrance corner allocations paired with digital floor-map spotlight pins and wayfinding sponsorship.'
    }
  ];

  document.querySelectorAll('[data-brand-opt]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = BRAND_OPTS[parseInt(btn.dataset.brandOpt, 10) || 0];
      document.querySelectorAll('[data-brand-opt]').forEach((b) => b.classList.toggle('active', b === btn));
      if (!item) return;
      const img = document.getElementById('fpBrandImg');
      if (img) img.src = item.img;
      const tag = document.getElementById('fpBrandTag');
      if (tag) tag.textContent = item.tag;
      const title = document.getElementById('fpBrandTitle');
      if (title) title.textContent = item.title;
      const desc = document.getElementById('fpBrandDesc');
      if (desc) desc.textContent = item.desc;
      const regLink = document.getElementById('fpBrandRegLink');
      if (regLink) regLink.href = `exhibitor-registration.html?event=${encodeURIComponent(activeEventSlug)}&booth=${encodeURIComponent(activeInspectId)}`;
    });
  });

  // Section 02 Finder Cards -> select event & scroll smoothly to Section 03 map
  document.querySelectorAll('[data-select-event]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const slug = btn.dataset.selectEvent;
      if (!slug) return;
      activeEventSlug = slug;
      if (eventSelect) eventSelect.value = slug;
      if (slug === 'futuretech-showcase' || slug === 'medtech-wellness') switchHall('B', false);
      else if (slug === 'global-mobility' || slug === 'urban-build') switchHall('C', false);
      else switchHall('A', false);
      syncEventLinks();
      document.getElementById('fp-interactive')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // Section 09 FAQ Accordion Toggle (Floor Plan)
  document.querySelectorAll('#fp-faq [data-faq-btn]').forEach((btn) => {
    btn.addEventListener('click', () => {
      btn.closest('.ed-faq-item')?.classList.toggle('open');
    });
  });

  renderHall();
  syncEventLinks();
})();
