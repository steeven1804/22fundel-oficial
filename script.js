// Mobile menu
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
if (hamburger && navMenu) {
  hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
  });
  document.querySelectorAll('.nav-menu a').forEach(a => {
    a.addEventListener('click', () => {
      navMenu.classList.remove('active');
      hamburger.classList.remove('active');
    });
  });
}

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const href = anchor.getAttribute('href');
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// Countdown to Gala
const heroGala = document.querySelector('.hero-gala');
const heroAurora = document.querySelector('.hero-aurora');
const heroEl = heroAurora || heroGala;
if (heroEl) {
  const dateStr = heroEl.getAttribute('data-event-date');
  const eventDate = dateStr ? new Date(dateStr) : null;
  const ids = {
    days: document.getElementById('cd-days'),
    hours: document.getElementById('cd-hours'),
    mins: document.getElementById('cd-mins'),
    secs: document.getElementById('cd-secs')
  };
  function updateCountdown() {
    if (!eventDate) return;
    const now = new Date();
    const diff = eventDate - now;
    if (diff <= 0) {
      ids.days.textContent = '00';
      ids.hours.textContent = '00';
      ids.mins.textContent = '00';
      ids.secs.textContent = '00';
      triggerConfetti(180);
      return;
    }
    const d = Math.floor(diff / (1000*60*60*24));
    const h = Math.floor((diff / (1000*60*60)) % 24);
    const m = Math.floor((diff / (1000*60)) % 60);
    const s = Math.floor((diff / 1000) % 60);
    ids.days.textContent = String(d).padStart(2, '0');
    ids.hours.textContent = String(h).padStart(2, '0');
    ids.mins.textContent = String(m).padStart(2, '0');
    ids.secs.textContent = String(s).padStart(2, '0');
  }
  updateCountdown();
  setInterval(updateCountdown, 1000);
}

// Form submit (simulado)
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', e => {
    e.preventDefault();
    const submit = contactForm.querySelector('button[type="submit"]');
    const name = contactForm.querySelector('input[type="text"]').value.trim();
    const email = contactForm.querySelector('input[type="email"]').value.trim();
    if (!name || !email) { alert('Por favor completa nombre y correo.'); return; }
    const original = submit.textContent;
    submit.textContent = 'Enviando...'; submit.disabled = true;
    setTimeout(() => { alert('¡Gracias! Te contactaremos pronto.'); contactForm.reset(); submit.textContent = original; submit.disabled = false; }, 1500);
  });
}

// Confetti
let confettiRunning = false;
function triggerConfetti(count = 120) {
  const canvas = document.getElementById('confetti');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const w = canvas.width = canvas.offsetWidth;
  const h = canvas.height = canvas.offsetHeight;
  const colors = ['#ffd166', '#f2de8a', '#d4af37', '#ffffff'];
  const parts = Array.from({ length: count }).map(() => ({
    x: Math.random()*w,
    y: Math.random()*-h,
    r: Math.random()*6 + 2,
    c: colors[Math.floor(Math.random()*colors.length)],
    vx: (Math.random()-0.5)*1.2,
    vy: Math.random()*2 + 1.5,
    rot: Math.random()*Math.PI,
    vr: (Math.random()-0.5)*0.08
  }));
  confettiRunning = true;
  function frame() {
    if (!confettiRunning) return;
    ctx.clearRect(0,0,w,h);
    parts.forEach(p => {
      p.x += p.vx; p.y += p.vy; p.rot += p.vr;
      if (p.y > h+20) { p.y = -20; p.x = Math.random()*w; }
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.c;
      ctx.fillRect(-p.r/2, -p.r/2, p.r, p.r*0.6);
      ctx.restore();
    });
    requestAnimationFrame(frame);
  }
  frame();
}
// Start subtle confetti on load
window.addEventListener('load', () => triggerConfetti(90));

// Intensify on RSVP click
const rsvp = document.getElementById('btn-rsvp');
if (rsvp) rsvp.addEventListener('click', () => triggerConfetti(160));

// Lightbox for gallery
// (Galería desactivada por solicitud)

// Minor UI helpers
const style = document.createElement('style');
style.textContent = `
  .hamburger.active span:nth-child(1){transform:rotate(-45deg) translate(-5px,6px)}
  .hamburger.active span:nth-child(2){opacity:0}
  .hamburger.active span:nth-child(3){transform:rotate(45deg) translate(-5px,-6px)}
`;
document.head.appendChild(style);

