// Textos de la página 404, del aviso de cookies y de la política de cookies, en los tres idiomas.
// Identificadores de las herramientas de medición y publicidad: src/seguimiento.mjs.
const tabla = (h, filas) => `<div style="overflow-x:auto"><table class="ctable"><thead><tr>${h.map((x) => `<th>${x}</th>`).join('')}</tr></thead><tbody>${filas.map((f) => `<tr>${f.map((x) => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

export default {
  es: {
    path: 'cookies',
    nf: { title: 'Página no encontrada', code: 'Error 404', h1: 'Esta página se ha tomado el día libre', lead: 'La dirección no existe o ha cambiado de sitio. Te dejamos a mano lo que más se busca.', home: 'Ir a la portada', links: 'Quizá buscabas' },
    banner: {
      title: 'Tu privacidad', text: 'Usamos cookies propias para que la web funcione y, si nos das permiso, cookies de terceros para medir las visitas y mostrarte publicidad de OneReserve en otras webs.', more: 'Política de cookies',
      accept: 'Aceptar todas', reject: 'Rechazar', settings: 'Configurar', save: 'Guardar selección', footer: 'Configurar cookies',
      cats: [['n', 'Necesarias', 'Guardan tu elección de cookies. Sin ellas la web no funciona bien.'], ['a', 'Medición', 'Nos dicen qué páginas se visitan y de dónde llegan las visitas, sin identificarte.'], ['m', 'Publicidad', 'Permiten medir los anuncios y mostrarte publicidad de OneReserve en otras webs y redes.']],
      always: 'Siempre activas',
    },
    policy: {
      title: 'Política de cookies',
      html: `<p>Esta web usa cookies y tecnologías parecidas (como el almacenamiento local del navegador). Aquí explicamos cuáles, para qué y cómo puedes aceptarlas, rechazarlas o cambiar de opinión.</p>
<h2>Qué es una cookie</h2><p>Es un pequeño fichero que una web guarda en tu navegador para recordar información entre una página y otra o entre una visita y la siguiente.</p>
<h2>Qué cookies usamos</h2>
${tabla(['Tipo', 'Quién la pone', 'Nombre', 'Para qué', 'Duración'], [
    ['Necesaria', 'OneReserve', '<code>or_consent</code> (almacenamiento local)', 'Recordar qué cookies has aceptado o rechazado.', '12 meses'],
    ['Medición', 'Google Analytics (Google Ireland Ltd.)', '<code>_ga</code>, <code>_ga_*</code>', 'Saber cuántas visitas hay, qué páginas se ven y de dónde llegan.', 'Hasta 2 años'],
    ['Publicidad', 'Google Ads (Google Ireland Ltd.)', '<code>_gcl_au</code>, <code>_gcl_aw</code>', 'Medir si un anuncio acaba en una solicitud de demo y mostrar anuncios de OneReserve.', 'Hasta 90 días'],
    ['Publicidad', 'Meta (Meta Platforms Ireland Ltd.)', '<code>_fbp</code>, <code>_fbc</code>', 'Medir los anuncios de Facebook e Instagram y mostrar anuncios de OneReserve.', 'Hasta 90 días'],
    ['Publicidad', 'OneReserve', '<code>or_origen</code> (almacenamiento de sesión)', 'Recordar durante la visita desde qué anuncio o campaña has llegado.', 'Hasta cerrar el navegador'],
  ])}
<p>Las cookies de medición y de publicidad solo se instalan si las aceptas. Si las rechazas, la web funciona igual.</p>
<h2>Cómo cambiar tu elección</h2><p>Puedes cambiarla cuando quieras: <button type="button" class="linkbtn" data-cookies>Configurar cookies</button>. También puedes borrar o bloquear las cookies desde los ajustes de tu navegador.</p>
<h2>Transferencias fuera de la UE</h2><p>Google y Meta pueden tratar datos fuera del Espacio Económico Europeo con las garantías que describen en sus políticas de privacidad.</p>
<h2>Más información</h2><p>El responsable del tratamiento y tus derechos están en la <a href="{privacy}">política de privacidad</a>. Para cualquier duda: <a href="mailto:admin@onereserve.es">admin@onereserve.es</a>.</p>`,
    },
  },
  ca: {
    path: 'galetes',
    nf: { title: 'Pàgina no trobada', code: 'Error 404', h1: 'Aquesta pàgina s’ha agafat el dia lliure', lead: 'L’adreça no existeix o ha canviat de lloc. Et deixem a mà el que més es busca.', home: 'Anar a la portada', links: 'Potser buscaves' },
    banner: {
      title: 'La teva privacitat', text: 'Fem servir galetes pròpies perquè el web funcioni i, si ens dones permís, galetes de tercers per mesurar les visites i mostrar-te publicitat de OneReserve en altres webs.', more: 'Política de galetes',
      accept: 'Acceptar-ho tot', reject: 'Rebutjar', settings: 'Configurar', save: 'Desar la selecció', footer: 'Configurar galetes',
      cats: [['n', 'Necessàries', 'Desen la teva elecció de galetes. Sense elles el web no funciona bé.'], ['a', 'Mesura', 'Ens diuen quines pàgines es visiten i d’on arriben les visites, sense identificar-te.'], ['m', 'Publicitat', 'Permeten mesurar els anuncis i mostrar-te publicitat de OneReserve en altres webs i xarxes.']],
      always: 'Sempre actives',
    },
    policy: {
      title: 'Política de galetes',
      html: `<p>Aquest web fa servir galetes i tecnologies semblants (com l’emmagatzematge local del navegador). Aquí expliquem quines, per a què i com les pots acceptar, rebutjar o canviar d’opinió.</p>
<h2>Què és una galeta</h2><p>És un petit fitxer que un web desa al teu navegador per recordar informació entre una pàgina i una altra o entre una visita i la següent.</p>
<h2>Quines galetes fem servir</h2>
${tabla(['Tipus', 'Qui la posa', 'Nom', 'Per a què', 'Durada'], [
    ['Necessària', 'OneReserve', '<code>or_consent</code> (emmagatzematge local)', 'Recordar quines galetes has acceptat o rebutjat.', '12 mesos'],
    ['Mesura', 'Google Analytics (Google Ireland Ltd.)', '<code>_ga</code>, <code>_ga_*</code>', 'Saber quantes visites hi ha, quines pàgines es veuen i d’on arriben.', 'Fins a 2 anys'],
    ['Publicitat', 'Google Ads (Google Ireland Ltd.)', '<code>_gcl_au</code>, <code>_gcl_aw</code>', 'Mesurar si un anunci acaba en una sol·licitud de demo i mostrar anuncis de OneReserve.', 'Fins a 90 dies'],
    ['Publicitat', 'Meta (Meta Platforms Ireland Ltd.)', '<code>_fbp</code>, <code>_fbc</code>', 'Mesurar els anuncis de Facebook i Instagram i mostrar anuncis de OneReserve.', 'Fins a 90 dies'],
    ['Publicitat', 'OneReserve', '<code>or_origen</code> (emmagatzematge de sessió)', 'Recordar durant la visita des de quin anunci o campanya has arribat.', 'Fins que tanquis el navegador'],
  ])}
<p>Les galetes de mesura i de publicitat només s’instal·len si les acceptes. Si les rebutges, el web funciona igual.</p>
<h2>Com canviar la teva elecció</h2><p>La pots canviar quan vulguis: <button type="button" class="linkbtn" data-cookies>Configurar galetes</button>. També pots esborrar o bloquejar les galetes des de la configuració del teu navegador.</p>
<h2>Transferències fora de la UE</h2><p>Google i Meta poden tractar dades fora de l’Espai Econòmic Europeu amb les garanties que descriuen a les seves polítiques de privacitat.</p>
<h2>Més informació</h2><p>El responsable del tractament i els teus drets són a la <a href="{privacy}">política de privacitat</a>. Per a qualsevol dubte: <a href="mailto:admin@onereserve.es">admin@onereserve.es</a>.</p>`,
    },
  },
  en: {
    path: 'cookies',
    nf: { title: 'Page not found', code: 'Error 404', h1: 'This page has taken the day off', lead: 'The address doesn’t exist or has moved. Here is what people look for most.', home: 'Go to the home page', links: 'Maybe you were looking for' },
    banner: {
      title: 'Your privacy', text: 'We use our own cookies to make the site work and, if you allow it, third-party cookies to measure visits and show you OneReserve ads on other sites.', more: 'Cookie policy',
      accept: 'Accept all', reject: 'Reject', settings: 'Settings', save: 'Save selection', footer: 'Cookie settings',
      cats: [['n', 'Necessary', 'They store your cookie choice. The site doesn’t work properly without them.'], ['a', 'Measurement', 'They tell us which pages are visited and where visits come from, without identifying you.'], ['m', 'Advertising', 'They let us measure ads and show you OneReserve ads on other sites and social networks.']],
      always: 'Always on',
    },
    policy: {
      title: 'Cookie policy',
      html: `<p>This site uses cookies and similar technologies (such as the browser’s local storage). Here we explain which ones, what for, and how you can accept them, reject them or change your mind.</p>
<h2>What a cookie is</h2><p>It is a small file a website stores in your browser to remember information between pages or between visits.</p>
<h2>Which cookies we use</h2>
${tabla(['Type', 'Set by', 'Name', 'Purpose', 'Duration'], [
    ['Necessary', 'OneReserve', '<code>or_consent</code> (local storage)', 'Remember which cookies you accepted or rejected.', '12 months'],
    ['Measurement', 'Google Analytics (Google Ireland Ltd.)', '<code>_ga</code>, <code>_ga_*</code>', 'Know how many visits there are, which pages are seen and where they come from.', 'Up to 2 years'],
    ['Advertising', 'Google Ads (Google Ireland Ltd.)', '<code>_gcl_au</code>, <code>_gcl_aw</code>', 'Measure whether an ad ends in a demo request and show OneReserve ads.', 'Up to 90 days'],
    ['Advertising', 'Meta (Meta Platforms Ireland Ltd.)', '<code>_fbp</code>, <code>_fbc</code>', 'Measure Facebook and Instagram ads and show OneReserve ads.', 'Up to 90 days'],
    ['Advertising', 'OneReserve', '<code>or_origen</code> (session storage)', 'Remember during the visit which ad or campaign brought you here.', 'Until you close the browser'],
  ])}
<p>Measurement and advertising cookies are only set if you accept them. If you reject them, the site works just the same.</p>
<h2>How to change your choice</h2><p>You can change it whenever you like: <button type="button" class="linkbtn" data-cookies>Cookie settings</button>. You can also delete or block cookies from your browser settings.</p>
<h2>Transfers outside the EU</h2><p>Google and Meta may process data outside the European Economic Area with the safeguards described in their privacy policies.</p>
<h2>More information</h2><p>The data controller and your rights are in the <a href="{privacy}">privacy policy</a>. Any questions: <a href="mailto:admin@onereserve.es">admin@onereserve.es</a>.</p>`,
    },
  },
};
