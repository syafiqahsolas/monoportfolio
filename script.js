const root = document.documentElement;
const sidebar = document.getElementById('sidebar');
if (window.innerWidth <= 680) sidebar.classList.remove('expanded');
const toggleBtn = document.getElementById('toggleBtn');
const themeBtn = document.getElementById('themeBtn');

toggleBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  sidebar.classList.toggle('expanded');
});

const overviewItem = document.querySelector('.item[data-nav="overview"]');
const portfolioItem = document.getElementById('portfolioItem');
const portfolioSub = document.getElementById('portfolioSub');
const profileItem = document.getElementById('profileItem');
const sandboxItem = document.getElementById('sandboxItem');

const overviewView = document.getElementById('overviewView');
const portfolioView = document.getElementById('portfolioView');
const profileView = document.getElementById('profileView');
const sandboxView = document.getElementById('sandboxView');
const sandboxDetailView = document.getElementById('sandboxDetailView');

const portfolioGrid = document.getElementById('portfolioGrid');
const portfolioNumeral = document.querySelector('.port-numeral');
const portfolioDetail = document.getElementById('portfolioDetail');
const projectDetailView = document.getElementById('projectDetailView');

const mainViews = {
  overview: overviewView,
  portfolio: portfolioView,
  profile: profileView,
  sandbox: sandboxView,
};
const mainNavItems = {
  overview: overviewItem,
  portfolio: portfolioItem,
  profile: profileItem,
  sandbox: sandboxItem,
};

function hideSubPages() {
  if (sandboxDetailView) sandboxDetailView.style.display = 'none';
  if (projectDetailView) projectDetailView.style.display = 'none';
  if (portfolioDetail) portfolioDetail.style.display = 'none';
  if (portfolioGrid) portfolioGrid.style.display = '';
  if (portfolioNumeral) portfolioNumeral.style.display = '';
}

function switchMainView(targetKey) {
  hideSubPages();
  Object.keys(mainViews).forEach(key => {
    const el = mainViews[key];
    if (mainNavItems[key]) mainNavItems[key].classList.toggle('active', key === targetKey);
    if (key === targetKey) return;
    if (el && el.style.display !== 'none') {
      el.style.opacity = '0';
      setTimeout(() => {
        if (mainViews[targetKey] && el !== mainViews[targetKey]) el.style.display = 'none';
      }, 180);
    }
  });
  if (targetKey !== 'portfolio') {
    portfolioSub.classList.remove('open');
    const chev = portfolioItem.querySelector('.chevron');
    if (chev) chev.classList.remove('open');
  }
  const target = mainViews[targetKey];
  if (target) {
    target.style.display = '';
    target.style.opacity = '0';
    requestAnimationFrame(() => { target.style.opacity = '1'; });
  }
  if (window.innerWidth <= 680) sidebar.classList.remove('expanded');
}

function showOverview() { switchMainView('overview'); }
function showPortfolio() { switchMainView('portfolio'); }
function showProfile() { switchMainView('profile'); }
function showSandbox() { switchMainView('sandbox'); }

overviewItem.addEventListener('click', showOverview);
profileItem.addEventListener('click', showProfile);
sandboxItem.addEventListener('click', showSandbox);

portfolioItem.addEventListener('click', () => {
  const willOpen = !portfolioSub.classList.contains('open');
  showPortfolio();
  if (!sidebar.classList.contains('expanded')) {
    sidebar.classList.add('expanded');
    portfolioSub.classList.add('open');
    const chev = portfolioItem.querySelector('.chevron');
    if (chev) chev.classList.add('open');
  } else {
    portfolioSub.classList.toggle('open', willOpen);
    const chev = portfolioItem.querySelector('.chevron');
    if (chev) chev.classList.toggle('open', willOpen);
  }
});

