// Genera la web estática de OneReserve.
//   dist/onereserve.es  → castellano en la raíz e inglés en /en/
//   dist/onereserve.cat → catalán
// Uso: node build.mjs            (enlaces entre idiomas a los dominios reales)
//      node build.mjs --preview  (enlaces entre idiomas a localhost:4321 y :4322)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import es from './src/content/es.mjs';
import extra, { saludos } from './src/content/destacados.mjs';
import legalText from './src/content/legal.mjs';
import sitio from './src/content/sitio.mjs';
import seguimiento from './src/seguimiento.mjs';
import seo from './src/content/seo.mjs';
import firma from './src/content/firma.mjs';
import blog from './src/content/blog.mjs';
import chatbot from './src/content/chatbot.mjs';
import preguntas from './src/content/preguntas.mjs';
import imagenes from './src/content/imagenes-blog.mjs';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
// Versión de cada archivo según su contenido: al cambiar, la dirección cambia y el navegador no usa la copia vieja
// (el servidor guarda CSS, JS e imágenes una hora en caché).
const ver = (f) => createHash('sha1').update(fs.readFileSync(path.join(ROOT, f))).digest('hex').slice(0, 8);
const V = { css: ver('src/styles.css'), js: ver('src/app.js'), logo: ver('src/assets/logo.png') };
const PREVIEW = process.argv.includes('--preview');
// onereserve.cat todavía no apunta a este servidor: hasta entonces el catalán se sirve en onereserve.es/ca/.
// Cuando el dominio .cat esté conectado, generar con --cat (el catalán pasa a la raíz de onereserve.cat).
const CAT_LIVE = process.argv.includes('--cat');
const APP_URL = 'https://onereserve.cloud';
const FORM_ENDPOINT = '/api/contact'; // Servicio de contacto del servidor de la web (el mismo que usa la web actual). Vacío: abre el correo.
const MAIL = 'admin@onereserve.es';

const langs = [es];
for (const l of ['ca', 'en']) {
  const f = path.join(ROOT, 'src/content', l + '.mjs');
  if (fs.existsSync(f)) langs.push((await import('file:///' + f.replace(/\\/g, '/'))).default);
  else console.warn('Falta el contenido de', l);
}
// Los dos destacados (app propia y avisos multiidioma) pasan a ser las dos primeras funciones.
for (const c of langs) {
  const x = extra[c.lang];
  c.x = sitio[c.lang];
  c.blog = blog[c.lang] || null; // el blog solo existe en castellano y catalán
  if (c.blog) c.paths.blog = c.blog.path;
  c.paths.cookies = c.x.path;
  c.hl = x.hl;
  const av = c.features.find((f) => f.id === 'avisos');
  Object.assign(av, { short: x.avisos.short, title: x.avisos.title, lead: x.avisos.lead });
  av.blocks.unshift(x.avisos.block);
  const fx = firma[c.lang];
  const bx = chatbot[c.lang];
  c.hl.title = bx.hlTitle; c.hl.firma = fx.hl; c.fm = fx.mock; c.hl.bot = bx.hl; c.bm = bx.mock;
  seo[c.lang]['f:firma'] = fx.seo; seo[c.lang]['f:chatbot'] = bx.seo;
  c.features = [x.app, av, fx.feature, bx.feature, ...c.features.filter((f) => f.id !== 'avisos')];
  c.pricing.inc.unshift(...x.pricingInc, fx.pricingInc);
  c.home.faq[2] = x.faqApp;
  c.home.faq.splice(3, 0, x.faqLang, fx.faq);
  for (const s of c.sectors) s.features = [...new Set(['app', 'avisos', 'firma', ...s.features])].slice(0, 6);
}
const DOMAIN = { es: 'onereserve.es', en: 'onereserve.es', ca: CAT_LIVE ? 'onereserve.cat' : 'onereserve.es' };
if (!CAT_LIVE) { const ca = langs.find((l) => l.lang === 'ca'); if (ca) { ca.site = 'https://onereserve.es'; ca.base = '/ca'; } }
const origin = (c) => (PREVIEW ? (DOMAIN[c.lang] === 'onereserve.cat' ? 'http://localhost:4322' : 'http://localhost:4321') : c.site);

// ---------- rutas ----------
const pagePath = (c, id) => {
  const p = c.paths;
  if (id === 'home') return '';
  if (id.startsWith('f:')) return p.features + '/' + c.features.find((f) => f.id === id.slice(2)).slug;
  if (id.startsWith('s:')) return p.sectors + '/' + c.sectors.find((s) => s.id === id.slice(2)).slug;
  if (id === 'blog' || id.startsWith('b:')) { if (!c.blog) return ''; return id === 'blog' ? p.blog : p.blog + '/' + c.blog.posts.find((x) => x.key === id.slice(2)).slug; }
  return p[id];
};
const url = (c, id) => c.base + '/' + (pagePath(c, id) ? pagePath(c, id) + '/' : '');
const abs = (c, id) => c.site + url(c, id);
const has = (c, id) => !(id === 'blog' || id.startsWith('b:')) || !!c.blog;

