let conversation = [
  { type: "sent", text: "Hola! Soy Evian. Vi tu clínica en Google Maps y me llamó la atención que tengáis un 5.0 con 14 reseñas. Se nota que cuidáis mucho a los pacientes. ¿Los pacientes nuevos os llegan más por boca a boca o por Google?", time: "1:50" },
  { type: "received", text: "Buenas tardes! De todo. Y de redes sociales también.", time: "2:13" },
  { type: "sent", text: "¿Dónde les pedís que agenden: WhatsApp o tenéis un enlace central?", time: "2:14" },
  { type: "received", text: "Por WhatsApp.", time: "2:15" },
  { type: "sent", text: "Cuando atiendes a un paciente, alguien puede cansarse de esperar y elegir a la competencia. Un enlace de reserva directa permite agendar 24/7.", time: "2:16" },
  { type: "received", text: "No, yo hago mi propia agenda.", time: "2:17" },
  { type: "sent", text: "Te entiendo. Puedes seguir controlándola, pero sin perder al paciente que escribe mientras estás ocupada.", time: "2:18" },
  { type: "sent", text: "¿Tenéis más capacidad para nuevos clientes?", time: "2:18" },
  { type: "received", text: "Estoy haciendo publicidad para una nueva ciudad, necesito clientes.", time: "2:20" },
  { type: "sent", text: "¿La publicidad te está dando clientes con la calidad que buscas?", time: "2:20" },
  { type: "received", text: "No mucho, pero pago mucho. Entre 160 € y 225 € por semana.", time: "2:22" },
  { type: "received", text: "En cuatro días solo recibimos 10 leads y muchos no contestan.", time: "2:24" },
  { type: "sent", text: "Eso pasa en muchos negocios. Una pequeña reunión nos permitiría revisar el proceso y darte un plan de 90 días.", time: "2:27" },
  { type: "received", text: "¿Podemos hacerlo el miércoles a las 17:00?", time: "2:32" },
  { type: "sent", text: "Perfecto. Queda agendado. Te enviaré el enlace de Meet y te recordaré.", time: "2:33" }
];

const englishConversation = [
  { type: "sent", text: "Hi! I'm Evian. I saw your clinic on Google Maps and noticed your 5.0 rating with 14 reviews. It is clear you take great care of patients. Do new patients usually come through word of mouth or Google?", time: "1:50" },
  { type: "received", text: "Good afternoon! A mix of everything. We also get people from social media.", time: "2:13" },
  { type: "sent", text: "Where do you ask people to book: WhatsApp or do you have a central link?", time: "2:14" },
  { type: "received", text: "WhatsApp.", time: "2:15" },
  { type: "sent", text: "When you are with a patient, someone may get tired of waiting and choose a competitor. A direct booking link lets people schedule 24/7.", time: "2:16" },
  { type: "received", text: "No, I manage my own calendar.", time: "2:17" },
  { type: "sent", text: "I understand. You can keep full control of your calendar without losing a patient who writes while you're busy.", time: "2:18" },
  { type: "sent", text: "Do you have more capacity for new clients?", time: "2:18" },
  { type: "received", text: "I'm running ads for a new area. I need clients.", time: "2:20" },
  { type: "sent", text: "Is the advertising bringing you clients with the quality you are looking for?", time: "2:20" },
  { type: "received", text: "Not much, but I pay a lot. Between €160 and €225 per week.", time: "2:22" },
  { type: "received", text: "In four days we received only 10 leads and many of them do not respond.", time: "2:24" },
  { type: "sent", text: "That happens in many businesses. A short meeting would let us review the process and give you a 90-day plan.", time: "2:27" },
  { type: "received", text: "Could we do it Wednesday at 5:00 PM?", time: "2:32" },
  { type: "sent", text: "Perfect. It is booked. I will send you the Meet link and send you a reminder.", time: "2:33" }
];

const stage = document.querySelector("#chatStage");
const startButton = document.querySelector('[data-step="0"]');
const nextButton = document.querySelector("[data-next]");
let current = 0;