const sandboxData = {
  characterStudy: {
    breadcrumb: '// Sandbox Experiment #01',
    status: 'WIP &bull; In Progress',
    title: 'Character Study Loop',
    lead: 'An ongoing loop of character studies and linework experiments, revisited whenever inspiration strikes between bigger projects.',
    tools: ['Ibis Paint', 'After Effects'],
    externalLabel: 'Open in Ibis Paint &#8599;',
    externalHref: '#',
    mediaKey: 'kitsune',
    moodboard: ['Autumn Palette Ref', 'Pose Inspiration', 'Linework Study'],
    nextSteps: [
      { done: true, text: 'Collect pose + expression references' },
      { done: true, text: 'Block in first full-body study' },
      { done: false, text: 'Refine hand poses and grip on held objects' },
      { done: false, text: 'Try a second color variant (cooler palette)' },
    ],
    specsLabel: 'notes.txt // Working notes',
    specs: 'status: looping\nnext_pass: refine hand poses\nmood_ref: muted autumn palette\nnote: revisit linework weight on hoodie folds',
    logs: [
      ['Log 02 \u2022 Nov 2026', 'Reworked hand poses', 'Previous pass had stiff hands holding the book; redrew with a looser, more natural grip.'],
      ['Log 01 \u2022 Oct 2026', 'Started the loop', 'Began collecting quick character studies in Ibis Paint whenever a pose or expression idea came up.'],
    ],
  },
  adoptableBox: {
    breadcrumb: '// Sandbox Experiment #02',
    status: 'WIP &bull; Testing Print Bleed',
    title: 'Adoptable Box Template',
    lead: 'A modular packaging die-cut template built to test 3mm print bleed tolerances, fold creases, and character wrap-around alignment before sending files to print.',
    tools: ['Adobe Illustrator', 'Figma'],
    externalLabel: 'Open in Figma &#8599;',
    externalHref: '#',
    mediaKey: 'sandboxBox',
    moodboard: ['Fold Reference', 'Print Bleed Test', 'Character Sketch'],
    nextSteps: [
      { done: true, text: 'Build die-line grid in Illustrator' },
      { done: true, text: 'Test fold on A4 paper mockup' },
      { done: false, text: 'Fix 1mm bleed gap on top tuck flap' },
      { done: false, text: 'Send corrected file to print test batch' },
    ],
    specsLabel: 'print-specs.json // Die-cut configuration',
    specs: '{\n  "template": "Adoptable_Character_Box_v2",\n  "dimensions_mm": { "width": 120, "height": 160, "depth": 80 },\n  "print_setup": {\n    "color_profile": "CMYK (Coated FOGRA39)",\n    "bleed_margin": "3mm",\n    "safe_zone": "5mm inside cut line",\n    "paper_stock": "350gsm Art Card + Matte Lamination"\n  }\n}',
    logs: [
      ['Log 02 \u2022 Nov 2026', 'Adjusted side-flap bleed & glue tabs', 'Printed a test mockup and noticed a 1mm white sliver along the top tuck flap. Extended the background fill past the die-cut path.'],
      ['Log 01 \u2022 Oct 2026', 'Initial vector grid & Figma component test', 'Set up auto-layout frames in Figma so different character illustrations can be swapped onto the front panel without breaking fold alignment.'],
    ],
  },
};

const sandboxDetailBack = document.getElementById('sandboxDetailBack');