// ---------- iconos ----------
const svg = (d, s = 22) => `<svg aria-hidden="true" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const ICON = {
  agenda: svg('<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>'),
  app: svg('<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M9.5 7h2v2h-2zM12.5 7h2v2h-2zM9.5 10.5h2v2h-2zM12.5 10.5h2v2h-2zM11 18h2"/>'),
  reserva: svg('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>'),
  avisos: svg('<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>'),
  caja: svg('<rect x="2" y="5" width="20" height="14" rx="3"/><path d="M2 10h20M6 15h4"/>'),
  bonos: svg('<rect x="3" y="9" width="18" height="12" rx="2"/><path d="M12 9v12M3 13h18M12 9c-2-5-7-3-5 0M12 9c2-5 7-3 5 0"/>'),
  clientes: svg('<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>'),
  marketing: svg('<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>'),
  facturas: svg('<path d="M6 2h9l4 4v16H6z"/><path d="M14 2v5h5M9 12h7M9 16h7"/>'),
  stock: svg('<path d="M3 8l9-5 9 5v8l-9 5-9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>'),
  equipo: svg('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
  chatbot: svg('<rect x="4" y="7" width="16" height="12" rx="4"/><path d="M12 3v4M9 12.5v1M15 12.5v1M8 19l-2 3M16 19l2 3"/>'),
  firma: svg('<path d="M6 2h9l4 4v16H6z"/><path d="M14 2v5h5"/><path d="M9 17c1.5-3 2.5-3 3 0 .4-2 1.2-2 2 0h2"/>'),
};
const chev = '<svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M2.5 4.5 6 8l3.5-3.5"/></svg>';
const tick = '<svg aria-hidden="true" width="36" height="36" viewBox="0 0 36 36" fill="none"><circle cx="18" cy="18" r="18" fill="#D9FAF6"/><path d="M11 18l5 5 9-10" stroke="#0A7F75" stroke-width="3" stroke-linecap="round"/></svg>';

// ---------- piezas ----------
const blobs = `<div class="blob" style="width:520px;height:520px;background:#B9F5EE;left:-120px;top:80px"></div><div class="blob" style="width:460px;height:460px;background:#E4DBFF;right:-100px;top:20px;animation-delay:-5s"></div><div class="blob" style="width:380px;height:380px;background:#FFE3D6;left:40%;top:460px;animation-delay:-9s"></div>`;

// Funciones del menú de Soluciones, agrupadas en tres bloques (los nombres están en ui.megaGroups de cada idioma).
// Una función nueva que no esté en ninguna lista cae en el último bloque, para que nunca desaparezca del menú.
const MEGA_GROUPS = [
  ['agenda', 'reserva', 'app', 'chatbot', 'avisos'],
  ['clientes', 'firma', 'marketing', 'bonos'],
  ['caja', 'facturas', 'stock', 'equipo'],
];
const megaGroups = (c) => {
  const placed = new Set(MEGA_GROUPS.flat());
  const rest = c.features.filter((f) => !placed.has(f.id));
  return MEGA_GROUPS.map((ids, i) => ({
    name: c.ui.megaGroups[i],
    items: [...ids.map((id) => c.features.find((f) => f.id === id)).filter(Boolean), ...(i === MEGA_GROUPS.length - 1 ? rest : [])],
  }));
};

const header = (c, id) => `
<header class="top"><div class="wrap nav">
  <a class="logo" href="${url(c, 'home')}"><img src="/assets/logo.png?v=${V.logo}" alt="OneReserve" width="404" height="71" fetchpriority="high"></a>
  <button class="burger" aria-label="${c.ui.menu}" aria-expanded="false"><span></span><span></span><span></span></button>
  <nav class="menu" aria-label="${c.ui.menu}">
    <div class="has"><button aria-expanded="false" aria-haspopup="true">${c.ui.solutions} ${chev}</button>
      <div class="mega">
        <div class="mega-cols">
          ${megaGroups(c).map((g, i) => `<div class="mg mg${i + 1}"><h4>${g.name}</h4>
            ${g.items.map((f) => `<a class="mi" href="${url(c, 'f:' + f.id)}"><span class="ic">${ICON[f.id]}</span><span><strong>${f.name}</strong><small>${f.short}</small></span></a>`).join('')}
          </div>`).join('')}
        </div>
        <div class="mega-side"><h4>${c.ui.forBusiness}</h4>
          ${c.sectors.map((s) => `<a class="sl" href="${url(c, 's:' + s.id)}">${s.name}</a>`).join('')}
          <a class="sl" href="${url(c, 'features')}" style="color:var(--teal)">${c.ui.allFeatures} →</a>
          <a class="mega-cta" href="${url(c, 'demo')}"><strong>${c.ui.megaCtaT}</strong><span>${c.ui.megaCtaP} →</span></a>
        </div>
      </div>
    </div>
    <a href="${url(c, 'pricing')}">${c.ui.pricing}</a>
    ${c.blog ? `<a href="${url(c, 'blog')}">${c.blog.name}</a>` : ''}
    <a href="${url(c, 'about')}">${c.ui.about}</a>
    <a href="${url(c, 'contact')}">${c.ui.contact}</a>
  </nav>
  <div class="right">
    <div class="langs" aria-label="${c.ui.otherLang}">${langs.map((l) => `<a ${l.lang === c.lang ? 'class="on" aria-current="true"' : ''} hreflang="${l.lang}" href="${l.lang === c.lang ? url(l, id) : (DOMAIN[l.lang] === DOMAIN[c.lang] ? url(l, id) : origin(l) + url(l, id))}">${l.langName}</a>`).join('')}</div>
    <a class="btn btn-line btn-sm" href="${APP_URL}">${c.ui.login}</a>
    <a class="btn btn-dark btn-sm" href="${url(c, 'demo')}">${c.ui.demo}</a>
  </div>
</div></header>`;

const band = (c) => `
<section class="sec"><div class="wrap"><div class="band rv">
  <div class="blob" style="width:420px;height:420px;background:#15E3CF;left:-140px;top:-160px"></div><div class="blob" style="width:380px;height:380px;background:#6247E0;right:-120px;bottom:-200px;animation-delay:-6s"></div>
  <h2>${c.ui.bandT}</h2><p class="lead">${c.ui.bandP}</p>
  <a class="btn btn-acc" href="${url(c, 'demo')}">${c.ui.demoFree}</a><small>${c.ui.bandS}</small>
</div></div></section>`;

const footer = (c) => `
<footer><div class="wrap">
  <div class="fgrid">
    <div><a class="logo" href="${url(c, 'home')}"><img src="/assets/logo.png?v=${V.logo}" alt="OneReserve" width="404" height="71" loading="lazy"></a><p style="margin-top:14px;color:var(--mut);max-width:300px">${c.ui.footTag}</p><p style="margin-top:14px"><a href="mailto:${MAIL}">${MAIL}</a></p></div>
    <div><h4>${c.ui.footProduct}</h4>${c.features.map((f) => `<a href="${url(c, 'f:' + f.id)}">${f.name}</a>`).join('')}</div>
    <div><h4>${c.ui.footBusiness}</h4>${c.sectors.map((s) => `<a href="${url(c, 's:' + s.id)}">${s.name}</a>`).join('')}</div>
    <div><h4>${c.ui.footCompany}</h4><a href="${url(c, 'pricing')}">${c.ui.pricing}</a><a href="${url(c, 'about')}">${c.ui.about}</a>${c.blog ? `<a href="${url(c, 'blog')}">${c.blog.name}</a>` : ''}<a href="${url(c, 'contact')}">${c.ui.contact}</a><a href="${url(c, 'demo')}">${c.ui.demo}</a><a href="${APP_URL}">${c.ui.login}</a></div>
  </div>
  <div class="fbot"><span>© ${new Date().getFullYear()} OneReserve · ${c.ui.rights}</span>
    <span><a href="${url(c, 'legal')}">${c.ui.legal}</a> · <a href="${url(c, 'privacy')}">${c.ui.privacy}</a> · <a href="${url(c, 'cookies')}">${c.x.policy.title}</a> · <button type="button" class="linkbtn" data-cookies>${c.x.banner.footer}</button></span>
    <span>${langs.map((l) => `<a hreflang="${l.lang}" href="${DOMAIN[l.lang] === DOMAIN[c.lang] ? url(l, 'home') : origin(l) + url(l, 'home')}">${DOMAIN[l.lang]}${l.base} (${l.langName})</a>`).join(' · ')}</span>
  </div>
