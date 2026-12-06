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
    ],
  },
};