function openSandboxDetail(key) {
  const d = sandboxData[key];
  if (!d) return;
  switchMainView('sandbox');
  document.getElementById('wipBreadcrumbTrail').innerHTML =
    '<a data-action="toSandbox">Sandbox</a><span class="crumb-sep">/</span><span class="crumb-current">' + d.title + '</span>';
  document.getElementById('wipMoodboard').innerHTML = d.moodboard.map(m => '<div class="pd-moodboard-item">[ ' + m + ' ]</div>').join('');
  document.getElementById('wipNextSteps').innerHTML = d.nextSteps.map(s =>
    '<div class="wip-step' + (s.done ? ' done' : '') + '"><span class="wip-step-check">' + (s.done ? '&#10003;' : '') + '</span>' + s.text + '</div>'
  ).join('');
  document.getElementById('wipBreadcrumb').textContent = d.breadcrumb;
  document.getElementById('wipStatusText').innerHTML = d.status;
  document.getElementById('wipTitle').textContent = d.title;
  document.getElementById('wipLead').textContent = d.lead;
  document.getElementById('wipTools').innerHTML = d.tools.map(t => '<span class="tool-chip">' + t + '</span>').join('');
  const extBtn = document.getElementById('wipExternalBtn');
  extBtn.innerHTML = d.externalLabel;
  extBtn.href = d.externalHref;
  const sandboxThumbs = document.querySelectorAll('#sandboxView .project-thumb img');
  const thumbSrc = d.mediaKey === 'kitsune'
    ? (sandboxThumbs[0] ? sandboxThumbs[0].src : '')
    : (sandboxThumbs[1] ? sandboxThumbs[1].src : '');
  document.getElementById('wipMediaImg').src = thumbSrc;
  document.getElementById('wipSpecsLabel').textContent = d.specsLabel;
  document.getElementById('wipSpecsContent').textContent = d.specs;
  document.getElementById('wipLogTimeline').innerHTML = d.logs.map(l =>
    '<div class="wip-log-entry"><span class="wip-log-date">' + l[0] + '</span><h4>' + l[1] + '</h4><p>' + l[2] + '</p></div>'
  ).join('');
  sandboxView.style.display = 'none';
  sandboxDetailView.style.display = '';
  document.querySelectorAll('.wip-tab').forEach((t, i) => t.classList.toggle('active', i === 0));
  document.getElementById('wipPanelMedia').classList.add('active');
  document.getElementById('wipPanelSpecs').classList.remove('active');
}

document.querySelectorAll('#sandboxView .project-link[data-key]').forEach(btn => {
  btn.addEventListener('click', () => openSandboxDetail(btn.dataset.key));
});
sandboxDetailBack.addEventListener('click', () => {
  sandboxDetailView.style.display = 'none';
  sandboxView.style.display = '';
});

document.querySelectorAll('.wip-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.wip-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById('wipPanelMedia').classList.toggle('active', tab.dataset.panel === 'media');
    document.getElementById('wipPanelSpecs').classList.toggle('active', tab.dataset.panel === 'specs');
  });
});

const wipCopyBtn = document.getElementById('wipCopyBtn');
wipCopyBtn.addEventListener('click', () => {
  navigator.clipboard.writeText(document.getElementById('wipSpecsContent').textContent);
  wipCopyBtn.textContent = 'Copied!';
  setTimeout(() => { wipCopyBtn.textContent = 'Copy'; }, 1800);
});

const portfolioDetailBack = document.getElementById('portfolioDetailBack');