</div></footer>`;

// Datos estructurados: organización y programa en la portada, preguntas frecuentes donde las hay y migas en el resto
const strip = (s) => String(s).replace(/<[^>]+>/g, '');
const ld = (c, id, title, desc) => {
  if (id === '404') return '';
  const post = id.startsWith('b:') && c.blog.posts.find((x) => x.key === id.slice(2));
  const org = { '@type': 'Organization', '@id': 'https://onereserve.es/#org', name: 'OneReserve', url: 'https://onereserve.es/', logo: 'https://onereserve.es/assets/favicon.png', email: MAIL };
  const g = [];
  if (id === 'home') g.push(org, { '@type': 'WebSite', name: 'OneReserve', url: abs(c, 'home'), inLanguage: c.lang, publisher: { '@id': org['@id'] } },
    { '@type': 'SoftwareApplication', name: 'OneReserve', applicationCategory: 'BusinessApplication', operatingSystem: 'Web, iOS, Android', url: abs(c, 'home'), description: c.meta.desc, inLanguage: c.lang, publisher: { '@id': org['@id'] } });
  else g.push({ '@type': 'BreadcrumbList', itemListElement: [['home', 'OneReserve'], ...(id.startsWith('f:') ? [['features', c.ui.features]] : []), ...(post ? [['blog', c.blog.name]] : []), [id, title.replace(' | OneReserve', '')]].map(([k, n], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: abs(c, k) })) });
  if (post) g.push({ '@type': 'Article', headline: post.title, description: post.desc, datePublished: post.date, dateModified: post.updated, inLanguage: c.lang, mainEntityOfPage: abs(c, id), image: post.img ? [`${c.site}/assets/blog/${post.img}.${c.lang}.og.jpg`, `${c.site}/assets/blog/${post.img}.${c.lang}.webp`] : `${c.site}/assets/og-${c.lang}.png`, author: autor(c) ? { '@type': 'Person', name: autor(c).nombre, jobTitle: autor(c).cargo || undefined, description: autor(c).bio || undefined, worksFor: org } : org, publisher: org });
  const faqs = id === 'home' || id === 'pricing' ? c.home.faq : preguntas[c.lang]?.[id];
  if (faqs) g.push({ '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: strip(f.q), acceptedAnswer: { '@type': 'Answer', text: strip(f.a) } })) });
  return `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': g })}</script>`;
};

const cookieBanner = (c) => { const k = c.x.banner; return `
<div class="ck" role="dialog" aria-label="${k.title}" hidden>
  <strong>${k.title}</strong><p>${k.text} <a href="${url(c, 'cookies')}">${k.more}</a></p>
  <div class="ck-cats" hidden>${k.cats.map(([id, n, p]) => `<label><span><b>${n}</b><small>${p}</small></span>${id === 'n' ? `<em>${k.always}</em>` : `<input type="checkbox" name="ck-${id}">`}</label>`).join('')}</div>
  <div class="ck-btns"><button type="button" class="linkbtn" data-ck="settings">${k.settings}</button><button type="button" class="btn btn-dark btn-sm" data-ck="save" hidden>${k.save}</button><button type="button" class="btn btn-dark btn-sm" data-ck="reject">${k.reject}</button><button type="button" class="btn btn-dark btn-sm" data-ck="accept">${k.accept}</button></div>
</div>`; };

const layout = (c, id, { title, desc, body, noindex }) => `<!doctype html>
<html lang="${c.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${abs(c, id)}">
${langs.filter((l) => has(l, id)).map((l) => `<link rel="alternate" hreflang="${l.lang}" href="${abs(l, id)}">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${abs(es, id)}">`}
${(() => { const p = id.startsWith('b:') && c.blog?.posts.find((x) => x.key === id.slice(2)); return p ? '<meta property="og:type" content="article"><meta name="robots" content="max-image-preview:large">' : '<meta property="og:type" content="website">'; })()}<meta property="og:site_name" content="OneReserve">
<meta property="og:title" content="${title}"><meta property="og:description" content="${desc}">${noindex ? '' : `<meta property="og:url" content="${abs(c, id)}">`}<meta property="og:locale" content="${{ es: 'es_ES', ca: 'ca_ES', en: 'en_GB' }[c.lang]}">
<meta property="og:image" content="${(() => { const p = id.startsWith('b:') && c.blog?.posts.find((x) => x.key === id.slice(2)); return p?.img ? `${c.site}/assets/blog/${p.img}.${c.lang}.og.jpg` : `${c.site}/assets/og-${c.lang}.png`; })()}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/assets/favicon.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/styles.css?v=${V.css}">
${ld(c, id, title, desc)}
</head>
<body>
${header(c, id)}
<main>${body}</main>
${footer(c)}${cookieBanner(c)}
<script>window.OR_TRACK=${JSON.stringify({ ids: seguimiento, page: id.replace(/^[fs]:/, (m) => ({ 'f:': 'funcion-', 's:': 'sector-' }[m])), demo: url(c, 'demo'), app: APP_URL })}</script>
<script src="/assets/app.js?v=${V.js}" defer></script>
</body>
</html>`;

// ---------- maquetas del producto ----------
const ap = (bg, t, s, delay, extra = '') => `<div class="ap drop" style="background:${bg};animation-delay:${delay}s;${extra}"><strong>${t}</strong>${s}</div>`;
const agendaMock = (c) => `<div class="cols">
  <div class="col"><strong>Marta</strong>${ap('#D9FAF6', c.m.cutColor, '10:00 – 11:30 · María G.', 0.1, 'min-height:80px')}${ap('#EDE7FF', c.m.highlights, '12:00 – 14:30 · Laura P.', 0.5, 'min-height:120px')}</div>
  <div class="col"><strong>Laia</strong>${ap('#FFE9DE', c.m.nails, '11:00 · Ana S.', 0.3, 'margin-top:40px')}${ap('#D9FAF6', c.m.facial, '16:00 · Núria C.', 0.7, 'min-height:90px')}</div>
  <div class="col"><strong>Júlia</strong>${ap('#FFF3C9', c.m.laser, '09:30 · Carla M.', 0.9, 'min-height:70px')}<div class="ap drop" style="border:2px dashed #0EAEA0;color:#0A7F75;font-size:14px;font-weight:500;animation-delay:1.3s">${c.m.newBooking}</div></div>
