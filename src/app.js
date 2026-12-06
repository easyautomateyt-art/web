// Menú, pestañas del producto, aparición al bajar y formularios.
(() => {
  const d = document;
  d.documentElement.classList.add('js');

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
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const f = Object.fromEntries(new FormData(form));
      const label = (n) => { const el = form.querySelector('[name="' + n + '"]'); return el ? el.closest('label').firstChild.textContent.replace('*', '').trim() : n; };
      const extra = ['business', 'type', 'team', 'phone'].filter((k) => f[k]).map((k) => label(k) + ': ' + f[k]);
      // El correo que monta el servidor junta las líneas: cada dato va separado también por « | ».
      const message = ['[' + form.dataset.subject + ' · ' + f.lang.toUpperCase() + ']', ...extra, f.message ? '» ' + f.message : ''].filter(Boolean).join(' | \n');
      const data = { name: f.name, email: f.email, message, accept: true, phone: f.phone || '', business: f.business || '', type: f.type || '', team: f.team || '', lang: f.lang, form: f.form, page: location.href };
      const endpoint = form.dataset.endpoint;
      if (!endpoint) { // sin servicio configurado: abre el correo con los datos ya escritos
        location.href = 'mailto:' + form.dataset.mail + '?subject=' + encodeURIComponent(form.dataset.subject) + '&body=' + encodeURIComponent(f.name + ' <' + f.email + '>\n' + message);
        return;
      }
      btn.disabled = true; btn.style.opacity = '.6';
      try {
        const r = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
        if (!r.ok) throw new Error('HTTP ' + r.status);
        say(okText, false); form.reset();
      } catch (err) { console.error('No se pudo enviar el formulario', err); say(form.dataset.error, true); }
      btn.disabled = false; btn.style.opacity = '';
    });
  });
})();