const raceData = {
  branding:     { eyebrow: 'Section // 01', title: 'BRAND IDENTITIES', tags: 'Identity &bull; Typography &bull; Packaging', desc: 'Crafting cohesive visual languages, high-contrast systems, and memorable brand assets built for modern digital platforms.', challenge: 'Needed a brand identity that felt calm and trustworthy for an herbal remedy brand, without sliding into generic wellness-brand cliches.', approach: 'Built the palette around muted sage and deep forest green, paired with a serif wordmark for warmth and a strict trifold grid for structure.', outcome: 'A cohesive, print-ready brochure system that reads consistently whether viewed as a physical trifold or a digital preview.', project: 'Luna Apothecary', tools: ['Adobe Illustrator', 'Figma'], canvas: '2000 &times; 1545 px', note: ['A full brand identity for an herbal apothecary brand, built around a calm, botanical palette and a trifold brochure format.', 'Typography and layout grids were kept consistent across every touchpoint so the brand reads the same whether it is on packaging or print.'], moodboard: ['Botanical Palette', 'Paper Texture Ref', 'Typography Grid'], workflow: [['Step 01','Research & Moodboard','Gathered reference imagery and locked the color palette before any layout work began.'],['Step 02','Grid & Layout','Built the trifold grid system in Illustrator and placed primary content blocks.'],['Step 03','Polish & Export','Refined spacing, added the QR/contact block, and exported print-ready files.']] },
  illustration: { eyebrow: 'Section // 02', title: 'ILLUSTRATION', tags: 'Character Design &bull; Linework &bull; Color', desc: 'Character studies, linework, and narrative scenes exploring color and mood.', challenge: 'Wanted to capture a specific, slightly anxious mood without the piece reading as sad or heavy.', approach: 'Used a warm cream backdrop and playful details (the duck, flying papers) to balance the character\u2019s hesitant expression with lightness.', outcome: 'A piece that reads as relatable and a little funny, rather than purely melancholic \u2014 closer to the tone I was going for.', project: 'Am I Making The Right Choice?', tools: ['Ibis Paint', 'Adobe Photoshop'], canvas: '2480 &times; 3508 px', note: ['This piece captures that quiet, slightly overwhelming moment of second-guessing a decision while surrounded by scattered thoughts and notes.', 'Initial linework and character blocking were drafted in Ibis Paint, followed by color grading and lighting adjustments in Adobe Photoshop.'], moodboard: ['Color Swatches', 'Paper Texture Ref', 'Pose Inspiration'], workflow: [['Step 01','Thumbnails & Composition','Drafted quick layout variations to balance the flying papers and frame the expression.'],['Step 02','Linework & Color Blocking','Cleaned line art in Ibis Paint and established base tones against a warm background.'],['Step 03','Grading & Texture','Added paper textures, soft blush gradients, and final lighting adjustments.']] },
  interface:    { eyebrow: 'Section // 03', title: 'INTERFACE', tags: 'UI Systems &bull; Prototyping &bull; Interaction', desc: 'UI systems and interactive prototypes designed for clarity and flow.', challenge: 'Dense city data (routes, weather, traffic) tends to turn into visual noise fast.', approach: 'Established a strict type scale and color-coded data categories so each widget stays scannable on its own.', outcome: 'A dashboard layout that stays legible even with five or six data modules on screen at once.', project: 'City Dashboard Concept', tools: ['Figma'], canvas: '1440 &times; 900 px', note: ['An exploratory dashboard layout exploring how dense data (routes, weather, traffic) can stay legible at a glance.'], moodboard: ['Layout Grid', 'Color Tokens', 'Icon Set'], workflow: [['Step 01','Wireframes','Low-fidelity structure to sort information hierarchy.'],['Step 02','Visual Design','Applied color tokens, type scale, and component states.'],['Step 03','Prototype','Linked flows for a click-through demo in Figma.']] },
  renders:      { eyebrow: 'Section // 04', title: '3D RENDERS', tags: 'Product Viz &bull; Lighting &bull; Materials', desc: 'Product visualizations focused on lighting, materials, and presentation.', challenge: 'Getting gold, gemstone, and fabric materials to all read correctly under the same lighting setup is tricky \u2014 each behaves very differently.', approach: 'Used a three-point studio light rig and iterated material shaders individually before combining them in one scene.', outcome: 'A cohesive studio-style render set where every material looks physically believable side by side.', project: 'Jewelry Collection Render', tools: ['Adobe Photoshop'], canvas: '1280 &times; 720 px', note: ['Studio-style product renders focused on getting gem and metal materials to read correctly under soft lighting.'], moodboard: ['Lighting Ref', 'Material Swatches', 'Composition Ref'], workflow: [['Step 01','Modeling','Blocked out base geometry for each piece.'],['Step 02','Materials & Lighting','Dialed in metal, gem, and fabric shaders under a three-point studio setup.'],['Step 03','Render & Composite','Final render pass with light color correction in Photoshop.']] },
  sandbox:      { eyebrow: 'Section // 05', title: 'SANDBOX', tags: 'WIP &bull; Shaders &bull; Unfiltered Logs', desc: 'Raw experiments and in-progress work, unfiltered.', challenge: 'Packaging dielines look fine on screen but often fail in print due to bleed and fold tolerance issues.', approach: 'Built and physically test-printed the die-line at full scale, checking fold creases and bleed margins by hand.', outcome: 'A print-tested template that\u2019s nearly ready to standardize for future adoptable character packaging.', project: 'Adoptable Box Template', tools: ['Adobe Illustrator', 'Figma'], canvas: '3508 &times; 2481 px', note: ['A printable packaging template, still being tested for bleed and fold accuracy before it graduates to the main Portfolio.'], moodboard: ['Fold Reference', 'Print Bleed Test', 'Character Sketch'], workflow: [['Step 01','Template Draft','Built the die-line in Illustrator from reference measurements.'],['Step 02','Character Art','Added the line-art mascot and pattern fills.'],['Step 03','Print Test','Testing physical fold and bleed accuracy.']] },
};
const categoryOrder = ['branding','illustration','interface','renders','sandbox'];
let activeCategoryKey = 'branding';