</div>`;
const timesMock = (c) => `<div class="times">${['10:00', '10:30', '11:00', '12:30', '16:00', '16:30', '17:00', '18:30'].map((t, i) => `<span class="drop ${i === 2 ? 'on' : ''}" style="animation-delay:${0.1 * (i + 1)}s">${t}</span>`).join('')}</div>`;
const cajaMock = (c) => `<div class="stack">
  <div class="line drop" style="animation-delay:.1s"><span>${c.m.cutColor}</span><strong>68,00 €</strong></div>
  <div class="line drop" style="animation-delay:.3s"><span>${c.m.mask}</span><strong>24,00 €</strong></div>
  <div class="line drop" style="animation-delay:.5s;background:#EDE7FF"><span>${c.m.giftLine}</span><strong>− 30,00 €</strong></div>
  <div class="line drop" style="animation-delay:.8s;background:#0B1F1D;color:#fff;font-size:18px"><span>${c.m.charged}</span><strong>62,00 €</strong></div></div>`;
const waMock = (c) => `<div class="stack"><div class="bub drop" style="animation-delay:.1s">${c.m.waMsg}</div><div class="bub me drop" style="animation-delay:.9s">${c.m.waReply}</div><div class="drop" style="animation-delay:1.6s;align-self:center;font-size:13px;color:#0A7F75;font-weight:500">${c.m.waDone}</div></div>`;
const giftCard = (c, style = '') => `<div style="width:230px;border-radius:18px;background:#0B1F1D;color:#fff;padding:20px;box-shadow:0 24px 40px #0B1F1D40;${style}"><small style="letter-spacing:.1em;color:#B9C7C5">${c.m.gift}</small><div style="font-size:30px;font-weight:700;color:#15E3CF;margin:14px 0 4px">50 €</div><small style="color:#B9C7C5">${c.m.giftSold}</small></div>`;
const note = (a, b, delay, bg = '') => `<div class="line drop" style="animation-delay:${delay}s;${bg ? 'background:' + bg : ''}"><span style="display:flex;gap:12px;align-items:center">${tick}<span><strong style="display:block;font-size:14.5px">${a}</strong><small style="color:#4A5C5A">${b}</small></span></span></div>`;
const phoneMock = (c) => `<div class="phone"><div class="ph-top"><span class="ph-ic">${c.hl.appName.trim().split(' ').pop()[0].toUpperCase()}</span><strong>${c.hl.appName}</strong></div>
  <div class="ph-next drop" style="animation-delay:.3s"><small>${c.hl.appNext}</small><strong>${c.hl.appWhen}</strong></div>
  <div class="ph-grid">${c.hl.appBtns.map((t, i) => `<span class="drop ${i === 0 ? 'on' : ''}" style="animation-delay:${0.5 + i * 0.15}s">${t}</span>`).join('')}</div></div>`;
const langsMock = () => `<div class="stack">${saludos.map(([l, t], i) => `<div class="bub drop ${i % 2 ? 'me' : ''}" style="animation-delay:${0.1 + i * 0.35}s"><b class="lg">${l}</b>${t}</div>`).join('')}</div>`;
const highlights = (c, eyebrow) => `
<section class="sec"><div class="wrap">
  <div class="sec-head center rv"><span class="eyebrow">${eyebrow || c.hl.eyebrow}</span><h2 style="max-width:860px;margin:0 auto">${c.hl.title}</h2></div>
  <div class="grid g2 hl-grid">
    <a class="card hl c-lilac rv" href="${url(c, 'f:app')}"><div><h3>${c.hl.app.h}</h3><p>${c.hl.app.p}</p><ul class="checks">${c.hl.app.items.map((x) => `<li>${x}</li>`).join('')}</ul><span class="more">${c.ui.more} <span>→</span></span></div><div class="hl-m">${phoneMock(c)}</div></a>
    <a class="card hl c-mint rv" href="${url(c, 'f:avisos')}"><div><h3>${c.hl.lang.h}</h3><p>${c.hl.lang.p}</p><ul class="checks">${c.hl.lang.items.map((x) => `<li>${x}</li>`).join('')}</ul><span class="more">${c.ui.more} <span>→</span></span></div><div class="hl-m">${langsMock()}</div></a>
    <a class="card hl c-peach rv" href="${url(c, 'f:firma')}"><div><h3>${c.hl.firma.h}</h3><p>${c.hl.firma.p}</p><ul class="checks">${c.hl.firma.items.map((x) => `<li>${x}</li>`).join('')}</ul><span class="more">${c.ui.more} <span>→</span></span></div><div class="hl-m">${signMock(c)}</div></a>
    <a class="card hl c-sun rv" href="${url(c, 'f:chatbot')}"><div><h3>${c.hl.bot.h}</h3><p>${c.hl.bot.p}</p><ul class="checks">${c.hl.bot.items.map((x) => `<li>${x}</li>`).join('')}</ul><span class="more">${c.ui.more} <span>→</span></span></div><div class="hl-m">${botMock(c)}</div></a>
  </div>
</div></section>`;
const signMock = (c) => `<div class="sdoc"><strong>${c.fm.doc}</strong><small>${c.fm.sub}</small><i></i><i style="width:86%"></i><i style="width:64%"></i><div class="sck">${tick.replace('width="36" height="36"', 'width="22" height="22"')}<span>${c.fm.line}</span></div><div class="sbox"><small>${c.fm.sign}</small><svg aria-hidden="true" viewBox="0 0 240 70" fill="none"><path d="M12 48c14-30 26-36 30-18 3 14-10 26-14 16-3-9 22-30 34-22 8 6-6 26 4 24 12-2 16-22 28-20 9 2 2 18 12 16 14-3 20-24 34-20 10 3 4 16 18 14 16-2 30-10 62-14" stroke="#0B1F1D" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" pathLength="1"/></svg></div><div class="sdone">${tick.replace('width="36" height="36"', 'width="28" height="28"')}<span><strong>${c.fm.done}</strong><small>${c.fm.when}</small></span></div></div>`;
const botMock = (c) => `<div class="stack"><div class="bub me drop" style="animation-delay:.1s">${c.bm.q}</div><div class="bub drop" style="animation-delay:.8s">${c.bm.a}</div><div class="bub me drop" style="animation-delay:1.5s">${c.bm.r}</div>${note(c.bm.done, c.bm.when, 2.2, '#D9FAF6')}</div>`;
const featureMock = (c, id) => ({
  firma: signMock(c),
  chatbot: botMock(c),
  app: phoneMock(c),
  agenda: agendaMock(c),
  reserva: `<strong>${c.m.online}</strong><div style="height:14px"></div>${timesMock(c)}<div class="paybtn" style="margin-top:14px">${c.m.payDeposit}</div>`,
  avisos: langsMock(),
  caja: cajaMock(c),
  bonos: `<div class="stack" style="perspective:800px;align-items:center">${giftCard(c, 'animation:flip 5s ease-in-out infinite')}${note(c.m.bono, c.m.bonoLeft, 0.4)}</div>`,
  clientes: `<div class="stack">${note('María G.', c.m.cutColor + ' · 7.1 + 8.0', 0.1)}${note(c.m.consent, c.m.laser, 0.4, '#EDE7FF')}${note(c.m.confirmed, c.m.tomorrow, 0.7)}</div>`,
  marketing: `<div class="stack">${note(c.m.campaign, c.m.campaignTo, 0.1, '#FFE9DE')}<div class="bub drop" style="animation-delay:.5s">${c.m.waMsg}</div>${note(c.m.newBooking, 'María G.', 1.1)}</div>`,
  facturas: `<div class="stack">${note(c.m.invoice, c.m.invoiceSent, 0.1)}<div class="line drop" style="animation-delay:.4s"><span>${c.m.cutColor}</span><strong>68,00 €</strong></div><div class="line drop" style="animation-delay:.6s;background:#0B1F1D;color:#fff"><span>${c.m.charged}</span><strong>68,00 €</strong></div></div>`,
  stock: `<div class="stack">${note(c.m.stockLow, c.m.stockOrder, 0.1, '#FFF3C9')}<div class="line drop" style="animation-delay:.4s"><span>${c.m.mask}</span><strong>12 u.</strong></div><div class="line drop" style="animation-delay:.6s"><span>${c.m.giftLine}</span><strong>50 €</strong></div></div>`,
  equipo: `<div class="stack">${note('Marta', c.m.clockIn, 0.1)}${note('Laia', c.m.clockPause, 0.4, '#EDE7FF')}${note('Júlia', c.m.clockIn, 0.7)}</div>`,
}[id]);