// Tilt cards
function bindTilt(el) {
  const rect = () => el.getBoundingClientRect();
  el.addEventListener('mousemove', e => {
    const r = rect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `rotateY(${x*10}deg) rotateX(${ -y*10}deg)`;
  });
  el.addEventListener('mouseleave', () => {
    el.style.transform = 'rotateY(0deg) rotateX(0deg)';
  });
}
document.querySelectorAll('.tilt-card').forEach(bindTilt);

// Parallax layers
const pl = document.querySelectorAll('.parallax-layer');
window.addEventListener('mousemove', e => {
  const cx = window.innerWidth/2;
  const cy = window.innerHeight/2;
  const dx = (e.clientX - cx)/cx;
  const dy = (e.clientY - cy)/cy;
  pl.forEach((el, i) => {
    const depth = (i+1)*8;
    el.style.transform = `translate(${dx*depth}px, ${dy*depth}px)`;
  });
});

// Magnetic buttons
document.querySelectorAll('.magnetic').forEach(btn => {
  btn.addEventListener('mousemove', e => {
    const rect = btn.getBoundingClientRect();
    const mx = ((e.clientX - rect.left)/rect.width*100).toFixed(1)+'%';
    const my = ((e.clientY - rect.top)/rect.height*100).toFixed(1)+'%';
    btn.style.setProperty('--mx', mx);
    btn.style.setProperty('--my', my);
  });
});

// Cursor glow follows mouse
window.addEventListener('mousemove', e => {
  document.documentElement.style.setProperty('--cx', e.clientX + 'px');
  document.documentElement.style.setProperty('--cy', e.clientY + 'px');
});

// Spark trail near hero for a more dynamic feel
const hero = document.querySelector('.hero');
let lastSpark = 0;
const maxSparks = 16;
function spawnSpark(x, y) {
  const s = document.createElement('span');
  s.className = 'spark';
  s.style.left = x + 'px';
  s.style.top = y + 'px';
  s.style.width = (Math.random()*6 + 6) + 'px';
  s.style.height = s.style.width;
  document.body.appendChild(s);
  setTimeout(() => s.remove(), 600);
}
function onHeroMove(e){
  const now = performance.now();
  if (now - lastSpark > 60) { spawnSpark(e.clientX, e.clientY); lastSpark = now; }
  // keep DOM lean
  const sparks = document.querySelectorAll('.spark');
  if (sparks.length > maxSparks) {
    for (let i = 0; i < sparks.length - maxSparks; i++) sparks[i].remove();
  }
}
if (hero) hero.addEventListener('mousemove', onHeroMove);

// Extra confetti when interacting with hero elements
const heroTitle = document.querySelector('.hero-title');
if (heroTitle) {
  heroTitle.addEventListener('mouseenter', () => triggerConfetti(120));
}
const heroCard = document.querySelector('.hero-visual .tilt-card');
if (heroCard) {
  heroCard.addEventListener('mouseenter', () => triggerConfetti(100));
}

// Reveal on scroll
const revealEls = document.querySelectorAll('[data-reveal]');
revealEls.forEach(el => el.classList.add('reveal'));
const io = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('reveal-in');
  });
}, { threshold: 0.12 });
revealEls.forEach(el => io.observe(el));

