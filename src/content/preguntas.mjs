// Preguntas frecuentes de cada página de función (f:) y de sector (s:). build.mjs las pone al final de la página
// y las añade a los datos estructurados (FAQPage). Escritas como pregunta la gente en Google (ver docs/seo-palabras-clave.md).
// Solo pueden decir lo que el producto hace hoy: lo mismo que ya cuentan los bloques de cada página.
// En las respuestas, {f:reserva}, {b:verifactu}, {demo}… se sustituyen por la dirección de esa página. {b:…} solo en castellano y catalán (en inglés no hay blog).
// En inglés solo hay preguntas en firma de documentos, la única página en inglés con búsquedas en Search Console.
export default {
  es: {
    'f:app': [
      { q: '¿Mis clientas tienen que buscar la app en una tienda de aplicaciones?', a: 'No. Se instala desde un enlace o un código QR que les das tú, sin pasar por ninguna tienda de apps. Y si no quieren instalar nada, pueden pedir cita igual desde el enlace, en el navegador del móvil.' },
      { q: '¿Qué pueden hacer mis clientas desde la aplicación?', a: 'Pedir cita, cambiarla o cancelarla dentro de tus plazos, ver sus próximas citas y su historial, consultar sus bonos y tarjetas regalo y comprar en tu tienda.' },
      { q: '¿Mi peluquería sale junto a otros salones?', a: 'No. Es tu aplicación, con tu nombre, tu logo y tus colores: tus clientas solo ven tu negocio. Y no hay comisiones por reserva ni intermediarios.' },
    ],
    'f:avisos': [
      { q: '¿Se pueden hacer reservas por WhatsApp?', a: 'Sí, de dos maneras. Puedes contestar con tu enlace de <a href="{f:reserva}">reserva online</a> para que la clienta elija la hora ella misma, o contar con el <a href="{f:chatbot}">chatbot de citas</a>, que contesta por WhatsApp y deja la cita reservada en tu agenda.' },
      { q: '¿Cuándo se envía el recordatorio de la cita?', a: 'El día antes, a la hora que tú elijas. Lleva la hora y el servicio, y un enlace para que la clienta confirme, cambie o cancele la cita sin tener que llamarte.' },
      { q: '¿Tengo que escribir yo los mensajes?', a: 'No. Se envían solos. Tú eliges los textos una vez, distintos según el servicio si quieres, y cada clienta los recibe en su idioma.' },
    ],
    'f:firma': [
      { q: '¿Puede la clienta firmar antes de venir al salón?', a: 'Sí. Le envías un enlace por WhatsApp o por correo, firma con el dedo desde su móvil y recibe su copia en PDF por correo. El documento queda guardado en su ficha.' },
      { q: '¿Qué documentos puedo preparar para firmar?', a: 'Los tuyos: consentimientos informados (láser, tratamientos faciales o corporales…), protección de datos, autorizaciones de menores o fichas de tratamiento. Se rellenan solos con los datos de la clienta y de la cita.' },
      { q: '¿Qué queda guardado como prueba de la firma?', a: 'El PDF firmado, en la ficha de la clienta, junto con un registro de evidencias: fecha, hora, dispositivo y huella del documento. Lo encuentras en segundos el día que lo necesitas.' },
    ],
    'f:chatbot': [
      { q: '¿El chatbot funciona en WhatsApp?', a: 'Sí. Contesta a tus clientas en el WhatsApp de tu negocio, en su idioma, consulta tu agenda y deja la cita reservada. Cuando una conversación necesita a una persona, te la pasa.' },
      { q: '¿Puede cambiar o cancelar citas?', a: 'Sí, cuando la clienta avisa con antelación. Y si el servicio lleva señal, puede pedirla al reservar.' },
      { q: '¿Está incluido en el precio de OneReserve?', a: 'No. Es un trabajo a medida: lo montamos contigo, con tus servicios y tu forma de hablar, y se presupuesta aparte. Pídenos precio en la <a href="{demo}">demo</a>.' },
    ],
    'f:agenda': [
      { q: '¿Es una agenda online o hay que instalar un programa?', a: 'Es una agenda online: entras desde el navegador del ordenador, la tablet o el móvil, sin instalar nada, y todo el equipo ve las mismas citas al momento.' },
      { q: '¿Puedo organizar cabinas y aparatos, además de las profesionales?', a: 'Sí. Las cabinas y los aparatos se reservan con la cita, y la agenda solo ofrece la hora si están libres la persona, la cabina y el aparato.' },
      { q: '¿Sirve para servicios con tiempo de exposición, como un color?', a: 'Sí. Los servicios van por tramos: mientras actúa el tinte, la profesional queda libre para atender a otra clienta, y la agenda lo calcula sola.' },
    ],
    'f:reserva': [
      { q: '¿Mis clientas tienen que descargar algo para reservar?', a: 'No. Reservan desde un enlace en tu web, en Instagram, en Facebook o en tu ficha de Google, y la cita entra sola en tu agenda.' },
      { q: '¿Puedo pedir una señal al reservar?', a: 'Sí, en los servicios que tú decidas. La clienta paga una parte al reservar y esa cantidad se descuenta el día de la cita. Quien ha pagado una parte no se olvida de venir.' },
      { q: '¿Puedo elegir qué servicios se reservan online?', a: 'Sí. Tú decides qué servicios se pueden reservar por internet, y solo se ofrecen las horas en las que de verdad hay profesional, cabina y aparato libres.' },
    ],
    'f:caja': [
      { q: '¿Necesito comprar un TPV o un ordenador especial?', a: 'No. Funciona desde el navegador del ordenador, la tablet o el móvil que ya tienes en el salón. El ticket se puede imprimir o enviar por email.' },
      { q: '¿Qué formas de pago puedo cobrar?', a: 'Efectivo, tarjeta, Bizum o varias a la vez en el mismo cobro. En el mismo ticket aplicas descuentos, propinas, sesiones de bono y tarjetas regalo.' },
      { q: '¿Los tickets cumplen con VeriFactu?', a: 'Sí. Los tickets y las facturas salen preparados para VeriFactu y quedan registrados y encadenados como pide la normativa. Más detalle en <a href="{f:facturas}">facturación y VeriFactu</a>.' },
    ],
    'f:bonos': [
      { q: '¿Cómo hago un bono para mi peluquería?', a: 'Eliges el servicio o los servicios que incluye, el número de sesiones, el precio y, si quieres, la caducidad. Lo vendes en el salón o por internet y el programa descuenta solo cada sesión al cobrar.' },
      { q: '¿Mis clientas pueden ver cuántas sesiones les quedan?', a: 'Sí, en su portal o en tu app. Y tú lo ves en su ficha, en la cita y al cobrar.' },
      { q: '¿Puedo vender tarjetas regalo por internet?', a: 'Sí, por importe o por un servicio concreto. A quien la recibe le llega por email, y la canjea en caja o al reservar por la web.' },
    ],
    'f:clientes': [
      { q: '¿Qué se guarda en la ficha de cada clienta?', a: 'Su historial de citas y compras, sus bonos y tarjetas regalo, notas técnicas como fórmulas de color, alergias o preferencias, fotos del antes y el después y los documentos que ha firmado.' },
      { q: '¿Pueden firmar los consentimientos en la tablet?', a: 'Sí, en la tablet del centro o a distancia desde su móvil, y el documento firmado queda en su ficha. Más detalle en <a href="{f:firma}">firma de documentos</a>.' },
      { q: '¿Cumple con la protección de datos?', a: 'Sí. Cumple el RGPD, cada persona del equipo ve solo lo que le toca según su rol y puedes exportar tus datos cuando quieras.' },
    ],
    'f:marketing': [
      { q: '¿Cómo recupero a las clientas que hace tiempo que no vienen?', a: 'OneReserve te enseña la lista de quienes no vienen desde hace tiempo y les envías un mensaje de recuperación en un clic, por WhatsApp o por email.' },
      { q: '¿Puedo pedir reseñas en Google a mis clientas?', a: 'Sí. Después de la cita la clienta recibe un mensaje de agradecimiento con la petición de reseña en Google, sin que tengas que acordarte.' },
      { q: '¿Puedo enviar una campaña solo a un grupo de clientas?', a: 'Sí: por servicio, por lo que gastan o por la fecha de su última visita. Y ves el resultado de cada campaña.' },
    ],
    'f:facturas': [
      { q: '¿El programa cumple con VeriFactu?', a: 'Sí. Cada ticket y cada factura llevan su código QR, los registros quedan encadenados y los errores se corrigen con anulaciones o rectificativas. Las fechas y las dudas más habituales están en nuestra <a href="{b:verifactu}">guía de VeriFactu</a>.' },
      { q: '¿Puedo hacer factura completa a una clienta que la pide?', a: 'Sí, a su nombre o al de su empresa, y le llega sola por email. Al resto le sigues dando ticket (factura simplificada), como hasta ahora.' },
      { q: '¿Puede entrar mi gestoría?', a: 'Sí, con su propio usuario, limitado a la parte contable. Tiene los listados de ventas y facturas para exportar y los datos preparados para los modelos trimestrales.' },
    ],
    'f:stock': [
      { q: '¿Puedo separar el producto de venta del que gasto en cabina?', a: 'Sí. Llevas por separado el producto de venta y el de uso interno, con avisos de stock bajo y entrada de albaranes con el lector de códigos de barras.' },
      { q: '¿Necesito otro programa para vender por internet?', a: 'No. La tienda online está en el mismo programa, con tu imagen, el mismo stock que el salón, pago online y recogida en el salón o envío. Si ya tienes una tienda en WooCommerce, se sincroniza.' },
      { q: '¿Puedo saber cuánto me cuesta cada servicio en producto?', a: 'Sí. El programa registra el consumo de producto por servicio y el coste y el margen de cada producto, para que conozcas tu margen real.' },
    ],
    'f:equipo': [
      { q: '¿Sirve para el registro horario obligatorio?', a: 'Sí. Cada profesional ficha desde la tablet del centro o desde su móvil con su PIN, con entradas, salidas y pausas, y sacas los informes de horas para la inspección o la gestoría.' },
      { q: '¿Calcula las comisiones del equipo?', a: 'Sí, por servicios y por venta de producto, y reparte las propinas por profesional. Cada una ve lo suyo y tú lo ves todo.' },
      { q: '¿Qué pasa con la agenda si alguien falta?', a: 'Las vacaciones, las bajas y los días libres se apuntan en su horario y la agenda se ajusta sola: no se dan citas con esa profesional esos días.' },
    ],
    's:peluquerias': [
      { q: '¿Qué tiene de especial un programa para peluquerías?', a: 'Que entiende cómo se trabaja: citas por tramos para los tiempos de exposición, la fórmula de color en la ficha, venta de producto con comisiones y avisos de «ya te toca» para el color o las mechas.' },
      { q: '¿Puedo traer mis clientas desde otro programa?', a: 'Sí. En el alta importamos tu base de clientas y dejamos la agenda preparada para que el cambio no se note.' },
      { q: '¿Cumple con VeriFactu?', a: 'Sí. Los tickets y las facturas salen preparados para VeriFactu desde el primer día. Lo explicamos en <a href="{f:facturas}">facturación y VeriFactu</a>.' },
    ],
    's:belleza': [
      { q: '¿Puedo llevar peluquería, estética y uñas en la misma agenda?', a: 'Sí. Todas las profesionales, cabinas y aparatos están en una sola agenda, y cada tratamiento reserva lo que necesita para que nunca coincidan dos citas en la misma cabina o máquina.' },
      { q: '¿Cómo controlo los bonos de tratamientos?', a: 'Vendes el bono y el programa lleva la cuenta de las sesiones gastadas y pendientes. La clienta las ve en su portal y tú, en su ficha y al cobrar.' },
      { q: '¿Mis clientas pueden reservar online?', a: 'Sí, desde tu web, Instagram o Google, con las horas que de verdad están libres. En los tratamientos largos puedes pedir un depósito al reservar.' },
    ],
    's:unas': [
      { q: '¿Sirve para un centro de manicura con muchas citas cortas?', a: 'Sí. Cada servicio tiene su duración exacta por profesional para aprovechar cada hueco, las clientas reservan desde tu Instagram y el cobro se hace en dos toques.' },
      { q: '¿Puede avisar a la clienta cuando le toca el relleno?', a: 'Sí. Le llega un aviso automático cuando toca el mantenimiento, para que vuelva a reservar a tiempo.' },
      { q: '¿Me sirve si trabajo sola como manicurista?', a: 'Sí. El precio se calcula según las profesionales que trabajan con agenda, así que se ajusta a un negocio de una sola persona.' },
    ],
    's:estetica': [
      { q: '¿Puedo pedir el consentimiento informado antes del tratamiento?', a: 'Sí. La clienta lo firma en la tablet o desde su móvil antes de venir, la agenda te avisa si a una cita le falta la firma y, si quieres, no se puede cobrar hasta que esté firmado.' },
      { q: '¿Cómo organizo las máquinas de láser?', a: 'Cada máquina es un recurso de la agenda: se reserva con la cita y nunca se dan dos citas a la vez en el mismo aparato.' },
      { q: '¿Se pueden pagar los tratamientos a plazos?', a: 'Sí. Puedes vender bonos de sesiones con pago a plazos y pedir un depósito para asegurar las citas largas.' },
    ],
    's:barberias': [
      { q: '¿Mis clientes pueden reservar con su barbero de siempre?', a: 'Sí. La agenda va por profesional y el cliente elige servicio, barbero y hora desde el móvil, a cualquier hora del día.' },
      { q: '¿Cómo evito que no se presenten?', a: 'Con un recordatorio automático por WhatsApp el día antes y, si quieres, un depósito al reservar. Tienes más ideas en el artículo sobre <a href="{b:ausencias}">cómo reducir las citas que no se presentan</a>.' },
      { q: '¿Puedo tener una app con el nombre de mi barbería?', a: 'Sí. Tus clientes se instalan tu propia app, con tu nombre y tu logo, para reservar y ver sus citas, sin pasar por ninguna plataforma de terceros.' },
    ],
  },
  ca: {
    'f:app': [
      { q: 'Les meves clientes han de buscar l’app en una botiga d’aplicacions?', a: 'No. S’instal·la des d’un enllaç o un codi QR que els dones tu, sense passar per cap botiga d’apps. I si no volen instal·lar res, poden demanar cita igualment des de l’enllaç, al navegador del mòbil.' },
      { q: 'Què poden fer les meves clientes des de l’aplicació?', a: 'Demanar cita, canviar-la o cancel·lar-la dins dels teus terminis, veure les properes cites i l’historial, consultar els bons i les targetes regal i comprar a la teva botiga.' },
      { q: 'La meva perruqueria surt al costat d’altres salons?', a: 'No. És la teva aplicació, amb el teu nom, el teu logo i els teus colors: les teves clientes només veuen el teu negoci. I no hi ha comissions per reserva ni intermediaris.' },
    ],
    'f:avisos': [
      { q: 'Es poden fer reserves per WhatsApp?', a: 'Sí, de dues maneres. Pots contestar amb el teu enllaç de <a href="{f:reserva}">reserva online</a> perquè la clienta triï l’hora ella mateixa, o comptar amb el <a href="{f:chatbot}">xatbot de cites</a>, que contesta per WhatsApp i deixa la cita reservada a la teva agenda.' },
      { q: 'Quan s’envia el recordatori de la cita?', a: 'El dia abans, a l’hora que triïs. Porta l’hora i el servei, i un enllaç perquè la clienta confirmi, canviï o cancel·li la cita sense haver-te de trucar.' },
      { q: 'He d’escriure jo els missatges?', a: 'No. S’envien sols. Tries els textos una vegada, diferents segons el servei si vols, i cada clienta els rep en el seu idioma.' },
    ],
    'f:firma': [
      { q: 'Pot signar la clienta abans de venir al saló?', a: 'Sí. Li envies un enllaç per WhatsApp o per correu, signa amb el dit des del mòbil i rep la seva còpia en PDF per correu. El document queda desat a la seva fitxa.' },
      { q: 'Quins documents puc preparar per signar?', a: 'Els teus: consentiments informats (làser, tractaments facials o corporals…), protecció de dades, autoritzacions de menors o fitxes de tractament. S’emplenen sols amb les dades de la clienta i de la cita.' },
      { q: 'Què queda desat com a prova de la signatura?', a: 'El PDF signat, a la fitxa de la clienta, amb un registre d’evidències: data, hora, dispositiu i empremta del document. El trobes en segons el dia que el necessites.' },
    ],
    'f:chatbot': [
      { q: 'El xatbot funciona per WhatsApp?', a: 'Sí. Contesta les teves clientes al WhatsApp del teu negoci, en el seu idioma, consulta la teva agenda i deixa la cita reservada. Quan una conversa necessita una persona, te la passa.' },
      { q: 'Pot canviar o cancel·lar cites?', a: 'Sí, quan la clienta avisa amb antelació. I si el servei porta paga i senyal, la pot demanar en reservar.' },
      { q: 'Està inclòs en el preu de OneReserve?', a: 'No. És una feina a mida: el muntem amb tu, amb els teus serveis i la teva manera de parlar, i es pressuposta a part. Demana’ns preu a la <a href="{demo}">demo</a>.' },
    ],
    'f:agenda': [
      { q: 'És una agenda online o cal instal·lar un programa?', a: 'És una agenda online: hi entres des del navegador de l’ordinador, la tauleta o el mòbil, sense instal·lar res, i tot l’equip veu les mateixes cites al moment.' },
      { q: 'Puc organitzar cabines i aparells, a més de les professionals?', a: 'Sí. Les cabines i els aparells es reserven amb la cita, i l’agenda només ofereix l’hora si la persona, la cabina i l’aparell estan lliures.' },
      { q: 'Serveix per a serveis amb temps d’exposició, com un color?', a: 'Sí. Els serveis van per trams: mentre el tint actua, la professional queda lliure per atendre una altra clienta, i l’agenda ho calcula sola.' },
    ],
    'f:reserva': [
      { q: 'Les meves clientes han de descarregar res per reservar?', a: 'No. Reserven des d’un enllaç al teu web, a Instagram, a Facebook o a la teva fitxa de Google, i la cita entra sola a la teva agenda.' },
      { q: 'Puc demanar paga i senyal en reservar?', a: 'Sí, als serveis que tu decideixis. La clienta paga una part en reservar i aquesta quantitat es descompta el dia de la cita. Qui ha pagat una part no s’oblida de venir.' },
      { q: 'Puc triar quins serveis es reserven online?', a: 'Sí. Tu decideixes quins serveis es poden reservar per internet, i només s’ofereixen les hores en què de debò hi ha professional, cabina i aparell lliures.' },
    ],
    'f:caja': [
      { q: 'Cal comprar un TPV o un ordinador especial?', a: 'No. Funciona des del navegador de l’ordinador, la tauleta o el mòbil que ja tens al saló. El tiquet es pot imprimir o enviar per correu.' },
      { q: 'Quines formes de pagament puc cobrar?', a: 'Efectiu, targeta, Bizum o diverses alhora en el mateix cobrament. En el mateix tiquet hi apliques descomptes, propines, sessions de bo i targetes regal.' },
      { q: 'Els tiquets compleixen amb VeriFactu?', a: 'Sí. Els tiquets i les factures surten preparats per a VeriFactu i queden registrats i encadenats com demana la normativa. Més detall a <a href="{f:facturas}">facturació i VeriFactu</a>.' },
    ],
    'f:bonos': [
      { q: 'Com faig un bo per a la meva perruqueria?', a: 'Tries el servei o els serveis que inclou, el nombre de sessions, el preu i, si vols, la caducitat. El vens al saló o per internet i el programa descompta sol cada sessió en cobrar.' },
      { q: 'Les meves clientes poden veure quantes sessions els queden?', a: 'Sí, al seu portal o a la teva app. I tu ho veus a la seva fitxa, a la cita i en cobrar.' },
      { q: 'Puc vendre targetes regal per internet?', a: 'Sí, per import o per un servei concret. A qui la rep li arriba per correu, i la bescanvia a caixa o en reservar pel web.' },
    ],
    'f:clientes': [
      { q: 'Què es desa a la fitxa de cada clienta?', a: 'L’historial de cites i compres, els bons i les targetes regal, notes tècniques com fórmules de color, al·lèrgies o preferències, fotos d’abans i després i els documents que ha signat.' },
      { q: 'Poden signar els consentiments a la tauleta?', a: 'Sí, a la tauleta del centre o a distància des del mòbil, i el document signat queda a la seva fitxa. Més detall a <a href="{f:firma}">signatura de documents</a>.' },
      { q: 'Compleix amb la protecció de dades?', a: 'Sí. Compleix l’RGPD, cada persona de l’equip veu només el que li toca segons el seu rol i pots exportar les teves dades quan vulguis.' },
    ],
    'f:marketing': [
      { q: 'Com recupero les clientes que fa temps que no venen?', a: 'OneReserve t’ensenya la llista de les que fa temps que no venen i els envies un missatge de recuperació en un clic, per WhatsApp o per correu.' },
      { q: 'Puc demanar ressenyes a Google a les meves clientes?', a: 'Sí. Després de la cita la clienta rep un missatge d’agraïment amb la petició de ressenya a Google, sense que te n’hagis de recordar.' },
      { q: 'Puc enviar una campanya només a un grup de clientes?', a: 'Sí: per servei, pel que gasten o per la data de la seva última visita. I veus el resultat de cada campanya.' },
    ],
    'f:facturas': [
      { q: 'El programa compleix amb VeriFactu?', a: 'Sí. Cada tiquet i cada factura porten el seu codi QR, els registres queden encadenats i els errors es corregeixen amb anul·lacions o rectificatives. Les dates i els dubtes més habituals són a la nostra <a href="{b:verifactu}">guia de VeriFactu</a>.' },
      { q: 'Puc fer factura completa a una clienta que la demana?', a: 'Sí, a nom seu o de la seva empresa, i li arriba sola per correu. A la resta els continues donant tiquet (factura simplificada), com fins ara.' },
      { q: 'Hi pot entrar la meva gestoria?', a: 'Sí, amb el seu propi usuari, limitat a la part comptable. Té els llistats de vendes i factures per exportar i les dades preparades per als models trimestrals.' },
    ],
    'f:stock': [
      { q: 'Puc separar el producte de venda del que gasto a cabina?', a: 'Sí. Portes per separat el producte de venda i el d’ús intern, amb avisos d’estoc baix i entrada d’albarans amb el lector de codis de barres.' },
      { q: 'Necessito un altre programa per vendre per internet?', a: 'No. La botiga online és al mateix programa, amb la teva imatge, el mateix estoc que el saló, pagament online i recollida al saló o enviament. Si ja tens una botiga a WooCommerce, se sincronitza.' },
      { q: 'Puc saber quant em costa cada servei en producte?', a: 'Sí. El programa registra el consum de producte per servei i el cost i el marge de cada producte, perquè coneguis el teu marge real.' },
    ],
    'f:equipo': [
      { q: 'Serveix per al registre horari obligatori?', a: 'Sí. Cada professional fitxa des de la tauleta del centre o des del mòbil amb el seu PIN, amb entrades, sortides i pauses, i treus els informes d’hores per a la inspecció o la gestoria.' },
      { q: 'Calcula les comissions de l’equip?', a: 'Sí, per serveis i per venda de producte, i reparteix les propines per professional. Cadascuna veu el que és seu i tu ho veus tot.' },
      { q: 'Què passa amb l’agenda si algú falta?', a: 'Les vacances, les baixes i els dies lliures s’apunten al seu horari i l’agenda s’ajusta sola: no es donen cites amb aquesta professional aquells dies.' },
    ],
    's:peluquerias': [
      { q: 'Què té d’especial un programa per a perruqueries?', a: 'Que entén com es treballa: cites per trams per als temps d’exposició, la fórmula de color a la fitxa, venda de producte amb comissions i avisos de «ja et toca» per al color o les metxes.' },
      { q: 'Puc portar les meves clientes des d’un altre programa?', a: 'Sí. A l’alta importem la teva base de clientes i deixem l’agenda preparada perquè el canvi no es noti.' },
      { q: 'Compleix amb VeriFactu?', a: 'Sí. Els tiquets i les factures surten preparats per a VeriFactu des del primer dia. Ho expliquem a <a href="{f:facturas}">facturació i VeriFactu</a>.' },
    ],
    's:belleza': [
      { q: 'Puc portar perruqueria, estètica i ungles a la mateixa agenda?', a: 'Sí. Totes les professionals, cabines i aparells són en una sola agenda, i cada tractament reserva el que necessita perquè mai no coincideixin dues cites a la mateixa cabina o màquina.' },
      { q: 'Com controlo els bons de tractaments?', a: 'Vens el bo i el programa porta el compte de les sessions gastades i pendents. La clienta les veu al seu portal i tu, a la seva fitxa i en cobrar.' },
      { q: 'Les meves clientes poden reservar online?', a: 'Sí, des del teu web, Instagram o Google, amb les hores que de debò estan lliures. Als tractaments llargs pots demanar un dipòsit en reservar.' },
    ],
    's:unas': [
      { q: 'Serveix per a un centre de manicura amb moltes cites curtes?', a: 'Sí. Cada servei té la seva durada exacta per professional per aprofitar cada forat, les clientes reserven des del teu Instagram i el cobrament es fa en dos tocs.' },
      { q: 'Pot avisar la clienta quan li toca el farciment?', a: 'Sí. Li arriba un avís automàtic quan toca el manteniment, perquè torni a reservar a temps.' },
      { q: 'Em serveix si treballo sola com a manicurista?', a: 'Sí. El preu es calcula segons les professionals que treballen amb agenda, així que s’ajusta a un negoci d’una sola persona.' },
    ],
    's:estetica': [
      { q: 'Puc demanar el consentiment informat abans del tractament?', a: 'Sí. La clienta el signa a la tauleta o des del mòbil abans de venir, l’agenda t’avisa si a una cita li falta la signatura i, si vols, no es pot cobrar fins que estigui signat.' },
      { q: 'Com organitzo les màquines de làser?', a: 'Cada màquina és un recurs de l’agenda: es reserva amb la cita i mai no es donen dues cites alhora al mateix aparell.' },
      { q: 'Es poden pagar els tractaments a terminis?', a: 'Sí. Pots vendre bons de sessions amb pagament a terminis i demanar un dipòsit per assegurar les cites llargues.' },
    ],
    's:barberias': [
      { q: 'Els meus clients poden reservar amb el seu barber de sempre?', a: 'Sí. L’agenda va per professional i el client tria servei, barber i hora des del mòbil, a qualsevol hora del dia.' },
      { q: 'Com evito que no es presentin?', a: 'Amb un recordatori automàtic per WhatsApp el dia abans i, si vols, un dipòsit en reservar. Tens més idees a l’article sobre <a href="{b:ausencias}">com reduir les cites que no es presenten</a>.' },
      { q: 'Puc tenir una app amb el nom de la meva barberia?', a: 'Sí. Els teus clients s’instal·len la teva pròpia app, amb el teu nom i el teu logo, per reservar i veure les seves cites, sense passar per cap plataforma de tercers.' },
    ],
  },
  en: {
    'f:firma': [
      { q: 'Which consent form features does OneReserve include?', a: 'Your own templates filled in automatically with the client’s details, required boxes and questions, signing with a finger on the tablet or phone or remotely from a link, the professional’s signature when needed, a calendar warning when an appointment is missing a signature, and the signed PDF in the client’s record with an evidence log.' },
      { q: 'Can clients sign before they come to the salon?', a: 'Yes. You send them a link by WhatsApp or email, they sign with a finger on their phone and get their PDF copy by email. The document is stored in their record.' },
      { q: 'What is kept as proof of the signature?', a: 'The signed PDF, in the client’s record, with an evidence log: date, time, device and document fingerprint. You find it in seconds the day you need it.' },
    ],
  },
};