const featCard = (c, f, cls = '') => `<a class="card rv ${cls}" href="${url(c, 'f:' + f.id)}"><span class="ic">${ICON[f.id]}</span><h3>${f.name}</h3><p>${f.short}</p><span class="more">${c.ui.more} <span>→</span></span></a>`;

// ---------- páginas ----------
const home = (c) => `
<section class="hero">${blobs}
  <div class="fc" style="--r:-5deg;left:max(16px,calc(50% - 680px));top:330px;width:210px;animation-delay:.7s,1.7s"><small>${c.m.today}</small><div style="font-size:36px;font-weight:700;letter-spacing:-.03em"><span class="num"></span> €</div><div class="bars"><span style="height:40%;background:#B9F5EE;animation-delay:1.3s"></span><span style="height:62%;background:#B9F5EE;animation-delay:1.4s"></span><span style="height:48%;background:#B9F5EE;animation-delay:1.5s"></span><span style="height:80%;background:#15E3CF;animation-delay:1.6s"></span><span style="height:100%;background:#0EAEA0;animation-delay:1.7s"></span></div></div>
  <div class="fc" style="--r:4deg;right:max(16px,calc(50% - 690px));top:300px;width:232px;animation-delay:.9s,2.6s"><strong style="font-size:14px">${c.m.online}</strong><div class="slots"><span>10:00</span><span class="on">11:30</span><span>16:00</span></div><div class="paybtn">${c.m.payDeposit}</div></div>
  <div class="wrap">
    <h1 class="in">${c.home.h1a} <span class="under">${c.home.h1b}<svg aria-hidden="true" viewBox="0 0 300 20" fill="none" preserveAspectRatio="none"><path d="M4 14 C80 2, 200 2, 296 12" stroke="#15E3CF" stroke-width="6" stroke-linecap="round"/></svg></span></h1>
    <p class="lead in d1">${c.home.lead}</p>
    <div class="cta-row in d2"><a class="btn btn-dark" href="${url(c, 'demo')}">${c.ui.demoFree}</a><a class="btn btn-text" href="#producto">${c.ui.seeAction} <span aria-hidden="true">↓</span></a></div>
  </div>
  <div class="wrap in d3" id="producto" style="max-width:1188px;margin-top:72px;scroll-margin-top:100px" data-tabs>
    <div class="screen"><div class="pills" role="tablist">${c.m.tabs.map((t, i) => `<button class="pill ${i === 0 ? 'on' : ''}" role="tab" aria-selected="${i === 0}">${t}</button>`).join('')}</div>
      <div class="panel on">${agendaMock(c)}</div>
      <div class="panel"><div class="two"><div><h3 style="font-size:28px;letter-spacing:-.02em;margin-bottom:10px">${c.m.webH}</h3><p style="color:var(--mut)">${c.m.webP}</p></div>${timesMock(c)}</div></div>
      <div class="panel">${cajaMock(c)}</div>
      <div class="panel">${waMock(c)}</div>
    </div>
    <div class="fc" style="--r:-2deg;left:max(-46px,calc(590px - 50vw));bottom:-44px;width:300px;animation-delay:1.2s,3.4s"><div style="display:flex;gap:12px;align-items:center">${tick}<div><strong style="font-size:14px">${c.m.confirmed}</strong><br><small>${c.m.tomorrow}</small></div></div></div>
    <div class="fc" style="--r:5deg;right:max(-36px,calc(590px - 50vw));bottom:-80px;padding:0;background:none;box-shadow:none;animation-delay:1.4s,4.2s">${giftCard(c, 'width:200px')}</div>
  </div>
</section>
${highlights(c)}
<section class="sec"><div class="wrap">
  <div class="sec-head center rv"><h2>${c.home.sectorsT}</h2><p class="lead">${c.home.sectorsP}</p></div>
  <div class="grid g4">${c.sectors.slice(0, 4).map((s) => `<a class="card rv c-${s.color}" href="${url(c, 's:' + s.id)}" style="min-height:200px"><h3 style="font-size:22px">${s.name}</h3><p style="color:#3D4F4D">${s.short}</p><span class="more">${c.ui.more} <span>→</span></span></a>`).join('')}</div>
  <div class="tags rv" style="justify-content:center;margin-top:22px">${c.sectors.slice(4).map((s) => `<a href="${url(c, 's:' + s.id)}">${s.name} →</a>`).join('')}</div>
</div></section>

<section class="sec"><div class="wrap">
  <div class="sec-head rv"><span class="eyebrow">${c.home.featEyebrow}</span><h2 style="max-width:820px">${c.home.featT}</h2><p class="lead">${c.home.featP}</p></div>
  <div class="grid g3">${c.features.filter((f) => !['app', 'avisos'].includes(f.id)).map((f) => featCard(c, f)).join('')}</div>
</div></section>

<section class="sec"><div class="wrap">
  <div class="sec-head center rv"><span class="eyebrow">${c.home.whyEyebrow}</span><h2>${c.home.whyT}</h2></div>
  <div class="grid g3">${c.home.why.map((w, i) => `<div class="card rv ${['c-mint', 'c-lilac', 'c-peach', 'c-sun', 'c-mint', 'c-lilac'][i]}"><h3>${w.h}</h3><p style="color:#3D4F4D">${w.p}</p></div>`).join('')}</div>
</div></section>

<section class="sec"><div class="wrap">
  <div class="sec-head center rv"><h2>${c.home.stepsT}</h2></div>
  <div class="grid g3" style="gap:40px">${c.home.steps.map((s, i) => `<div class="step rv"><b>${i + 1}</b><h3>${s.h}</h3><p>${s.p}</p></div>`).join('')}</div>
</div></section>

<section class="sec"><div class="wrap narrow">
  <div class="sec-head center rv"><h2>${c.home.faqT}</h2></div>
  <div class="rv">${c.home.faq.map((f) => `<details><summary>${f.q}</summary><p>${f.a}</p></details>`).join('')}</div>
</div></section>
${band(c)}`;

// La palabra clave de la página va dentro del titular (h1), encima del lema
const kw = (c, id, fallback) => (seo[c.lang]?.[id]?.[2]) || fallback;
const pageHero = (c, eyebrow, title, lead, cta = true, inH1 = false) => `
<section class="hero" style="padding-top:64px">${blobs}<div class="wrap">
  ${inH1 ? '' : `<span class="eyebrow in">${eyebrow}</span>`}<h1 class="in" style="font-size:clamp(36px,5vw,64px);max-width:900px">${inH1 ? `<span class="eyebrow">${eyebrow}</span> ` : ''}${title}</h1>
  <p class="lead in d1">${lead}</p>
  ${cta ? `<div class="cta-row in d2"><a class="btn btn-dark" href="${url(c, 'demo')}">${c.ui.demoFree}</a></div>` : ''}
</div></section>`;

