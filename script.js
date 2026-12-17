const spanishConversation = [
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

let conversation = spanishConversation;
const stage = document.querySelector("#chatStage");
const startButton = document.querySelector('[data-step="0"]');
const nextButton = document.querySelector("[data-next]");
let current = 0;
let currentLanguage = "es";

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

if (startButton && nextButton) {
  startButton.addEventListener("click", () => {
    stage.querySelectorAll(".bubble").forEach((bubble) => bubble.remove());
    current = 0;
    startButton.textContent = currentLanguage === "en" ? "Restart" : "Reiniciar";
    nextButton.disabled = false;
    nextButton.textContent = currentLanguage === "en" ? "Next message" : "Siguiente mensaje";
    playNext();
  });

  nextButton.addEventListener("click", playNext);
}

const translations = {
  es: {
    navVideos: "Portafolio",
    navPricing: "Tarifas",
    navPacks: "Packs",
    navCalc: "Calculadora",
    navFaq: "FAQ",
    navContact: "WhatsApp ↗",
    available: "Disponible · España, México & Latam",
    heroTitle: "Edito videos que <span>retienen y venden</span> + gestiono tus redes para traerte clientes.",
    heroIntro: "Soy <strong>Evian</strong>, Appointment Setter en <strong>Jayson Studios</strong>. No hago videos “bonitos” por hacerlos ni publico por publicar. Cada pieza está diseñada para retener atención, generar mensajes a WhatsApp y cerrar citas.",
    badgeVolume: "⚡ Producción flexible",
    badgeSpeed: "⏱️ Entrega mismo día / máx. 24h",
    badgeRemote: "🌎 100% Remoto",
    badgeSales: "🎯 Enfoque en ventas",
    heroWhatsapp: "Hablar por WhatsApp",
    heroPortfolio: "Ver portafolio",
    statsDelivery: "Entrega mismo día<br />o máximo 24h",
    statsSoftware: "Edición vertical<br />de alta retención",
    statsSetter: "Mentalidad<br />Appointment Setter",
    locationText: "La Habana, Cuba",
    ageText: "años · Alto rendimiento",
    videosEyebrow: "01 — Portafolio Vertical 9:16 + Timeline",
    videosTitle: "Reels por nicho,<br /><span>editados en CapCut Pro.</span>",
    videosNote: "Haz clic en cualquier reel para reproducirlo en pantalla completa",
    timelineSub: "Estructura optimizada para frenar el scroll y convertir en WhatsApp",
    track1: "V1 · Hook & Cortes",
    clipHook: "Hook 0–3s",
    clipPain: "Dolor / Problema",
    clipValue: "Prueba / Ritmo",
    clipCta: "CTA WhatsApp",
    track2: "T1 · Subtítulos",
    clipSubs: "Subtítulos dinámicos + palabras clave resaltadas",
    track3: "A1 · SFX & Color",
    clipColor: "Corrección de color + B-Roll",
    cat1Title: "Clínicas Dentales y Estéticas",
    cat1Desc: "Retención basada en autoridad médica y confianza visual: gancho inicial directo al tratamiento, transiciones limpias y cierre enfocado en agendar valoración por WhatsApp.",
    badgeNew: "NUEVO REEL",
    video5Title: "Clínica Dental CDMX — Captación",
    video5Desc: "Reel vertical para clínica dental en Ciudad de México: ritmo ágil, subtítulos dinámicos y enfoque en generar confianza y citas por WhatsApp.",
    video3Title: "Clínica Anna Lasuta Frolova",
    video3Desc: "Vídeo premium para elevar la imagen de la Clínica Anna Lasuta Frolova: edición cuidada, composición elegante y narrativa enfocada en confianza médica.",
    cat2Title: "Coaches & Infoproductores",
    cat2Desc: "Ritmo rápido con subtítulos de alto contraste y énfasis en objeciones para filtrar prospectos cualificados antes de la llamada.",
    video2Tag: "Appointment Setter · Mi Camino",
    video2Title: "Appointment Setter · Mi Camino",
    video2Desc: "Mi camino como Appointment Setter: disciplina, ventas y resultados. De cero a agendar citas de alto valor con estrategia, constancia y foco en conversión.",
    cat3Title: "Barberías",
    cat3Desc: "Cortes sincronizados al beat, diseño sonoro (SFX) y estética urbana dinámica que retiene hasta el resultado final del corte.",
    video4Tag: "Luna Diagnostic · Cardiovascular",
    video4Title: "Luna Diagnostic · Cardiovascular",
    video4Desc: "Campaña cardiovascular para Luna Diagnostic: hook emocional sobre el corazón y la urgencia de cuidarlo a tiempo. Edición enfocada en retención, subtítulos dinámicos y ritmo ágil para que el mensaje médico llegue hasta el final.",
    cat4Title: "Negocios Locales",
    cat4Desc: "Presentación clara de instalaciones, propuesta de valor y llamada a la acción directa para atraer clientes de tu ciudad.",
    video1Tag: "Luna Diagnostic · Salud Preventiva",
    video1Title: "Luna Diagnostic · Salud Preventiva",
    video1Desc: "Campaña para Luna Diagnostic: metáfora visual de un edificio colapsando para representar lo que le pasa a tu cuerpo cuando no te cuidas. Edición de alto impacto con ritmo, gancho visual y mensaje claro para concientizar sobre salud preventiva.",
    editedCapcut: "Editado en CapCut Pro",
    proofEyebrow: "02 — Prueba Social Verificada",
    proofTitle: "Clientes y creadores que<br /><span>han confiado en mi trabajo.</span>",
    proofNote: "Resultados reales en Setting, Redes y Edición",
    proofMet1: "Entrega en mismo día",
    proofMet2: "Atención de leads",
    proofMet3: "Adaptación al estilo del cliente",
    proofCard1Title: "Reunión agendada desde lead en frío",
    proofCard1Desc: "Prospección, manejo de objeción de agenda y cierre de llamada confirmada en Google Meet para clínica estética.",
    proofCard2Quote: "“Evian forma parte del equipo de Appointment Setting & SDR en Jayson Studios, prospectando y calificando leads para clínicas estéticas con disciplina y foco en agenda.”",
    proofCard3Desc: "Experiencia previa gestionando las redes de <strong>Luna Diagnostic Imaging</strong> y trabajando con marcas como Clínica Anna Lasuta Frolova.",
    proofUpcomingTitle: "📸 Próximamente: capturas reales de clientes",
    proofUpcomingSub: "Espacio reservado para nuevas capturas de feedback y resultados semanales de edición.",
    pricingEyebrow: "03 — Servicios y Precios Semanales",
    pricingTitle: "Planes semanales claros<br /><span>para escalar sin ataduras.</span>",
    pricingNote: "Edición exclusivamente en CapCut Pro",
    blockAStar: "PLAN ESTRELLA",
    blockATier: "Bloque A · Edición de Video (CapCut Pro)",
    blockASub: "Video individual (muestra): <strong>$15 USD</strong> · Plan Semanal incluye TODOS los videos que necesites para tu semana (Reels / TikTok / Shorts).",
    blockAF1: "Hook visual/sonoro, subtítulos dinámicos, animaciones, SFX y color",
    blockAF2: "Edición profesional 100% en CapCut Pro",
    blockAF3: "Entrega el mismo día (máximo 1 día si es muy exigente)",
    blockAF4: "Nota: si el volumen es excesivo o la edición muy compleja, se ajusta la tarifa",
    planCta: "Elegir Bloque A ↗",
    blockBTier: "Bloque B · Community Manager Integral",
    blockBSub: "Gestión completa de todas tus redes sociales enfocada a captación.",
    blockBF1: "Publicar videos y posts en todas tus redes",
    blockBF2: "Diseño de piezas en Canva + copys persuasivos",
    blockBF3: "Respuesta a mensajes/comentarios, atención de llamadas y leads",
    blockBF4: "Creación de contenido si me lo indican",
    planCtaB: "Elegir Bloque B ↗",
    blockCTier: "Bloque C · Plan Completo Semanal",
    blockCSub: "Video + Community Manager juntos con ahorro semanal directo.",
    blockCF1: "Todo lo incluido en el Bloque A (Edición CapCut Pro)",
    blockCF2: "Todo lo incluido en el Bloque B (Community Manager + Leads)",
    blockCF3: "Delega edición, publicación y atención de prospectos en un solo lugar",
    blockCF4: "Ahorro directo frente a contratar ambos por separado",
    planCtaC: "Elegir Bloque C ↗",
    trialTitle: "🎬 Prueba inicial",
    trialText: "1 video muestra con material del cliente (según calificación).",
    paymentTitle: "💳 Métodos de pago",
    paymentText: "PayPal o USDT (Binance TRC20/BEP20).",
    packsEyebrow: "04 — Packs por Volumen",
    packsTitle: "Compra por volumen,<br /><span>baja el costo por video.</span>",
    packsNote: "Acumulables dentro del mismo mes",
    packUnit1: "video",
    packUnit: "videos",
    pack1Note: "Ideal para validar estilo y ritmo",
    packCta: "Solicitar Pack 01 ↗",
    packCta2: "Solicitar Pack 02 ↗",
    packCta3: "Solicitar Pack 03 ↗",
    packCta4: "Solicitar Pack 04 ↗",
    packsFootnote: "📌 Los packs son acumulables dentro del mismo mes. Si necesitas más de 20 videos, escríbeme para un plan personalizado.",
    calcEyebrow: "05 — Calculadora Interactiva",
    calcTitle: "Calcula tu presupuesto<br /><span>en segundos.</span>",
    calcDesc: "Selecciona cuántos videos necesitas por semana y descubre automáticamente la tarifa estimada o el pack más conveniente.",
    calcLabel: "Videos que necesitas por semana:",
    calcCta: "Contratar este cálculo ↗",
    processEyebrow: "06 — Proceso de Trabajo",
    processTitle: "Sin reuniones eternas.<br /><span>Así trabajamos en 3 pasos.</span>",
    step1Title: "Brief y material",
    step1Desc: "Me cuentas qué vendes y a quién quieres atraer. Me envías tus clips crudos, referencias o guion por WhatsApp/Drive, o si prefieres yo te ayudo a armarlo. Sin reuniones eternas ni complicaciones.",
    step2Title: "Edición estratégica (Mismo día / máx. 24h)",
    step2Desc: "Transformo tu material en piezas verticales con CapCut Pro: gancho en los primeros segundos, subtítulos dinámicos, ritmo ágil y corrección de color. Si contratas Community Manager, diseño también tus posts en Canva y redacto los textos.",
    step3Title: "Entrega y optimización",
    step3Desc: "Recibes tus piezas listas para publicar el mismo día (o máximo en 1 día si es muy exigente). Si gestiono tus redes, yo mismo publico, respondo mensajes y doy seguimiento a los interesados para que no se te escape ningún cliente.",
    aboutEyebrow: "07 — Perfil & Trayectoria",
    aboutTitle: "Soy Evian Fernández Cabrera.",
    englishSkill: "Inglés — Intermedio",
    aboutDescription: "Tengo 18 años y vivo en La Habana, Cuba 🇨🇺. Detrás de <strong>Lead It To Me</strong> hay una idea simple: ayudar a los negocios a convertir conversaciones en oportunidades reales. Hoy trabajo como appointment setter y SDR en <strong>Jayson Studios</strong>, una agencia de marketing digital que ayuda a clínicas estéticas a captar más clientes con Meta y publicidad. Mi trabajo consiste en prospectar, filtrar a los interesados y agendar reuniones calificadas para que el equipo hable solo con personas con interés real.",
    aboutDescription2: "Además del setting, edito vídeos exclusivamente con <strong>CapCut Pro</strong>: Reels, TikToks, Shorts y piezas dinámicas orientadas a retención y ventas. También gestiono redes sociales con diseño en Canva y copywriting persuasivo.",
    aboutDescription3: "Empecé vendiendo y promocionando electrodomésticos durante un año y, después, gestioné las redes de <strong>Luna Diagnostic Imaging</strong>. Me define la disciplina (entreno boxeo y calistenia) y el hambre de cumplir cada entrega sin excusas.",
    settingEyebrow: "08 — Caso de setting real",
    settingTitle: "De un lead frío<br /><span>a una reunión agendada.</span>",
    settingDescription: "Conversación real adaptada para mostrar por qué entiendo lo que necesita un negocio: diagnóstico inicial, identificación del problema, manejo de objeciones y cierre de agenda.",
    fact1: "etapas clave",
    fact2: "reunión cerrada",
    fact3: "días de estrategia",
    clientName: "Cliente",
    onlineStatus: "conectado",
    chatStart: "Iniciar conversación",
    chatNext: "Siguiente mensaje",
    faqEyebrow: "09 — Preguntas Frecuentes",
    faqTitle: "Respuestas rápidas<br /><span>antes de empezar.</span>",
    faq1Q: "¿Cuánto tardas en entregar?",
    faq1A: "Mismo día o máximo 24h para formato corto.",
    faq2Q: "¿Puedo pedir cambios?",
    faq2A: "Sí, incluyo revisiones hasta que quede como lo imaginaste.",
    faq3Q: "¿Cómo pago?",
    faq3A: "PayPal o USDT (Binance TRC20/BEP20).",
    faq4Q: "¿Trabajas con clientes fuera de Cuba?",
    faq4A: "Sí, 100% remoto para España, México y Latam.",
    hungerText: "Tengo 18 años y hambre de sobra. No empecé con contactos ni con recursos, empecé con ganas. Cada mensaje que envío, cada vídeo que edito y cada «no» que recibo me acercan a lo que quiero construir. No espero la oportunidad perfecta: la busco, la provoco y la trabajo hasta que se convierte en resultado.",
    hungerStrong: "El que tiene hambre termina comiendo.",
    contactEyebrow: "10 — El siguiente paso",
    contactTitle: "¿Listo para convertir visitas<br /><span>en mensajes y citas reales?</span>",
    contactSub: "Escríbeme directo por WhatsApp. Cuéntame sobre tu negocio y definimos tu plan semanal, pack o prueba inicial hoy mismo.",
    contactUs: "WhatsApp +1 (702) 964-1509",
    floatingContact: "WhatsApp",
    footerLocation: "La Habana, Cuba",
    backToTop: "Volver arriba ↑"
  },
  en: {
    navVideos: "Portfolio",
    navPricing: "Pricing",
    navPacks: "Packs",
    navCalc: "Calculator",
    navFaq: "FAQ",
    navContact: "WhatsApp ↗",
    available: "Available · Spain, Mexico & Latam",
    heroTitle: "I edit videos that <span>retain &amp; sell</span> + manage your socials to bring you clients.",
    heroIntro: "I'm <strong>Evian</strong>, Appointment Setter at <strong>Jayson Studios</strong>. I don't edit just to look pretty or post for the sake of posting. Every piece is engineered to hold attention, spark WhatsApp messages, and close appointments.",
    badgeVolume: "⚡ Flexible output",
    badgeSpeed: "⏱️ Same-day / max 24h delivery",
    badgeRemote: "🌎 100% Remote",
    badgeSales: "🎯 Sales-focused",
    heroWhatsapp: "Chat on WhatsApp",
    heroPortfolio: "View portfolio",
    statsDelivery: "Same-day delivery<br />or max 24h",
    statsSoftware: "High-retention<br />vertical editing",
    statsSetter: "Appointment Setter<br />mindset",
    locationText: "Havana, Cuba",
    ageText: "years old · High performance",
    videosEyebrow: "01 — 9:16 Vertical Portfolio + Timeline",
    videosTitle: "Reels by niche,<br /><span>edited in CapCut Pro.</span>",
    videosNote: "Click any reel to watch in full screen",
    timelineSub: "Structured to stop the scroll and convert on WhatsApp",
    track1: "V1 · Hook & Cuts",
    clipHook: "Hook 0–3s",
    clipPain: "Pain / Problem",
    clipValue: "Proof / Pacing",
    clipCta: "WhatsApp CTA",
    track2: "T1 · Captions",
    clipSubs: "Dynamic captions + highlighted keywords",
    track3: "A1 · SFX & Color",
    clipColor: "Color grading + B-Roll",
    cat1Title: "Dental & Aesthetic Clinics",
    cat1Desc: "Retention built on medical authority and visual trust: direct hook into the treatment, clean transitions, and a clear CTA to book on WhatsApp.",
    badgeNew: "NEW REEL",
    video5Title: "CDMX Dental Clinic — Lead Gen",
    video5Desc: "Vertical reel crafted for a dental clinic in Mexico City: fast pacing, dynamic captions, and focused on trust and WhatsApp bookings.",
    video3Title: "Anna Lasuta Frolova Clinic",
    video3Desc: "Premium video designed to elevate the image of Anna Lasuta Frolova Clinic: refined editing, elegant framing, and medical trust.",
    cat2Title: "Coaches & Info-products",
    cat2Desc: "Fast pacing with high-contrast captions and objection handling to qualify prospects before they book a call.",
    video2Tag: "Appointment Setter · My Journey",
    video2Title: "Appointment Setter · My Journey",
    video2Desc: "My journey as an Appointment Setter: discipline, sales, and results. Going from zero to booking high-value calls with strategy, consistency, and conversion focus.",
    cat3Title: "Barbershops",
    cat3Desc: "Beat-synced cuts, crisp SFX sound design, and dynamic urban pacing that holds viewers until the final reveal.",
    video4Tag: "Luna Diagnostic · Cardiovascular",
    video4Title: "Luna Diagnostic · Cardiovascular",
    video4Desc: "Cardiovascular campaign for Luna Diagnostic: emotional hook about heart health and the urgency of caring for it in time. Edited for retention with dynamic captions and fast pacing.",
    cat4Title: "Local Businesses",
    cat4Desc: "Clear showcase of facilities, value proposition, and direct call-to-action to bring in local clients.",
    video1Tag: "Luna Diagnostic · Preventive Health",
    video1Title: "Luna Diagnostic · Preventive Health",
    video1Desc: "Campaign for Luna Diagnostic: visual metaphor of a collapsing building showing what happens to your body when neglected. High-impact editing with strong hook, pacing, and clear preventive health messaging.",
    editedCapcut: "Edited in CapCut Pro",
    proofEyebrow: "02 — Verified Social Proof",
    proofTitle: "Clients and creators who<br /><span>have trusted my work.</span>",
    proofNote: "Real results across Setting, Social Media & Editing",
    proofMet1: "Same-day delivery",
    proofMet2: "Lead handling",
    proofMet3: "Adapted to client style",
    proofCard1Title: "Meeting booked from a cold lead",
    proofCard1Desc: "Prospecting, calendar objection handling, and confirmed Google Meet call for an aesthetic clinic.",
    proofCard2Quote: "“Evian is part of the Appointment Setting & SDR team at Jayson Studios, prospecting and qualifying leads for aesthetic clinics with discipline and focus.”",
    proofCard3Desc: "Prior experience managing social media for <strong>Luna Diagnostic Imaging</strong> and working with brands like Anna Lasuta Frolova Clinic.",
    proofUpcomingTitle: "📸 Coming soon: real client screenshots",
    proofUpcomingSub: "Space reserved for upcoming client feedback screenshots and weekly editing results.",
    pricingEyebrow: "03 — Weekly Services & Pricing",
    pricingTitle: "Clear weekly plans<br /><span>to scale with zero lock-in.</span>",
    pricingNote: "Edited exclusively in CapCut Pro",
    blockAStar: "STAR PLAN",
    blockATier: "Block A · Video Editing (CapCut Pro)",
    blockASub: "Single sample video: <strong>$15 USD</strong> · Weekly Plan includes ALL the videos you need for your week (Reels / TikTok / Shorts).",
    blockAF1: "Visual/audio hook, dynamic captions, animations, SFX & color",
    blockAF2: "Professional editing 100% in CapCut Pro",
    blockAF3: "Same-day delivery (max 1 day if very demanding)",
    blockAF4: "Note: if volume is excessive or editing is very complex, the rate is adjusted",
    planCta: "Choose Block A ↗",
    blockBTier: "Block B · Full Community Manager",
    blockBSub: "Complete management of all your social channels focused on lead generation.",
    blockBF1: "Publish videos and posts across all your channels",
    blockBF2: "Canva post design + persuasive copywriting",
    blockBF3: "Reply to DMs/comments, handle calls and leads",
    blockBF4: "Content creation if requested",
    planCtaB: "Choose Block B ↗",
    blockCTier: "Block C · Complete Weekly Plan",
    blockCSub: "Video + Community Manager together with direct weekly savings.",
    blockCF1: "Everything included in Block A (CapCut Pro Editing)",
    blockCF2: "Everything included in Block B (Community Manager + Leads)",
    blockCF3: "Delegate editing, posting, and lead follow-up in one place",
    blockCF4: "Direct savings compared to hiring both separately",
    planCtaC: "Choose Block C ↗",
    trialTitle: "🎬 Initial trial",
    trialText: "1 sample video using client footage (subject to qualification).",
    paymentTitle: "💳 Payment methods",
    paymentText: "PayPal or USDT (Binance TRC20/BEP20).",
    packsEyebrow: "04 — Volume Packs",
    packsTitle: "Buy by volume,<br /><span>lower your cost per video.</span>",
    packsNote: "Stackable within the same month",
    packUnit1: "video",
    packUnit: "videos",
    pack1Note: "Ideal for testing style and pacing",
    packCta: "Request Pack 01 ↗",
    packCta2: "Request Pack 02 ↗",
    packCta3: "Request Pack 03 ↗",
    packCta4: "Request Pack 04 ↗",
    packsFootnote: "📌 Packs are stackable within the same month. If you need more than 20 videos, message me for a custom plan.",
    calcEyebrow: "05 — Interactive Calculator",
    calcTitle: "Estimate your budget<br /><span>in seconds.</span>",
    calcDesc: "Select how many videos you need per week to automatically see your estimated rate or best pack.",
    calcLabel: "Videos you need per week:",
    calcCta: "Book this estimate ↗",
    processEyebrow: "06 — Workflow",
    processTitle: "No endless meetings.<br /><span>How we work in 3 steps.</span>",
    step1Title: "Brief & footage",
    step1Desc: "Tell me what you sell and who you want to attract. Send your raw clips, references, or script via WhatsApp/Drive, or I can help you structure it. No endless meetings.",
    step2Title: "Strategic editing (Same day / max 24h)",
    step2Desc: "I turn your footage into vertical videos with CapCut Pro: strong hook in the first seconds, dynamic captions, snappy pacing, and color grading. If you book Community Manager, I also design Canva posts and write copy.",
    step3Title: "Delivery & optimization",
    step3Desc: "You get ready-to-post videos the same day (or max 1 day if very demanding). If I manage your socials, I publish, reply to messages, and follow up with leads so no client slips away.",
    aboutEyebrow: "07 — Profile & Background",
    aboutTitle: "I'm Evian Fernández Cabrera.",
    englishSkill: "English — Intermediate",
    aboutDescription: "I'm 18 years old and live in Havana, Cuba 🇨🇺. Behind <strong>Lead It To Me</strong> is a simple idea: help businesses turn conversations into real opportunities. I currently work as an appointment setter and SDR at <strong>Jayson Studios</strong>, a digital marketing agency helping aesthetic clinics attract more clients through Meta ads. I prospect, qualify leads, and book meetings so the team only speaks with genuinely interested prospects.",
    aboutDescription2: "Alongside setting, I edit videos exclusively with <strong>CapCut Pro</strong>: Reels, TikToks, Shorts, and dynamic content built for retention and sales. I also manage social media with Canva design and persuasive copywriting.",
    aboutDescription3: "I started selling and promoting appliances for a year, and later managed social media for <strong>Luna Diagnostic Imaging</strong>. Discipline defines me (I train boxing and calisthenics) along with the drive to deliver every single time.",
    settingEyebrow: "08 — Real setting case",
    settingTitle: "From a cold lead<br /><span>to a scheduled meeting.</span>",
    settingDescription: "Adapted real conversation showing why I understand what a business needs: initial diagnosis, problem discovery, objection handling, and booking.",
    fact1: "key stages",
    fact2: "booked meeting",
    fact3: "days strategy",
    clientName: "Client",
    onlineStatus: "online",
    chatStart: "Start conversation",
    chatNext: "Next message",
    faqEyebrow: "09 — Frequently Asked Questions",
    faqTitle: "Quick answers<br /><span>before we start.</span>",
    faq1Q: "How fast do you deliver?",
    faq1A: "Same day or maximum 24h for short-form videos.",
    faq2Q: "Can I request revisions?",
    faq2A: "Yes, I include revisions until it matches what you envisioned.",
    faq3Q: "How do I pay?",
    faq3A: "PayPal or USDT (Binance TRC20/BEP20).",
    faq4Q: "Do you work with clients outside Cuba?",
    faq4A: "Yes, 100% remote for Spain, Mexico, and Latam.",
    hungerText: "I'm 18 and full of hunger. I did not start with connections or resources; I started with drive. Every message I send, every video I edit, and every “no” I receive brings me closer to what I want to build. I don't wait for the perfect opportunity: I find it, create it, and work it until it becomes a result.",
    hungerStrong: "Those who are hungry eventually eat.",
    contactEyebrow: "10 — Next step",
    contactTitle: "Ready to turn views<br /><span>into messages and booked calls?</span>",
    contactSub: "Message me directly on WhatsApp. Tell me about your business and let's set up your weekly plan, pack, or sample today.",
    contactUs: "WhatsApp +1 (702) 964-1509",
    floatingContact: "WhatsApp",
    footerLocation: "Havana, Cuba",
    backToTop: "Back to top ↑"
  }
};

/* INTERACTIVE VIDEO BUDGET CALCULATOR */
const rangeInput = document.querySelector("#videoCountRange");
const numberInput = document.querySelector("#videoCountInput");
const presetButtons = document.querySelectorAll(".preset-btn");
const calcRecommendation = document.querySelector("#calcRecommendation");
const calcPrice = document.querySelector("#calcPrice");
const calcPeriod = document.querySelector("#calcPeriod");
const calcBreakdown = document.querySelector("#calcBreakdown");
const calcWhatsappBtn = document.querySelector("#calcWhatsappBtn");

function updateCalculator(rawQty) {
  if (!calcPrice || !calcWhatsappBtn) return;
  const qty = Math.max(1, Math.min(50, Number(rawQty) || 1));

  if (rangeInput) rangeInput.value = String(Math.min(qty, 25));
  if (numberInput) numberInput.value = String(qty);

  presetButtons.forEach((btn) => {
    btn.classList.toggle("active", Number(btn.dataset.qty) === qty);
  });

  const isEn = currentLanguage === "en";
  let badge = "";
  let priceText = "";
  let periodText = isEn ? "USD / week" : "USD / semana";
  let breakdown = "";
  let waMessage = "";

  if (qty === 1) {
    badge = isEn ? "PACK 01 · QUALITY TEST" : "PACK 01 · PRUEBA DE CALIDAD";
    priceText = "$15";
    periodText = "USD";
    breakdown = isEn
      ? "$15 USD per video · Same-day / max 24h delivery"
      : "$15 USD por video · Entrega mismo día / máx. 24h";
    waMessage = `Hola Evian, calculé 1 video ($15 USD - Pack 01 Prueba de Calidad) y quiero contratar este cálculo.`;
  } else if (qty < 5) {
    const total = qty * 15;
    badge = isEn ? "INDIVIDUAL RATE (OR WEEKLY PLAN $65)" : "TARIFA INDIVIDUAL (O PLAN SEMANAL $65)";
    priceText = `$${total}`;
    breakdown = isEn
      ? `$15 USD/video · Tip: For $65/week you get 5 videos or the Weekly Plan`
      : `$15 USD/video · Tip: Por $65/sem tienes 5 videos o el Plan Semanal`;
    waMessage = `Hola Evian, calculé ${qty} videos por semana ($${total} USD) y quiero contratar este cálculo.`;
  } else if (qty === 5) {
    badge = isEn ? "PACK 02 · CREATOR / WEEKLY PLAN" : "PACK 02 · CREATOR / PLAN SEMANAL";
    priceText = "$65";
    breakdown = isEn
      ? "$13 USD per video · Same-day / max 24h delivery"
      : "$13 USD por video · Entrega mismo día / máx. 24h";
    waMessage = `Hola Evian, calculé 5 videos por semana ($65 USD - Pack 02 Creator) y quiero contratar este cálculo.`;
  } else if (qty < 10) {
    const total = qty * 13;
    badge = isEn ? "CREATOR TIER ($13/VIDEO)" : "TARIFA CREATOR ($13 C/U)";
    priceText = `$${total}`;
    breakdown = isEn
      ? `$13 USD per video · Or ask for the $65/week Weekly Editing Plan`
      : `$13 USD por video · O consulta el Plan Semanal de Edición ($65/sem)`;
    waMessage = `Hola Evian, calculé ${qty} videos por semana ($${total} USD) y quiero contratar este cálculo.`;
  } else if (qty === 10) {
    badge = isEn ? "PACK 03 · PRO" : "PACK 03 · PRO";
    priceText = "$120";
    breakdown = isEn
      ? "$12 USD per video · Stackable within the same month"
      : "$12 USD por video · Acumulable dentro del mismo mes";
    waMessage = `Hola Evian, calculé 10 videos por semana ($120 USD - Pack 03 PRO) y quiero contratar este cálculo.`;
  } else if (qty < 20) {
    const total = qty * 12;
    badge = isEn ? "PRO TIER ($12/VIDEO)" : "TARIFA PRO ($12 C/U)";
    priceText = `$${total}`;
    breakdown = isEn
      ? "$12 USD per video · Same-day / max 24h workflow"
      : "$12 USD por video · Flujo ágil en CapCut Pro";
    waMessage = `Hola Evian, calculé ${qty} videos por semana ($${total} USD) y quiero contratar este cálculo.`;
  } else if (qty === 20) {
    badge = isEn ? "PACK 04 · MASTER" : "PACK 04 · MASTER";
    priceText = "$220";
    periodText = "USD";
    breakdown = isEn
      ? "$11 USD per video · Stackable within the same month"
      : "$11 USD por video · Acumulable dentro del mismo mes";
    waMessage = `Hola Evian, calculé 20 videos ($220 USD - Pack 04 Master) y quiero contratar este cálculo.`;
  } else {
    badge = isEn ? "CUSTOM VOLUME PLAN (+20 VIDEOS)" : "PLAN PERSONALIZADO (+20 VIDEOS)";
    priceText = isEn ? "Custom" : "A medida";
    periodText = "USD";
    breakdown = isEn
      ? "From $11 USD/video · Message me for a custom high-volume quote"
      : "Desde $11 USD/video · Escríbeme para cotizar tu volumen";
    waMessage = `Hola Evian, necesito ${qty} videos por semana (más de 20 videos) y quiero cotizar un plan personalizado.`;
  }

  calcRecommendation.textContent = badge;
  calcPrice.textContent = priceText;
  calcPeriod.textContent = periodText;
  calcBreakdown.textContent = breakdown;
  calcWhatsappBtn.href = `https://wa.me/17029641509?text=${encodeURIComponent(waMessage)}`;
}

if (rangeInput && numberInput) {
  rangeInput.addEventListener("input", (e) => updateCalculator(e.target.value));
  numberInput.addEventListener("input", (e) => updateCalculator(e.target.value));
  presetButtons.forEach((btn) => {
    btn.addEventListener("click", () => updateCalculator(btn.dataset.qty));
  });
}

const languageToggle = document.querySelector(".language-toggle");

function applyLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;
  conversation = language === "en" ? englishConversation : spanishConversation;
  if (stage) {
    stage.querySelectorAll(".bubble").forEach((bubble) => bubble.remove());
  }
  current = 0;
  if (startButton && nextButton) {
    startButton.textContent = translations[language].chatStart;
    nextButton.textContent = translations[language].chatNext;
    nextButton.disabled = true;
  }
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (translations[language][key]) {
      element.innerHTML = translations[language][key];
    }
  });
  document.querySelectorAll("[data-lang]").forEach((element) => {
    element.classList.toggle("active", element.dataset.lang === language);
  });
  if (languageToggle) {
    languageToggle.setAttribute("aria-label", language === "es" ? "Switch to English" : "Cambiar a español");
  }
  if (numberInput) {
    updateCalculator(numberInput.value);
  }
  localStorage.setItem("portfolio-language", language);
}