function addBubble(message) {
  const bubble = document.createElement("div");
  bubble.className = `bubble ${message.type}`;
  bubble.innerHTML = `${message.text}<span class="bubble-meta">${message.time}${message.type === "sent" ? " ✓✓" : ""}</span>`;
  stage.appendChild(bubble);
  stage.scrollTop = stage.scrollHeight;
}

function playNext() {
  if (current >= conversation.length) {
    nextButton.disabled = true;
    nextButton.textContent = currentLanguage === "en" ? "Conversation complete" : "Conversación completa";
    return;
  }
  addBubble(conversation[current]);
  current += 1;
  if (current === conversation.length) {
    nextButton.textContent = currentLanguage === "en" ? "Completed" : "Finalizado";
  }
}

startButton.addEventListener("click", () => {
  stage.querySelectorAll(".bubble").forEach((bubble) => bubble.remove());
  current = 0;
  startButton.textContent = currentLanguage === "en" ? "Restart" : "Reiniciar";
  nextButton.disabled = false;
  nextButton.textContent = currentLanguage === "en" ? "Next message" : "Siguiente mensaje";
  playNext();
});

nextButton.addEventListener("click", playNext);

const translations = {
  es: {
    navProfile: "Perfil",
    navVideos: "Vídeos",
    navSetting: "Setting",
    navContact: "Contactar",
    available: "Disponible para proyectos",
    heroTitle: "Convierto atención<br />en <span>oportunidades.</span>",
    heroIntro: "Soy <strong>Evian</strong>, Appointment Setter y SDR. También edito vídeos comerciales que ayudan a captar la atención y comunicar una propuesta con claridad.",
    heroCase: "Ver caso real",
    heroVideos: "Ver edición de vídeo",
    statsAreas: "Áreas<br />complementarias",
    statsFocus: "Visión de<br />captación",
    locationText: "La Habana, Cuba",
    ageText: "años",
    service1: "Prospección, cualificación y reservas directas.",
    service2: "Mensajes estratégicos, objeciones y seguimiento.",
    service3Title: "Editor de vídeo",
    service3: "Contenido claro, dinámico y enfocado a conversión.",
    aboutTitle: "Soy Evian Fernández Cabrera.",
    aboutDescription: "Tengo 18 años y vivo en La Habana, Cuba. Detrás de <strong>Lead It To Me</strong> hay una idea simple: ayudar a los negocios a convertir conversaciones en oportunidades reales. Hoy trabajo como appointment setter y SDR en Jayson Studios, una agencia de marketing digital que ayuda a clínicas estéticas a captar más clientes con Meta y publicidad. Mi trabajo consiste en prospectar, filtrar a los interesados y agendar reuniones calificadas para que el equipo hable solo con personas con interés real.",
    aboutDescription2: "Además del setting, edito vídeos con <strong>CapCut Pro</strong>: Reels, TikToks, videos de YouTube y piezas largas, siempre adaptados al gusto del cliente. Tengo experiencia en prospección B2B y B2C, redes sociales y Excel. Mi inglés es de nivel intermedio.",
    aboutDescription3: "Empecé vendiendo y promocionando electrodomésticos durante un año y, después, gestioné las redes de Luna Diagnostic Imaging. Me define el hambre: trabajo con intensidad, disciplina y compromiso, hasta terminar lo que empiezo. Porque el que tiene hambre termina comiendo.",
    englishSkill: "Inglés — Intermedio",
    capcutText: "Edición premium para redes sociales y YouTube",
    contactTitle: "¿Necesitas llenar tu agenda<br /><span>con conversaciones reales?</span>",
    contactUs: "WhatsApp +1 (702) 964-1509",
    floatingContact: "Contáctame",
    clientName: "Cliente",
    onlineStatus: "conectado",
    chatStart: "Iniciar conversación",
    chatNext: "Siguiente mensaje",
    videosEyebrow: "02 — Edición de vídeo",
    videosTitle: "Selección de trabajos",
    videosNote: "Edición y narrativa visual",
    settingEyebrow: "03 — Caso de setting real",
    settingTitle: "De un lead frío<br />a una reunión agendada.",
    settingDescription: "Conversación real adaptada para mostrar el proceso: diagnóstico inicial, identificación del problema, manejo de objeciones y cierre de agenda.",
    video1Title: "Contenido corporativo",
    video1Desc: "Vídeo de presentación empresarial con ritmo dinámico, estructura visual cuidada y enfoque en transmitir confianza, profesionalidad y reconocimiento de marca.",
    video2Title: "Appointment Setting",
    video2Desc: "Demostración de prospección y conversación comercial, diseñada para captar atención, calificar necesidades y llevar al prospecto hacia una reunión cualificada.",
    video3Title: "Vídeo premium — Clínica Anna Lasuta Frolova",
    video3Desc: "Vídeo premium diseñado para elevar la imagen de la Clínica Anna Lasuta Frolova: edición cuidada, composición elegante y narrativa visual enfocada en transmitir confianza, cercanía y profesionalismo médico.",
    video4Title: "Contenido creativo",
    video4Desc: "Edición con narrativa emocional y ritmo visual: selección de planos, cortes precisos y sincronización pensados para retener al espectador y reforzar el mensaje.",
    hungerText: "Tengo 18 años y hambre de sobra. No empecé con contactos ni con recursos, empecé con ganas. Cada mensaje que envío, cada vídeo que edito y cada «no» que recibo me acercan a lo que quiero construir. No espero la oportunidad perfecta: la busco, la provoco y la trabajo hasta que se convierte en resultado."
  },
  en: {
    navProfile: "Profile",
    navVideos: "Videos",
    navSetting: "Setting",
    navContact: "Contact",
    available: "Available for projects",
    heroTitle: "I turn attention<br />into <span>opportunities.</span>",
    heroIntro: "I'm <strong>Evian</strong>, an Appointment Setter and SDR. I also edit commercial videos that capture attention and communicate a clear offer.",
    heroCase: "View real case",
    heroVideos: "View video editing",
    statsAreas: "Complementary<br />areas",
    statsFocus: "Lead<br />generation",
    locationText: "Havana, Cuba",
    ageText: "years",
    service1: "Prospecting, qualification and direct bookings.",
    service2: "Strategic messages, objections and follow-up.",
    service3Title: "Video editor",
    service3: "Clear, dynamic content focused on conversion.",
    aboutTitle: "I'm Evian Fernández Cabrera.",
    aboutDescription: "I'm 18 years old and live in Havana, Cuba. Behind <strong>Lead It To Me</strong> is a simple idea: help businesses turn conversations into real opportunities. I currently work as an appointment setter and SDR at Jayson Studios, a digital marketing agency helping aesthetic clinics attract more clients through Meta and paid advertising. I prospect, qualify interested leads and schedule meetings so the team speaks only with people who have genuine interest.",
    aboutDescription2: "Alongside setting, I edit videos with <strong>CapCut Pro</strong>: Reels, TikToks, YouTube videos and long-form pieces, tailored to every client. I have experience with B2B and B2C prospecting, social media and Excel. My English level is intermediate.",
    aboutDescription3: "I started selling and promoting appliances for a year, and later managed Luna Diagnostic Imaging's social media. Hunger defines me: I work with intensity, discipline and commitment until I finish what I start. Because those who are hungry eventually eat.",
    englishSkill: "English — Intermediate",
    capcutText: "Premium editing for social media and YouTube",
    contactTitle: "Need to fill your calendar<br /><span>with real conversations?</span>",
    contactUs: "WhatsApp +1 (702) 964-1509",
    floatingContact: "Contact me",
    clientName: "Client",
    onlineStatus: "online",
    chatStart: "Start conversation",
    chatNext: "Next message",
    videosEyebrow: "02 — Video editing",
    videosTitle: "Selected work",
    videosNote: "Editing and visual storytelling",
    settingEyebrow: "03 — Real setting case",
    settingTitle: "From a cold lead<br />to a scheduled meeting.",
    settingDescription: "Adapted real conversation showing the process: initial diagnosis, problem identification, objection handling and booking.",
    video1Title: "Corporate content",
    video1Desc: "A business presentation video with dynamic pacing, carefully structured visuals and a clear focus on trust, professionalism and brand recognition.",
    video2Title: "Appointment setting",
    video2Desc: "A prospecting and sales conversation demo created to capture attention, qualify needs and move the prospect toward a high-quality meeting.",
    video3Title: "Premium video — Anna Lasuta Frolova Clinic",
    video3Desc: "A premium video designed to elevate the image of Anna Lasuta Frolova Clinic: refined editing, elegant composition and visual storytelling focused on trust, approachability and medical professionalism.",
    video4Title: "Creative content",
    video4Desc: "Emotion-led editing with visual rhythm, precise cuts and intentional synchronization designed to hold attention and reinforce the core message.",
    hungerText: "I'm 18 and full of hunger. I did not start with connections or resources; I started with desire. Every message I send, every video I edit and every “no” I receive brings me closer to what I want to build. I do not wait for the perfect opportunity: I find it, create it and work it until it becomes a result."
  }
};