const featuresIndex = (c) => `${pageHero(c, c.featuresPage.eyebrow, c.featuresPage.title, c.featuresPage.lead)}
${highlights(c)}
<section class="sec"><div class="wrap"><div class="grid g3">${c.features.filter((f) => !['app', 'avisos'].includes(f.id)).map((f) => featCard(c, f, 'c-white')).join('')}</div></div></section>
${band(c)}`;

const featurePage = (c, f) => `
<section class="hero" style="padding-top:64px;text-align:left">${blobs}<div class="wrap split">
  <div><h1 class="in" style="font-size:clamp(36px,4.6vw,60px);margin:0"><span class="eyebrow">${kw(c, 'f:' + f.id, f.name)}</span> ${f.title}</h1><p class="lead in d1" style="margin:24px 0 0">${f.lead}</p>
    <div class="cta-row in d2" style="justify-content:flex-start"><a class="btn btn-dark" href="${url(c, 'demo')}">${c.ui.demoFree}</a><a class="btn btn-line" href="${url(c, 'features')}">${c.ui.allFeatures}</a></div></div>
  <div class="mock in d3">${featureMock(c, f.id)}</div>
</div></section>
<section class="sec"><div class="wrap">
  ${f.blocks.map((b, i) => `<div class="split rv ${i % 2 ? 'rev' : ''}" style="margin-bottom:90px">
    <div><span class="big">0${i + 1}</span><h2>${b.h}</h2><p class="lk">${links(c, b.p)}</p></div>
    <div class="mock-bg ${['c-mint', 'c-lilac', 'c-peach', 'c-sun'][i % 4]}"><ul class="checks" style="margin:0">${b.items.map((x) => `<li>${x}</li>`).join('')}</ul></div>
  </div>`).join('')}
</div></section>
<section><div class="wrap">
  <div class="sec-head rv"><h2 style="font-size:clamp(26px,3.2vw,38px)">${c.ui.also}</h2></div>
  <div class="grid g3">${f.also.map((id) => featCard(c, c.features.find((x) => x.id === id))).join('')}</div>
</div></section>
${faqSec(c, 'f:' + f.id)}${blogSec(c, 'f:' + f.id)}
${band(c)}`;

const sectorPage = (c, s) => `${pageHero(c, kw(c, 's:' + s.id, c.ui.madeFor + ' ' + s.name.toLowerCase()), s.title, s.lead, true, true)}
<section class="sec" style="padding-top:90px"><div class="wrap"><div class="grid g3">${s.points.map((p, i) => `<div class="card rv ${['c-mint', 'c-lilac', 'c-peach', 'c-sun', 'c-mint', 'c-lilac'][i]}"><h3>${p.h}</h3><p style="color:#3D4F4D">${p.p}</p></div>`).join('')}</div></div></section>
<section class="sec"><div class="wrap">
  <div class="sec-head rv"><span class="eyebrow">${c.ui.includes}</span><h2>${c.home.featT}</h2></div>
  <div class="grid g3">${s.features.map((id) => featCard(c, c.features.find((x) => x.id === id), 'c-white')).join('')}</div>
  <p class="rv" style="margin-top:26px"><a class="more" href="${url(c, 'features')}">${c.ui.allFeatures} <span>→</span></a></p>
</div></section>
${faqSec(c, 's:' + s.id)}${blogSec(c, 's:' + s.id)}
${band(c)}`;

const pricing = (c) => `${pageHero(c, c.pricing.eyebrow, c.pricing.title, c.pricing.lead, false)}
${highlights(c, c.hl.incT)}
<section class="sec" style="padding-top:80px"><div class="wrap split" style="align-items:stretch">
  <div class="card c-dark rv" style="padding:40px"><h2 style="font-size:30px">${c.pricing.incT}</h2><ul class="checks">${c.pricing.inc.map((x) => `<li style="color:#fff">${x}</li>`).join('')}</ul>
    <div class="cta-row"><a class="btn btn-acc" href="${url(c, 'demo')}">${c.pricing.cta}</a></div><p style="font-size:14px">${c.pricing.note}</p></div>
  <div class="rv"><h2 style="font-size:30px;margin-bottom:22px">${c.pricing.howT}</h2><div class="grid">${c.pricing.how.map((h, i) => `<div class="card ${['c-mint', 'c-lilac', 'c-peach'][i]}" style="padding:24px"><h3>${h.h}</h3><p style="color:#3D4F4D;margin-top:6px">${h.p}</p></div>`).join('')}</div></div>
</div></section>
<section class="sec"><div class="wrap narrow"><div class="sec-head center rv"><h2>${c.home.faqT}</h2></div><div class="rv">${c.home.faq.map((f) => `<details><summary>${f.q}</summary><p>${f.a}</p></details>`).join('')}</div></div></section>
${band(c)}`;

const about = (c) => `${pageHero(c, c.about.eyebrow, c.about.title, c.about.lead, false)}
<section class="sec" style="padding-top:90px"><div class="wrap">${c.about.blocks.map((b, i) => `<div class="split rv ${i % 2 ? 'rev' : ''}" style="margin-bottom:70px"><div><span class="big">0${i + 1}</span><h2>${b.h}</h2></div><div><p style="font-size:18px;color:#2D3F3D">${b.p}</p></div></div>`).join('')}</div></section>
<section><div class="wrap"><div class="sec-head center rv"><h2>${c.about.valuesT}</h2></div>
  <div class="grid g4">${c.about.values.map((v, i) => `<div class="card rv ${['c-mint', 'c-lilac', 'c-peach', 'c-sun'][i]}"><h3>${v.h}</h3><p style="color:#3D4F4D">${v.p}</p></div>`).join('')}</div></div></section>
${band(c)}`;

const form = (c, kind) => {
  const f = c.form, demo = kind === 'demo';
  return `<form class="form in d2" data-form="${kind}" data-endpoint="${FORM_ENDPOINT}" data-mail="${MAIL}" data-subject="${demo ? f.subjectDemo : f.subjectContact}" data-error="${f.error}">
  <input type="hidden" name="lang" value="${c.lang}"><input type="hidden" name="form" value="${kind}">
  <div class="row"><label>${f.name} *<input name="name" required autocomplete="name"></label>${demo ? `<label>${f.business} *<input name="business" required autocomplete="organization"></label>` : `<label>${f.email} *<input type="email" name="email" required autocomplete="email"></label>`}</div>
  ${demo ? `<div class="row"><label>${f.type}<select name="type">${c.sectors.map((s) => `<option>${s.name}</option>`).join('')}<option>${f.other}</option></select></label><label>${f.team}<select name="team"><option>1</option><option>2 – 4</option><option>5 – 10</option><option>+ 10</option></select></label></div>
  <div class="row"><label>${f.phone} *<input type="tel" name="phone" required autocomplete="tel"></label><label>${f.email} *<input type="email" name="email" required autocomplete="email"></label></div>` : ''}
  <label>${demo ? f.messageDemo : f.message + ' *'}<textarea name="message" rows="${demo ? 3 : 5}" ${demo ? '' : 'required'}></textarea></label>
  <label class="ok"><input type="checkbox" name="ok" required><span>${f.ok1} <a href="${url(c, 'privacy')}">${f.ok2}</a></span></label>
  <button class="btn btn-dark" type="submit">${demo ? f.sendDemo : f.sendContact}</button>
  <div class="form-msg" role="status">${f.thanks}</div>
</form>`;
};

