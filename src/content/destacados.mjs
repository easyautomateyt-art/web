// Los dos argumentos principales de OneReserve: la app propia para las clientas del salón
// y los recordatorios en el idioma de cada clienta. build.mjs lo mezcla con el contenido de cada lengua.
export const saludos = [
  ['ES', 'Hola María, te esperamos mañana a las 10:00.'],
  ['CA', 'Hola Laia, t’esperem demà a les 10:00.'],
  ['EN', 'Hi Emma, see you tomorrow at 10:00.'],
  ['FR', 'Bonjour Chloé, à demain à 10h00.'],
  ['DE', 'Hallo Anna, bis morgen um 10:00 Uhr.'],
];

export default {
  es: {
    hl: {
      eyebrow: 'Lo que nos hace distintos', title: 'Tu propia app y avisos en el idioma de cada clienta',
      app: { h: 'Tu propia app para tus clientas', p: 'Con tu nombre, tu logo y tus colores. Tus clientas la llevan en el móvil y reservan en dos toques, sin pasar por ninguna plataforma de terceros.', items: ['Reservar, cambiar o cancelar citas', 'Ver sus bonos, sesiones y tarjetas regalo', 'Comprar en tu tienda y recibir tus avisos'] },
      lang: { h: 'Recordatorios en el idioma de cada clienta', p: 'Cada clienta recibe sus avisos en su idioma, sea el que sea. Tú no traduces ni eliges nada: OneReserve lo hace solo.', items: ['Castellano, catalán, inglés, francés, alemán… el que hable tu clienta', 'Confirmaciones, recordatorios y avisos de «ya te toca»', 'Ideal para zonas turísticas y clientela internacional'] },
      incT: 'Incluido en tu precio', appName: 'Tu salón', appBtns: ['Reservar cita', 'Mis citas', 'Mis bonos', 'Tienda'], appNext: 'Tu próxima cita', appWhen: 'Jueves 10:00 · Corte + color',
    },
    app: {
      id: 'app', slug: 'app-para-tus-clientas', name: 'App para tus clientas', short: 'Tu propia app, con tu marca, en el móvil de tus clientas',
      title: 'Tu propia app, en el móvil de tus clientas', lead: 'Una aplicación para pedir cita con el nombre, el logo y los colores de tu peluquería o salón. Tus clientas reservan, consultan sus bonos y compran sin salir de tu marca.',
      blocks: [
        { h: 'Es tu app, no la nuestra', p: 'Tus clientas ven tu negocio, no un directorio donde también está tu competencia.', items: ['Con tu nombre, tu logo y tus colores', 'Icono propio en la pantalla del móvil', 'Se instala desde un enlace o un código QR, sin buscar en ninguna tienda de apps', 'En el idioma de cada clienta'] },
        { h: 'Todo lo que tu clienta necesita', p: 'Lo que antes te pedían por WhatsApp, ahora lo hacen solas.', items: ['Reservar, cambiar o cancelar citas dentro de tus plazos', 'Ver sus próximas citas y su historial', 'Consultar bonos, sesiones pendientes y tarjetas regalo', 'Comprar bonos, tarjetas regalo y productos de tu tienda'] },
        { h: 'Un canal directo con tu clientela', p: 'Estás en su móvil, a un toque, y la relación es tuya.', items: ['Avisos y recordatorios de sus citas', 'Volver a reservar el mismo servicio en segundos', 'Tus promociones y novedades, a la vista', 'Sin comisiones por reserva ni intermediarios'] },
      ], also: ['reserva', 'avisos', 'bonos'],
    },
    avisos: {
      short: 'Recordatorios automáticos, en el idioma de cada clienta',
      title: 'Recordatorios que hablan el idioma de cada clienta',
      lead: 'OneReserve avisa a tus clientas por WhatsApp y por email en el momento justo, con tu nombre, tus textos y en el idioma de cada una, sea el que sea.',
      block: { h: 'En el idioma de cada clienta, sea el que sea', p: 'Cada clienta recibe sus avisos en su idioma, sin que tú tengas que traducir ni acordarte de nada.', items: ['Castellano, catalán, inglés, francés, alemán, italiano… el que hable tu clienta', 'El idioma se guarda en su ficha y se aplica solo a todos sus avisos', 'Confirmaciones, recordatorios, reseñas y avisos de «ya te toca»', 'Perfecto para zonas turísticas y clientela internacional'] },
    },
    pricingInc: ['Tu propia app para tus clientas, con tu marca', 'Recordatorios en el idioma de cada clienta'],
    faqApp: { q: '¿Mis clientas necesitan descargar una aplicación para reservar?', a: 'No hace falta: pueden reservar desde un enlace en tu web, Instagram o Google. Y si quieren, se instalan tu propia app, con tu nombre y tu logo, para reservar y ver sus citas y bonos en dos toques.' },
    faqLang: { q: '¿En qué idioma reciben los avisos mis clientas?', a: 'En el suyo. Cada clienta recibe las confirmaciones y los recordatorios en su idioma, sea el que sea, sin que tengas que hacer nada.' },
  },
  ca: {
    hl: {
      eyebrow: 'El que ens fa diferents', title: 'La teva pròpia app i avisos en l’idioma de cada clienta',
      app: { h: 'La teva pròpia app per a les teves clientes', p: 'Amb el teu nom, el teu logo i els teus colors. Les teves clientes la porten al mòbil i reserven en dos tocs, sense passar per cap plataforma de tercers.', items: ['Reservar, canviar o cancel·lar cites', 'Veure els seus bons, sessions i targetes regal', 'Comprar a la teva botiga i rebre els teus avisos'] },
      lang: { h: 'Recordatoris en l’idioma de cada clienta', p: 'Cada clienta rep els avisos en el seu idioma, sigui quin sigui. Tu no tradueixes ni tries res: OneReserve ho fa sol.', items: ['Català, castellà, anglès, francès, alemany… el que parli la teva clienta', 'Confirmacions, recordatoris i avisos de «ja et toca»', 'Ideal per a zones turístiques i clientela internacional'] },
      incT: 'Inclòs en el teu preu', appName: 'El teu saló', appBtns: ['Reservar cita', 'Les meves cites', 'Els meus bons', 'Botiga'], appNext: 'La teva propera cita', appWhen: 'Dijous 10:00 · Tall + color',
    },
    app: {
      id: 'app', slug: 'app-per-a-les-teves-clientes', name: 'App per a les teves clientes', short: 'La teva pròpia app, amb la teva marca, al mòbil de les clientes',
      title: 'La teva pròpia app, al mòbil de les teves clientes', lead: 'Una aplicació per demanar cita amb el nom, el logo i els colors de la teva perruqueria o saló. Les teves clientes reserven, consulten els seus bons i compren sense sortir de la teva marca.',
      blocks: [
        { h: 'És la teva app, no la nostra', p: 'Les teves clientes veuen el teu negoci, no un directori on també hi ha la teva competència.', items: ['Amb el teu nom, el teu logo i els teus colors', 'Icona pròpia a la pantalla del mòbil', 'S’instal·la des d’un enllaç o un codi QR, sense buscar a cap botiga d’apps', 'En l’idioma de cada clienta'] },
        { h: 'Tot el que la teva clienta necessita', p: 'El que abans et demanaven per WhatsApp, ara ho fan soles.', items: ['Reservar, canviar o cancel·lar cites dins dels teus terminis', 'Veure les properes cites i l’historial', 'Consultar bons, sessions pendents i targetes regal', 'Comprar bons, targetes regal i productes de la teva botiga'] },
        { h: 'Un canal directe amb la teva clientela', p: 'Ets al seu mòbil, a un toc, i la relació és teva.', items: ['Avisos i recordatoris de les seves cites', 'Tornar a reservar el mateix servei en segons', 'Les teves promocions i novetats, a la vista', 'Sense comissions per reserva ni intermediaris'] },
      ], also: ['reserva', 'avisos', 'bonos'],
    },
    avisos: {
      short: 'Recordatoris automàtics, en l’idioma de cada clienta',
      title: 'Recordatoris que parlen l’idioma de cada clienta',
      lead: 'OneReserve avisa les teves clientes per WhatsApp i per correu en el moment just, amb el teu nom, els teus textos i en l’idioma de cadascuna, sigui quin sigui.',
      block: { h: 'En l’idioma de cada clienta, sigui quin sigui', p: 'Cada clienta rep els avisos en el seu idioma, sense que tu hagis de traduir ni recordar res.', items: ['Català, castellà, anglès, francès, alemany, italià… el que parli la teva clienta', 'L’idioma es desa a la seva fitxa i s’aplica sol a tots els seus avisos', 'Confirmacions, recordatoris, ressenyes i avisos de «ja et toca»', 'Perfecte per a zones turístiques i clientela internacional'] },
    },
    pricingInc: ['La teva pròpia app per a les teves clientes, amb la teva marca', 'Recordatoris en l’idioma de cada clienta'],
    faqApp: { q: 'Les meves clientes han de descarregar una aplicació per reservar?', a: 'No cal: poden reservar des d’un enllaç al teu web, a Instagram o a Google. I si volen, s’instal·len la teva pròpia app, amb el teu nom i el teu logo, per reservar i veure les seves cites i bons en dos tocs.' },
    faqLang: { q: 'En quin idioma reben els avisos les meves clientes?', a: 'En el seu. Cada clienta rep les confirmacions i els recordatoris en el seu idioma, sigui quin sigui, sense que hagis de fer res.' },
  },
  en: {
    hl: {
      eyebrow: 'What sets us apart', title: 'Your own app, and reminders in every client’s language',
      app: { h: 'Your own app for your clients', p: 'With your name, your logo and your colours. Your clients keep it on their phone and book in two taps, without going through any third-party platform.', items: ['Book, change or cancel appointments', 'See their packages, sessions and gift cards', 'Buy from your shop and get your notifications'] },
      lang: { h: 'Reminders in each client’s language', p: 'Every client gets their messages in their own language, whatever it is. You don’t translate or choose anything: OneReserve does it for you.', items: ['Spanish, Catalan, English, French, German… whatever your client speaks', 'Confirmations, reminders and “time to come back” messages', 'Ideal for tourist areas and international clients'] },
      incT: 'Included in your price', appName: 'Your salon', appBtns: ['Book now', 'My appointments', 'My packages', 'Shop'], appNext: 'Your next appointment', appWhen: 'Thursday 10:00 · Cut + colour',
    },
    app: {
      id: 'app', slug: 'app-for-your-clients', name: 'App for your clients', short: 'Your own branded app on your clients’ phones',
      title: 'Your own app, on your clients’ phones', lead: 'An app with your business name, logo and colours. Your clients book, check their packages and shop without ever leaving your brand.',
      blocks: [
        { h: 'It’s your app, not ours', p: 'Your clients see your business, not a directory that also lists your competitors.', items: ['Your name, your logo and your colours', 'Your own icon on the phone’s home screen', 'Installed from a link or a QR code, with no app store search', 'In each client’s language'] },
        { h: 'Everything your client needs', p: 'What they used to ask you on WhatsApp, they now do themselves.', items: ['Book, change or cancel appointments within your time limits', 'See upcoming appointments and their history', 'Check packages, remaining sessions and gift cards', 'Buy packages, gift cards and products from your shop'] },
        { h: 'A direct line to your clients', p: 'You’re on their phone, one tap away, and the relationship is yours.', items: ['Notifications and reminders for their appointments', 'Rebook the same service in seconds', 'Your offers and news, always in view', 'No booking commissions and no middlemen'] },
      ], also: ['reserva', 'avisos', 'bonos'],
    },
    avisos: {
      short: 'Automatic reminders, in each client’s language',
      title: 'Reminders that speak every client’s language',
      lead: 'OneReserve messages your clients by WhatsApp and email at just the right moment, with your name, your wording and in each client’s own language, whatever it is.',
      block: { h: 'In each client’s language, whatever it is', p: 'Every client gets their messages in their own language, without you translating or remembering anything.', items: ['Spanish, Catalan, English, French, German, Italian… whatever your client speaks', 'The language is saved in their record and applied to all their messages', 'Confirmations, reminders, review requests and “time to come back” messages', 'Perfect for tourist areas and international clients'] },
    },
    pricingInc: ['Your own branded app for your clients', 'Reminders in each client’s language'],
    faqApp: { q: 'Do my clients need to download an app to book?', a: 'They don’t have to: they can book from a link on your website, Instagram or Google. And if they like, they can install your own app, with your name and logo, to book and see their appointments and packages in two taps.' },
    faqLang: { q: 'What language do my clients get their messages in?', a: 'Their own. Every client gets confirmations and reminders in their language, whatever it is, without you doing anything.' },
  },
};