if (languageToggle) {
  languageToggle.addEventListener("click", () => {
    applyLanguage(currentLanguage === "es" ? "en" : "es");
  });
}

const savedLanguage = localStorage.getItem("portfolio-language");
applyLanguage(savedLanguage === "en" ? "en" : "es");

/* SCROLL REVEAL */
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!prefersReducedMotion && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in-view");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
} else {
  document.querySelectorAll(".reveal").forEach((el) => el.classList.add("in-view"));
}

/* SUBTLE 3D TILT ON CARDS */
if (!prefersReducedMotion && window.matchMedia("(hover: hover)").matches) {
  document.querySelectorAll(".tilt-card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.setProperty("--rx", `${(-y * 4.5).toFixed(2)}deg`);
      card.style.setProperty("--ry", `${(x * 4.5).toFixed(2)}deg`);
    });
    card.addEventListener("pointerleave", () => {
      card.style.setProperty("--rx", "0deg");
      card.style.setProperty("--ry", "0deg");
    });
  });
}

/* 9:16 REEL HOVER PREVIEW + LIGHTBOX MODAL */
const modal = document.querySelector("#videoModal");
const modalVideo = document.querySelector("#modalVideo");
const modalTitle = document.querySelector("#modalTitle");

function openReelModal(src, title) {
  if (!modal || !modalVideo) return;
  modalTitle.textContent = title;
  modalVideo.src = src;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  modalVideo.play().catch(() => {});
}

function closeReelModal() {
  if (!modal || !modalVideo) return;
  modalVideo.pause();
  modalVideo.removeAttribute("src");
  modalVideo.load();
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

document.querySelectorAll(".reel-card").forEach((card) => {
  const previewVideo = card.querySelector("video");
  if (previewVideo && !prefersReducedMotion && window.matchMedia("(hover: hover)").matches) {
    card.addEventListener("mouseenter", () => {
      previewVideo.play().catch(() => {});
    });
    card.addEventListener("mouseleave", () => {
      previewVideo.pause();
      previewVideo.currentTime = 0;
    });
  }

  card.addEventListener("click", () => {
    const src = card.dataset.video;
    const titleEl = card.querySelector("h4");
    openReelModal(src, titleEl ? titleEl.textContent : "Reel");
  });
});

document.querySelectorAll("[data-close-modal]").forEach((el) => {
  el.addEventListener("click", closeReelModal);
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal && modal.classList.contains("open")) {
    closeReelModal();
  }
});
