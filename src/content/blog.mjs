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
        key: 'ausencias', slug: 'reducir-citas-que-no-se-presentan', cat: 'Agenda', date: '2026-12-06', updated: '2026-12-06', mins: 6, color: 'peach',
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
        key: 'ausencias', slug: 'reduir-cites-que-no-es-presenten', cat: 'Agenda', date: '2026-12-06', updated: '2026-12-06', mins: 6, color: 'peach',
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