const racePreviews = document.querySelectorAll('.race-preview-img');
const showcaseHeroTitle = document.getElementById('showcaseHeroTitle');
const showcaseHeroTools = document.getElementById('showcaseHeroTools');
const raceEyebrowEl = document.getElementById('raceEyebrow');
const raceTitleEl = document.getElementById('raceTitle');
const raceTagsEl = document.getElementById('raceTags');
const raceDescEl = document.getElementById('raceDesc');
const showcaseProjectsEl = document.getElementById('showcaseProjects');
const showcaseViewProjectBtn = document.getElementById('showcaseViewProjectBtn');
const showcaseHero = document.querySelector('.showcase-hero');

const projectDetailBack = document.getElementById('projectDetailBack');
const projectDetailImg = document.getElementById('projectDetailImg');
const projectDetailTitle = document.getElementById('projectDetailTitle');
const projectDetailCat = document.getElementById('projectDetailCat');
const projectDetailDesc = document.getElementById('projectDetailDesc');
const projectDetailTools = document.getElementById('projectDetailTools');

function renderShowcaseProjects(key) {
  const d = raceData[key];
  const img = document.querySelector('.race-preview-img[data-key="' + key + '"]');
  const imgSrc = img ? img.src : '';
  showcaseHeroTitle.textContent = d.project;
  showcaseHeroTools.innerHTML = d.tools.map(t => '<span class="tool-chip">' + t + '</span>').join('');
  showcaseProjectsEl.innerHTML = '';
  const item = document.createElement('div');
  item.className = 'showcase-item';
  item.innerHTML = '<div class="showcase-item-thumb"><span class="showcase-item-num">01</span><img src="' + imgSrc + '" alt="" /></div>';
  item.addEventListener('click', () => openProjectDetail(key));
  showcaseProjectsEl.appendChild(item);
}

showcaseViewProjectBtn.addEventListener('click', () => openProjectDetail(activeCategoryKey));
if (showcaseHero) {
  showcaseHero.addEventListener('click', () => openProjectDetail(activeCategoryKey));
}

const pdLightbox = document.getElementById('pdLightbox');
const pdLightboxImg = document.getElementById('pdLightboxImg');
const pdHero = document.getElementById('pdHero');
pdHero.addEventListener('click', () => {
  pdLightboxImg.src = projectDetailImg.src;
  pdLightbox.classList.add('active');
});
pdLightbox.addEventListener('click', () => pdLightbox.classList.remove('active'));