const demoPage = (c) => `
<section class="hero" style="padding-top:64px;text-align:left">${blobs}<div class="wrap split" style="align-items:flex-start">
  <div><span class="eyebrow in">${c.demo.eyebrow}</span><h1 class="in" style="font-size:clamp(36px,4.6vw,58px);margin:0">${c.demo.title}</h1><p class="lead in d1" style="margin:24px 0 0">${c.demo.lead}</p>
    <ul class="checks in d2" style="margin-top:28px">${c.demo.points.map((x) => `<li>${x}</li>`).join('')}</ul><p class="in d2" style="margin-top:26px;color:var(--mut);font-size:14.5px">${c.ui.bandS}</p></div>
  ${form(c, 'demo')}
</div></section>`;

const contactPage = (c) => `
<section class="hero" style="padding-top:64px;text-align:left">${blobs}<div class="wrap split" style="align-items:flex-start">
  <div><span class="eyebrow in">${c.contact.eyebrow}</span><h1 class="in" style="margin:0">${c.contact.title}</h1><p class="lead in d1" style="margin:24px 0 0">${c.contact.lead}</p>
    <div class="card c-mint in d2" style="margin-top:30px"><h3>${c.contact.infoT}</h3><p style="margin-top:8px"><a href="mailto:${c.contact.email}" style="font-weight:600;color:var(--teal);font-size:18px">${c.contact.email}</a></p><ul class="checks">${c.contact.points.map((x) => `<li>${x}</li>`).join('')}</ul></div>
    <div class="card in d3" style="margin-top:18px"><h3>${c.contact.clientsT}</h3><p>${c.contact.clientsP}</p><a class="more" href="${APP_URL}">${c.ui.login} <span>→</span></a></div></div>
  ${form(c, 'contact')}
</div></section>`;

const legalPage = (c, k) => `<section class="hero" style="padding-top:64px;text-align:left"><div class="wrap prose"><h1 style="font-size:clamp(34px,4.4vw,52px);margin:0 0 30px">${c[k].title}</h1>${legalText[k][c.lang]}</div></section>`;

