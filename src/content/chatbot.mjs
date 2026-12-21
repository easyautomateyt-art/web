// Cuarto destacado: creamos chatbots que cierran citas, conectados directamente a OneReserve.
// Es un trabajo a medida (no va en «incluido en tu precio»). Misma estructura en los tres idiomas.
export default {
  es: {
    hlTitle: 'Cuatro cosas que marcan la diferencia en tu salón',
    hl: {
      h: 'Un chatbot que cierra citas por ti',
      p: 'Creamos el chatbot de WhatsApp de tu negocio y lo conectamos directamente a OneReserve: contesta a tus clientas a cualquier hora, mira tu agenda real y deja la cita reservada.',
      items: ['Responde al momento, también de noche y en festivos', 'Ofrece solo las horas que de verdad están libres', 'La cita aparece sola en tu agenda'],
    },
    mock: { q: 'Hola, ¿tenéis hora el jueves para corte y color?', a: '¡Hola María! El jueves tengo a las 10:00 o a las 16:30 con Marta. ¿Cuál te va mejor?', r: 'A las 10 perfecto', done: 'Cita reservada en la agenda', when: 'Jueves 10:00 · Corte + color · Marta' },
    feature: {
      id: 'chatbot', slug: 'chatbot-de-citas', name: 'Chatbot de citas',
      short: 'Un asistente de WhatsApp que contesta y cierra citas, conectado a tu agenda',
      title: 'Un chatbot que cierra citas por ti',
      lead: 'Creamos el chatbot de tu negocio y lo conectamos directamente a OneReserve. Contesta a tus clientas por WhatsApp a cualquier hora, consulta tu agenda real y deja la cita reservada, sin que nadie del equipo suelte las tijeras.',
      blocks: [
        { h: 'Contesta cuando tú no puedes', p: 'Los mensajes llegan mientras trabajas, de noche y en festivos. El chatbot no deja a nadie esperando.', items: ['Responde al momento por WhatsApp, a cualquier hora', 'Informa de servicios, precios, horarios y dirección', 'Habla con el tono de tu salón y en el idioma de cada clienta', 'Si no sabe algo, te pasa la conversación'] },
        { h: 'Gestiona las citas con tu agenda de verdad', p: 'No apunta recados: reserva, cambia y cancela citas. Trabaja con los mismos datos que ves tú en OneReserve.', items: ['Consulta los huecos libres reales de tu equipo', 'Reserva la cita y aparece al momento en tu agenda', 'Cambia o cancela citas cuando la clienta avisa con antelación', 'Reconoce a la clienta y usa su ficha', 'Puede pedir la señal cuando el servicio la lleva'] },
        { h: 'Lo creamos nosotros, a tu medida', p: 'No es una plantilla: lo montamos contigo y lo afinamos hasta que habla como tú.', items: ['Con tus servicios, tus normas y tu forma de hablar', 'Tú decides qué hace solo y qué te consulta', 'Lo ajustamos contigo después de ponerlo en marcha', 'Queda registro de cada conversación'] },
      ],
      also: ['reserva', 'avisos', 'agenda'],
    },
    seo: ['Chatbot de citas por WhatsApp para tu salón', 'Creamos el chatbot de WhatsApp de tu peluquería o centro de estética, conectado a tu agenda: contesta a cualquier hora y gestiona tus citas.', 'Chatbot de citas por WhatsApp'],
  },
  ca: {
    hlTitle: 'Quatre coses que marquen la diferència al teu saló',
    hl: {
      h: 'Un xatbot que tanca cites per tu',
      p: 'Creem el xatbot de WhatsApp del teu negoci i el connectem directament a OneReserve: contesta les teves clientes a qualsevol hora, mira la teva agenda real i deixa la cita reservada.',
      items: ['Respon al moment, també de nit i en festius', 'Ofereix només les hores que de debò estan lliures', 'La cita apareix sola a la teva agenda'],
    },
    mock: { q: 'Hola, teniu hora dijous per a tall i color?', a: 'Hola María! Dijous tinc a les 10:00 o a les 16:30 amb la Marta. Quina et va millor?', r: 'A les 10 perfecte', done: 'Cita reservada a l’agenda', when: 'Dijous 10:00 · Tall + color · Marta' },
    feature: {
      id: 'chatbot', slug: 'xatbot-de-cites', name: 'Xatbot de cites',
      short: 'Un assistent de WhatsApp que contesta i tanca cites, connectat a la teva agenda',
      title: 'Un xatbot que tanca cites per tu',
      lead: 'Creem el xatbot del teu negoci i el connectem directament a OneReserve. Contesta les teves clientes per WhatsApp a qualsevol hora, consulta la teva agenda real i deixa la cita reservada, sense que ningú de l’equip deixi anar les tisores.',
      blocks: [
        { h: 'Contesta quan tu no pots', p: 'Els missatges arriben mentre treballes, de nit i en festius. El xatbot no deixa ningú esperant.', items: ['Respon al moment per WhatsApp, a qualsevol hora', 'Informa de serveis, preus, horaris i adreça', 'Parla amb el to del teu saló i en l’idioma de cada clienta', 'Si no sap alguna cosa, et passa la conversa'] },
        { h: 'Gestiona les cites amb la teva agenda de debò', p: 'No apunta encàrrecs: reserva, canvia i cancel·la cites. Treballa amb les mateixes dades que veus tu a OneReserve.', items: ['Consulta els forats lliures reals del teu equip', 'Reserva la cita i apareix al moment a la teva agenda', 'Canvia o cancel·la cites quan la clienta avisa amb antelació', 'Reconeix la clienta i fa servir la seva fitxa', 'Pot demanar la paga i senyal quan el servei la porta'] },
        { h: 'El creem nosaltres, a la teva mida', p: 'No és una plantilla: el muntem amb tu i l’afinem fins que parla com tu.', items: ['Amb els teus serveis, les teves normes i la teva manera de parlar', 'Tu decideixes què fa sol i què et consulta', 'L’ajustem amb tu després de posar-lo en marxa', 'Queda registre de cada conversa'] },
      ],
      also: ['reserva', 'avisos', 'agenda'],
    },
    seo: ['Xatbot de cites per WhatsApp per al teu saló', 'Creem el xatbot de WhatsApp de la teva perruqueria o centre d’estètica, connectat a l’agenda: contesta a qualsevol hora i gestiona les cites.', 'Xatbot de cites per WhatsApp'],
  },
  en: {
    hlTitle: 'Four things that make the difference in your salon',
    hl: {
      h: 'A chatbot that books appointments for you',
      p: 'We build your business’s WhatsApp chatbot and connect it directly to OneReserve: it answers your clients at any time, checks your real calendar and leaves the appointment booked.',
      items: ['Answers instantly, also at night and on holidays', 'Only offers times that are really free', 'The appointment lands in your calendar on its own'],
    },
    mock: { q: 'Hi, do you have a slot on Thursday for cut and colour?', a: 'Hi María! On Thursday I have 10:00 or 16:30 with Marta. Which suits you best?', r: '10 is perfect', done: 'Appointment booked in the calendar', when: 'Thursday 10:00 · Cut + colour · Marta' },
    feature: {
      id: 'chatbot', slug: 'booking-chatbot', name: 'Booking chatbot',
      short: 'A WhatsApp assistant that answers and books, connected to your calendar',
      title: 'A chatbot that books appointments for you',
      lead: 'We build your business’s chatbot and connect it directly to OneReserve. It answers your clients on WhatsApp at any time, checks your real calendar and leaves the appointment booked, without anyone on the team putting down the scissors.',
      blocks: [
        { h: 'It answers when you can’t', p: 'Messages arrive while you work, at night and on holidays. The chatbot leaves no one waiting.', items: ['Answers instantly on WhatsApp, at any time', 'Gives services, prices, opening hours and address', 'Speaks in your salon’s tone and in each client’s language', 'If it doesn’t know something, it hands the conversation to you'] },
        { h: 'Manages appointments with your real calendar', p: 'It doesn’t take messages: it books, changes and cancels appointments. It works with the same data you see in OneReserve.', items: ['Checks your team’s real free slots', 'Books the appointment and it appears in your calendar at once', 'Changes or cancels appointments when the client gives notice', 'Recognises the client and uses their record', 'Can ask for the deposit when the service requires one'] },
        { h: 'We build it for you, made to measure', p: 'It isn’t a template: we set it up with you and tune it until it sounds like you.', items: ['With your services, your rules and your way of speaking', 'You decide what it does alone and what it checks with you', 'We adjust it with you after it goes live', 'Every conversation is logged'] },
      ],
      also: ['reserva', 'avisos', 'agenda'],
    },
    seo: ['WhatsApp booking chatbot for your salon', 'We build the WhatsApp chatbot for your hair salon or beauty centre, connected to your calendar: it answers at any time and manages your appointments.', 'WhatsApp booking chatbot'],
  },
};