// Scroll progress + direction to tweak ticker speed
const progressBar = document.querySelector('.scroll-progress span');
let lastY = window.scrollY;
function onScroll() {
  const doc = document.documentElement;
  const max = (doc.scrollHeight - doc.clientHeight) || 1;
  const ratio = Math.min(1, Math.max(0, window.scrollY / max));
  if (progressBar) progressBar.style.width = (ratio*100).toFixed(1) + '%';
  const dirDown = window.scrollY > lastY;
  document.documentElement.style.setProperty('--ticker-speed', dirDown ? '16s' : '24s');
  lastY = window.scrollY;
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// ===== Agenda: mejorar visual y formato de fecha/ciudad =====
function rewriteAgenda(){
  const tl = document.querySelector('.agenda .timeline');
  if (!tl) return;
  const events = [
    { day:'17', month:'noviembre', title:'Empieza la semana de fiestas de FUNDEL', time:'9:00', city:'Todas las sedes' },
    { day:'17', month:'noviembre', title:'Master Class Servicio al Cliente', time:'19:00', city:'Online' },
    { day:'18', month:'noviembre', title:'Conferencia de Mujeres', time:'10:00 – 12:30', city:'Ambato' },
    { day:'18', month:'noviembre', title:'Master Class Tablas Dinámicas', time:'19:00', city:'Online' },
    { day:'19', month:'noviembre', title:'Gira de Observación a PRONAVID', time:'8:30 – 13:00', city:'Ambato' },
    { day:'19', month:'noviembre', title:'Café con los instructores en la tarde', time:'18:30', city:'Ambato' },
    { day:'19', month:'noviembre', title:'Gestión Efectiva de Cobranza', time:'19:00', city:'Online' },
    { day:'20', month:'noviembre', title:'Evento Preuniversitario en Municipio', time:'16:00', city:'Latacunga' },
    { day:'20', month:'noviembre', title:'Master Class Estimulación Temprana', time:'19:00', city:'Online' },
    { day:'22', month:'noviembre', title:'Conferencia de Salud', time:'10:00 – 12:00', city:'Ambato' },
    { day:'23', month:'noviembre', title:'Festejo con los alumnos de FUNDEL', time:'Según agenda', city:'Todas las sedes' },
    { day:'25', month:'noviembre', title:'Conferencia “No violencia a la mujer”', time:'15:00 – 18:00', city:'Ambato' },
    { day:'26', month:'noviembre', title:'Acción de Gracias + Homenaje al Fundador', time:'8:00 – 12:00', city:'Latacunga' },
    { day:'27', month:'noviembre', title:'Conferencia Contabilidad desde cero para emprendedores', time:'16:00 – 18:00', city:'Latacunga' },
    { day:'27', month:'noviembre', title:'Conferencia Manejo de IA', time:'16:00 – 18:00', city:'Ambato' },
    { day:'28', month:'noviembre', title:'Rumboterapia + Desayuno institucional', time:'8:00', city:'Ambato' },
    { day:'28', month:'noviembre', title:'Conferencia “Chocolate para el alma”', time:'16:00', city:'Ambato' },
    { day:'29', month:'noviembre', title:'Conferencia de Salud', time:'10:00 – 12:00', city:'Latacunga' },
    { day:'29', month:'noviembre', title:'Baile de Gala – Personal FUNDEL y excolaboradores', time:'17:00', city:'Ambato' },
    { day:'5', month:'diciembre', title:'Conferencia de Salud', time:'10:00 – 12:00', city:'Riobamba' },
    { day:'6', month:'diciembre', title:'2do tratado 22 años: personal + instructores', time:'16:00', city:'Riobamba' },
    { day:'9', month:'diciembre', title:'Conferencia contabilidad desde cero para emprendedores', time:'15:00 – 18:00', city:'Puyo' },
    { day:'11', month:'diciembre', title:'Desayuno amazónico con los instructores', time:'8:00 – 9:30', city:'Puyo' }
  ];
  tl.innerHTML = events.map(ev => (
    `<article class="time-card" data-reveal>
      <div class="time-head">
        <span class="pill" data-day="${ev.day}" data-month="${ev.month}" data-time="${ev.time}" data-city="${ev.city}">${ev.day} ${ev.month.slice(0,3)}</span>
        <h3>“${ev.title}”</h3>
      </div>
    </article>`
  )).join('');
}
rewriteAgenda();
function enhanceAgenda(){
  const cards = document.querySelectorAll('.agenda .time-card');
  const MONTH_ABBR = {
    'enero':'ENE','febrero':'FEB','marzo':'MAR','abril':'ABR','mayo':'MAY','junio':'JUN','julio':'JUL','agosto':'AGO',
    'septiembre':'SEP','setiembre':'SEP','octubre':'OCT','noviembre':'NOV','diciembre':'DIC'
  };
  cards.forEach(card => {
    const head = card.querySelector('.time-head');
    if (!head) return;
    const pill = head.querySelector('.pill');
    if (!pill) return;
    const raw = pill.textContent.trim();
    // Preferir data-attributes si existen
    let day = pill.dataset.day;
    let month = pill.dataset.month;
    let time = pill.dataset.time;
    let city = pill.dataset.city;
    let abbr;
    if (day && month) {
      const normMonth = month.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
      abbr = MONTH_ABBR[normMonth] || (month.length<=3 ? month.toUpperCase() : month.toUpperCase());
    } else {
      // Compatibilidad con formato anterior
      const m2 = raw.match(/(\d{1,2})\s+de\s+([a-záéíóú]+)(?:\s*–\s*([^()]+))?(?:\s*\(([^)]+)\))?/i);
      if (!m2) return;
      day = m2[1]; month = m2[2]; time = m2[3]; city = m2[4];
      const normMonth = month.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
      abbr = MONTH_ABBR[normMonth] || month.toUpperCase();
    }
    // remover calificativos como "mañana" o "tarde" si vienen en ciudad o tiempo
    if (city && /(mañana|tarde)/i.test(city)) city = city.replace(/\s*\(?(mañana|tarde)\)?/gi,'').trim();
    if (time && /(mañana|tarde)/i.test(time)) time = time.replace(/\s*\(?(mañana|tarde)\)?/gi,'').trim();
    const badge = document.createElement('div');
    badge.className = 'date-badge';
    badge.innerHTML = `<span class="day">${day}</span><span class="month">${abbr}</span>`;
    head.replaceChild(badge, pill);
    // Pie de tarjeta con hora izquierda y ciudad derecha
    const footer = document.createElement('div');
    footer.className = 'card-footer';
    const left = document.createElement('div');
    left.className = 'footer-left';
    const right = document.createElement('div');
    right.className = 'footer-right';
    if (time) {
      const timeChip = document.createElement('span');
      timeChip.className = 'time-chip';
      timeChip.innerHTML = `<i class="fa-solid fa-clock"></i> ${time.trim()}`;
      left.appendChild(timeChip);
    }
    if (city) {
      const cityChip = document.createElement('span');
      cityChip.className = 'city-chip';
      cityChip.innerHTML = `<i class="fa-solid fa-location-dot"></i> ${city}`;
      right.appendChild(cityChip);
    }
    footer.appendChild(left);
    footer.appendChild(right);
    const p = card.querySelector('p');
    if (p) p.remove();
    (p ? p.after(footer) : head.after(footer));
    // Microinteracción sutil
    card.addEventListener('mouseenter', () => triggerConfetti(70));
  });
}
enhanceAgenda();

