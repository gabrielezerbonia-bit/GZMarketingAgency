// Blocchi della home generati in build (vedi vite.config.js): la pagina arriva già completa,
// senza salti di layout e leggibile anche senza JavaScript.
import { AGENCY, PORTFOLIO, SERVICES, TRAITS, PROCESS_STEPS, PARTNER_SITES } from './config.js';

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const logo = (item) =>
  `<span class="logo" aria-hidden="true">${item.logo ? `<img src="${item.logo}" alt="" width="44" height="44" loading="lazy" decoding="async" />` : item.initials}</span>`;

const [featured, ...others] = PORTFOLIO;

export const BLOCKS = {
  WA: AGENCY.whatsappUrl().replace(/&/g, '&amp;'),

  FEATURED: `
    <button type="button" class="case-main" data-case="${featured.id}">
      <span class="case-main-num">4x</span>
      <span class="case-main-body">
        <span class="case-main-client">${logo(featured)}<span>${esc(featured.name)}<small>${esc(featured.sector)}</small></span></span>
        <strong>${esc(featured.headlineMetric)}</strong>
        <span class="case-main-text">${esc(featured.summary)}</span>
        <span class="more">Leggi il caso <span aria-hidden="true">→</span></span>
      </span>
    </button>`,

  CASES: others
    .map(
      (p) => `
    <button type="button" class="case-row" data-case="${p.id}">
      ${logo(p)}
      <span class="case-row-txt"><strong>${esc(p.shortName)}</strong><small>${esc(p.headlineMetric)}</small></span>
      <span class="arrow" aria-hidden="true">→</span>
    </button>`
    )
    .join(''),

  SERVICES: SERVICES.map(
    (s) => `
    <article class="srv${s.dark ? ' srv-dark' : ''}">
      <h3>${esc(s.title)}</h3>
      <p>${esc(s.desc)}</p>
      ${s.tags ? `<ul class="tags">${s.tags.map((t) => `<li>${t}</li>`).join('')}</ul>` : ''}
    </article>`
  ).join(''),

  STEPS: PROCESS_STEPS.map(
    (s) => `
    <li class="step">
      <span class="step-num" aria-hidden="true">${s.num}</span>
      <h3>${esc(s.title)}</h3>
      <p>${esc(s.desc)}</p>
    </li>`
  ).join(''),

  TRAITS: TRAITS.map((t) => `<li><strong>${esc(t.title)}</strong><span>${esc(t.desc)}</span></li>`).join(''),

  SITES: PARTNER_SITES.map(
    (s) => `<a class="site-link" href="${s.url}" target="_blank" rel="noopener">${logo(s)}<strong>${s.name}</strong><span class="arrow" aria-hidden="true">↗</span></a>`
  ).join(''),
};
