// Tercer destacado: los clientes del negocio firman documentos desde el mismo programa.
// Misma estructura en los tres idiomas: `feature` es una función más (con su página) y `hl` la tarjeta de la portada.
export default {
  es: {
    hlTitle: 'Tu propia app, avisos en su idioma y documentos firmados sin papel',
    hl: {
      h: 'Tus clientas firman los documentos en el mismo programa',
      p: 'Consentimientos, protección de datos y autorizaciones se firman en la tablet o en el móvil y quedan guardados en la ficha de la clienta. Sin papel, sin escáner y sin otro programa.',
      items: ['Tus propias plantillas, rellenadas solas con los datos de la clienta', 'La agenda avisa cuando a una cita le falta una firma', 'PDF firmado en su ficha, con registro de fecha, hora y dispositivo'],
    },
    pricingInc: 'Firma de documentos y consentimientos de tus clientas',
    mock: { doc: 'Consentimiento informado', sub: 'Depilación láser · María G.', line: 'He leído y acepto el tratamiento', sign: 'Firma de la clienta', done: 'Firmado y guardado en su ficha', when: 'Hoy 10:02 · desde la tablet del salón' },
    faq: { q: '¿Pueden mis clientas firmar los consentimientos en el programa?', a: 'Sí. Creas tus plantillas (consentimientos, protección de datos, autorizaciones de menores…), la clienta firma con el dedo en la tablet o en el móvil y el PDF firmado queda en su ficha, con un registro de cuándo y desde dónde se firmó. No necesitas otro programa ni imprimir nada.' },
    feature: {
      id: 'firma', slug: 'firma-de-documentos', name: 'Firma de documentos',
      short: 'Consentimientos y documentos firmados en la tablet, sin papel',
      title: 'Tus clientas firman en el mismo programa',
      lead: 'Consentimientos, protección de datos y autorizaciones firmados en la tablet o en el móvil y guardados en la ficha de cada clienta. Sin papel y sin contratar otro programa de firma.',
      blocks: [
        { h: 'Tus documentos, listos para firmar', p: 'Montas tus plantillas una vez y el programa las rellena por ti.', items: ['Consentimientos informados, protección de datos, autorizaciones de menores, fichas de tratamiento…', 'Se rellenan solas con los datos de la clienta y de la cita', 'Casillas y preguntas obligatorias: no se puede firmar a medias', 'En el idioma de la clienta'] },
        { h: 'Firma con el dedo, en el salón o desde casa', p: 'La clienta firma donde le va mejor y tú no persigues a nadie.', items: ['En la tablet o en el móvil, con el dedo', 'También firma la profesional cuando el documento lo pide', 'A distancia: le envías un enlace por WhatsApp o correo y firma antes de venir', 'Recibe su copia en PDF por correo'] },
        { h: 'El documento que toca, en la cita que toca', p: 'El programa sabe qué hay que firmar para cada servicio y te avisa.', items: ['Cada documento, ligado a un servicio o a una categoría', 'Una vez por clienta, cada cierto tiempo o en cada cita', 'Aviso en la agenda cuando a una cita le falta una firma', 'Si quieres, no se puede cobrar hasta que esté firmado'] },
        { h: 'Guardado en su ficha, con prueba de la firma', p: 'Lo encuentras en segundos el día que lo necesitas.', items: ['PDF firmado en la ficha de la clienta, siempre a mano', 'Registro de evidencias: fecha, hora, dispositivo y huella del documento', 'Sin archivadores, sin escáner y sin papeles que se pierden', 'Todo en el mismo programa que la agenda y la caja'] },
      ],
      also: ['clientes', 'agenda', 'app'],
    },
    seo: ['Firma digital de consentimientos para tu salón', 'Tus clientas firman consentimientos y documentos en la tablet o el móvil desde el mismo programa. El PDF firmado queda en su ficha, sin papel.', 'Firma digital de consentimientos y documentos'],
  },
  ca: {
    hlTitle: 'La teva pròpia app, avisos en el seu idioma i documents signats sense paper',
    hl: {
      h: 'Les teves clientes signen els documents al mateix programa',
      p: 'Consentiments, protecció de dades i autoritzacions se signen a la tauleta o al mòbil i queden desats a la fitxa de la clienta. Sense paper, sense escàner i sense cap altre programa.',
      items: ['Les teves pròpies plantilles, emplenades soles amb les dades de la clienta', 'L’agenda avisa quan a una cita li falta una signatura', 'PDF signat a la seva fitxa, amb registre de data, hora i dispositiu'],
    },
    pricingInc: 'Signatura de documents i consentiments de les teves clientes',
    mock: { doc: 'Consentiment informat', sub: 'Depilació làser · María G.', line: 'He llegit i accepto el tractament', sign: 'Signatura de la clienta', done: 'Signat i desat a la seva fitxa', when: 'Avui 10:02 · des de la tauleta del saló' },
    faq: { q: 'Poden les meves clientes signar els consentiments al programa?', a: 'Sí. Crees les teves plantilles (consentiments, protecció de dades, autoritzacions de menors…), la clienta signa amb el dit a la tauleta o al mòbil i el PDF signat queda a la seva fitxa, amb un registre de quan i des d’on es va signar. No necessites cap altre programa ni imprimir res.' },
    feature: {
      id: 'firma', slug: 'signatura-de-documents', name: 'Signatura de documents',
      short: 'Consentiments i documents signats a la tauleta, sense paper',
      title: 'Les teves clientes signen al mateix programa',
      lead: 'Consentiments, protecció de dades i autoritzacions signats a la tauleta o al mòbil i desats a la fitxa de cada clienta. Sense paper i sense contractar cap altre programa de signatura.',
      blocks: [
        { h: 'Els teus documents, a punt per signar', p: 'Muntes les plantilles una vegada i el programa les emplena per tu.', items: ['Consentiments informats, protecció de dades, autoritzacions de menors, fitxes de tractament…', 'S’emplenen soles amb les dades de la clienta i de la cita', 'Caselles i preguntes obligatòries: no es pot signar a mitges', 'En l’idioma de la clienta'] },
        { h: 'Signatura amb el dit, al saló o des de casa', p: 'La clienta signa on li va millor i tu no has de perseguir ningú.', items: ['A la tauleta o al mòbil, amb el dit', 'També signa la professional quan el document ho demana', 'A distància: li envies un enllaç per WhatsApp o correu i signa abans de venir', 'Rep la seva còpia en PDF per correu'] },
        { h: 'El document que toca, a la cita que toca', p: 'El programa sap què cal signar per a cada servei i t’avisa.', items: ['Cada document, lligat a un servei o a una categoria', 'Una vegada per clienta, cada cert temps o a cada cita', 'Avís a l’agenda quan a una cita li falta una signatura', 'Si vols, no es pot cobrar fins que estigui signat'] },
        { h: 'Desat a la seva fitxa, amb prova de la signatura', p: 'El trobes en segons el dia que el necessites.', items: ['PDF signat a la fitxa de la clienta, sempre a mà', 'Registre d’evidències: data, hora, dispositiu i empremta del document', 'Sense arxivadors, sense escàner i sense papers que es perden', 'Tot al mateix programa que l’agenda i la caixa'] },
      ],
      also: ['clientes', 'agenda', 'app'],
    },
    seo: ['Signatura digital de consentiments al teu saló', 'Les teves clientes signen consentiments i documents a la tauleta o al mòbil des del mateix programa. El PDF signat queda a la seva fitxa, sense paper.', 'Signatura digital de consentiments i documents'],
  },
  en: {
    hlTitle: 'Your own app, reminders in their language and documents signed without paper',
    hl: {
      h: 'Your clients sign documents in the same software',
      p: 'Consent forms, data protection and authorisations are signed on the tablet or phone and stored in the client’s record. No paper, no scanner and no other software.',
      items: ['Your own templates, filled in automatically with the client’s details', 'The calendar warns you when an appointment is missing a signature', 'Signed PDF in their record, with a log of date, time and device'],
    },
    pricingInc: 'Document and consent form signing for your clients',
    mock: { doc: 'Informed consent', sub: 'Laser hair removal · María G.', line: 'I have read and accept the treatment', sign: 'Client’s signature', done: 'Signed and stored in their record', when: 'Today 10:02 · from the salon tablet' },
    faq: { q: 'Can my clients sign consent forms in the software?', a: 'Yes. You create your templates (consent forms, data protection, authorisations for minors…), the client signs with a finger on the tablet or phone and the signed PDF stays in their record, with a log of when and where it was signed. You need no other software and nothing to print.' },
    feature: {
      id: 'firma', slug: 'document-signing', name: 'Document signing',
      short: 'Consent forms and documents signed on the tablet, paper-free',
      title: 'Your clients sign in the same software',
      lead: 'Consent forms, data protection and authorisations signed on the tablet or phone and stored in each client’s record. No paper and no separate signing tool to pay for.',
      blocks: [
        { h: 'Your documents, ready to sign', p: 'Set up your templates once and the software fills them in for you.', items: ['Informed consent, data protection, authorisations for minors, treatment forms…', 'Filled in automatically with the client’s and the appointment’s details', 'Required boxes and questions: nothing gets signed half done', 'In the client’s language'] },
        { h: 'Signed with a finger, in the salon or from home', p: 'The client signs wherever suits them and you chase no one.', items: ['On the tablet or phone, with a finger', 'The professional signs too when the document requires it', 'Remotely: send a link by WhatsApp or email and they sign before coming', 'They get their PDF copy by email'] },
        { h: 'The right document for the right appointment', p: 'The software knows what must be signed for each service and tells you.', items: ['Each document linked to a service or a category', 'Once per client, every so often or at every appointment', 'A warning in the calendar when an appointment is missing a signature', 'If you want, payment can’t be taken until it is signed'] },
        { h: 'Stored in their record, with proof of signing', p: 'You find it in seconds the day you need it.', items: ['Signed PDF in the client’s record, always at hand', 'Evidence log: date, time, device and document fingerprint', 'No filing cabinets, no scanner and no lost paperwork', 'All in the same software as the calendar and the till'] },
      ],
      also: ['clientes', 'agenda', 'app'],
    },
    seo: ['Digital consent form signing for your salon', 'Your clients sign consent forms and documents on the tablet or phone in the same software. The signed PDF stays in their record, paper-free.', 'Digital signing of consent forms and documents'],
  },
};