// ===== Juego: Atrapa las estrellas =====
const game = (() => {
  const canvas = document.getElementById('game-canvas');
  const startBtn = document.getElementById('game-start');
  const resetBtn = document.getElementById('game-reset');
  const scoreEl = document.getElementById('game-score');
  const timeEl = document.getElementById('game-time');
  if (!canvas || !startBtn || !resetBtn) return;
  const ctx = canvas.getContext('2d');
  const W = canvas.width; const H = canvas.height;
  let stars = []; let running = false; let score = 0; let time = 20; let tickId = 0; let spawnId = 0; let timerId = 0;
  function rand(a,b){ return Math.random()*(b-a)+a; }
  function makeStar(){
    const r = rand(8,16);
    return { x: rand(r, W-r), y: rand(r, H-r), r, vx: rand(-1.2,1.2), vy: rand(-1,1), life: rand(3,6) };
  }
  function draw(){
    ctx.clearRect(0,0,W,H);
    // background sparkles
    ctx.fillStyle = 'rgba(255,255,255,.08)';
    for(let i=0;i<40;i++){ ctx.fillRect(rand(0,W), rand(0,H), 1, 1); }
    stars.forEach(s => {
      s.x += s.vx; s.y += s.vy; s.life -= 0.016;
      if (s.x < s.r || s.x > W-s.r) s.vx *= -1;
      if (s.y < s.r || s.y > H-s.r) s.vy *= -1;
      ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI*2);
      const grd = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r);
      grd.addColorStop(0, '#fff'); grd.addColorStop(.5, '#f2de8a'); grd.addColorStop(1, 'rgba(212,175,55,.2)');
      ctx.fillStyle = grd; ctx.fill();
    });
    stars = stars.filter(s => s.life > 0);
  }
  function tick(){ draw(); tickId = requestAnimationFrame(tick); }
  function spawn(){ if (stars.length < 12) stars.push(makeStar()); }
  function start(){
    if (running) return; running = true; score = 0; time = 20; stars = []; scoreEl.textContent = score; timeEl.textContent = time;
    tick(); spawnId = setInterval(spawn, 350); timerId = setInterval(() => { time--; timeEl.textContent = time; if (time<=0) end(); }, 1000);
  }
  function end(){ running = false; cancelAnimationFrame(tickId); clearInterval(spawnId); clearInterval(timerId); triggerConfetti(140); }
  function reset(){ running = false; cancelAnimationFrame(tickId); clearInterval(spawnId); clearInterval(timerId); stars = []; score = 0; time = 20; scoreEl.textContent = score; timeEl.textContent = time; draw(); }
  canvas.addEventListener('click', e => {
    if (!running) return; const rect = canvas.getBoundingClientRect(); const x = e.clientX - rect.left; const y = e.clientY - rect.top;
    for (let i = stars.length-1; i>=0; i--) { const s = stars[i]; const dx = x - s.x; const dy = y - s.y; if (dx*dx + dy*dy <= s.r*s.r) { stars.splice(i,1); score++; scoreEl.textContent = score; if (score % 5 === 0) triggerConfetti(100); break; } }
  });
  startBtn.addEventListener('click', start);
  resetBtn.addEventListener('click', reset);
  draw();
})();

// Votaciones removidas por solicitud