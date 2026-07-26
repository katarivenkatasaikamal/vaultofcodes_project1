// ============ DATA ===========
const projects = [
  { id:1, cat:'shortform', catLabel:'Short-Form', title:'Hook in 0.8s', desc:'A 22-second reel built entirely around a pattern-interrupt opening frame. 4.2M views, 61% avg watch-through.', dur:'0:22', grad:'linear-gradient(135deg,#ff3355,#7a0f2b)' },
  { id:2, cat:'longform', catLabel:'Long-Form', title:'The 40-Minute Deep Dive', desc:'Chaptered YouTube long-form edit with motion-graphic lower-thirds and pacing designed to hold retention past minute 20.', dur:'41:08', grad:'linear-gradient(135deg,#2b2f77,#0a0a0c)' },
  { id:3, cat:'gaming', catLabel:'Gaming', title:'Clutch Compilation Vol. 4', desc:'Frame-synced kill-cams, whip pans, and beat-matched SFX cut to a rising trap edit for a 340K-follower gaming channel.', dur:'1:14', grad:'linear-gradient(135deg,#39d98a,#0a3d24)' },
  { id:4, cat:'football', catLabel:'Football Edit', title:'Matchday Highlights', desc:'Slow-mo goal sequences with crowd-audio layering and a broadcast-style scoreboard overlay, delivered same-night.', dur:'2:03', grad:'linear-gradient(135deg,#d4a24c,#5c3d0f)' },
  { id:5, cat:'ecommerce', catLabel:'eCommerce Ad', title:'Unbox & Convert', desc:'Product-first UGC-style ad edit optimized for Meta placements — hook, feature stack, offer, all inside 15 seconds.', dur:'0:15', grad:'linear-gradient(135deg,#ff8a3d,#7a2e0f)' },
  { id:6, cat:'documentary', catLabel:'Documentary', title:'Field Notes: A Portrait', desc:'Observational-style documentary edit with natural sound design and a muted, film-grain color treatment.', dur:'8:47', grad:'linear-gradient(135deg,#6b6b63,#1a1a19)' },
  { id:7, cat:'colorgrade', catLabel:'Color Grading', title:'Teal & Amber Pass', desc:'Full grade pass on client-supplied footage — custom LUT build, skin-tone protection, and shot-to-shot matching.', dur:'—', grad:'linear-gradient(135deg,#1e8a8a,#0f3d3d)' },
  { id:8, cat:'anime', catLabel:'Anime', title:'AMV: Static Bloom', desc:'Beat-synced anime music video with masked transitions and hand-timed sakuga cuts on the drop.', dur:'2:41', grad:'linear-gradient(135deg,#c23dd4,#3d0f5c)' },
  { id:9, cat:'ads', catLabel:'Ad Film', title:'Brand Spot: Launch Day', desc:'30-second broadcast-style ad film with custom typography animation and a licensed sync track.', dur:'0:30', grad:'linear-gradient(135deg,#3d6bd4,#0f1e5c)' },
  { id:10, cat:'shortform', catLabel:'Short-Form', title:'POV: The Reveal', desc:'Whip-pan reveal edit with captions timed to speech cadence, built for TikTok-first distribution.', dur:'0:34', grad:'linear-gradient(135deg,#ff3355,#3d0f2b)' },
  { id:11, cat:'gaming', catLabel:'Gaming', title:'Ranked Grind: Episode 12', desc:'Episodic gaming series edit with recurring intro sting and dynamic zoom punches on key plays.', dur:'12:56', grad:'linear-gradient(135deg,#39d98a,#123d2f)' },
  { id:12, cat:'ecommerce', catLabel:'eCommerce Ad', title:'Feature Stack: Skincare', desc:'Macro product shots cut to a clean, minimal grade with on-screen ingredient callouts.', dur:'0:20', grad:'linear-gradient(135deg,#ff8a3d,#3d1a0f)' },
];

const grid = document.getElementById('workGrid');
const ticks = document.querySelectorAll('.tick');

function renderCards(list){
  grid.innerHTML = list.map((p,i) => `
    <div class="card" data-cat="${p.cat}" data-id="${p.id}" style="animation-delay:${i*0.05}s">
      <div class="card-thumb" style="background:${p.grad}"></div>
      <div class="card-scrim"></div>
      <span class="card-dur">${p.dur}</span>
      <div class="card-play"></div>
      <div class="card-meta">
        <span class="card-cat">${p.catLabel}</span>
        <h3 class="card-title">${p.title}</h3>
      </div>
    </div>
  `).join('');
  attachCardEvents();
}
renderCards(projects);

// ============ FILTER ============
ticks.forEach(tick => {
  tick.addEventListener('click', () => {
    ticks.forEach(t => t.classList.remove('active'));
    tick.classList.add('active');
    const filter = tick.dataset.filter;
    const filtered = filter === 'all' ? projects : projects.filter(p => p.cat === filter);
    renderCards(filtered);
  });
});

// ============ LIGHTBOX ============
const lightbox = document.getElementById('lightbox');
const lbPreview = document.getElementById('lightboxPreview');
const lbCat = document.getElementById('lightboxCat');
const lbTitle = document.getElementById('lightboxTitle');
const lbDesc = document.getElementById('lightboxDesc');
const lbClose = document.getElementById('lightboxClose');

function attachCardEvents(){
  document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('click', () => {
      const p = projects.find(x => x.id == card.dataset.id);
      if(!p) return;
      lbPreview.style.background = p.grad;
      lbCat.textContent = p.catLabel;
      lbTitle.textContent = p.title;
      lbDesc.textContent = p.desc;
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });
}
lbClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', e => { if(e.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', e => { if(e.key === 'Escape') closeLightbox(); });
function closeLightbox(){
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}

// ============ MOBILE MENU ============
const menuToggle = document.getElementById('menuToggle');
const siteNav = document.getElementById('siteNav');
menuToggle.addEventListener('click', () => {
  menuToggle.classList.toggle('open');
  siteNav.classList.toggle('open');
});
document.querySelectorAll('.site-nav a').forEach(a => {
  a.addEventListener('click', () => {
    menuToggle.classList.remove('open');
    siteNav.classList.remove('open');
  });
});

// ============ SCROLL PROGRESS (playhead) ============
const playhead = document.getElementById('playhead');
window.addEventListener('scroll', () => {
  const h = document.documentElement;
  const pct = (h.scrollTop) / (h.scrollHeight - h.clientHeight) * 100;
  playhead.style.width = pct + '%';
}, { passive: true });

// ============ STATS COUNTER ============
const statNums = document.querySelectorAll('.stat-num');
let counted = false;
function animateCounters(){
  if(counted) return;
  const statsSection = document.querySelector('.stats');
  const rect = statsSection.getBoundingClientRect();
  if(rect.top < window.innerHeight * 0.8){
    counted = true;
    statNums.forEach(num => {
      const target = parseInt(num.dataset.count);
      let current = 0;
      const step = Math.max(1, Math.ceil(target / 60));
      const interval = setInterval(() => {
        current += step;
        if(current >= target){ current = target; clearInterval(interval); }
        num.textContent = current;
      }, 20);
    });
  }
}
window.addEventListener('scroll', animateCounters, { passive: true });
animateCounters();