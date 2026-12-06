// Blog de la web pública (castellano y catalán). Cada artículo tiene la misma clave en los dos idiomas.
// En el cuerpo, {f:facturas}, {s:peluquerias}, {demo}, {pricing}… se sustituyen por la dirección de esa página.
// Los datos de normativa y de terceros llevan fecha: al cambiar, actualizar `updated` y el texto.
const cta = (h, p, b) => `<div class="post-cta"><strong>${h}</strong><p>${p}</p><a class="btn btn-acc" href="{demo}">${b}</a></div>`;
const aviso = (t) => `<p class="post-note">${t}</p>`;
const tabla = (h, filas) => `<div style="overflow-x:auto"><table class="ctable"><thead><tr>${h.map((x) => `<th>${x}</th>`).join('')}</tr></thead><tbody>${filas.map((f) => `<tr>${f.map((x) => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

export default {
  es: {
    path: 'blog', name: 'Blog', title: 'Blog para peluquerías, estética y salones de belleza', h1: 'Ideas claras para llevar tu salón',
    lead: 'Normativa explicada sin jerga, comparativas honestas y consejos para peluquerías, centros de belleza, salones de uñas y estética.',
    seoTitle: 'Blog para peluquerías y centros de estética', read: 'min de lectura', updated: 'Actualizado el', back: 'Todos los artículos', more: 'Leer el artículo', other: 'Sigue leyendo',
    posts: [
      {
        key: 'verifactu', slug: 'verifactu-peluquerias-centros-estetica', cat: 'Normativa', date: '2026-12-06', updated: '2026-12-06', mins: 7, color: 'mint',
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
        key: 'booksy', slug: 'alternativa-a-booksy', cat: 'Comparativas', date: '2026-12-06', updated: '2026-12-06', mins: 6, color: 'lilac',
        title: 'Alternativa a Booksy: cuándo te compensa tener tu propia app',
        seoTitle: 'Alternativa a Booksy: precio, comisiones y app propia',
        desc: 'Comparativa honesta entre Booksy y un programa con app propia: cuota mensual, comisión de Boost, de quién son las clientas y qué elegir según tu salón.',
        body: `
<p class="post-lead">Booksy es una buena herramienta para que te encuentre gente nueva. La pregunta no es si es buena o mala, sino qué pagas por cada cosa y de quién es la relación con tu clienta. Esta comparativa intenta ser justa: también decimos cuándo te conviene quedarte.</p>
<h2>Dos modelos distintos</h2>
<p><strong>Booksy es un marketplace:</strong> una app donde están tu salón y los de tu calle. Quien busca «peluquería cerca» te puede encontrar a ti… o al de al lado. A cambio, te da visibilidad.</p>
<p><strong>OneReserve es tu programa y tu app:</strong> tus clientas llevan en el móvil una <a href="{f:app}">app con tu nombre y tu logo</a>, sin nadie más dentro. No te trae clientas desconocidas por sí sola; te ayuda a que las tuyas reserven, vuelvan y no falten.</p>
<h2>Qué cuesta Booksy</h2>
<p>Según la información pública de diciembre de 2026 para España (compruébala en su web, porque puede cambiar):</p>
<ul>
<li><strong>Cuota:</strong> 34,99 € al mes más IVA con una persona, y 8 € al mes más IVA por cada persona adicional del equipo.</li>
<li><strong>Boost (opcional):</strong> sin cuota, pero con una comisión del 30 % sobre la primera visita de cada clienta nueva que llegue por esa vía, con un mínimo de 4 € y un máximo de 50 € más IVA. Las visitas siguientes no pagan.</li>
<li><strong>Cobros por la app:</strong> los pagos móviles tienen su propia comisión por transacción.</li>
</ul>
<p>Con un equipo de cinco personas, la cuota ronda los 67 € al mes más IVA antes de Boost. No es caro ni barato en sí mismo: depende de cuántas clientas nuevas te trae de verdad.</p>
<h2>Comparativa punto por punto</h2>
${tabla(['', 'Booksy', 'OneReserve'], [
          ['Modelo', 'Marketplace compartido con otros salones', 'Tu propia app y tu web de reservas, solo con tu marca'],
          ['Clientas nuevas', 'Te da visibilidad dentro de su app', 'Las traes tú: Google, Instagram, boca a boca'],
          ['Comisión por reserva', '30 % de la primera visita si activas Boost', 'Sin comisiones por reserva'],
          ['Cuota', 'Por persona del equipo', 'A la medida de tu negocio'],
          ['Dónde reserva tu clienta', 'En la app de Booksy, junto a otros salones', 'En tu app, tu web o tu Instagram'],
        ])}
<p>Además de la agenda y la reserva, en OneReserve tienes en el mismo programa:</p>
<ul>
<li><a href="{f:avisos}">Recordatorios por WhatsApp</a> en el idioma de cada clienta.</li>
<li><a href="{f:firma}">Firma de consentimientos y documentos</a> en la tablet o a distancia, guardados en la ficha.</li>
<li><a href="{f:caja}">Caja</a>, <a href="{f:bonos}">bonos y tarjetas regalo</a> y <a href="{f:facturas}">facturación preparada para VeriFactu</a>.</li>
<li>Programa y soporte en castellano y en catalán, y la puesta en marcha hecha por nosotros con tus servicios y tu equipo.</li>
</ul>
<p>Pregunta a Booksy por cada uno de estos puntos antes de decidir: lo justo es comparar con lo que ofrecen hoy.</p>
<h2>Cuándo te conviene quedarte en Booksy</h2>
<ul>
<li>Acabas de abrir y necesitas que te descubran: el marketplace hace ese trabajo.</li>
<li>Trabajas sola o sois dos, con una carta de servicios sencilla, y la cuota te sale a cuenta.</li>
<li>Tu clientela es joven y ya tiene la app instalada.</li>
</ul>
<h2>Cuándo compensa cambiar</h2>
<ul>
<li><strong>Tu agenda la llenan clientas de siempre.</strong> Si el 90 % ya te conoce, estás pagando por una visibilidad que no usas.</li>
<li><strong>No quieres que tu clienta vea a tu competencia</strong> cada vez que abre la app para reservar contigo.</li>
<li><strong>El equipo crece</strong> y pagar por persona empieza a notarse.</li>
<li><strong>Necesitas más que la agenda:</strong> bonos de sesiones, consentimientos firmados, stock, comisiones del equipo o facturación.</li>
<li><strong>Atiendes en catalán</strong> o tienes clientela extranjera y quieres que cada aviso le llegue en su idioma.</li>
</ul>
<h2>Cómo cambiar sin perder clientas</h2>
<ol>
<li><strong>Exporta tu lista de clientas</strong> y tus citas futuras antes de dar ningún paso.</li>
<li><strong>Convive unas semanas con los dos:</strong> las citas ya dadas se quedan donde están y las nuevas entran en el programa nuevo.</li>
<li><strong>Cambia el enlace de reserva</strong> de Instagram, Google y tu web el mismo día.</li>
<li><strong>Avisa a tus clientas</strong> con un mensaje corto y el enlace de tu nueva app.</li>
<li><strong>Da de baja la cuenta antigua</strong> cuando ya no quede ninguna cita pendiente en ella.</li>
</ol>
${aviso('Booksy es una marca de Booksy International. Los precios citados son los publicados para España en diciembre de 2026 y pueden haber cambiado; esta comparativa la escribe OneReserve y, como es lógico, tenemos nuestra opinión.')}
${cta('¿Lo vemos con los números de tu salón?', 'En la demo calculamos contigo qué pagas hoy y qué pagarías, sin compromiso.', 'Solicitar demo gratuita')}`,
      },
    ],
  },
  ca: {
    path: 'blog', name: 'Blog', title: 'Blog per a perruqueries, estètica i salons de bellesa', h1: 'Idees clares per portar el teu saló',
    lead: 'Normativa explicada sense argot, comparatives honestes i consells per a perruqueries, centres de bellesa, salons d’ungles i estètica.',
    seoTitle: 'Blog per a perruqueries i centres d’estètica', read: 'min de lectura', updated: 'Actualitzat el', back: 'Tots els articles', more: 'Llegir l’article', other: 'Continua llegint',
    posts: [
      {
        key: 'verifactu', slug: 'verifactu-perruqueries-centres-estetica', cat: 'Normativa', date: '2026-12-06', updated: '2026-12-06', mins: 7, color: 'mint',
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
        key: 'booksy', slug: 'alternativa-a-booksy', cat: 'Comparatives', date: '2026-12-06', updated: '2026-12-06', mins: 6, color: 'lilac',
        title: 'Alternativa a Booksy: quan et compensa tenir la teva pròpia app',
        seoTitle: 'Alternativa a Booksy: preu, comissions i app pròpia',
        desc: 'Comparativa honesta entre Booksy i un programa amb app pròpia: quota mensual, comissió de Boost, de qui són les clientes i què triar segons el teu saló.',
        body: `
<p class="post-lead">Booksy és una bona eina perquè et trobi gent nova. La pregunta no és si és bona o dolenta, sinó què pagues per cada cosa i de qui és la relació amb la teva clienta. Aquesta comparativa intenta ser justa: també diem quan et convé quedar-t’hi.</p>
<h2>Dos models diferents</h2>
<p><strong>Booksy és un marketplace:</strong> una app on hi ha el teu saló i els del teu carrer. Qui busca «perruqueria a prop» et pot trobar a tu… o al del costat. A canvi, et dona visibilitat.</p>
<p><strong>OneReserve és el teu programa i la teva app:</strong> les teves clientes porten al mòbil una <a href="{f:app}">app amb el teu nom i el teu logo</a>, sense ningú més a dins. No et porta clientes desconegudes tota sola; t’ajuda que les teves reservin, tornin i no fallin.</p>
<h2>Què costa Booksy</h2>
<p>Segons la informació pública del desembre de 2026 per a Espanya (comprova-la al seu web, perquè pot canviar):</p>
<ul>
<li><strong>Quota:</strong> 34,99 € al mes més IVA amb una persona, i 8 € al mes més IVA per cada persona addicional de l’equip.</li>
<li><strong>Boost (opcional):</strong> sense quota, però amb una comissió del 30 % sobre la primera visita de cada clienta nova que arribi per aquesta via, amb un mínim de 4 € i un màxim de 50 € més IVA. Les visites següents no paguen.</li>
<li><strong>Cobraments per l’app:</strong> els pagaments mòbils tenen la seva pròpia comissió per transacció.</li>
</ul>
<p>Amb un equip de cinc persones, la quota ronda els 67 € al mes més IVA abans de Boost. No és car ni barat en si mateix: depèn de quantes clientes noves et porta de debò.</p>
<h2>Comparativa punt per punt</h2>
${tabla(['', 'Booksy', 'OneReserve'], [
          ['Model', 'Marketplace compartit amb altres salons', 'La teva pròpia app i el teu web de reserves, només amb la teva marca'],
          ['Clientes noves', 'Et dona visibilitat dins la seva app', 'Les portes tu: Google, Instagram, boca-orella'],
          ['Comissió per reserva', '30 % de la primera visita si actives Boost', 'Sense comissions per reserva'],
          ['Quota', 'Per persona de l’equip', 'A la mida del teu negoci'],
          ['On reserva la teva clienta', 'A l’app de Booksy, al costat d’altres salons', 'A la teva app, el teu web o el teu Instagram'],
        ])}
<p>A més de l’agenda i la reserva, a OneReserve tens al mateix programa:</p>
<ul>
<li><a href="{f:avisos}">Recordatoris per WhatsApp</a> en l’idioma de cada clienta.</li>
<li><a href="{f:firma}">Signatura de consentiments i documents</a> a la tauleta o a distància, desats a la fitxa.</li>
<li><a href="{f:caja}">Caixa</a>, <a href="{f:bonos}">bons i targetes regal</a> i <a href="{f:facturas}">facturació preparada per a VeriFactu</a>.</li>
<li>Programa i suport en català i en castellà, i la posada en marxa feta per nosaltres amb els teus serveis i el teu equip.</li>
</ul>
<p>Pregunta a Booksy per cadascun d’aquests punts abans de decidir: el que és just és comparar amb el que ofereixen avui.</p>
<h2>Quan et convé quedar-te a Booksy</h2>
<ul>
<li>Acabes d’obrir i necessites que et descobreixin: el marketplace fa aquesta feina.</li>
<li>Treballes sola o sou dues, amb una carta de serveis senzilla, i la quota et surt a compte.</li>
<li>La teva clientela és jove i ja té l’app instal·lada.</li>
</ul>
<h2>Quan compensa canviar</h2>
<ul>
<li><strong>L’agenda te l’omplen clientes de sempre.</strong> Si el 90 % ja et coneix, estàs pagant per una visibilitat que no fas servir.</li>
<li><strong>No vols que la teva clienta vegi la competència</strong> cada vegada que obre l’app per reservar amb tu.</li>
<li><strong>L’equip creix</strong> i pagar per persona es comença a notar.</li>
<li><strong>Necessites més que l’agenda:</strong> bons de sessions, consentiments signats, estoc, comissions de l’equip o facturació.</li>
<li><strong>Atens en català</strong> o tens clientela estrangera i vols que cada avís li arribi en el seu idioma.</li>
</ul>
<h2>Com canviar sense perdre clientes</h2>
<ol>
<li><strong>Exporta la llista de clientes</strong> i les cites futures abans de fer cap pas.</li>
<li><strong>Conviu unes setmanes amb tots dos:</strong> les cites ja donades es queden on són i les noves entren al programa nou.</li>
<li><strong>Canvia l’enllaç de reserva</strong> d’Instagram, Google i el teu web el mateix dia.</li>
<li><strong>Avisa les teves clientes</strong> amb un missatge curt i l’enllaç de la teva nova app.</li>
<li><strong>Dona de baixa el compte antic</strong> quan ja no hi quedi cap cita pendent.</li>
</ol>
${aviso('Booksy és una marca de Booksy International. Els preus citats són els publicats per a Espanya el desembre de 2026 i poden haver canviat; aquesta comparativa l’escriu OneReserve i, com és lògic, tenim la nostra opinió.')}
${cta('Ho mirem amb els números del teu saló?', 'A la demo calculem amb tu què pagues avui i què pagaries, sense compromís.', 'Sol·licitar demo gratuïta')}`,
      },
    ],
  },
};