const languageToggle = document.querySelector(".language-toggle");
let currentLanguage = "es";

function applyLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;
  conversation = language === "en" ? englishConversation : [
    { type: "sent", text: "Hola! Soy Evian. Vi tu clínica en Google Maps y me llamó la atención que tengáis un 5.0 con 14 reseñas. Se nota que cuidáis mucho a los pacientes. ¿Los pacientes nuevos os llegan más por boca a boca o por Google?", time: "1:50" },
    { type: "received", text: "Buenas tardes! De todo. Y de redes sociales también.", time: "2:13" },
    { type: "sent", text: "¿Dónde les pedís que agenden: WhatsApp o tenéis un enlace central?", time: "2:14" },
    { type: "received", text: "Por WhatsApp.", time: "2:15" },
    { type: "sent", text: "Cuando atiendes a un paciente, alguien puede cansarse de esperar y elegir a la competencia. Un enlace de reserva directa permite agendar 24/7.", time: "2:16" },
    { type: "received", text: "No, yo hago mi propia agenda.", time: "2:17" },
    { type: "sent", text: "Te entiendo. Puedes seguir controlándola, pero sin perder al paciente que escribe mientras estás ocupada.", time: "2:18" },
    { type: "sent", text: "¿Tenéis más capacidad para nuevos clientes?", time: "2:18" },
    { type: "received", text: "Estoy haciendo publicidad para una nueva ciudad, necesito clientes.", time: "2:20" },
    { type: "sent", text: "¿La publicidad te está dando clientes con la calidad que buscas?", time: "2:20" },
    { type: "received", text: "No mucho, pero pago mucho. Entre 160 € y 225 € por semana.", time: "2:22" },
    { type: "received", text: "En cuatro días solo recibimos 10 leads y muchos no contestan.", time: "2:24" },
    { type: "sent", text: "Eso pasa en muchos negocios. Una pequeña reunión nos permitiría revisar el proceso y darte un plan de 90 días.", time: "2:27" },
    { type: "received", text: "¿Podemos hacerlo el miércoles a las 17:00?", time: "2:32" },
    { type: "sent", text: "Perfecto. Queda agendado. Te enviaré el enlace de Meet y te recordaré.", time: "2:33" }
  ];
  stage.querySelectorAll(".bubble").forEach((bubble) => bubble.remove());
  current = 0;
  startButton.textContent = translations[language].chatStart;
  nextButton.textContent = translations[language].chatNext;
  nextButton.disabled = true;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (translations[language][key]) element.innerHTML = translations[language][key];
  });
  document.querySelectorAll("[data-lang]").forEach((element) => {
    element.classList.toggle("active", element.dataset.lang === language);
  });
  languageToggle.setAttribute("aria-label", language === "es" ? "Switch to English" : "Cambiar a español");
  localStorage.setItem("portfolio-language", language);
}

languageToggle.addEventListener("click", () => {
  applyLanguage(currentLanguage === "es" ? "en" : "es");
});

const savedLanguage = localStorage.getItem("portfolio-language");
applyLanguage(savedLanguage === "en" ? "en" : "es");
