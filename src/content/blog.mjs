// Blog de la web pública (castellano y catalán). Cada artículo tiene la misma clave en los dos idiomas.
// En el cuerpo, {f:facturas}, {s:peluquerias}, {demo}, {pricing}… se sustituyen por la dirección de esa página.
// Los datos de normativa y de terceros llevan fecha: al cambiar, actualizar `updated` y el texto.
// `img`: captura de portada (src/assets/blog/<img>.<idioma>.webp), con `imgAlt` (descripción) e `imgCap` (pie). `resumen`: tres frases que salen tras la entradilla.
// `pages`: páginas de funciones (f:) y de sectores (s:) que muestran el artículo en su recuadro «Del blog» (como mucho dos por página, por orden de la lista de artículos).
// Quien firma los artículos: nombre igual en los dos idiomas; cargo y presentación, en cada idioma (más abajo, en `autor`).
// Mientras el nombre esté vacío no se ve ninguna firma y en los datos para Google firma OneReserve.
const NOMBRE = 'Sergi Puig Marquez';
const cta = (h, p, b) => `<div class="post-cta"><strong>${h}</strong><p>${p}</p><a class="btn btn-acc" href="{demo}">${b}</a></div>`;
const aviso = (t) => `<p class="post-note">${t}</p>`;
// Captura del programa en el cuerpo: src/assets/blog/<nombre>.<idioma>.webp (las prepara scripts/imagenes-blog.py; build.mjs pone el idioma y las medidas).
const fig = (nombre, alt, pie, estrecha) => `<figure class="art-fig${estrecha ? ' estrecha' : ''}"><div class="art-fig-in"><img data-foto="${nombre}" alt="${alt}"></div><figcaption>${pie}</figcaption></figure>`;
// Conversación de WhatsApp de ejemplo. Cada fila: [quién ('c' clienta, 's' salón; vacío para una línea de separación), hora, texto].
const chat = (titulo, filas) => `<figure class="chat"><figcaption>${titulo}</figcaption><div class="chat-in">${filas.map(([q, h, t]) => (q ? `<div class="chat-b${q === 's' ? ' out' : ''}"><p>${t}</p><time>${h}</time></div>` : `<div class="chat-day">${t}</div>`)).join('')}</div></figure>`;
// Mensaje para copiar. El botón lo enseña y lo hace funcionar app.js.
const plantilla = (boton) => (titulo, texto) => `<div class="tpl"><div class="tpl-h"><strong>${titulo}</strong><button type="button" class="tpl-copy" data-ok="${boton[1]}" hidden>${boton[0]}</button></div><p class="tpl-t">${texto}</p></div>`;
const copiaES = plantilla(['Copiar', 'Copiado']);
const copiaCA = plantilla(['Copiar', 'Copiat']);
const tabla = (h, filas) => `<div class="tbl"><table class="ctable"><thead><tr>${h.map((x) => `<th>${x}</th>`).join('')}</tr></thead><tbody>${filas.map((f) => `<tr>${f.map((x) => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

export default {
  es: {
    path: 'blog', name: 'Blog', title: 'Blog para peluquerías, estética y salones de belleza', h1: 'Ideas claras para llevar tu salón',
    lead: 'Normativa explicada sin jerga, comparativas honestas y consejos para peluquerías, centros de belleza, salones de uñas y estética.',
    seoTitle: 'Blog para peluquerías y centros de estética', read: 'min de lectura', updated: 'Actualizado el', back: 'Todos los artículos', more: 'Leer el artículo', other: 'Sigue leyendo', related: 'Del blog', by: 'Escrito por', toc: 'En este artículo', sum: 'En resumen',
    autor: { nombre: NOMBRE, cargo: 'Administrador de OneReserve', bio: '' },
    posts: [
      // Hueco para un caso real (cuando lo haya y con permiso del salón): tras el ejemplo de «Por qué una cita por WhatsApp cuesta tanto»
      // o al final del punto 3, cuántas reservas entran por WhatsApp o fuera de horario en un salón que ya lo usa.
      {
        key: 'whatsapp', slug: 'reservas-por-whatsapp-salon', cat: 'Reservas', date: '2026-12-21', updated: '2026-12-21', mins: 7, color: 'lilac',
        img: 'whatsapp-agenda', imgAlt: 'Agenda de OneReserve en vista de día, con las citas de cada profesional',
        imgCap: 'Las reservas que entran por el enlace o por el chatbot aparecen en la agenda, en la columna de cada profesional.',
        resumen: ['Pedir cita por WhatsApp suele llevar varios mensajes, y casi siempre llegan cuando estás atendiendo.', 'Hay tres maneras de organizarlo: WhatsApp Business, tu enlace de reserva y un chatbot conectado a la agenda.', 'Lo que más tiempo ahorra es contestar con el enlace: la clienta elige ella una hora que de verdad está libre.'],
        pages: ['f:avisos', 'f:reserva', 'f:chatbot', 'f:app'],
        title: 'Reservas por WhatsApp en tu salón: cómo dejar de contestar mensajes todo el día',
        seoTitle: 'Reservas por WhatsApp para salones: cómo organizarlas',
        desc: 'Organiza las reservas por WhatsApp de tu peluquería o centro de estética sin pasar el día contestando: WhatsApp Business, enlace de reserva y chatbot.',
        body: `
<p class="post-lead">Para muchas clientas, pedir cita es escribir al WhatsApp del salón. Para ellas es lo más cómodo; para ti, un goteo de mensajes que contestas entre un tinte y un secado. No hace falta dejar WhatsApp: lo que cambia es quién hace el trabajo, si tú, un enlace o un asistente conectado a tu agenda.</p>
<h2>Por qué una cita por WhatsApp cuesta tanto</h2>
<p>Una reserva por chat casi nunca se cierra en un mensaje. Hay que saber qué servicio quiere, qué día, a qué hora y con quién, y cada pregunta es un mensaje de ida y otro de vuelta. Un ejemplo de lo que pasa a menudo:</p>
${chat('Ejemplo', [['c', '19:42', 'Hola, ¿tenéis hueco esta semana para color y corte?'], ['s', '20:15', '¡Hola! ¿Qué día te va bien?'], ['c', '20:31', 'El jueves por la tarde'], ['s', '21:05', 'El jueves a las 17:00 con Marta, ¿te va bien?'], ['', '', 'Al día siguiente'], ['c', '9:10', 'Perdona, al final cogí hora en otro sitio']])}
<p>Cinco mensajes, una tarde de espera y ninguna cita. Detrás están los tres problemas de siempre:</p>
<ul>
<li><strong>Contestas tarde</strong> porque estás atendiendo, y quien tiene prisa reserva donde le responden antes.</li>
<li><strong>Ofreces horas a ciegas.</strong> Mientras escribes, alguien ha cogido ese hueco por teléfono, o el servicio dura más de lo que quedaba libre.</li>
<li><strong>Nadie contesta de noche</strong>, que es justo cuando muchas clientas tienen un rato para pedir cita.</li>
</ul>
<h2>Tres maneras de organizar las reservas por WhatsApp</h2>
<p>De menos a más automática. No se excluyen: lo normal es empezar por la primera e ir sumando.</p>
${tabla(['Manera', 'Qué hace la clienta', 'Qué haces tú'], [
          ['WhatsApp Business bien configurado', 'Escribe y espera respuesta', 'Contestas tú, pero más rápido'],
          ['WhatsApp con tu enlace de reserva', 'Elige la hora ella misma', 'Envías el enlace y te olvidas'],
          ['Chatbot conectado a tu agenda', 'Escribe y reserva en la misma conversación', 'Atiendes los casos que el asistente te pasa'],
        ])}
<h2>1. Saca partido a WhatsApp Business</h2>
<p>La app de WhatsApp Business es gratuita y separa el WhatsApp del salón de tu número personal. Tiene cuatro herramientas que ahorran mensajes desde el primer día:</p>
<ul>
<li><strong>Perfil de empresa completo:</strong> dirección, horario y la dirección de tu página de reservas, para que quien entra en el perfil pueda reservar sin preguntar.</li>
<li><strong>Mensaje de ausencia:</strong> fuera de horario contesta solo, dice cuándo volvéis a estar y da el enlace para reservar.</li>
<li><strong>Respuestas rápidas:</strong> textos guardados para lo que repites cada día: cómo llegar, la política de cancelación o el enlace de reserva.</li>
<li><strong>Etiquetas:</strong> marca las conversaciones como «pide cita», «pendiente de confirmar» o «avisar si se libera hueco» para que no se quede ninguna sin cerrar.</li>
</ul>
<p>El límite: WhatsApp Business no sabe qué huecos tienes. La agenda la sigues mirando tú, mensaje a mensaje.</p>
<h2>2. Contesta con tu enlace de reserva</h2>
<p>Es el paso que más tiempo ahorra. En lugar de preguntar qué día le va bien, envías el enlace de tu <a href="{f:reserva}">reserva online</a>: la clienta ve los servicios y solo las horas que de verdad están libres, elige, y la cita entra sola en tu <a href="{f:agenda}">agenda</a>. Recibe la confirmación por WhatsApp y, el día antes, un <a href="{f:avisos}">recordatorio</a> con un enlace para confirmar, cambiar o cancelar.</p>
${fig('whatsapp-enlace', 'Botón para copiar el enlace de reserva de un servicio en OneReserve', 'Desde cada servicio puedes copiar un enlace que abre la reserva con ese servicio ya elegido, listo para pegar en un mensaje.', true)}
<p>Funciona porque la página de reservas consulta la misma agenda que usas tú, con la duración de cada servicio y quién lo hace. No puede ofrecer una hora que ya no existe.</p>
<p>Para que lo use todo el mundo, ponlo en todas partes: en el perfil de WhatsApp, en la biografía de Instagram, en tu ficha de Google y en tu web. Y en los servicios largos, pide una señal al reservar: es lo que más reduce las <a href="{b:ausencias}">citas que no se presentan</a>.</p>
<h2>3. Deja que un chatbot conteste y reserve por ti</h2>
<p>Si te escriben mucho, o a horas en las que nadie puede contestar, el siguiente paso es un <a href="{f:chatbot}">chatbot de citas por WhatsApp</a> conectado a tu agenda. Contesta en el momento y en el idioma de cada clienta, resuelve las dudas sobre los servicios, ofrece solo horas libres y deja la cita reservada. También puede cobrar la señal, y cambiar o cancelar una cita cuando la clienta avisa con antelación.</p>
<p>Un buen asistente también sabe cuándo parar:</p>
<ul>
<li><strong>No reserva fuera de tu horario</strong>, ni siquiera quince minutos. Si alguien lo pide, te avisa para que decidas tú.</li>
<li><strong>Pasa la conversación a una persona</strong> cuando hay que valorar algo: una foto del pelo, un cambio de color grande, un tratamiento que requiere ver la piel antes.</li>
<li><strong>Se calla si contestas tú.</strong> En cuanto alguien del salón escribe a la clienta, deja de responder en esa conversación para no pisaros.</li>
</ul>
<p>Tres consejos para empezar con buen pie:</p>
<ol>
<li><strong>Revisa la duración de cada servicio</strong> antes de activarlo: el asistente reserva con los tiempos que tenga la agenda.</li>
<li><strong>Las primeras semanas, echa un vistazo a las citas técnicas</strong> que cierre (color, mechas, alisados): son las que más dependen de cómo describe la clienta lo que quiere.</li>
<li><strong>Quita el mensaje de bienvenida automático</strong> de WhatsApp Business. Si no, la clienta recibe dos respuestas a cada mensaje.</li>
</ol>
<h2>¿Cuál te conviene?</h2>
<ul>
<li><strong>Trabajas sola o tienes poca agenda:</strong> WhatsApp Business bien configurado, con el enlace de reserva en el mensaje de ausencia y en las respuestas rápidas.</li>
<li><strong>Sois varias profesionales, con cabinas o aparatos:</strong> el enlace de reserva es casi imprescindible. Cuadrar a mano quién hace qué, en qué cabina y cuánto dura es donde nacen los solapamientos.</li>
<li><strong>Os escriben mucho de noche, en varios idiomas o tenéis turismo:</strong> el chatbot es lo que más se nota.</li>
</ul>
<h2>Errores que hacen perder citas por WhatsApp</h2>
<ul>
<li><strong>Preguntar «¿qué día te va bien?».</strong> Abre una negociación de varios mensajes. Mejor ofrecer dos horas concretas o enviar el enlace.</li>
<li><strong>Apuntar la cita en una libreta</strong> para pasarla luego a la agenda. En ese «luego» nacen las citas dobles.</li>
<li><strong>Confirmar de palabra.</strong> Si la clienta no recibe por escrito el día y la hora, el día de la cita cada una recuerda una cosa distinta.</li>
<li><strong>Atender las citas desde el móvil personal de la dueña.</strong> Cuando está de vacaciones o enferma, nadie contesta y la agenda depende de una sola persona.</li>
</ul>
<h2>Mensajes para copiar</h2>
<p>Guárdalos como respuestas rápidas y cambia [enlace] por el de tu página de reservas.</p>
${copiaES('Cuando alguien pide hora', '¡Hola! Aquí puedes ver las horas libres y reservar en un minuto: [enlace]. Si no encuentras hueco, dímelo y te aviso si se libera alguno.')}
${copiaES('Fuera de horario', '¡Hola! Ahora el salón está cerrado. Puedes reservar tú misma a cualquier hora aquí: [enlace]. Mañana a partir de las 9:30 contestamos el resto de mensajes.')}
${copiaES('Cuando no hay hueco', 'Esta semana lo tenemos completo. Te apunto y, si alguien cancela, te escribo enseguida. Si te va bien, la semana que viene hay hora el martes a las 11:00 o el jueves a las 18:30.')}
${copiaES('Para confirmar una cita que has dado tú', 'Perfecto, te esperamos el jueves a las 17:00 para color y corte con Marta. Si necesitas cambiarla, avísanos con un día de antelación.')}
<h2>Preguntas frecuentes</h2>
<h3>¿Se puede reservar cita por WhatsApp sin que yo conteste?</h3>
<p>Sí, de dos formas: con un mensaje de ausencia o una respuesta rápida que lleve tu enlace de reserva, o con un chatbot que contesta y reserva en la misma conversación.</p>
<h3>¿Tengo que dejar de dar citas por teléfono?</h3>
<p>No. Lo importante es que todas las citas acaben en la misma agenda, vengan del teléfono, del mostrador, de la web o de WhatsApp. Así ninguna hora se da dos veces.</p>
<h3>¿El chatbot sustituye a la recepción?</h3>
<p>No. Se encarga de lo repetitivo (horas libres, dudas sobre los servicios, cambios de cita) y pasa a una persona lo que necesita criterio. El equipo deja de contestar siempre lo mismo y atiende mejor a quien está en el salón.</p>
${cta('¿Quieres ver cómo entran las reservas desde WhatsApp?', 'Te lo enseñamos con los servicios y los horarios de tu propio salón.', 'Solicitar demo gratuita')}`,
      },
      {
        key: 'verifactu', slug: 'verifactu-peluquerias-centros-estetica', cat: 'Normativa', date: '2026-12-06', updated: '2026-12-06', mins: 7, color: 'mint',
        img: 'verifactu-facturacion', imgAlt: 'Pantalla de facturación de OneReserve con una factura nueva',
        imgCap: 'Las facturas y los tickets se hacen en el mismo programa que la agenda y la caja.',
        resumen: ['VeriFactu obliga a que el programa con el que cobras guarde cada ticket sin poder borrarlo y le añada un código QR.', 'El Real Decreto-ley 43/2026 aplaza la obligación al 6 de octubre de 2028 para sociedades y autónomos; está pendiente de convalidación en el Congreso.', 'Lo cumple el programa, no tú: pide a tu proveedor que te lo confirme por escrito y deja de borrar tickets.'],
        pages: ['f:facturas', 'f:caja', 's:peluquerias', 's:belleza', 's:unas', 's:estetica', 's:barberias'],
        title: 'VeriFactu para peluquerías y centros de estética: qué cambia y qué programa necesitas',
        seoTitle: 'VeriFactu en peluquerías y estética: fechas y guía',
        desc: 'Qué es VeriFactu, a quién obliga, la nueva fecha de octubre de 2028 y qué debe hacer tu peluquería o centro de estética para cumplir sin cambiar su forma de cobrar.',
        body: `
<p class="post-lead">Si cobras con un programa o un TPV, VeriFactu te afecta: también los tickets de un corte o de una sesión de láser. La buena noticia es que lo cumple el programa, no tú. Aquí tienes qué es, cuándo llega y qué conviene hacer ya.</p>
${aviso('<strong>Última hora:</strong> el Real Decreto-ley 43/2026, publicado en el BOE el 25 de noviembre de 2026, aplaza la obligación al <strong>6 de octubre de 2028</strong> para sociedades y autónomos. Como todo decreto-ley, está pendiente de convalidación en el Congreso. Antes las fechas eran el 1 de enero de 2027 (sociedades) y el 1 de julio de 2027 (autónomos).')}
<h2>Qué es VeriFactu, en dos frases</h2>
<p>Es el nombre con el que se conoce el reglamento de los sistemas informáticos de facturación (Real Decreto 1007/2023), que nace de la ley antifraude. Obliga a que el programa con el que emites facturas y tickets guarde cada uno de forma que no se pueda borrar ni modificar sin dejar rastro, y a que cada documento lleve un código QR.</p>
<p>El programa puede funcionar de dos maneras: enviando cada registro a Hacienda en el momento (es el modo «VERI*FACTU» propiamente dicho) o guardándolos firmados y encadenados para entregarlos si Hacienda los pide.</p>
<h2>¿Obliga a mi peluquería o a mi centro de estética?</h2>
<ul>
<li><strong>Sí</strong>, si emites facturas o tickets (facturas simplificadas) con un programa informático o un TPV, seas sociedad o autónoma.</li>
<li><strong>No cambia nada por ahora</strong> si facturas en el País Vasco o Navarra, que tienen sus propios sistemas, o si ya estás en el Suministro Inmediato de Información (SII).</li>
<li>Si todavía haces los tickets a mano en un talonario, el reglamento no te obliga a usar un programa; pero en cuanto uses uno, tiene que cumplir.</li>
</ul>
<p>La duda más repetida es si un ticket de 15 € «cuenta». Cuenta: el ticket es una factura simplificada.</p>
<h2>Las fechas, ordenadas</h2>
${tabla(['Quién', 'Fecha anterior', 'Fecha vigente'], [
          ['Fabricantes de programas', '29 de julio de 2025', 'Sin cambios: ya están obligados'],
          ['Sociedades (S.L., S.A.…)', '1 de enero de 2027', '6 de octubre de 2028'],
          ['Autónomos y resto', '1 de julio de 2027', '6 de octubre de 2028'],
        ])}
<p>Es el segundo aplazamiento. Lo que se mueve es la fecha, no las reglas: lo que tendrá que hacer tu programa es exactamente lo mismo.</p>
<h2>Qué cambia en el día a día del salón</h2>
<ul>
<li><strong>El ticket lleva un código QR</strong> con el que la clienta puede comprobar que está registrado.</li>
<li><strong>Un ticket emitido no se borra ni se edita.</strong> Si te equivocas, se anula o se hace una rectificativa, y queda constancia de las dos cosas.</li>
<li><strong>Cada ticket queda encadenado con el anterior</strong> mediante una huella. No se pueden «saltar» números ni rehacer la caja de un día pasado.</li>
<li><strong>No necesitas comprar ningún aparato.</strong> Es un requisito del programa, no de la impresora ni del datáfono.</li>
</ul>
${fig('verifactu-anular', 'Ventana para anular una factura en OneReserve, que genera una rectificativa', 'Una factura emitida no se borra: al anularla, el programa genera una rectificativa y te pregunta cómo devolver el importe.', true)}
<h2>Qué pasa si no cumples</h2>
<p>La Ley General Tributaria (artículo 201 bis) sanciona con una multa fija de <strong>50.000 € por ejercicio</strong> tener un programa de facturación que no cumple los requisitos o que se ha manipulado. No depende de lo que factures: es la misma para un salón pequeño que para una cadena.</p>
<h2>Qué hacer ahora, aunque falte tiempo</h2>
<ol>
<li><strong>Pregunta a tu proveedor</strong> si su programa ya cumple el reglamento y pídele que te lo confirme por escrito. Los fabricantes están obligados desde julio de 2025.</li>
<li><strong>Revisa cómo corriges los errores.</strong> Si hoy borras tickets o cambias importes a posteriori, acostúmbrate ya a anular y rectificar.</li>
<li><strong>Ten los datos fiscales al día:</strong> NIF, razón social, series de facturación y los tipos de IVA de tus servicios y productos.</li>
<li><strong>Habla con tu gestoría</strong> para decidir si te interesa enviar los registros a Hacienda en el momento.</li>
<li><strong>No lo dejes para septiembre de 2028.</strong> Cambiar de programa con la agenda llena y con prisas es la peor manera de hacerlo.</li>
</ol>
<h2>Y si tu programa no cumple</h2>
<p>Cambiar de programa es menos traumático de lo que parece si quien te lo vende hace la migración: clientas, servicios, bonos y citas futuras. En OneReserve la <a href="{f:facturas}">facturación</a> trabaja así desde el primer ticket (huella encadenada, QR, anulaciones y rectificativas) y va en el mismo programa que la <a href="{f:agenda}">agenda</a> y la <a href="{f:caja}">caja</a>, sin módulos aparte.</p>
<h2>Preguntas frecuentes</h2>
<h3>¿Tengo que dar factura completa a todas las clientas?</h3>
<p>No. Puedes seguir dando tickets (facturas simplificadas) como hasta ahora; lo que cambia es cómo los guarda el programa.</p>
<h3>¿Hace falta conexión a internet en el salón?</h3>
<p>Para enviar los registros a Hacienda en el momento, sí. Un programa en la nube ya la necesita para funcionar.</p>
<h3>¿Puedo seguir con un Excel o un Word para hacer las facturas?</h3>
<p>Una hoja de cálculo que solo sirve para escribir e imprimir la factura está en una zona gris; si hace cálculos y guarda los datos, se considera un sistema de facturación y tendría que cumplir. Para un negocio con caja diaria no es una opción realista.</p>
${aviso('Este artículo es informativo y no sustituye el consejo de tu asesoría fiscal. Lo revisamos cuando cambia la norma.')}
${cta('¿Quieres ver cómo quedan tus tickets con VeriFactu?', 'Te lo enseñamos con los servicios y los precios de tu propio salón.', 'Solicitar demo gratuita')}`,
      },
      {
        key: 'ausencias', slug: 'reducir-citas-que-no-se-presentan', cat: 'Agenda', date: '2026-12-06', updated: '2026-12-06', mins: 6, color: 'peach',
        img: 'ausencias-recordatorio', imgAlt: 'Editor del recordatorio de cita por WhatsApp en OneReserve, con la vista previa del mensaje',
        imgCap: 'El recordatorio por WhatsApp lleva el enlace para cambiar o anular la cita. Tú decides el texto y con cuánta antelación se envía.',
        resumen: ['La mayoría de las citas que no se presentan son olvidos y cambios que nadie avisó.', 'Las dos medidas que antes se notan: el recordatorio por WhatsApp con enlace para confirmar o cambiar, y la señal en los servicios largos.', 'Una política de cancelación clara, que se vea antes de reservar, evita discusiones.'],
        pages: ['f:avisos', 'f:reserva', 'f:agenda', 'f:app', 'f:chatbot', 'f:clientes', 's:peluquerias', 's:belleza', 's:unas', 's:estetica', 's:barberias'],
        title: 'Cómo reducir las citas que no se presentan en tu salón',
        seoTitle: 'Cómo reducir las citas que no se presentan',
        desc: 'Siete medidas para que tus clientas no falten a la cita: recordatorios por WhatsApp con enlace para confirmar o cambiar, señal al reservar y una política de cancelación clara.',
        body: `
<p class="post-lead">Un hueco de hora y media a las seis de la tarde no se recupera: ya no da tiempo a llenarlo y la profesional está pagada igual. La mayoría de las ausencias no son mala fe, son olvidos y cambios de última hora que nadie avisó. Eso tiene arreglo.</p>
<h2>Primero, mide cuánto te cuesta</h2>
<p>Antes de cambiar nada, cuenta durante un mes las citas a las que no vino nadie y multiplícalas por el precio medio de esos servicios. Añade las cancelaciones con menos de un día, que casi nunca se vuelven a llenar. Con ese número delante es más fácil decidir qué medidas merecen la pena y explicárselas al equipo.</p>
<p>Fíjate también en el patrón: qué servicios, qué días y si son clientas nuevas o de siempre. Lo habitual es que se concentren en las citas largas, en las primeras visitas y en las reservas hechas con mucha antelación.</p>
<h2>1. Recuerda la cita por donde tu clienta sí mira</h2>
<p>Un correo se queda sin abrir y un SMS se confunde con publicidad. El WhatsApp se lee. Un <a href="{f:avisos}">recordatorio automático por WhatsApp</a> el día antes, con la hora, el servicio y quién la atiende, evita la mayoría de los olvidos sin que nadie del equipo tenga que escribir un solo mensaje.</p>
<h2>2. Pon en el recordatorio un enlace para confirmar o cambiar</h2>
<p>El recordatorio tiene que servir para algo más que para leerlo. Con un enlace a <a href="{f:app}">tu app</a>, la clienta entra, ve su cita y la confirma, la cambia o la cancela ella sola; y si lo prefiere, te escribe por WhatsApp. Quien no puede venir te lo dice el día antes, cuando todavía puedes ofrecer ese hueco a otra persona, y no a la hora de la cita.</p>
<h2>3. Pónselo fácil para cambiar la cita</h2>
<p>Mucha gente no avisa porque le da apuro llamar o porque es de noche. Si puede cambiar o cancelar ella sola desde tu app, dentro del plazo que tú decidas, lo hace. Una cita movida es mucho mejor que una silla vacía.</p>
<h2>4. Cobra una señal en las citas que más duelen</h2>
<p>No hace falta pedir señal para un corte de caballero. Sí para lo que te bloquea media tarde: color, mechas, tratamientos largos, láser, novias. Con la <a href="{f:reserva}">reserva online con señal</a>, la clienta paga una parte al reservar y esa cantidad se descuenta el día de la cita. Quien ha pagado no se olvida.</p>
${fig('ausencias-senal', 'Último paso de la reserva online: pago por adelantado para confirmar la cita', 'Si el servicio pide señal, la clienta la paga en el último paso de la reserva online.')}
<p>Puedes ser selectiva: señal solo para ciertos servicios, solo para clientas nuevas o solo a partir de un importe.</p>
<h2>5. Escribe tu política de cancelación y enséñala</h2>
<p>Dos líneas bastan: con cuánta antelación se puede cancelar sin coste y qué pasa con la señal si no se avisa. Lo importante es que se vea <strong>antes</strong> de reservar y que se repita en la confirmación. Una norma que la clienta descubre cuando ya ha faltado solo genera discusiones.</p>
<h2>6. Habla a cada clienta en su idioma</h2>
<p>En zonas con turismo o con clientela extranjera, un recordatorio que no se entiende es un recordatorio que no existe. Que cada aviso llegue <a href="{f:avisos}">en el idioma de la clienta</a> evita malentendidos con la hora, la dirección y las condiciones.</p>
<h2>7. Apunta quién falta y actúa con criterio</h2>
<p>Marca la ausencia en la <a href="{f:clientes}">ficha de la clienta</a>. A la primera, un mensaje amable. Si se repite, pide señal siempre a esa persona o deja de darle las horas más solicitadas. Así proteges la agenda sin castigar a quien nunca falla.</p>
<h2>Y cuando aun así queda un hueco</h2>
<ul>
<li>Ten localizadas a las clientas que pidieron una hora que no había y avísalas en cuanto se libere.</li>
<li>Publica el hueco en tus historias de Instagram con el enlace de reserva.</li>
<li>Aprovecha ese rato para lo que nunca hay tiempo: pedidos, redes o formación del equipo.</li>
</ul>
<h2>Un extra: que ningún mensaje se quede sin respuesta</h2>
<p>Muchas citas se pierden antes de existir: alguien escribe a las once de la noche preguntando por una hora, nadie contesta hasta el día siguiente y ya ha reservado en otro sitio. Un <a href="{f:chatbot}">chatbot conectado a tu agenda</a> contesta en el momento, ofrece las horas libres de verdad y deja la cita cerrada.</p>
<h2>Por dónde empezar</h2>
<p>Si solo vas a hacer una cosa esta semana, que sea el recordatorio por WhatsApp con el enlace para confirmar o cambiar. Si vas a hacer dos, añade la señal en los servicios largos. Son las dos medidas que antes se notan en la agenda.</p>
${cta('¿Quieres ver los recordatorios y la señal funcionando?', 'Te lo enseñamos con los servicios y los horarios de tu propio salón.', 'Solicitar demo gratuita')}`,
      },
    ],
  },
  ca: {
    path: 'blog', name: 'Blog', title: 'Blog per a perruqueries, estètica i salons de bellesa', h1: 'Idees clares per portar el teu saló',
    lead: 'Normativa explicada sense argot, comparatives honestes i consells per a perruqueries, centres de bellesa, salons d’ungles i estètica.',
    seoTitle: 'Blog per a perruqueries i centres d’estètica', read: 'min de lectura', updated: 'Actualitzat el', back: 'Tots els articles', more: 'Llegir l’article', other: 'Continua llegint', related: 'Del blog', by: 'Escrit per', toc: 'En aquest article', sum: 'En resum',
    autor: { nombre: NOMBRE, cargo: 'Administrador de OneReserve', bio: '' },
    posts: [
      {
        key: 'whatsapp', slug: 'reserves-per-whatsapp-salo', cat: 'Reserves', date: '2026-12-21', updated: '2026-12-21', mins: 7, color: 'lilac',
        img: 'whatsapp-agenda', imgAlt: 'Agenda de OneReserve en vista de dia, amb les cites de cada professional',
        imgCap: 'Les reserves que entren per l’enllaç o pel xatbot apareixen a l’agenda, a la columna de cada professional.',
        resumen: ['Demanar cita per WhatsApp sol portar diversos missatges, i gairebé sempre arriben quan estàs atenent.', 'Hi ha tres maneres d’organitzar-ho: WhatsApp Business, el teu enllaç de reserva i un xatbot connectat a l’agenda.', 'El que estalvia més temps és contestar amb l’enllaç: la clienta tria ella una hora que de debò està lliure.'],
        pages: ['f:avisos', 'f:reserva', 'f:chatbot', 'f:app'],
        title: 'Reserves per WhatsApp al teu saló: com deixar de contestar missatges tot el dia',
        seoTitle: 'Reserves per WhatsApp per a salons: com organitzar-les',
        desc: 'Organitza les reserves per WhatsApp de la perruqueria o centre d’estètica sense passar el dia contestant: WhatsApp Business, enllaç de reserva i xatbot.',
        body: `
<p class="post-lead">Per a moltes clientes, demanar cita és escriure al WhatsApp del saló. Per a elles és el més còmode; per a tu, un degoteig de missatges que contestes entre un tint i un assecat. No cal deixar WhatsApp: el que canvia és qui fa la feina, si tu, un enllaç o un assistent connectat a la teva agenda.</p>
<h2>Per què una cita per WhatsApp costa tant</h2>
<p>Una reserva per xat gairebé mai es tanca en un missatge. Cal saber quin servei vol, quin dia, a quina hora i amb qui, i cada pregunta és un missatge d’anada i un altre de tornada. Un exemple del que passa sovint:</p>
${chat('Exemple', [['c', '19:42', 'Hola, teniu forat aquesta setmana per a color i tall?'], ['s', '20:15', 'Hola! Quin dia et va bé?'], ['c', '20:31', 'Dijous a la tarda'], ['s', '21:05', 'Dijous a les 17:00 amb la Marta, et va bé?'], ['', '', 'L’endemà'], ['c', '9:10', 'Perdona, al final he agafat hora en un altre lloc']])}
<p>Cinc missatges, una tarda d’espera i cap cita. Al darrere hi ha els tres problemes de sempre:</p>
<ul>
<li><strong>Contestes tard</strong> perquè estàs atenent, i qui té pressa reserva on li responen abans.</li>
<li><strong>Ofereixes hores a cegues.</strong> Mentre escrius, algú ha agafat aquest forat per telèfon, o el servei dura més del que quedava lliure.</li>
<li><strong>Ningú no contesta de nit</strong>, que és just quan moltes clientes tenen una estona per demanar cita.</li>
</ul>
<h2>Tres maneres d’organitzar les reserves per WhatsApp</h2>
<p>De menys a més automàtica. No s’exclouen: el normal és començar per la primera i anar-ne sumant.</p>
${tabla(['Manera', 'Què fa la clienta', 'Què fas tu'], [
          ['WhatsApp Business ben configurat', 'Escriu i espera resposta', 'Contestes tu, però més de pressa'],
          ['WhatsApp amb el teu enllaç de reserva', 'Tria l’hora ella mateixa', 'Envies l’enllaç i te n’oblides'],
          ['Xatbot connectat a la teva agenda', 'Escriu i reserva en la mateixa conversa', 'Atens els casos que l’assistent et passa'],
        ])}
<h2>1. Treu partit del WhatsApp Business</h2>
<p>L’app de WhatsApp Business és gratuïta i separa el WhatsApp del saló del teu número personal. Té quatre eines que estalvien missatges des del primer dia:</p>
<ul>
<li><strong>Perfil d’empresa complet:</strong> adreça, horari i l’adreça de la teva pàgina de reserves, perquè qui entra al perfil pugui reservar sense preguntar.</li>
<li><strong>Missatge d’absència:</strong> fora d’horari contesta sol, diu quan hi tornareu a ser i dona l’enllaç per reservar.</li>
<li><strong>Respostes ràpides:</strong> textos desats per al que repeteixes cada dia: com arribar-hi, la política de cancel·lació o l’enllaç de reserva.</li>
<li><strong>Etiquetes:</strong> marca les converses com a «demana cita», «pendent de confirmar» o «avisar si s’allibera un forat» perquè no se’n quedi cap sense tancar.</li>
</ul>
<p>El límit: WhatsApp Business no sap quins forats tens. L’agenda la continues mirant tu, missatge a missatge.</p>
<h2>2. Contesta amb el teu enllaç de reserva</h2>
<p>És el pas que estalvia més temps. En lloc de preguntar quin dia li va bé, envies l’enllaç de la teva <a href="{f:reserva}">reserva online</a>: la clienta veu els serveis i només les hores que de debò estan lliures, tria, i la cita entra sola a la teva <a href="{f:agenda}">agenda</a>. Rep la confirmació per WhatsApp i, el dia abans, un <a href="{f:avisos}">recordatori</a> amb un enllaç per confirmar, canviar o cancel·lar.</p>
${fig('whatsapp-enlace', 'Botó per copiar l’enllaç de reserva d’un servei a OneReserve', 'Des de cada servei pots copiar un enllaç que obre la reserva amb aquest servei ja triat, a punt per enganxar en un missatge.', true)}
<p>Funciona perquè la pàgina de reserves consulta la mateixa agenda que fas servir tu, amb la durada de cada servei i qui el fa. No pot oferir una hora que ja no existeix.</p>
<p>Perquè l’utilitzi tothom, posa’l a tot arreu: al perfil de WhatsApp, a la biografia d’Instagram, a la teva fitxa de Google i al teu web. I als serveis llargs, demana paga i senyal en reservar: és el que més redueix les <a href="{b:ausencias}">cites que no es presenten</a>.</p>
<h2>3. Deixa que un xatbot contesti i reservi per tu</h2>
<p>Si t’escriuen molt, o a hores en què ningú no pot contestar, el pas següent és un <a href="{f:chatbot}">xatbot de cites per WhatsApp</a> connectat a la teva agenda. Contesta al moment i en l’idioma de cada clienta, resol els dubtes sobre els serveis, ofereix només hores lliures i deixa la cita reservada. També pot cobrar la paga i senyal, i canviar o cancel·lar una cita quan la clienta avisa amb antelació.</p>
<p>Un bon assistent també sap quan s’ha d’aturar:</p>
<ul>
<li><strong>No reserva fora del teu horari</strong>, ni tan sols quinze minuts. Si algú ho demana, t’avisa perquè decideixis tu.</li>
<li><strong>Passa la conversa a una persona</strong> quan cal valorar alguna cosa: una foto dels cabells, un canvi de color gran, un tractament que demana veure la pell abans.</li>
<li><strong>Calla si contestes tu.</strong> Tan bon punt algú del saló escriu a la clienta, deixa de respondre en aquella conversa per no trepitjar-vos.</li>
</ul>
<p>Tres consells per començar amb bon peu:</p>
<ol>
<li><strong>Revisa la durada de cada servei</strong> abans d’activar-lo: l’assistent reserva amb els temps que tingui l’agenda.</li>
<li><strong>Les primeres setmanes, fes un cop d’ull a les cites tècniques</strong> que tanqui (color, metxes, allisats): són les que més depenen de com descriu la clienta el que vol.</li>
<li><strong>Treu el missatge de benvinguda automàtic</strong> del WhatsApp Business. Si no, la clienta rep dues respostes a cada missatge.</li>
</ol>
<h2>Quina et convé?</h2>
<ul>
<li><strong>Treballes sola o tens poca agenda:</strong> WhatsApp Business ben configurat, amb l’enllaç de reserva al missatge d’absència i a les respostes ràpides.</li>
<li><strong>Sou diverses professionals, amb cabines o aparells:</strong> l’enllaç de reserva és gairebé imprescindible. Quadrar a mà qui fa què, a quina cabina i quant dura és on neixen els solapaments.</li>
<li><strong>Us escriuen molt de nit, en diversos idiomes o teniu turisme:</strong> el xatbot és el que més es nota.</li>
</ul>
<h2>Errors que fan perdre cites per WhatsApp</h2>
<ul>
<li><strong>Preguntar «quin dia et va bé?».</strong> Obre una negociació de diversos missatges. Millor oferir dues hores concretes o enviar l’enllaç.</li>
<li><strong>Apuntar la cita en una llibreta</strong> per passar-la després a l’agenda. En aquest «després» neixen les cites dobles.</li>
<li><strong>Confirmar de paraula.</strong> Si la clienta no rep per escrit el dia i l’hora, el dia de la cita cadascuna recorda una cosa diferent.</li>
<li><strong>Portar les cites des del mòbil personal de la propietària.</strong> Quan és de vacances o està malalta, ningú no contesta i l’agenda depèn d’una sola persona.</li>
</ul>
<h2>Missatges per copiar</h2>
<p>Desa’ls com a respostes ràpides i canvia [enllaç] pel de la teva pàgina de reserves.</p>
${copiaCA('Quan algú demana hora', 'Hola! Aquí pots veure les hores lliures i reservar en un minut: [enllaç]. Si no trobes forat, digues-m’ho i t’aviso si se n’allibera algun.')}
${copiaCA('Fora d’horari', 'Hola! Ara el saló està tancat. Pots reservar tu mateixa a qualsevol hora aquí: [enllaç]. Demà a partir de les 9:30 contestem la resta de missatges.')}
${copiaCA('Quan no hi ha forat', 'Aquesta setmana el tenim ple. T’apunto i, si algú cancel·la, t’escric de seguida. Si et va bé, la setmana que ve hi ha hora dimarts a les 11:00 o dijous a les 18:30.')}
${copiaCA('Per confirmar una cita que has donat tu', 'Perfecte, t’esperem dijous a les 17:00 per a color i tall amb la Marta. Si l’has de canviar, avisa’ns amb un dia d’antelació.')}
<h2>Preguntes freqüents</h2>
<h3>Es pot reservar cita per WhatsApp sense que jo contesti?</h3>
<p>Sí, de dues maneres: amb un missatge d’absència o una resposta ràpida que porti el teu enllaç de reserva, o amb un xatbot que contesta i reserva en la mateixa conversa.</p>
<h3>He de deixar de donar cites per telèfon?</h3>
<p>No. L’important és que totes les cites acabin a la mateixa agenda, vinguin del telèfon, del taulell, del web o de WhatsApp. Així cap hora no es dona dues vegades.</p>
<h3>El xatbot substitueix la recepció?</h3>
<p>No. S’encarrega del que és repetitiu (hores lliures, dubtes sobre els serveis, canvis de cita) i passa a una persona el que necessita criteri. L’equip deixa de contestar sempre el mateix i atén millor qui és al saló.</p>
${cta('Vols veure com entren les reserves des de WhatsApp?', 'T’ho ensenyem amb els serveis i els horaris del teu propi saló.', 'Sol·licitar demo gratuïta')}`,
      },
      {
        key: 'verifactu', slug: 'verifactu-perruqueries-centres-estetica', cat: 'Normativa', date: '2026-12-06', updated: '2026-12-06', mins: 7, color: 'mint',
        img: 'verifactu-facturacion', imgAlt: 'Pantalla de facturació de OneReserve amb una factura nova',
        imgCap: 'Les factures i els tiquets es fan amb el mateix programa que l’agenda i la caixa.',
        resumen: ['VeriFactu obliga que el programa amb què cobres guardi cada tiquet sense que es pugui esborrar i hi afegeixi un codi QR.', 'El Reial decret llei 43/2026 ajorna l’obligació al 6 d’octubre de 2028 per a societats i autònoms; està pendent de convalidació al Congrés.', 'Ho compleix el programa, no tu: demana al teu proveïdor que t’ho confirmi per escrit i deixa d’esborrar tiquets.'],
        pages: ['f:facturas', 'f:caja', 's:peluquerias', 's:belleza', 's:unas', 's:estetica', 's:barberias'],
        title: 'VeriFactu per a perruqueries i centres d’estètica: què canvia i quin programa necessites',
        seoTitle: 'VeriFactu a perruqueries i estètica: dates i guia',
        desc: 'Què és VeriFactu, a qui obliga, la nova data d’octubre de 2028 i què ha de fer la teva perruqueria o centre d’estètica per complir sense canviar la manera de cobrar.',
        body: `
<p class="post-lead">Si cobres amb un programa o un TPV, VeriFactu t’afecta: també els tiquets d’un tall o d’una sessió de làser. La bona notícia és que el compleix el programa, no tu. Aquí tens què és, quan arriba i què convé fer ja.</p>
${aviso('<strong>Última hora:</strong> el Reial decret llei 43/2026, publicat al BOE el 25 de novembre de 2026, ajorna l’obligació al <strong>6 d’octubre de 2028</strong> per a societats i autònoms. Com tot decret llei, està pendent de convalidació al Congrés. Abans les dates eren l’1 de gener de 2027 (societats) i l’1 de juliol de 2027 (autònoms).')}
<h2>Què és VeriFactu, en dues frases</h2>
<p>És el nom amb què es coneix el reglament dels sistemes informàtics de facturació (Reial decret 1007/2023), que neix de la llei antifrau. Obliga que el programa amb què emets factures i tiquets els desi de manera que no es puguin esborrar ni modificar sense deixar rastre, i que cada document porti un codi QR.</p>
<p>El programa pot funcionar de dues maneres: enviant cada registre a Hisenda al moment (és el mode «VERI*FACTU» pròpiament dit) o desant-los signats i encadenats per lliurar-los si Hisenda els demana.</p>
<h2>Obliga la meva perruqueria o el meu centre d’estètica?</h2>
<ul>
<li><strong>Sí</strong>, si emets factures o tiquets (factures simplificades) amb un programa informàtic o un TPV, siguis societat o autònoma.</li>
<li><strong>No canvia res de moment</strong> si factures al País Basc o a Navarra, que tenen sistemes propis, o si ja ets al Subministrament Immediat d’Informació (SII).</li>
<li>Si encara fas els tiquets a mà en un talonari, el reglament no t’obliga a fer servir un programa; però tan bon punt en facis servir un, ha de complir.</li>
</ul>
<p>El dubte més repetit és si un tiquet de 15 € «compta». Compta: el tiquet és una factura simplificada.</p>
<h2>Les dates, ordenades</h2>
${tabla(['Qui', 'Data anterior', 'Data vigent'], [
          ['Fabricants de programes', '29 de juliol de 2025', 'Sense canvis: ja hi estan obligats'],
          ['Societats (S.L., S.A.…)', '1 de gener de 2027', '6 d’octubre de 2028'],
          ['Autònoms i la resta', '1 de juliol de 2027', '6 d’octubre de 2028'],
        ])}
<p>És el segon ajornament. El que es mou és la data, no les regles: el que haurà de fer el teu programa és exactament el mateix.</p>
<h2>Què canvia en el dia a dia del saló</h2>
<ul>
<li><strong>El tiquet porta un codi QR</strong> amb què la clienta pot comprovar que està registrat.</li>
<li><strong>Un tiquet emès no s’esborra ni s’edita.</strong> Si t’equivoques, s’anul·la o es fa una rectificativa, i queda constància de totes dues coses.</li>
<li><strong>Cada tiquet queda encadenat amb l’anterior</strong> mitjançant una empremta. No es poden «saltar» números ni refer la caixa d’un dia passat.</li>
<li><strong>No cal comprar cap aparell.</strong> És un requisit del programa, no de la impressora ni del datàfon.</li>
</ul>
${fig('verifactu-anular', 'Finestra per anul·lar una factura a OneReserve, que genera una rectificativa', 'Una factura emesa no s’esborra: en anul·lar-la, el programa genera una rectificativa i et pregunta com vols retornar l’import.', true)}
<h2>Què passa si no compleixes</h2>
<p>La Llei general tributària (article 201 bis) sanciona amb una multa fixa de <strong>50.000 € per exercici</strong> tenir un programa de facturació que no compleix els requisits o que s’ha manipulat. No depèn del que facturis: és la mateixa per a un saló petit que per a una cadena.</p>
<h2>Què fer ara, encara que falti temps</h2>
<ol>
<li><strong>Pregunta al teu proveïdor</strong> si el seu programa ja compleix el reglament i demana-li que t’ho confirmi per escrit. Els fabricants hi estan obligats des del juliol de 2025.</li>
<li><strong>Revisa com corregeixes els errors.</strong> Si avui esborres tiquets o canvies imports a posteriori, acostuma’t ja a anul·lar i rectificar.</li>
<li><strong>Tingues les dades fiscals al dia:</strong> NIF, raó social, sèries de facturació i els tipus d’IVA dels teus serveis i productes.</li>
<li><strong>Parla amb la gestoria</strong> per decidir si t’interessa enviar els registres a Hisenda al moment.</li>
<li><strong>No ho deixis per al setembre de 2028.</strong> Canviar de programa amb l’agenda plena i amb presses és la pitjor manera de fer-ho.</li>
</ol>
<h2>I si el teu programa no compleix</h2>
<p>Canviar de programa és menys traumàtic del que sembla si qui te’l ven fa la migració: clientes, serveis, bons i cites futures. A OneReserve la <a href="{f:facturas}">facturació</a> treballa així des del primer tiquet (empremta encadenada, QR, anul·lacions i rectificatives) i va al mateix programa que l’<a href="{f:agenda}">agenda</a> i la <a href="{f:caja}">caixa</a>, sense mòduls a part.</p>
<h2>Preguntes freqüents</h2>
<h3>He de donar factura completa a totes les clientes?</h3>
<p>No. Pots continuar donant tiquets (factures simplificades) com fins ara; el que canvia és com els desa el programa.</p>
<h3>Cal connexió a internet al saló?</h3>
<p>Per enviar els registres a Hisenda al moment, sí. Un programa al núvol ja la necessita per funcionar.</p>
<h3>Puc continuar amb un Excel o un Word per fer les factures?</h3>
<p>Un full de càlcul que només serveix per escriure i imprimir la factura és en una zona grisa; si fa càlculs i desa les dades, es considera un sistema de facturació i hauria de complir. Per a un negoci amb caixa diària no és una opció realista.</p>
${aviso('Aquest article és informatiu i no substitueix el consell de la teva assessoria fiscal. El revisem quan canvia la norma.')}
${cta('Vols veure com queden els teus tiquets amb VeriFactu?', 'T’ho ensenyem amb els serveis i els preus del teu propi saló.', 'Sol·licitar demo gratuïta')}`,
      },
      {
        key: 'ausencias', slug: 'reduir-cites-que-no-es-presenten', cat: 'Agenda', date: '2026-12-06', updated: '2026-12-06', mins: 6, color: 'peach',
        img: 'ausencias-recordatorio', imgAlt: 'Editor del recordatori de cita per WhatsApp a OneReserve, amb la previsualització del missatge',
        imgCap: 'El recordatori per WhatsApp porta l’enllaç per canviar o anul·lar la cita. Tu decideixes el text i amb quanta antelació s’envia.',
        resumen: ['La majoria de les cites que no es presenten són oblits i canvis que ningú no ha avisat.', 'Les dues mesures que abans es noten: el recordatori per WhatsApp amb enllaç per confirmar o canviar, i la paga i senyal als serveis llargs.', 'Una política de cancel·lació clara, que es vegi abans de reservar, evita discussions.'],
        pages: ['f:avisos', 'f:reserva', 'f:agenda', 'f:app', 'f:chatbot', 'f:clientes', 's:peluquerias', 's:belleza', 's:unas', 's:estetica', 's:barberias'],
        title: 'Com reduir les cites que no es presenten al teu saló',
        seoTitle: 'Com reduir les cites que no es presenten',
        desc: 'Set mesures perquè les teves clientes no fallin a la cita: recordatoris per WhatsApp amb enllaç per confirmar o canviar, paga i senyal en reservar i una política de cancel·lació clara.',
        body: `
<p class="post-lead">Un forat d’hora i mitja a les sis de la tarda no es recupera: ja no hi ha temps d’omplir-lo i la professional cobra igual. La majoria de les absències no són mala fe, són oblits i canvis d’última hora que ningú ha avisat. Això té solució.</p>
<h2>Primer, mesura quant et costa</h2>
<p>Abans de canviar res, compta durant un mes les cites a què no va venir ningú i multiplica-les pel preu mitjà d’aquests serveis. Afegeix-hi les cancel·lacions amb menys d’un dia, que gairebé mai es tornen a omplir. Amb aquest número al davant és més fàcil decidir quines mesures valen la pena i explicar-les a l’equip.</p>
<p>Fixa’t també en el patró: quins serveis, quins dies i si són clientes noves o de sempre. El més habitual és que es concentrin en les cites llargues, en les primeres visites i en les reserves fetes amb molta antelació.</p>
<h2>1. Recorda la cita per on la teva clienta sí que mira</h2>
<p>Un correu es queda sense obrir i un SMS es confon amb publicitat. El WhatsApp es llegeix. Un <a href="{f:avisos}">recordatori automàtic per WhatsApp</a> el dia abans, amb l’hora, el servei i qui l’atén, evita la majoria dels oblits sense que ningú de l’equip hagi d’escriure ni un sol missatge.</p>
<h2>2. Posa al recordatori un enllaç per confirmar o canviar</h2>
<p>El recordatori ha de servir per a alguna cosa més que per llegir-lo. Amb un enllaç a <a href="{f:app}">la teva app</a>, la clienta hi entra, veu la seva cita i la confirma, la canvia o la cancel·la ella sola; i si ho prefereix, t’escriu per WhatsApp. Qui no pot venir t’ho diu el dia abans, quan encara pots oferir aquest forat a una altra persona, i no a l’hora de la cita.</p>
<h2>3. Posa-li fàcil canviar la cita</h2>
<p>Molta gent no avisa perquè li fa cosa trucar o perquè és de nit. Si pot canviar o cancel·lar ella sola des de la teva app, dins del termini que tu decideixis, ho fa. Una cita moguda és molt millor que una cadira buida.</p>
<h2>4. Cobra paga i senyal a les cites que més mal fan</h2>
<p>No cal demanar paga i senyal per a un tall de cavaller. Sí per al que et bloqueja mitja tarda: color, metxes, tractaments llargs, làser, núvies. Amb la <a href="{f:reserva}">reserva online amb paga i senyal</a>, la clienta paga una part en reservar i aquesta quantitat es descompta el dia de la cita. Qui ha pagat no se n’oblida.</p>
${fig('ausencias-senal', 'Últim pas de la reserva online: pagament per avançat per confirmar la cita', 'Si el servei demana paga i senyal, la clienta la paga a l’últim pas de la reserva online.')}
<p>Pots ser selectiva: paga i senyal només per a certs serveis, només per a clientes noves o només a partir d’un import.</p>
<h2>5. Escriu la teva política de cancel·lació i ensenya-la</h2>
<p>Amb dues línies n’hi ha prou: amb quanta antelació es pot cancel·lar sense cost i què passa amb la paga i senyal si no s’avisa. L’important és que es vegi <strong>abans</strong> de reservar i que es repeteixi a la confirmació. Una norma que la clienta descobreix quan ja ha fallat només genera discussions.</p>
<h2>6. Parla a cada clienta en el seu idioma</h2>
<p>En zones amb turisme o amb clientela estrangera, un recordatori que no s’entén és un recordatori que no existeix. Que cada avís arribi <a href="{f:avisos}">en l’idioma de la clienta</a> evita malentesos amb l’hora, l’adreça i les condicions.</p>
<h2>7. Apunta qui falla i actua amb criteri</h2>
<p>Marca l’absència a la <a href="{f:clientes}">fitxa de la clienta</a>. A la primera, un missatge amable. Si es repeteix, demana sempre paga i senyal a aquesta persona o deixa de donar-li les hores més sol·licitades. Així protegeixes l’agenda sense castigar qui no falla mai.</p>
<h2>I quan tot i així queda un forat</h2>
<ul>
<li>Tingues localitzades les clientes que van demanar una hora que no hi havia i avisa-les tan bon punt s’alliberi.</li>
<li>Publica el forat a les teves històries d’Instagram amb l’enllaç de reserva.</li>
<li>Aprofita aquesta estona per al que mai hi ha temps: comandes, xarxes o formació de l’equip.</li>
</ul>
<h2>Un extra: que cap missatge es quedi sense resposta</h2>
<p>Moltes cites es perden abans d’existir: algú escriu a les onze de la nit preguntant per una hora, ningú contesta fins l’endemà i ja ha reservat en un altre lloc. Un <a href="{f:chatbot}">xatbot connectat a la teva agenda</a> contesta al moment, ofereix les hores lliures de debò i deixa la cita tancada.</p>
<h2>Per on començar</h2>
<p>Si només has de fer una cosa aquesta setmana, que sigui el recordatori per WhatsApp amb l’enllaç per confirmar o canviar. Si n’has de fer dues, afegeix-hi la paga i senyal als serveis llargs. Són les dues mesures que abans es noten a l’agenda.</p>
${cta('Vols veure els recordatoris i la paga i senyal funcionant?', 'T’ho ensenyem amb els serveis i els horaris del teu propi saló.', 'Sol·licitar demo gratuïta')}`,
      },
    ],
  },
};