const projectDetailShare = document.getElementById('projectDetailShare');
projectDetailShare.addEventListener('click', () => {
  projectDetailShare.textContent = 'Link Copied!';
  setTimeout(() => { projectDetailShare.textContent = 'Share Project'; }, 1800);
});

function openProjectDetail(key) {
  const d = raceData[key];
  if (!d) return;
  activeCategoryKey = key;
  document.getElementById('pdBreadcrumb').innerHTML =
    '<a data-action="toGrid">Portfolio</a><span class="crumb-sep">/</span>' +
    '<a data-action="toCategory" data-key="' + key + '">' + d.title + '</a><span class="crumb-sep">/</span>' +
    '<span class="crumb-current">' + d.project + '</span>';
  const img = document.querySelector('.race-preview-img[data-key="' + key + '"]');
  projectDetailImg.src = img ? img.src : '';
  projectDetailTitle.textContent = d.project;
  projectDetailCat.textContent = d.title;
  projectDetailDesc.textContent = d.desc;
  projectDetailTools.innerHTML = d.tools.map(t => '<span class="tool-chip">' + t + '</span>').join('');
  document.getElementById('pdMetaCategory').textContent = d.title;
  document.getElementById('pdMetaCanvas').innerHTML = d.canvas;
  document.getElementById('pdNote').innerHTML = d.note.map(p => '<p>' + p + '</p>').join('');
  document.getElementById('pdCaseGrid').innerHTML =
    '<div class="pd-case-item"><span class="pd-case-label">Challenge</span><p>' + d.challenge + '</p></div>' +
    '<div class="pd-case-item"><span class="pd-case-label">Approach</span><p>' + d.approach + '</p></div>' +
    '<div class="pd-case-item"><span class="pd-case-label">Outcome</span><p>' + d.outcome + '</p></div>';
  document.getElementById('pdMoodboard').innerHTML = d.moodboard.map(m => '<div class="pd-moodboard-item">[ ' + m + ' ]</div>').join('');
  document.getElementById('pdWorkflow').innerHTML = d.workflow.map(w =>
    '<div class="pd-workflow-card"><div class="pd-workflow-thumb">[ ' + w[1] + ' ]</div>' +
    '<div class="pd-workflow-content"><span>' + w[0] + '</span><h4>' + w[1] + '</h4><p>' + w[2] + '</p></div></div>'
  ).join('');

  const idx = categoryOrder.indexOf(key);
  const prevKey = categoryOrder[(idx - 1 + categoryOrder.length) % categoryOrder.length];
  const nextKey = categoryOrder[(idx + 1) % categoryOrder.length];
  const pag = document.getElementById('pdPagination');
  pag.innerHTML =
    '<a class="pd-nav-card prev" data-key="' + prevKey + '"><span>&larr; Previous Project</span><strong>' + raceData[prevKey].project + '</strong></a>' +
    '<a class="pd-nav-card next" data-key="' + nextKey + '"><span>Next Project &rarr;</span><strong>' + raceData[nextKey].project + '</strong></a>';
  pag.querySelectorAll('.pd-nav-card').forEach(c => c.addEventListener('click', () => openProjectDetail(c.dataset.key)));

  portfolioDetail.style.display = 'none';
  projectDetailView.style.display = '';
}
projectDetailBack.addEventListener('click', () => {
  projectDetailView.style.display = 'none';
  portfolioDetail.style.display = '';
});

function selectRaceOption(key) {
  const d = raceData[key];
  if (!d) return;
  activeCategoryKey = key;
  raceEyebrowEl.textContent = d.eyebrow;
  raceTitleEl.textContent = d.title;
  raceTagsEl.innerHTML = d.tags;
  raceDescEl.textContent = d.desc;
  racePreviews.forEach(img => img.classList.toggle('active', img.dataset.key === key));
  renderShowcaseProjects(key);
  document.getElementById('showcaseBreadcrumb').innerHTML =
    '<a data-action="toGrid">Portfolio</a><span class="crumb-sep">/</span><span class="crumb-current">' + d.title + '</span>';
}

