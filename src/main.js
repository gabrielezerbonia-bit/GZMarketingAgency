import { AGENCY, PORTFOLIO } from './config.js';

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => [...document.querySelectorAll(sel)];

// --- Pannello (casi studio) ---------------------------------
const sheet = $('#sheet');
function openSheet(kicker, html) {
  $('#sheet-kicker').textContent = kicker;
  $('#sheet-body').innerHTML = html;
  sheet.showModal();
  history.pushState({ overlay: 'sheet' }, '');
  $('#sheet-body').scrollTop = 0;
}
$('#sheet-close').addEventListener('click', () => sheet.close());
sheet.addEventListener('click', (e) => {
  if (e.target === sheet) sheet.close();
});

// Il tasto Indietro del telefono chiude il pannello o il menu, senza uscire dal sito.
sheet.addEventListener('close', () => {
  if (history.state?.overlay === 'sheet') history.back();
});
window.addEventListener('popstate', () => {
  if (sheet.open) sheet.close();
  if (document.documentElement.classList.contains('menu-open')) setMenu(false);
});

function caseHtml(item) {
  const msg = `Ciao Gabriele, ho visto il caso studio di ${item.shortName} sul tuo sito e vorrei prenotare una consulenza gratuita di 30 minuti.`;
  return `
    <div class="cs-head">
      <span class="logo">${item.logo ? `<img src="${item.logo}" alt="" width="60" height="60" />` : item.initials}</span>
      <div><h2 id="sheet-title">${item.name}</h2><p>${item.sector}</p></div>
    </div>
    ${item.stats ? `<div class="cs-stats">${item.stats.map((s) => `<div><strong>${s.n}</strong><span>${s.l}</span></div>`).join('')}</div>` : ''}
    <p class="cs-summary">${item.summary}</p>
    ${item.story.map((p) => `<p>${p}</p>`).join('')}
    <h3>Risultati e attività</h3>
    <ul class="cs-results">${item.results.map((r) => `<li>${r}</li>`).join('')}</ul>
    <a class="btn" href="${AGENCY.whatsappUrl(msg)}" target="_blank" rel="noopener">Parliamo del tuo progetto</a>`;
}
$$('[data-case]').forEach((el) =>
  el.addEventListener('click', () => {
    const item = PORTFOLIO.find((p) => p.id === el.dataset.case);
    openSheet(`Caso studio · ${item.status}`, caseHtml(item));
  })
);

// --- Menu telefono ----------------------------------------------------------
const toggle = $('#menu-toggle');
const setMenu = (open) => {
  document.documentElement.classList.toggle('menu-open', open);
  toggle.setAttribute('aria-expanded', String(open));
};
const closeMenu = () => {
  setMenu(false);
  if (history.state?.overlay === 'menu') history.back();
};
toggle.addEventListener('click', () => {
  if (toggle.getAttribute('aria-expanded') === 'true') return closeMenu();
  setMenu(true);
  history.pushState({ overlay: 'menu' }, '');
});
$$('#nav a').forEach((a) =>
  a.addEventListener('click', (e) => {
    if (history.state?.overlay !== 'menu') return;
    e.preventDefault();
    setMenu(false);
    history.replaceState(null, '', a.hash);
    $(a.hash).scrollIntoView();
  })
);
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeMenu();
});
window.matchMedia('(min-width: 900px)').addEventListener('change', closeMenu);

// --- Fasi del metodo: scorrimento laterale nativo sul telefono --------------
const rail = $('#steps');
const cards = [...rail.children];
const count = $('#rail-count');
let current = 0;
const railObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) current = cards.indexOf(e.target);
    });
    count.textContent = `${current + 1} / ${cards.length}`;
  },
  { root: rail, threshold: 0.75 }
);
cards.forEach((c) => railObserver.observe(c));
$$('[data-rail]').forEach((b) =>
  b.addEventListener('click', () => rail.scrollBy({ left: Number(b.dataset.rail) * cards[0].offsetWidth }))
);

// --- Pulsante WhatsApp: nascosto dove c'è già quello grande -----------------
const visible = new Set();
const waObserver = new IntersectionObserver((entries) => {
  entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
  $('#wa-float').classList.toggle('is-off', visible.size > 0);
});
[$('.hero-actions'), $('#contatti'), $('.footer')].forEach((el) => waObserver.observe(el));

// --- Modulo: apre l'email già compilata -------------------------------------
if (window.matchMedia('(min-width: 900px)').matches) $('#form-box').open = true;
$('#contact-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const v = Object.fromEntries(new FormData(e.target));
  const subject = encodeURIComponent('Richiesta consulenza gratuita — GZ Marketing Agency');
  const body = encodeURIComponent(`Nome: ${v.nome}\nEmail: ${v.email}\nAzienda: ${v.business}\n\nMessaggio:\n${v.messaggio}`);
  $('#form-feedback').textContent = `Si apre la tua app email con il messaggio pronto. Se non succede, scrivi a ${AGENCY.email}`;
  window.location.href = `mailto:${AGENCY.email}?subject=${subject}&body=${body}`;
});

// Il sito precedente salvava qui la scelta sui cookie: non serve più.
try {
  localStorage.removeItem('cookieConsent');
} catch {}