const fecha = (c, d) => new Date(d + 'T12:00:00').toLocaleDateString(c.lang === 'ca' ? 'ca-ES' : 'es-ES', { day: 'numeric', month: 'long', year: 'numeric' });
const links = (c, html) => html.replace(/\{([a-z]+(?::[a-z]+)?)\}/g, (m, id) => url(c, id));
// Preguntas frecuentes propias de cada página de función y de sector (src/content/preguntas.mjs)
const faqSec = (c, id) => { const q = preguntas[c.lang]?.[id]; return q ? `<section class="sec"><div class="wrap narrow"><div class="sec-head center rv"><h2>${c.home.faqT}</h2></div><div class="rv">${q.map((f) => `<details><summary>${f.q}</summary><p>${links(c, f.a)}</p></details>`).join('')}</div></div></section>` : ''; };
// Artículos del blog que apoyan la página: los que la nombran en `pages` (como mucho dos, los primeros de la lista)
const blogSec = (c, id) => { const ps = (c.blog?.posts || []).filter((p) => p.pages?.includes(id)).slice(0, 2); return ps.length ? `<section class="sec"><div class="wrap"><div class="sec-head rv"><h2 style="font-size:clamp(26px,3.2vw,38px)">${c.blog.related}</h2></div><div class="grid g2">${ps.map((p) => postCard(c, p)).join('')}</div></div></section>` : ''; };
const postCard = (c, p) =>`<a class="card rv c-${p.color} post-card" href="${url(c, 'b:' + p.key)}">${p.img ? `<span class="post-card-img"><img src="/assets/blog/${p.img}.${c.lang}.thumb.webp" width="800" height="${Math.round(800 * imagenes[p.img + '.' + c.lang][1] / imagenes[p.img + '.' + c.lang][0])}" alt="" loading="lazy" decoding="async"></span>` : ''}<span class="eyebrow" style="margin-bottom:12px">${p.cat}</span><h3 style="font-size:22px;letter-spacing:-.02em">${p.title}</h3><p style="color:#3D4F4D">${p.desc}</p><span class="more">${c.blog.more} <span>→</span></span></a>`;
const blogIndex = (c) => `${pageHero(c, c.blog.name, c.blog.h1, c.blog.lead, false)}
<section class="sec" style="padding-top:20px"><div class="wrap"><div class="grid g2">${c.blog.posts.map((p) => postCard(c, p)).join('')}</div></div></section>`;
// Quien firma los artículos (blog.mjs). Sin nombre no se muestra firma y en los datos estructurados firma OneReserve.
const autor = (c) => (c.blog?.autor?.nombre ? c.blog.autor : null);
const iniciales = (n) => n.split(/\s+/).slice(0, 2).map((x) => x[0]).join('').toUpperCase();
// Ancla de cada apartado para el índice: «¿Cuál te conviene?» → cual-te-conviene
const ancla = (s) => strip(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
// Artículo: cabecera, captura de portada, índice (al lado en escritorio, desplegable en el móvil), resumen tras la entradilla y autor al final.
// En el cuerpo, {foto:nombre} se sustituye por la imagen src/assets/blog/nombre.<idioma>.webp (ver fig en blog.mjs).
const postPage = (c, p) => {
  const a = autor(c), toc = [];
  let body = links(c, p.body)
    .replace(/<h2>(.*?)<\/h2>/g, (m, t) => { const id = ancla(t); toc.push([id, strip(t)]); return `<h2 id="${id}">${t}</h2>`; })
    .replace(/<img data-foto="([a-z0-9-]+)"/g, (m, n) => { const [w, h] = imagenes[`${n}.${c.lang}`]; return `<img src="/assets/blog/${n}.${c.lang}.webp" width="${w}" height="${h}" loading="lazy" decoding="async"`; });
  if (p.resumen) body = body.replace(/(<p class="post-lead">[\s\S]*?<\/p>)/, `$1\n<div class="art-sum"><strong>${c.blog.sum}</strong><ul>${p.resumen.map((x) => `<li>${x}</li>`).join('')}</ul></div>`);
  const lista = `<ol>${toc.map(([id, t]) => `<li><a href="#${id}">${t}</a></li>`).join('')}</ol>`;
  const k = `${p.img}.${c.lang}`, [w, h] = imagenes[k] || [];
  return `<div class="art-prog" aria-hidden="true"><span></span></div>
<article class="art t-${p.color}"><div class="wrap art-grid">
  <header class="art-head">
    <a class="art-back in" href="${url(c, 'blog')}">← ${c.blog.back}</a>
    <span class="art-cat in">${p.cat}</span>
    <h1 class="in">${p.title}</h1>
    <div class="art-meta in d1">${a ? `<span class="av" aria-hidden="true">${iniciales(a.nombre)}</span><span class="art-by"><strong>${a.nombre}</strong>${a.cargo ? `<span>${a.cargo}</span>` : ''}</span>` : ''}<span class="art-date">${c.blog.updated} <time datetime="${p.updated}">${fecha(c, p.updated)}</time><br>${p.mins} ${c.blog.read}</span></div>
  </header>
  ${p.img ? `<figure class="art-cover in d2"><div class="art-cover-in"><img src="/assets/blog/${k}.webp" width="${w}" height="${h}" alt="${p.imgAlt}" fetchpriority="high" decoding="async"></div>${p.imgCap ? `<figcaption>${p.imgCap}</figcaption>` : ''}</figure>` : ''}
  <aside class="art-toc"><nav aria-label="${c.blog.toc}"><strong>${c.blog.toc}</strong>${lista}</nav></aside>
  <div class="art-body post">
    <details class="art-tocm"><summary>${c.blog.toc}</summary>${lista}</details>
${body}
    ${a ? `<div class="art-author"><span class="av" aria-hidden="true">${iniciales(a.nombre)}</span><div><small>${c.blog.by}</small><strong>${a.nombre}</strong>${a.cargo ? `<span>${a.cargo}</span>` : ''}${a.bio ? `<p>${a.bio}</p>` : ''}</div></div>` : ''}
  </div>
</div></article>
${c.blog.posts.length > 1 ? `<section class="sec"><div class="wrap"><div class="sec-head rv"><h2 style="font-size:clamp(26px,3.2vw,38px)">${c.blog.other}</h2></div><div class="grid g2">${c.blog.posts.filter((x) => x.key !== p.key).map((x) => postCard(c, x)).join('')}</div></div></section>` : band(c)}`;
};

const cookiesPage = (c) => `<section class="hero" style="padding-top:64px;text-align:left"><div class="wrap prose"><h1 style="font-size:clamp(34px,4.4vw,52px);margin:0 0 30px">${c.x.policy.title}</h1>${c.x.policy.html.replace('{privacy}', url(c, 'privacy'))}</div></section>`;

const notFound = (c) => { const n = c.x.nf; return `
<section class="hero" style="padding:64px 0 40px">${blobs}<div class="wrap">
  <span class="eyebrow in">${n.code}</span>
  <h1 class="in" style="font-size:clamp(38px,5.4vw,68px)">${n.h1}</h1>
  <p class="lead in d1">${n.lead}</p>
  <div class="cta-row in d2"><a class="btn btn-dark" href="${url(c, 'home')}">${n.home}</a><a class="btn btn-text" href="${url(c, 'demo')}">${c.ui.demo} <span aria-hidden="true">→</span></a></div>
  <p class="in d3" style="margin-top:56px;font-weight:600">${n.links}</p>
  <div class="tags in d3" style="justify-content:center;margin-top:16px">${[['features', c.ui.features], ...c.sectors.slice(0, 4).map((s) => ['s:' + s.id, s.name]), ['pricing', c.ui.pricing], ['contact', c.ui.contact]].map(([k, t]) => `<a href="${url(c, k)}">${t} →</a>`).join('')}</div>
</div></section>`; };

// ---------- generación ----------
const out = path.join(ROOT, 'dist');
fs.rmSync(out, { recursive: true, force: true });
const write = (c, id, html) => {
  const dir = path.join(out, DOMAIN[c.lang], url(c, id));
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), html);
};
const t = (c, s) => s + ' | OneReserve';
const sitemaps = {};
let count = 0;
for (const c of langs) {
  const pages = [
    ['home', c.meta.title, c.meta.desc, home(c)],
    ['features', t(c, c.featuresPage.title), c.featuresPage.lead, featuresIndex(c)],
    ...c.features.map((f) => ['f:' + f.id, t(c, f.title), f.lead, featurePage(c, f)]),
    ...c.sectors.map((s) => ['s:' + s.id, t(c, s.title), s.lead, sectorPage(c, s)]),
    ['pricing', t(c, c.pricing.title), c.pricing.lead, pricing(c)],
    ['about', t(c, c.about.title), c.about.lead, about(c)],
    ['contact', t(c, c.contact.title), c.contact.lead, contactPage(c)],
    ['demo', t(c, c.demo.title), c.demo.lead, demoPage(c)],
    ['legal', t(c, c.legal.title), c.legal.title, legalPage(c, 'legal')],
    ['privacy', t(c, c.privacy.title), c.privacy.title, legalPage(c, 'privacy')],
    ['cookies', t(c, c.x.policy.title), c.x.policy.title, cookiesPage(c)],
    ...(c.blog ? [['blog', t(c, c.blog.seoTitle), c.blog.lead, blogIndex(c)], ...c.blog.posts.map((p) => ['b:' + p.key, t(c, p.seoTitle), p.desc, postPage(c, p)])] : []),
  ];
  for (const [id, title0, desc0, body] of pages) {
    const s = seo[c.lang]?.[id];
    const title = s ? s[0] + ' | OneReserve' : title0, desc = s ? s[1] : desc0;
    if (s && (title.length > 62 || desc.length > 158)) console.warn('SEO largo:', c.lang, id, title.length, desc.length);
    write(c, id, layout(c, id, { title, desc: desc.replace(/"/g, '&quot;'), body }));
    (sitemaps[DOMAIN[c.lang]] ||= []).push({ loc: abs(c, id), alt: langs.filter((l) => has(l, id)).map((l) => [l.lang, abs(l, id)]) });
    count++;
  }
  // Página 404 de cada idioma: la sirve el servidor con el código 404 y no entra en el mapa del sitio
  const nfDir = path.join(out, DOMAIN[c.lang], c.base);
  fs.mkdirSync(nfDir, { recursive: true });
  fs.writeFileSync(path.join(nfDir, '404.html'), layout(c, '404', { title: t(c, c.x.nf.title), desc: c.x.nf.lead, body: notFound(c), noindex: true }));
}
for (const [domain, urls] of Object.entries(sitemaps)) {
  const dir = path.join(out, domain);
  fs.mkdirSync(path.join(dir, 'assets'), { recursive: true });
  for (const f of ['styles.css', 'app.js']) fs.copyFileSync(path.join(ROOT, 'src', f), path.join(dir, 'assets', f));
  fs.cpSync(path.join(ROOT, 'src/assets'), path.join(dir, 'assets'), { recursive: true });
  fs.writeFileSync(path.join(dir, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.map((u) => `<url><loc>${u.loc}</loc><lastmod>${new Date().toISOString().slice(0, 10)}</lastmod>${u.alt.map(([l, h]) => `<xhtml:link rel="alternate" hreflang="${l}" href="${h}"/>`).join('')}</url>`).join('\n')}\n</urlset>\n`);
  fs.writeFileSync(path.join(dir, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: https://${domain}/sitemap.xml\n`);
}
console.log(`${count} páginas en ${Object.keys(sitemaps).join(' y ')}${PREVIEW ? ' (vista previa)' : ''}`);