function openPortfolioDetail(key) {
  selectRaceOption(key);
  portfolioGrid.style.display = 'none';
  portfolioNumeral.style.display = 'none';
  portfolioDetail.style.display = '';
}
function closePortfolioDetail() {
  portfolioDetail.style.display = 'none';
  portfolioGrid.style.display = '';
  portfolioNumeral.style.display = '';
}

document.querySelectorAll('#portfolioGrid .port-card').forEach(card => {
  card.addEventListener('click', () => openPortfolioDetail(card.dataset.key));
});
portfolioDetailBack.addEventListener('click', closePortfolioDetail);

document.querySelectorAll('#portfolioSub .sub-item[data-key]').forEach(subItem => {
  subItem.addEventListener('click', (e) => {
    e.stopPropagation();
    showPortfolio();
    openPortfolioDetail(subItem.dataset.key);
    document.querySelectorAll('#portfolioSub .sub-item').forEach(s => s.classList.remove('selected'));
    subItem.classList.add('selected');
    if (window.innerWidth <= 720) sidebar.classList.remove('expanded');
  });
});

const themeBtnLabel = document.getElementById('themeBtnLabel');
const themeIconDark = document.querySelector('.theme-icon-dark');
const themeIconLight = document.querySelector('.theme-icon-light');

function applyThemeUI() {
  root.setAttribute('data-theme', dark ? 'dark' : 'light');
  themeBtnLabel.textContent = dark ? 'Light mode' : 'Dark mode';
  themeIconDark.style.display = dark ? 'none' : '';
  themeIconLight.style.display = dark ? '' : 'none';
}

let dark = false;
try {
  const savedTheme = localStorage.getItem('mk-theme');
  if (savedTheme === 'dark') dark = true;
} catch (e) {}
applyThemeUI();

themeBtn.addEventListener('click', () => {
  dark = !dark;
  applyThemeUI();
  try { localStorage.setItem('mk-theme', dark ? 'dark' : 'light'); } catch (e) {}
});

document.querySelectorAll('.breadcrumb-trail').forEach(trail => {
  trail.addEventListener('click', (e) => {
    const link = e.target.closest('a[data-action]');
    if (!link) return;
    const action = link.dataset.action;
    if (action === 'toGrid') {
      projectDetailView.style.display = 'none';
      closePortfolioDetail();
    } else if (action === 'toCategory') {
      projectDetailView.style.display = 'none';
      openPortfolioDetail(link.dataset.key);
    } else if (action === 'toSandbox') {
      sandboxDetailView.style.display = 'none';
      showSandbox();
    }
  });
});

function recomputeStats() {
  const allProjects = [
    ...Object.values(raceData).map(d => ({ tools: d.tools })),
    ...Object.values(sandboxData).map(d => ({ tools: d.tools })),
  ];
  const projectCount = allProjects.length;
  const categoryCount = Object.keys(raceData).length;
  const toolSet = new Set();
  allProjects.forEach(p => p.tools.forEach(t => toolSet.add(t)));
  document.getElementById('statProjects').textContent = projectCount;
  document.getElementById('statCategories').textContent = categoryCount;
  document.getElementById('statTools').textContent = toolSet.size;
  const toolList = Array.from(toolSet);
  document.getElementById('statToolsSub').textContent = toolList.slice(0, 4).join(' \u2022 ') + (toolList.length > 4 ? ' \u2022 ...' : '');
}
recomputeStats();

document.querySelectorAll('#highlightsGrid .highlight-card[data-nav]').forEach(card => {
  card.addEventListener('click', () => {
    const nav = card.dataset.nav;
    if (nav === 'sandbox-characterStudy') {
      showSandbox();
      openSandboxDetail('characterStudy');
    } else {
      showPortfolio();
      openPortfolioDetail(nav);
      openProjectDetail(nav);
    }
  });
});
