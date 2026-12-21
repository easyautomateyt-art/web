// Menú, pestañas del producto, aparición al bajar, formularios, aviso de cookies y eventos de medición.
(() => {
  const d = document;
  d.documentElement.classList.add('js');

  // ---------- cookies y medición ----------
  // Nada de terceros se carga hasta que la visita acepta su categoría. Los identificadores vienen de
  // src/seguimiento.mjs (window.OR_TRACK). Cada evento va al dataLayer (para Tag Manager) o a gtag,
  // y los de conversión también al píxel de Meta y a la conversión de Google Ads.
  const T = window.OR_TRACK || {}, ids = T.ids || {};
  const dl = (window.dataLayer = window.dataLayer || []);
  function gtag() { dl.push(arguments); }
  window.gtag = gtag;
  gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied' });
  const KEY = 'or_consent';
  const readConsent = () => { try { const c = JSON.parse(localStorage.getItem(KEY)); return c && c.v === 1 && Date.now() - c.t < 365 * 864e5 ? c : null; } catch (e) { return null; } };
  let consent = readConsent();
  const loaded = {};
  const addScript = (src) => { const s = d.createElement('script'); s.async = true; s.src = src; d.head.appendChild(s); };
  const dropCookies = (re) => d.cookie.split(';').forEach((c) => {
    const n = c.split('=')[0].trim();
    if (re.test(n)) for (const dom of ['', location.hostname, '.' + location.hostname.replace(/^www\./, '')]) d.cookie = n + '=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/' + (dom ? ';domain=' + dom : '');
  });
  // De dónde llega la visita (campaña o anuncio): se lee de la dirección y, con permiso, se recuerda durante la visita.
  const origin = (() => {
    const o = {}, q = new URLSearchParams(location.search);
    for (const k of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'fbclid']) if (q.get(k)) o[k] = q.get(k).slice(0, 120);
    try { if (!Object.keys(o).length) return JSON.parse(sessionStorage.getItem('or_origen')) || {}; } catch (e) { /* sin almacenamiento */ }
    if (d.referrer && !d.referrer.includes(location.hostname)) o.referrer = d.referrer.slice(0, 120);
    return o;
  })();
  const applyConsent = () => {
    const a = !!(consent && consent.a), m = !!(consent && consent.m);
    gtag('consent', 'update', { analytics_storage: a ? 'granted' : 'denied', ad_storage: m ? 'granted' : 'denied', ad_user_data: m ? 'granted' : 'denied', ad_personalization: m ? 'granted' : 'denied' });
    try { if (m && Object.keys(origin).length) sessionStorage.setItem('or_origen', JSON.stringify(origin)); else if (!m) sessionStorage.removeItem('or_origen'); } catch (e) { /* sin almacenamiento */ }
    if (!a) dropCookies(/^_ga/);
    if (!m) dropCookies(/^(_gcl|_fbp|_fbc)/);
    if ((a || m) && ids.gtm && !loaded.gtm) { loaded.gtm = 1; dl.push({ 'gtm.start': Date.now(), event: 'gtm.js' }); addScript('https://www.googletagmanager.com/gtm.js?id=' + ids.gtm); }
    const g = [a && ids.ga4, m && ids.googleAds].filter(Boolean);
    if (g.length && !loaded.gtag) { loaded.gtag = 1; gtag('js', new Date()); addScript('https://www.googletagmanager.com/gtag/js?id=' + g[0]); }
    if (a && ids.ga4 && !loaded.ga4) { loaded.ga4 = 1; gtag('config', ids.ga4); }
    if (m && ids.googleAds && !loaded.ads) { loaded.ads = 1; gtag('config', ids.googleAds); }
    if (ids.metaPixel) {
      if (m && !loaded.fb) {
        loaded.fb = 1;
        const n = (window.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); });
        window._fbq = n; n.push = n; n.loaded = true; n.version = '2.0'; n.queue = [];
        addScript('https://connect.facebook.net/en_US/fbevents.js');
        window.fbq('init', ids.metaPixel); window.fbq('track', 'PageView');
      } else if (loaded.fb) window.fbq('consent', m ? 'grant' : 'revoke');
    }
  };
  const track = (name, params) => {
    const data = Object.assign({ lang: d.documentElement.lang, page_type: T.page || '' }, params || {});
    if (ids.gtm || !(ids.ga4 || ids.googleAds)) dl.push(Object.assign({ event: name }, data)); else gtag('event', name, data);
    const m = consent && consent.m;
    if (m && loaded.fb) {
      if (name === 'generate_lead') window.fbq('track', 'Lead', { content_name: 'demo' });
      else if (name === 'contact_submit') window.fbq('track', 'Contact');
      else if (name === 'cta_click') window.fbq('trackCustom', 'DemoClick', { place: data.place });
    }
    if (m && ids.googleAds && !ids.gtm) {
      const label = name === 'generate_lead' ? ids.googleAdsLead : name === 'contact_submit' ? ids.googleAdsContact : '';
      if (label) gtag('event', 'conversion', { send_to: ids.googleAds + '/' + label });
    }
  };
  window.orTrack = track;
  if (consent) applyConsent();

  // Aviso de cookies
  const ck = d.querySelector('.ck');
  if (ck) {
    const cats = ck.querySelector('.ck-cats'), q = (k) => ck.querySelector('[data-ck="' + k + '"]');
    const box = (k) => ck.querySelector('input[name="ck-' + k + '"]');
    const settings = (v) => { cats.hidden = !v; q('save').hidden = !v; q('settings').hidden = v; q('reject').hidden = v; };
    const open = (withSettings) => { box('a').checked = !!(consent && consent.a); box('m').checked = !!(consent && consent.m); settings(withSettings); ck.hidden = false; };
    const save = (a, m, how) => {
      consent = { v: 1, t: Date.now(), a, m };
      try { localStorage.setItem(KEY, JSON.stringify(consent)); } catch (e) { /* sin almacenamiento */ }
      ck.hidden = true; applyConsent();
      track('cookie_consent', { choice: how, analytics: a, marketing: m });
    };
    q('accept').addEventListener('click', () => save(true, true, 'accept'));
    q('reject').addEventListener('click', () => save(false, false, 'reject'));
    q('settings').addEventListener('click', () => settings(true));
    q('save').addEventListener('click', () => save(box('a').checked, box('m').checked, 'custom'));
    d.addEventListener('click', (e) => { if (e.target.closest('[data-cookies]')) { e.preventDefault(); open(true); } });
    if (!consent) open(false);
  }

  // Eventos de clic: botones de demo, acceso al programa, correo, teléfono, WhatsApp, idioma y enlaces externos
  const place = (el) => (el.closest('.mega') ? 'menu' : el.closest('header') ? 'cabecera' : el.closest('footer') ? 'pie' : el.closest('.band') ? 'banda' : el.closest('.hero') ? 'portada' : 'contenido');
  d.addEventListener('click', (e) => {
    const a = e.target.closest('a[href]');
    if (!a) return;
    const h = a.getAttribute('href'), text = a.textContent.trim().slice(0, 60);
    if (a.closest('.langs')) track('language_switch', { to: a.getAttribute('hreflang') });
    else if (T.demo && h === T.demo) track('cta_click', { place: place(a), text });
    else if (T.app && h.indexOf(T.app) === 0) track('login_click', { place: place(a) });
    else if (h.indexOf('mailto:') === 0) track('email_click', { place: place(a) });
    else if (h.indexOf('tel:') === 0) track('phone_click', { place: place(a) });
    else if (/wa\.me|api\.whatsapp\.com/.test(h)) track('whatsapp_click', { place: place(a) });
    else if (/^https?:/.test(h) && a.hostname !== location.hostname) track('outbound_click', { url: h.slice(0, 120) });
    else if (a.closest('.mega')) track('menu_click', { text });
  });
  d.querySelectorAll('details').forEach((el) => el.addEventListener('toggle', () => { if (el.open) track('faq_open', { question: el.querySelector('summary').textContent.trim().slice(0, 80) }); }));
  const marks = [50, 90];
  addEventListener('scroll', () => {
    const pct = (scrollY + innerHeight) / d.documentElement.scrollHeight * 100;
    while (marks.length && pct >= marks[0]) track('scroll_depth', { percent: marks.shift() });
  }, { passive: true });
  if (T.page === '404') track('page_not_found', { path: location.pathname.slice(0, 120), referrer: d.referrer.slice(0, 120) });

  // Cabecera: borde al bajar
  const top = d.querySelector('.top');
  const onScroll = () => top && top.classList.toggle('scrolled', scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // Menú desplegable de Soluciones (clic, teclado y ratón)
  d.querySelectorAll('.has').forEach((has) => {
    const btn = has.querySelector('button');
    let t;
    const set = (v) => { has.classList.toggle('open', v); btn.setAttribute('aria-expanded', v); };
    const hover = matchMedia('(hover:hover) and (min-width:1021px)').matches;
    btn.addEventListener('click', () => set(hover ? true : !has.classList.contains('open')));
    if (hover) {
      has.addEventListener('mouseenter', () => { clearTimeout(t); set(true); });
      has.addEventListener('mouseleave', () => { t = setTimeout(() => set(false), 180); });
    }
    d.addEventListener('keydown', (e) => { if (e.key === 'Escape') set(false); });
    d.addEventListener('click', (e) => { if (!has.contains(e.target)) set(false); });
  });

  // Menú del móvil
  const burger = d.querySelector('.burger');
  if (burger) burger.addEventListener('click', () => {
    const v = top.classList.toggle('open-nav');
    burger.setAttribute('aria-expanded', v);
  });

  // Pestañas del producto: cambian solas hasta que alguien pulsa una
  d.querySelectorAll('[data-tabs]').forEach((box) => {
    const pills = [...box.querySelectorAll('.pill')];
    const panels = [...box.querySelectorAll('.panel')];
    const prog = box.querySelector('.prog i');
    let i = 0, timer;
    const show = (n) => {
      i = n;
      pills.forEach((p, k) => { p.classList.toggle('on', k === n); p.setAttribute('aria-selected', k === n); });
      panels.forEach((p, k) => p.classList.toggle('on', k === n));
    };
    const auto = () => { timer = setInterval(() => show((i + 1) % pills.length), 5000); };
    pills.forEach((p, k) => p.addEventListener('click', () => {
      clearInterval(timer); box.classList.add('manual'); if (prog) prog.style.display = 'none'; show(k);
      track('product_tab', { tab: p.textContent.trim() });
    }));
    if (!matchMedia('(prefers-reduced-motion:reduce)').matches) auto(); else if (prog) prog.style.display = 'none';
  });

  // Aparición al bajar
  const rv = d.querySelectorAll('.rv');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -8% 0px' });
    rv.forEach((el) => io.observe(el));
  } else rv.forEach((el) => el.classList.add('on'));

  // Formularios de demo y contacto: se envían al servicio de contacto de la web (/api/contact),
  // que pide nombre, email, mensaje y la casilla de privacidad. Los datos extra de la demo
  // (negocio, tipo, equipo, teléfono) viajan dentro del mensaje para que lleguen en el correo.
  d.querySelectorAll('form[data-form]').forEach((form) => {
    const msg = form.querySelector('.form-msg');
    const btn = form.querySelector('button[type=submit]');
    const okText = msg.textContent;
    const say = (text, bad) => { msg.textContent = text; msg.classList.toggle('bad', !!bad); msg.classList.add('on'); };
    const kind = form.dataset.form;
    form.addEventListener('focusin', () => track('form_start', { form: kind }), { once: true });
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const f = Object.fromEntries(new FormData(form));
      const label = (n) => { const el = form.querySelector('[name="' + n + '"]'); return el ? el.closest('label').firstChild.textContent.replace('*', '').trim() : n; };
      const extra = ['business', 'type', 'team', 'phone'].filter((k) => f[k]).map((k) => label(k) + ': ' + f[k]);
      // El correo que monta el servidor junta las líneas: cada dato va separado también por « | ».
      const message = ['[' + form.dataset.subject + ' · ' + f.lang.toUpperCase() + ']', ...extra, f.message ? '» ' + f.message : ''].filter(Boolean).join(' | \n');
      const data = { name: f.name, email: f.email, message, accept: true, phone: f.phone || '', business: f.business || '', type: f.type || '', team: f.team || '', lang: f.lang, form: f.form, page: location.origin + location.pathname, source: Object.keys(origin).map((k) => k + '=' + origin[k]).join(' · ') };
      const endpoint = form.dataset.endpoint;
      if (!endpoint) { // sin servicio configurado: abre el correo con los datos ya escritos
        location.href = 'mailto:' + form.dataset.mail + '?subject=' + encodeURIComponent(form.dataset.subject) + '&body=' + encodeURIComponent(f.name + ' <' + f.email + '>\n' + message);
        return;
      }
      btn.disabled = true; btn.style.opacity = '.6';
      try {
        const r = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
        if (!r.ok) throw new Error('HTTP ' + r.status);
        say(okText, false);
        track(kind === 'demo' ? 'generate_lead' : 'contact_submit', Object.assign({ form: kind, business_type: f.type || '', team_size: f.team || '' }, origin.utm_source ? { source: origin.utm_source, medium: origin.utm_medium || '', campaign: origin.utm_campaign || '' } : {}));
        form.reset();
      } catch (err) { console.error('No se pudo enviar el formulario', err); say(form.dataset.error, true); track('form_error', { form: kind, error: String(err.message).slice(0, 40) }); }
      btn.disabled = false; btn.style.opacity = '';
    });
  });

  // ---------- artículos del blog ----------
  // Barra de lectura, apartado del índice en el que estás y botones para copiar los mensajes.
  const art = d.querySelector('.art-body');
  if (art) {
    const bar = d.querySelector('.art-prog span');
    const links = [...d.querySelectorAll('.art-toc a')];
    const heads = links.map((a) => d.getElementById(a.hash.slice(1))).filter(Boolean);
    let tick = false;
    const onScroll = () => {
      tick = false;
      const r = art.getBoundingClientRect();
      if (bar) bar.style.transform = 'scaleX(' + Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - innerHeight))) + ')';
      let cur = -1;
      heads.forEach((h, k) => { if (h.getBoundingClientRect().top < 140) cur = k; });
      links.forEach((a, k) => a.classList.toggle('on', k === cur));
    };
    addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(onScroll); } }, { passive: true });
    onScroll();
    d.querySelectorAll('.art-tocm a').forEach((a) => a.addEventListener('click', () => a.closest('details').removeAttribute('open')));
    // Copia con la API del portapapeles y, si el navegador no la deja, con una caja de texto temporal.
    const copiar = async (t) => {
      try { await navigator.clipboard.writeText(t); return true; } catch (e) { /* sigue con el método antiguo */ }
      const ta = d.createElement('textarea');
      ta.value = t; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
      d.body.appendChild(ta); ta.select();
      let ok = false;
      try { ok = d.execCommand('copy'); } catch (e) { ok = false; }
      ta.remove();
      return ok;
    };
    d.querySelectorAll('.tpl-copy').forEach((b) => {
      const txt = b.textContent;
      b.hidden = false;
      b.addEventListener('click', async () => {
        const p = b.closest('.tpl').querySelector('.tpl-t');
        if (!(await copiar(p.textContent))) { // sin permiso para copiar: deja el texto seleccionado para copiarlo a mano
          const r = d.createRange(); r.selectNodeContents(p); const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r);
          return;
        }
        b.textContent = b.dataset.ok + ' ✓';
        setTimeout(() => { b.textContent = txt; }, 1800);
      });
    });
  }
})();
