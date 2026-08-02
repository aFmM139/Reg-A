/* ============================================================
   SCRIPT.JS
   Lógica de la página — no necesitas tocar nada aquí.
   Todo el texto editable vive en content.js
   ============================================================ */

// Convierte texto plano en HTML seguro, y *texto entre asteriscos* en cursiva
function formatearCarta(texto){
  const escapado = texto
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
  return escapado.replace(/\*(.+?)\*/g, '<em>$1</em>');
}

// Rellenar textos desde CONFIG (definido en content.js)
document.getElementById('heroTitle').textContent = CONFIG.nombreDestinatario;
document.getElementById('letterName').textContent = CONFIG.nombreDestinatario;
document.getElementById('letterBody').innerHTML = formatearCarta(CONFIG.carta);
document.getElementById('letterSign').textContent = "— " + CONFIG.remitente;
document.getElementById('countdownNote').textContent = CONFIG.notaContador;

// Razones
const grid = document.getElementById('reasonsGrid');
CONFIG.razones.forEach((r, i) => {
  const card = document.createElement('div');
  card.className = 'reason-card';
  card.innerHTML = `<span class="reason-num">${String(i+1).padStart(2,'0')}</span>${r}`;
  grid.appendChild(card);
});

// Reveal on scroll
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in'); });
}, { threshold: 0.2 });
document.querySelectorAll('.reason-card').forEach(c => observer.observe(c));

// Countdown
function updateCountdown(){
  const end = new Date(CONFIG.fechaLimite).getTime();
  const now = Date.now();
  const diff = Math.max(0, end - now);
  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff % 86400000) / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  const s = Math.floor((diff % 60000) / 1000);
  document.getElementById('cd-days').textContent = String(d).padStart(2,'0');
  document.getElementById('cd-hours').textContent = String(h).padStart(2,'0');
  document.getElementById('cd-min').textContent = String(m).padStart(2,'0');
  document.getElementById('cd-sec').textContent = String(s).padStart(2,'0');
}
updateCountdown();
setInterval(updateCountdown, 1000);

// Petals
const petalsWrap = document.getElementById('petals');
const petalChars = ['♥','✦','❀'];
for(let i=0;i<14;i++){
  const p = document.createElement('span');
  p.className = 'petal';
  p.textContent = petalChars[Math.floor(Math.random()*petalChars.length)];
  p.style.left = Math.random()*100 + 'vw';
  p.style.animationDuration = (10 + Math.random()*10) + 's';
  p.style.animationDelay = (Math.random()*10) + 's';
  p.style.fontSize = (12 + Math.random()*14) + 'px';
  petalsWrap.appendChild(p);
}

// Envelope + letter overlay
const envelope = document.getElementById('envelope');
const overlay = document.getElementById('letterOverlay');
const closeBtn = document.getElementById('letterClose');
const musicBtn = document.getElementById('musicBtn');
const iconOn = document.getElementById('musicIconOn');
const iconOff = document.getElementById('musicIconOff');

const bgm = document.getElementById('bgm');
bgm.src = CONFIG.musicUrl;
document.getElementById('musicCredit').textContent = CONFIG.musicCredit;

let musicStarted = false;

function startMusic(){
  if (musicStarted) return;
  musicStarted = true;
  const playPromise = bgm.play();
  if (playPromise !== undefined){
    playPromise.then(() => {
      musicBtn.classList.add('visible');
    }).catch(() => {
      // el navegador bloqueó el autoplay: mostramos el botón para que
      // la persona lo active manualmente con un toque
      musicBtn.classList.add('visible');
      iconOn.style.display = 'none';
      iconOff.style.display = 'block';
    });
  } else {
    musicBtn.classList.add('visible');
  }
}

function toggleMusic(){
  if (bgm.paused){
    bgm.play().catch(()=>{});
    iconOn.style.display = 'block';
    iconOff.style.display = 'none';
  } else {
    bgm.pause();
    iconOn.style.display = 'none';
    iconOff.style.display = 'block';
  }
}

envelope.addEventListener('click', () => {
  envelope.classList.add('open');
  startMusic();
  setTimeout(() => { overlay.classList.add('show'); }, 550);
});

closeBtn.addEventListener('click', () => overlay.classList.remove('show'));
overlay.addEventListener('click', (e) => { if (e.target === overlay) overlay.classList.remove('show'); });
musicBtn.addEventListener('click', toggleMusic);