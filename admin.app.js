// ---------- Icons (simple inline SVG paths) ----------
const svg = (d) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;

const ICONS = {
  home: svg('<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>'),
  dashboard: svg('<rect x="3" y="3" width="7" height="9"/><rect x="14" y="3" width="7" height="5"/><rect x="14" y="12" width="7" height="9"/><rect x="3" y="16" width="7" height="5"/>'),
  shop: svg('<path d="M6 2L3 6v14h18V6l-3-4z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>'),
  brands: svg('<path d="M20 12l-8 8-9-9V3h8z"/><circle cx="7.5" cy="7.5" r="1.5"/>'),
  apps: svg('<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>'),
  messaging: svg('<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>'),
  services: svg('<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z"/>'),
  departments: svg('<circle cx="9" cy="8" r="3"/><path d="M3 20a6 6 0 0 1 12 0"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14a5 5 0 0 1 6 5"/>'),
  about: svg('<circle cx="12" cy="12" r="9"/><path d="M12 11v6"/><path d="M12 7.5v.01"/>'),
  contact: svg('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>'),
  reports: svg('<path d="M4 20V10"/><path d="M10 20V4"/><path d="M16 20v-7"/><path d="M22 20H2"/>'),
  settings: svg('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3h0a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5h0a1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9v0a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>'),
  access: svg('<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>'),
  search: svg('<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>'),
  menu: svg('<path d="M3 6h18M3 12h18M3 18h18"/>'),
  call: svg('<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>'),
  bell: svg('<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/>'),
  check: svg('<circle cx="12" cy="12" r="9"/><path d="M8 12.5l3 3 5-6"/>'),
  progress: svg('<path d="M21 12a9 9 0 1 1-3-6.7"/><path d="M21 3v5h-5"/>'),
  alert: svg('<circle cx="12" cy="12" r="9"/><path d="M12 8v5"/><path d="M12 16.5v.01"/>'),
  list: svg('<path d="M9 6h12M9 12h12M9 18h12"/><path d="M3.5 6h.01M3.5 12h.01M3.5 18h.01"/>'),
  calendar: svg('<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4"/>'),
  chevron: svg('<path d="M6 9l6 6 6-6"/>'),
  plus: svg('<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>'),
  clock: svg('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
  code: svg('<path d="M8 8l-4 4 4 4M16 8l4 4-4 4"/>'),
  megaphone: svg('<path d="M3 11v2a1 1 0 0 0 1 1h3l8 4V6L7 10H4a1 1 0 0 0-1 1z"/><path d="M18 9a4 4 0 0 1 0 6"/>'),
  palette: svg('<path d="M12 3a9 9 0 0 0 0 18c1.1 0 2-.9 2-2 0-.6-.2-1-.5-1.4-.3-.4-.5-.8-.5-1.3 0-1.1.9-2 2-2h2.3A3.7 3.7 0 0 0 21 10.6C21 6.4 17 3 12 3z"/><path d="M7.5 11h.01M10 7.5h.01M14.5 7.5h.01"/>'),
  account: svg('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'),
};

// ---------- Brand logo: always the original image files in /assets ----------
// Add your files to assets/ as logo.svg|png (full BA. BOX OR ART logo)
// and monogram.svg|png (the BA. monogram alone). The code never draws or retypes the logo.
const LOGO_SOURCES = {
  full: { files: ['assets/logo.svg', 'assets/logo.png'], alt: 'BA. BOX OR ART', hint: 'assets/logo.svg' },
  mono: { files: ['assets/monogram.svg', 'assets/monogram.png'], alt: 'BA.', hint: 'assets/monogram.svg' },
};

function logoEl(kind) {
  const cfg = LOGO_SOURCES[kind];
  const wrap = document.createElement('div');
  wrap.className = `logo-plate logo-${kind}`;
  const img = new Image();
  img.alt = cfg.alt;
  let i = 0;
  img.onerror = () => {
    i += 1;
    if (i < cfg.files.length) {
      img.src = cfg.files[i];
    } else {
      // Logo file not added yet: show a plain note, never a recreated logo
      wrap.classList.add('missing');
      wrap.textContent = kind === 'full' ? `Add ${cfg.hint}` : 'Add monogram';
    }
  };
  img.src = cfg.files[0];
  wrap.appendChild(img);
  return wrap;
}

// ---------- Navigation config (order from the spec) ----------
const NAV_ITEMS = [
  { id: 'home',        label: 'Home',           icon: 'home' },
  { id: 'dashboard',   label: 'Dashboard',      icon: 'dashboard' },
  { id: 'shop',        label: 'Shop',           icon: 'shop' },
  { id: 'brands',      label: 'Our Brands',     icon: 'brands' },
  { id: 'apps',        label: 'Applications',   icon: 'apps' },
  { id: 'messaging',   label: 'Messaging',      icon: 'messaging' },
  { id: 'services',    label: 'Services',       icon: 'services' },
  { id: 'departments', label: 'Departments',    icon: 'departments' },
  { id: 'about',       label: 'About Us',       icon: 'about' },
  { id: 'contact',     label: 'Contact Us',     icon: 'contact' },
  { id: 'reports',     label: 'Reports',        icon: 'reports' },
  { id: 'settings',    label: 'Settings',       icon: 'settings' },
  { id: 'access',      label: 'Access Control', icon: 'access' },
];

// What each placeholder section will manage (from the spec)
const SECTION_INFO = {
  shop: 'Manage products, orders and commercial activities.',
  brands: "Manage brands under Boiete D'Arte: information, identity and associated activities.",
  apps: 'Manage software applications developed or distributed by the company, including info and downloads.',
  messaging: 'Communication centre for internal and external messages.',
  services: 'Manage the services offered: descriptions and availability.',
  departments: 'Organisational structure: departments, staff, activities, responsibilities and schedules.',
  about: "Manage the company's public information.",
  contact: 'Manage contact details and customer communication information.',
  reports: 'Business, departmental, financial and operational reports.',
  settings: 'System configuration.',
  access: 'User roles, permissions and access restrictions.',
};

// ---------- SAMPLE DATA (design preview only) ----------
// TODO (backend): replace every value below with data from the Java REST API / MySQL.
// Departments follow the company's four services.
const SAMPLE = {
  stats: [
    { label: 'Total Projects', value: 36, delta: '12%', up: true,  icon: 'list',     fill: 9,  bars: [4,6,5,8,7,9,6,10,8,11,9,12] },
    { label: 'Completed',      value: 21, delta: '27%', up: true,  icon: 'check',    fill: 10, bars: [3,4,6,5,7,8,7,9,10,9,11,12] },
    { label: 'In Progress',    value: 11, delta: '8%',  up: true,  icon: 'progress', fill: 6,  bars: [6,8,7,6,8,7,9,8,7,9,8,10] },
    { label: 'Overdue',        value: 4,  delta: '25%', up: false, icon: 'alert',    fill: 2,  bars: [9,8,9,7,8,6,7,5,6,4,5,3] },
  ],
  snapshot: [
    ['Brands', 8, 'brands'], ['Applications', 5, 'apps'], ['Services', 4, 'services'],
    ['Orders', 64, 'shop'], ['Enquiries', 17, 'contact'], ['Employees', 23, 'departments'],
  ],
  status: [ // Projects by status
    ['Planned', 5, '#cfcdc8'], ['In Progress', 11, '#5b5b58'], ['In Review', 4, '#9a9995'], ['Completed', 16, '#1d1d1b'],
  ],
  timeline: [ // start/end are days of the current month
    { dept: 'Development',        icon: 'code',      projects: 12, progress: 68, title: 'Client website build',  start: 3,  end: 17 },
    { dept: 'Digital Marketing',  icon: 'megaphone', projects: 9,  progress: 45, title: 'Launch campaign',       start: 10, end: 24 },
    { dept: 'Graphic Design',     icon: 'palette',   projects: 8,  progress: 80, title: 'Brand identity pack',   start: 6,  end: 19 },
    { dept: 'Account Management', icon: 'account',   projects: 7,  progress: 55, title: 'Client onboarding',     start: 18, end: 30 },
  ],
  upcoming: [
    ['Mon', 'Review website prototype', 'Development'],
    ['Wed', 'Approve campaign creatives', 'Digital Marketing'],
    ['Fri', 'Deliver logo concepts', 'Graphic Design'],
    ['Sat', 'Monthly client report', 'Account Management'],
  ],
  activity: [
    ['DH', 'Development head marked a project as completed', 'Client website build', '2h ago'],
    ['AM', 'Account manager added a new client enquiry', 'Website development request', '4h ago'],
    ['GD', 'Designer uploaded brand assets', 'Brand identity pack', 'Yesterday'],
  ],
};

// ---------- User-to-Admin Messaging Bridge (Synced with index.html / messaging.js) ----------
const MSG_STORAGE_KEY = 'boa_messaging_threads_v1';
const MSG_CHANNEL_NAME = 'boa_messaging_channel_v1';

function loadUserMessages() {
  try {
    const raw = localStorage.getItem(MSG_STORAGE_KEY);
    const list = raw ? JSON.parse(raw) : [];
    return Array.isArray(list)
      ? list.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
      : [];
  } catch (_) {
    return [];
  }
}

function saveUserMessages(threads) {
  localStorage.setItem(MSG_STORAGE_KEY, JSON.stringify(threads));
  if (typeof BroadcastChannel !== 'undefined') {
    new BroadcastChannel(MSG_CHANNEL_NAME).postMessage({ type: 'threads_updated' });
  }
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getUnreadCount() {
  return loadUserMessages().reduce((sum, t) => sum + (t.unreadByAdmin || 0), 0);
}

// ---------- State ----------
let current = 'home';
let navExpanded = true;

const $ = (sel) => document.querySelector(sel);

// ---------- Build a nav bar ----------
function buildNav(mode) {
  const nav = document.createElement('nav');
  nav.className = `nav ${mode}`;
  const expanded = mode === 'expanded';

  // Expanded bar: full logo. Collapsed bar: BA. monogram only.
  const logoBox = document.createElement('div');
  logoBox.className = 'nav-logo';
  logoBox.appendChild(logoEl(expanded ? 'full' : 'mono'));
  nav.appendChild(logoBox);

  if (expanded) {
    nav.insertAdjacentHTML('beforeend',
      `<label class="nav-search">${ICONS.search}<input type="text" placeholder="Search sections..." class="nav-search-input"></label>`);
  }

  const unread = getUnreadCount();
  const items = document.createElement('div');
  items.className = 'nav-items';
  NAV_ITEMS.forEach((item) => {
    const b = document.createElement('button');
    b.className = 'nav-item' + (item.id === current ? ' active' : '');
    b.dataset.id = item.id;
    b.title = item.label;
    const badge = item.id === 'messaging' && unread > 0
      ? `<span class="nav-unread-pill">${unread}</span>`
      : '';
    b.innerHTML = ICONS[item.icon] + (expanded ? `<span>${item.label}</span>` : '') + badge;
    b.addEventListener('click', () => go(item.id));
    items.appendChild(b);
  });
  nav.appendChild(items);

  if (expanded) {
    const p = document.createElement('div');
    p.className = 'nav-profile';
    p.innerHTML = `
      <div class="avatar">SA</div>
      <div class="profile-info"><strong>Admin Name</strong><small>Super Administrator</small><small class="online">● Online</small></div>
      <span>⌄</span>
      <div class="profile-menu">
        <button>My Profile</button><button>Account Settings</button><button>Sign Out</button>
      </div>`;
    p.addEventListener('click', () => p.querySelector('.profile-menu').classList.toggle('open'));
    nav.appendChild(p);

    // Search filters nav items
    nav.querySelector('.nav-search-input').addEventListener('input', (e) => {
      const q = e.target.value.toLowerCase();
      items.querySelectorAll('.nav-item').forEach((el) => {
        const label = NAV_ITEMS.find((i) => i.id === el.dataset.id).label.toLowerCase();
        el.classList.toggle('hidden', q && !label.includes(q));
      });
    });
  }
  return nav;
}

// ---------- Rendering ----------
function renderLanding() {
  const wrap = $('#landing-navs');
  wrap.innerHTML = '';
  wrap.appendChild(buildNav('expanded'));
  wrap.appendChild(buildNav('collapsed'));
}

function renderWorkspaceNav() {
  const wrap = $('#workspace-nav');
  wrap.innerHTML = '';
  wrap.appendChild(buildNav(navExpanded ? 'expanded' : 'collapsed'));
}

// ---------- Dashboard (the company management workspace) ----------
function renderDashboard(c) {
  const now = new Date();
  const dim = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate(); // days in month
  const today = now.getDate();
  const mon = now.toLocaleString('en-GB', { month: 'short' });
  const greeting = now.getHours() < 12 ? 'Good morning' : now.getHours() < 17 ? 'Good afternoon' : 'Good evening';

  // Stat cards
  const statCards = SAMPLE.stats.map((s) => {
    const max = Math.max(...s.bars);
    const spark = s.bars.map((v, i) => `<i class="${i < s.fill ? 'on' : ''}" style="height:${Math.round((v / max) * 100)}%"></i>`).join('');
    return `
      <div class="card stat-card">
        <div class="stat-top"><span>${s.label}</span><span class="badge">${ICONS[s.icon]}</span></div>
        <div class="stat-body">
          <div><div class="stat-num">${s.value}</div>
          <div class="delta">${s.up ? '↑' : '↓'} <b>${s.delta}</b> vs last month</div></div>
          <div class="spark">${spark}</div>
        </div>
      </div>`;
  }).join('');

  // Business snapshot (shortcuts to the management sections)
  const snapshot = SAMPLE.snapshot.map(([l, v, to]) =>
    `<button class="snap" data-go="${to}"><strong>${v}</strong><span>${l}</span></button>`).join('');

  // Activity chart: bars = orders, line = enquiries (sample)
  const orders = Array.from({ length: dim }, (_, i) => 6 + Math.round(9 * Math.abs(Math.sin(i * 1.7)) + (i % 5) * 1.4));
  const enquiries = Array.from({ length: dim }, (_, i) => 10 + Math.round(4 * Math.sin(i / 3)));
  const YMAX = 30;
  const cols = orders.map((v, i) =>
    `<div class="col${i === today - 1 ? ' active' : ''}" data-i="${i}"><div class="bar" style="height:${(v / YMAX) * 100}%"></div></div>`).join('');
  const points = enquiries.map((v, i) => `${i + 0.5},${YMAX - v}`).join(' ');
  const xlabels = Array.from({ length: dim }, (_, i) => `<span>${i % 5 === 0 ? `${mon} ${i + 1}` : ''}</span>`).join('');

  // Donut
  const total = SAMPLE.status.reduce((a, s) => a + s[1], 0);
  let acc = 0;
  const stops = SAMPLE.status.map(([, n, col]) => {
    const from = (acc / total) * 360; acc += n; const to = (acc / total) * 360;
    return `${col} ${from}deg ${to}deg`;
  }).join(', ');
  const legend = SAMPLE.status.map(([l, n, col]) =>
    `<li><i style="background:${col}"></i><span>${l}</span><b>${n}</b><em>${Math.round((n / total) * 100)}%</em></li>`).join('');

  // Timeline
  const pos = (d) => `${((d - 1) / dim) * 100}%`;
  const rows = SAMPLE.timeline.map((r) => `
    <div class="tl-row">
      <div class="tl-name"><span class="badge">${ICONS[r.icon]}</span>
        <div><b>${r.dept}</b><small>${r.projects} projects · ${r.progress}%</small><div class="meter"><i style="width:${r.progress}%"></i></div></div>
      </div>
      <div class="tl-track"><div class="tl-bar" style="left:${pos(r.start)};width:${((r.end - r.start + 1) / dim) * 100}%">${r.title}<small>${mon} ${r.start} - ${mon} ${r.end}</small></div></div>
    </div>`).join('');
  const w = (a, b) => `${mon} ${a}${b ? ' - ' + b : ''}`;

  const upcoming = SAMPLE.upcoming.map(([d, t, dept]) =>
    `<li><span class="when">${d}</span><span class="dot"></span><span class="what">${t}<small>${dept}</small></span></li>`).join('');
  const activity = SAMPLE.activity.map(([i, t, s, ago]) =>
    `<li><span class="ava">${i}</span><span class="what">${t}<small>${s}</small></span><span class="ago">${ago}</span></li>`).join('');

  c.innerHTML = `
    <div class="page-head">
      <div>
        <small>${greeting}, Admin</small>
        <h1>Here's your company overview</h1>
        <p>Stay on track with Box or Art's projects, brands and team progress.</p>
      </div>
      <div class="head-actions">
        <button class="btn" type="button">${ICONS.calendar}<span>${mon} 1 - ${mon} ${dim}, ${now.getFullYear()}</span>${ICONS.chevron}</button>
        <button class="btn dark" id="new-project" type="button">${ICONS.plus}<span>New Project</span></button>
      </div>
    </div>

    <div class="stat-cards">${statCards}</div>
    <div class="card snapshot">${snapshot}</div>

    <div class="row-2">
      <div class="card">
        <div class="card-head">
          <div class="card-title">${ICONS.reports}<div><h3>Orders &amp; Enquiries</h3><p>Shop orders and client enquiries over the month.</p></div></div>
          <span class="pill">This month</span>
        </div>
        <div class="legend"><span><i></i>Orders</span><span><i class="line"></i>Enquiries</span></div>
        <div class="chart">
          <div class="yaxis"><span>0</span><span>10</span><span>20</span><span>30</span></div>
          <div class="plot">
            <div class="tip" id="tip"></div>
            <div class="bars" id="bars">${cols}
              <svg class="line-svg" viewBox="0 0 ${dim} ${YMAX}" preserveAspectRatio="none"><polyline points="${points}"/></svg>
            </div>
            <div class="xaxis">${xlabels}</div>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-head"><div class="card-title">${ICONS.reports}<div><h3>Projects by Status</h3><p>Overview of all projects across departments.</p></div></div></div>
        <div class="donut-wrap">
          <div class="donut" style="background:conic-gradient(${stops})"><div><span><strong>${total}</strong>Projects</span></div></div>
          <ul class="dlegend">${legend}</ul>
        </div>
      </div>
    </div>

    <div class="row-3">
      <div class="card">
        <div class="card-head">
          <div class="card-title">${ICONS.clock}<div><h3>Project Timeline</h3><p>Track projects and milestones across departments.</p></div></div>
          <span class="pill">This Month</span>
        </div>
        <div class="tl">
          <div class="tl-head"><span></span>
            <div class="tl-weeks"><span>${w(1, 7)}</span><span>${w(8, 14)}</span><span>${w(15, 21)}</span><span>${w(22, dim)}</span></div>
          </div>
          <div class="tl-body">${rows}</div>
        </div>
      </div>

      <div class="stack">
        <div class="card">
          <div class="card-head"><div class="card-title">${ICONS.calendar}<h3>Upcoming Tasks</h3></div><button class="view-all" data-go="departments">View all</button></div>
          <ul class="list">${upcoming}</ul>
        </div>
        <div class="card">
          <div class="card-head"><div class="card-title">${ICONS.reports}<h3>Recent Activity</h3></div><button class="view-all" data-go="reports">View all</button></div>
          <ul class="list">${activity}</ul>
        </div>
      </div>
    </div>
    <p class="note">Sample figures for the design preview. They will be loaded from MySQL through the REST API.</p>`;

  // Position "Today" marker inside the timeline track area
  const body = c.querySelector('.tl-body');
  const marker = document.createElement('div');
  marker.className = 'tl-today';
  body.appendChild(marker);
  const placeMarker = () => {
    const track = body.querySelector('.tl-track');
    if (!track) return;
    marker.style.left = `${track.offsetLeft + ((today - 0.5) / dim) * track.offsetWidth}px`;
  };
  placeMarker();
  window.addEventListener('resize', placeMarker, { once: true });

  // Chart tooltip
  const tip = c.querySelector('#tip');
  const barsEl = c.querySelector('#bars');
  const showTip = (i) => {
    barsEl.querySelectorAll('.col').forEach((el) => el.classList.toggle('active', +el.dataset.i === i));
    tip.innerHTML = `<b>${mon} ${i + 1}</b>Orders: ${orders[i]}<br>Enquiries: ${enquiries[i]}`;
    tip.style.left = `${Math.min(88, Math.max(12, ((i + 0.5) / dim) * 100))}%`;
  };
  barsEl.querySelectorAll('.col').forEach((el) => el.addEventListener('mouseenter', () => showTip(+el.dataset.i)));
  showTip(Math.min(today, dim) - 1);

  c.querySelectorAll('[data-go]').forEach((b) => b.addEventListener('click', () => go(b.dataset.go)));
  c.querySelector('#new-project').addEventListener('click', () => alert('Project creation will be built with the ERP module.'));
}

// ---------- Messaging (live user-to-admin sync, styled like every other card) ----------
function renderMessaging(c) {
  const threads = loadUserMessages();
  if (threads.length === 0) {
    c.innerHTML = `<div class="card"><div class="card-head"><div class="card-title"><h3>Messaging</h3></div></div><p class="placeholder">No incoming user messages yet.</p></div>`;
    return;
  }

  c.innerHTML = `
    <div class="msg-list">
      ${threads.map((t) => {
        const firstMsg = t.messages && t.messages[0];
        const isUnread = (t.unreadByAdmin || 0) > 0;
        return `
          <div class="card msg-card ${isUnread ? 'unread' : ''}" data-thread-id="${t.id}">
            <div class="msg-card-head">
              <div>
                <strong>${escapeHtml(t.userName)}</strong>
                ${t.userPhone ? `<span class="msg-phone">${escapeHtml(t.userPhone)}</span>` : ''}
              </div>
              <div class="msg-actions">
                ${isUnread ? `<span class="msg-badge">New</span>` : ''}
                <button class="btn sm msg-mark-read" data-id="${t.id}">${isUnread ? 'Mark read' : 'Read'}</button>
                <button class="btn sm msg-delete" data-id="${t.id}">Delete</button>
              </div>
            </div>
            <p class="msg-body">${escapeHtml(firstMsg ? firstMsg.text : '')}</p>
            <small class="note">${new Date(t.updatedAt).toLocaleString()}</small>
          </div>`;
      }).join('')}
    </div>`;

  c.querySelectorAll('.msg-mark-read').forEach((btn) => {
    btn.addEventListener('click', () => {
      const list = loadUserMessages();
      const found = list.find((t) => t.id === btn.dataset.id);
      if (found) {
        found.unreadByAdmin = 0;
        saveUserMessages(list);
        renderWorkspaceNav();
        renderMessaging(c);
      }
    });
  });

  c.querySelectorAll('.msg-delete').forEach((btn) => {
    btn.addEventListener('click', () => {
      saveUserMessages(loadUserMessages().filter((t) => t.id !== btn.dataset.id));
      renderWorkspaceNav();
      renderMessaging(c);
    });
  });
}

function renderSection(id) {
  const item = NAV_ITEMS.find((i) => i.id === id);
  $('#section-title').textContent = item.label;
  const c = $('#section-content');

  if (id === 'dashboard') {
    renderDashboard(c);
  } else if (id === 'messaging') {
    renderMessaging(c);
  } else {
    c.innerHTML = `<div class="card"><div class="card-head"><div class="card-title"><h3>${item.label}</h3></div></div><p class="placeholder">${SECTION_INFO[id]}<br>This section will be built next.</p></div>`;
  }
}

// ---------- Routing: Home and Dashboard are different destinations ----------
function go(id) {
  current = id;
  if (id === 'home') {
    $('#view-workspace').classList.remove('active');
    $('#view-home').classList.add('active');
    renderLanding();
  } else {
    $('#view-home').classList.remove('active');
    $('#view-workspace').classList.add('active');
    renderWorkspaceNav();
    renderSection(id);
  }
  window.scrollTo(0, 0);
}

// ---------- Live messaging refresh (storage + BroadcastChannel sync with the user site) ----------
function refreshLiveMessages() {
  if (current === 'home') {
    renderLanding();
  } else {
    renderWorkspaceNav();
    if (current === 'messaging' || current === 'dashboard') {
      renderSection(current);
    }
  }
}

// ---------- Init ----------
$('#landing-brand-logo').appendChild(logoEl('full'));
$('#toggle-nav').innerHTML = ICONS.menu;
$('#bell-btn').innerHTML = ICONS.bell;
$('#call-btn').innerHTML = ICONS.call;
$('#toggle-nav').addEventListener('click', () => { navExpanded = !navExpanded; renderWorkspaceNav(); });
$('#call-btn').addEventListener('click', () => alert('Calling feature coming soon.'));

window.addEventListener('storage', (e) => {
  if (e.key === MSG_STORAGE_KEY) refreshLiveMessages();
});
if (typeof BroadcastChannel !== 'undefined') {
  new BroadcastChannel(MSG_CHANNEL_NAME).addEventListener('message', refreshLiveMessages);
}

go('home');
