/* ==========================================================
   EVIAN FERNÁNDEZ — Virtual Assistant Portfolio
   Zero dependencies · Lightweight · Full EN / ES i18n
   ========================================================== */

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

const translations = {
  en: {
    pageTitle: "Evian Fernández | Virtual Assistant & Customer Support",
    pageMetaDesc:
      "Spanish-speaking Virtual Assistant providing customer support, remote administrative assistance and lead management for small businesses, agencies and entrepreneurs.",
    ogTitle: "Evian Fernández | Your Reliable Virtual Assistant",
    ogDesc:
      "Customer support, administrative assistance, lead management and digital support for small businesses, agencies and entrepreneurs.",
    skipLink: "Skip to content",

    brandRole: "Virtual Assistant",
    navAbout: "About",
    navServices: "Services",
    navExperience: "Experience",
    navWork: "Work",
    navPricing: "Pricing",
    navContact: "Contact",
    navCta: "Let's talk <span aria-hidden=\"true\">↗</span>",

    heroStatus: "Available for remote opportunities",
    heroKicker: "Virtual Assistant · Customer Support · Administrative Support",
    heroTitle: "Your reliable <em>virtual assistant.</em>",
    heroSubtitle:
      "I help businesses save time, stay organized and provide better customer experiences through reliable remote assistance.",
    heroDesc:
      "I help entrepreneurs, agencies and small businesses save time by taking care of customer communication, administrative tasks, lead management and digital support.",
    heroAudienceLabel: "Built for",
    heroAudience:
      "small businesses, marketing agencies, entrepreneurs, digital businesses and independent professionals.",
    heroCtaPrimary: "Hire me <span aria-hidden=\"true\">↗</span>",
    heroCtaSecondary: "View my work <span aria-hidden=\"true\">↓</span>",
    heroMeta: "Spanish native · English intermediate · Remote worldwide",
    heroCardLabel: "I can take this off your plate",
    heroCard1: "Customer support",
    heroCard2: "Administrative tasks",
    heroCard3: "Lead follow-up &amp; scheduling",

    aboutEyebrow: "01 — About me",
    aboutTitle: "A little <em>about me.</em>",
    factRoleLabel: "Role",
    factRoleVal: "Virtual Assistant · Customer Support · Administrative Support",
    factLangLabel: "Languages",
    factLangVal: "Spanish (native) · English (intermediate)",
    factLocLabel: "Location",
    factLocVal: "Havana, Cuba · Working remotely worldwide",
    factFocusLabel: "Focus",
    factFocusVal: "Customer communication · Admin · Lead management · Digital support",
    aboutP1:
      "Hi! I'm Evian Fernández, a Virtual Assistant with experience in customer communication, lead management, appointment setting and digital tasks.",
    aboutP2:
      "I enjoy helping businesses stay organized, communicate effectively with their customers and manage their daily operations.",
    aboutP3:
      "I'm proactive, adaptable, responsible and always willing to learn new tools and processes.",
    aboutP4: "I speak Spanish fluently and have an intermediate level of English.",
    aboutP5:
      "My background also includes social media management and short-form video editing, which lets me support both administrative and customer-facing tasks — and keeps an eye for detail on everything your customers see.",
    aboutCta: "Let's talk about your business <span aria-hidden=\"true\">→</span>",

    servicesEyebrow: "02 — Services",
    servicesTitle: "Services that free up <em>your time.</em>",
    servicesNote:
      "Four ways I can support your business — choose one or combine them into a package that fits your workload.",
    srv1Title: "Customer Support",
    srv1Desc:
      "Friendly, timely responses that keep your customers informed and your brand looking attentive.",
    srv1L1: "WhatsApp customer support",
    srv1L2: "Instagram DM management",
    srv1L3: "Email communication",
    srv1L4: "Customer inquiries and follow-ups",
    srv2Title: "Administrative Support",
    srv2Desc:
      "Organized back-office help so your daily operations run smoothly and nothing slips through the cracks.",
    srv2L1: "Data entry",
    srv2L2: "Email organization",
    srv2L3: "Information management",
    srv2L4: "Scheduling and calendar assistance",
    srv3Title: "Sales &amp; Lead Management",
    srv3Desc:
      "A structured process that turns interest into qualified conversations and booked appointments.",
    srv3L1: "Lead generation",
    srv3L2: "Prospect research",
    srv3L3: "Lead qualification",
    srv3L4: "CRM updates",
    srv3L5: "Follow-up",
    srv3L6: "Appointment scheduling",
    srv4Title: "Digital Assistance",
    srv4Desc:
      "Practical digital support to keep your online presence active, consistent and professional.",
    srv4L1: "Social media assistance",
    srv4L2: "Basic content creation",
    srv4L3: "Short-form video editing",
    srv4L4: "Basic website support",
    servicesFoot: "Need a mix of support?",
    servicesFootCta: "Let's define the right scope for your business <span aria-hidden=\"true\">→</span>",

    expEyebrow: "03 — Experience",
    expTitle: "Experience you can <em>rely on.</em>",
    expNote:
      "Real roles and independent project work built through clear communication, consistency and follow-through.",
    exp1Type: "Agency role",
    exp1Role: "Appointment Setter &amp; Sales Development Representative",
    exp1Summary:
      "Supporting commercial outreach and client acquisition conversations for aesthetic clinics through structured prospecting, qualification and meeting scheduling.",
    exp1F1: "Prospecting",
    exp1F2: "Lead qualification",
    exp1F3: "Cold outreach",
    exp1F4: "Customer communication",
    exp1F5: "Objection handling",
    exp1F6: "Follow-up",
    exp1F7: "Appointment scheduling",
    exp1F8: "Commercial conversations",
    exp1F9: "Meeting coordination",
    exp1F10: "Sales pipeline organization",
    exp2Type: "Digital &amp; social role",
    exp2Role: "Community Management",
    exp2Summary:
      "Managed day-to-day social media presence and digital communication focused on brand visibility, organized publishing and consistent audience messaging.",
    exp2F1: "Social media management",
    exp2F2: "Content publishing",
    exp2F3: "Digital communication",
    exp2F4: "Brand promotion",
    exp2F5: "Content organization",
    exp3Type: "Commercial experience · 1 year",
    exp3Company: "Sales Experience",
    exp3Role: "Sales Representative",
    exp3Summary:
      "One year promoting and selling appliances with direct customer interaction, clear product presentation and attentive sales communication.",
    exp3F1: "Product promotion",
    exp3F2: "Customer service",
    exp3F3: "Sales communication",
    exp3F4: "Product presentation",
    exp3F5: "Customer interaction",
    exp4Type: "Independent practice",
    exp4Company: "Independent Digital Services",
    exp4Role: "Project-based Content &amp; Editing Support",
    exp4Summary:
      "Independent project work offered alongside business support roles — producing social graphics, copywriting and short-form edited videos when needed.",
    exp4F1: "Canva designs",
    exp4F2: "Copywriting",
    exp4F3: "Social media content",
    exp4F4: "Short-form video editing",
    exp4F5: "Brand content adaptation",
    testimonialRole: "Director · Jayson Studios",
    testimonialQuote:
      "“Evian is part of the Appointment Setting &amp; SDR team at Jayson Studios, prospecting and qualifying leads for aesthetic clinics with discipline and focus.”",
    testimonialLinkedin: "View LinkedIn profile <span aria-hidden=\"true\">↗</span>",

    workEyebrow: "04 — My work",
    workTitle: "Selected work &amp; <em>real proof.</em>",
    workNote:
      "Real projects, samples and conversations. Click any video card to play it in full screen.",
    filterAll: "All work",
    filterVideo: "Video editing",
    filterSocial: "Social &amp; brand content",
    badgeMedical: "Medical",
    badgeSales: "Sales",
    badgeHealthcare: "Healthcare",
    badgeSocial: "Social media",
    badgeBrand: "Brand",
    catVideoLabel: "Video editing",
    catSocialLabel: "Social &amp; brand content",
    roleLabel: "My contribution",
    toolPoster: "Poster · Reel",
    proj1Title: "Clínica Dental CDMX",
    proj1Desc:
      "Vertical reel for a dental clinic in Mexico City, built with agile pacing, dynamic captions and a clear trust-building message.",
    proj1Role: "Short-form video editing",
    proj2Title: "Clínica Anna Lasuta Frolova",
    proj2Desc:
      "Refined vertical video designed to support the clinic's visual image with clean framing and calm, trust-oriented storytelling.",
    proj2Role: "Video editing &amp; visual pacing",
    proj3Title: "Appointment Setter · My Journey",
    proj3Desc:
      "Personal brand piece about the appointment-setting journey: discipline, consistent outreach and a structured approach to commercial conversations.",
    proj3Role: "Concept, scripting &amp; editing",
    proj4Title: "Luna Diagnostic · Cardiovascular",
    proj4Desc:
      "Cardiovascular awareness campaign with an emotional hook on heart health, dynamic subtitles and clear pacing for retention.",
    proj4Role: "Campaign video editing",
    proj5Title: "Luna Diagnostic · Preventive Health",
    proj5Desc:
      "Awareness piece using the visual metaphor of a collapsing building to show the importance of preventive care, with a strong opening hook and a clear message.",
    proj5Role: "Campaign video editing",
    proj6Visual: "Content organization &amp; publishing",
    proj6Title: "Luna Diagnostic Imaging · Social Presence",
    proj6Desc:
      "Community management experience covering publishing schedules, content organization, digital communication and brand promotion.",
    proj6Role: "Community management",
    proj7Visual: "Visual adaptation &amp; copywriting",
    proj7Title: "Independent Brand Content Support",
    proj7Desc:
      "Adapted digital graphics, social copywriting and short-form content structured to keep brand messaging clear and consistent across channels.",
    proj7Role: "Content &amp; copy support",
    workCtaEyebrow: "Your project next",
    workCtaTitle: "Have a task you'd rather hand off?",
    workCtaText: "Tell me what your business needs and let's see how I can support you.",
    workCtaBtn: "Let's talk <span aria-hidden=\"true\">↗</span>",

    proofEyebrow: "Real conversation · Customer support",
    proofTitle: "From a cold lead to a <em>scheduled meeting.</em>",
    proofDesc:
      "An adapted real WhatsApp conversation showing how I manage business inquiries: listening to the clinic's situation, handling scheduling objections calmly and confirming a Google Meet call.",
    fact1: "key stages",
    fact2: "booked meeting",
    fact3: "days strategy",
    proofBtn: "View real chat screenshot <span aria-hidden=\"true\">↗</span>",
    proofNote: "Adapted for readability · Real WhatsApp conversation",
    clientName: "Client",
    onlineStatus: "online",
    chatDate: "November 11",
    chatStart: "Start conversation",
    chatNext: "Next message",
    chatRestart: "Restart",
    chatCompleted: "Completed",
    chatComplete: "Conversation complete",

    whyEyebrow: "05 — Why work with me",
    whyTitle: "Why work <em>with me?</em>",
    whyNote: "What you can expect when you delegate part of your business to me.",
    why1Title: "Reliable communication",
    why1Desc:
      "Clear, consistent updates and respectful communication — so you always know what is happening.",
    why2Title: "Organized workflow",
    why2Desc:
      "Tasks, priorities and follow-ups are structured so important details don't fall through the cracks.",
    why3Title: "Attention to detail",
    why3Desc: "Careful, precise work on messages, schedules, data and everything your customers see.",
    why4Title: "Adaptability",
    why4Desc:
      "Comfortable learning your tools, processes and tone of voice — and adjusting as your business changes.",
    why5Title: "Flexible availability",
    why5Desc:
      "A working schedule we agree on together, with room to adapt when your priorities shift.",
    why6Title: "Commitment to continuous improvement",
    why6Desc:
      "I stay open to feedback and keep learning new tools and processes to deliver better support.",
    whyFoot: "No 24/7 promises — just clear commitments, honest communication and dependable work.",

    pricingEyebrow: "06 — Pricing &amp; packages",
    pricingTitle: "Work together, <em>your way.</em>",
    pricingNote:
      "Orientation prices. Every package is customizable to your tasks, schedule and volume of work.",
    plan1Name: "Basic Assistance",
    plan1Tag: "For everyday admin and organization.",
    priceUnit: "USD / month",
    plan1For: "For simple administrative tasks and keeping your day-to-day organized.",
    plan1F1: "Data entry &amp; information management",
    plan1F2: "Email organization",
    plan1F3: "Scheduling &amp; calendar assistance",
    plan1F4: "Agreed task list &amp; regular check-ins",
    plan1Cta: "Choose Basic <span aria-hidden=\"true\">↗</span>",
    plan2Badge: "Recommended",
    plan2Name: "Business Support",
    plan2Tag: "For customer support, leads and organized operations.",
    plan2For:
      "For businesses that need customer care, follow-up, lead management and organization in one place.",
    plan2F1: "Customer support via WhatsApp, Instagram DM &amp; email",
    plan2F2: "Lead management, qualification &amp; CRM updates",
    plan2F3: "Follow-ups &amp; appointment scheduling",
    plan2F4: "Administrative organization",
    plan2F5: "Clear scope &amp; agreed schedule",
    plan2Cta: "Choose Business Support <span aria-hidden=\"true\">↗</span>",
    plan3Name: "Full Virtual Assistance",
    plan3Tag: "Complete administrative, support and digital help.",
    plan3For:
      "Administrative support, customer service and digital tasks combined for businesses that need it all.",
    plan3F1: "Everything in Business Support",
    plan3F2: "Administrative support &amp; inbox management",
    plan3F3: "Social media assistance &amp; basic content",
    plan3F4: "Short-form video editing",
    plan3F5: "Basic website support",
    plan3Cta: "Choose Full Assistance <span aria-hidden=\"true\">↗</span>",
    plansNoteText:
      "<strong>Customizable packages.</strong> All prices are a starting guide. The final rate depends on workload, schedule and the tasks agreed. No package includes unlimited work.",
    plansCta: "Let's discuss your needs <span aria-hidden=\"true\">↗</span>",
    plansCtaNote:
      "Not sure which package fits? Tell me what you need and I'll recommend the best option.",

    optBadge: "Optional add-on",
    optTitle: "Looking only for short-form video editing?",
    optToggle: "View plans, packs &amp; calculator",
    blockATier: "Weekly video editing plan · CapCut Pro",
    blockASub:
      "Single sample video: <strong>$15 USD</strong> · Weekly plan: <strong>$65 USD / week</strong> for short-form Reels, TikTok or Shorts within agreed volume and complexity.",
    planCta: "Ask about this plan <span aria-hidden=\"true\">↗</span>",
    pack1Code: "Pack 01 · Sample",
    packUnit1: "video",
    packUnit: "videos",
    pack1Note: "Ideal to test style and pacing",
    packCta: "Request Pack 01 <span aria-hidden=\"true\">↗</span>",
    pack2Code: "Pack 02 · Creator",
    pack2Cost: "$13 USD each",
    packCta2: "Request Pack 02 <span aria-hidden=\"true\">↗</span>",
    pack3Code: "Pack 03 · Pro",
    pack3Cost: "$12 USD each",
    packCta3: "Request Pack 03 <span aria-hidden=\"true\">↗</span>",
    pack4Code: "Pack 04 · Master",
    pack4Cost: "$11 USD each",
    packCta4: "Request Pack 04 <span aria-hidden=\"true\">↗</span>",
    calcEyebrow: "Video budget calculator",
    calcTitle: "Estimate your weekly video budget.",
    calcDesc:
      "Select how many short-form videos you need per week to see the recommended rate or pack.",
    calcLabel: "Videos needed per week:",
    preset1: "1 video",
    preset5: "5 videos",
    preset10: "10 videos",
    preset20: "20 videos",
    calcCta: "Book this estimate <span aria-hidden=\"true\">↗</span>",

    faqEyebrow: "FAQ",
    faqTitle: "Quick <em>answers.</em>",
    faqNote: "Still have a question? Message me and I'll get back to you.",
    faqCta: "Ask me directly <span aria-hidden=\"true\">→</span>",
    faq1Q: "Do you work with international clients?",
    faq1A:
      "Yes. I work fully remotely with businesses, agencies and founders internationally. I speak Spanish natively and have an intermediate level of English.",
    faq2Q: "How do we define tasks and hours?",
    faq2A:
      "Before starting, we agree on exact tasks, priorities, communication channels, working hours and weekly scope so expectations are clear.",
    faq3Q: "Are the packages customizable?",
    faq3A:
      "Yes. All prices are a starting guide. Every package is customizable and the final rate depends on workload, schedule and the tasks agreed. No package includes unlimited work.",
    faq4Q: "What payment methods do you accept?",
    faq4A: "PayPal or USDT (Binance TRC20/BEP20).",
    faq5Q: "Can I include short-form video editing?",
    faq5A:
      "Yes. Short-form editing in CapCut Pro is available as part of Full Virtual Assistance or as a separate add-on through the video plans and packs above.",

    contactEyebrow: "07 — Contact",
    contactTitle: "Let's work <em>together.</em>",
    contactText:
      "Looking for someone reliable to support your business? Let's talk about how I can help.",
    copyEmail: "Copy email",
    copySuccess: "Email copied!",
    copyError: "Could not copy. Please copy it manually.",
    contactBtnEmail: "Email me <span aria-hidden=\"true\">↗</span>",
    contactBtnWa: "Message on WhatsApp <span aria-hidden=\"true\">↗</span>",
    stepsLabel: "Getting started is simple",
    step1Title: "Tell me what you need",
    step1Desc:
      "Send a short message by email or WhatsApp about your business and the tasks you'd like to delegate.",
    step2Title: "We define the scope",
    step2Desc:
      "We agree on tasks, schedule and the package that fits your workload — no surprises.",
    step3Title: "I get to work",
    step3Desc: "You get reliable support, organized updates and a clear point of contact.",
    metaEmailLabel: "Email",
    metaWaLabel: "WhatsApp",
    metaWa2Label: "Alternate WhatsApp",
    metaLocLabel: "Based in",
    metaLocVal: "Havana, Cuba · Remote worldwide",
    footerRoles: "Virtual Assistant · Customer Support · Administrative Support",
    backToTop: "Back to top ↑"
  },

  es: {
    pageTitle: "Evian Fernández | Asistente Virtual y Atención al Cliente",
    pageMetaDesc:
      "Asistente virtual hispanohablante con servicios de atención al cliente, apoyo administrativo remoto y gestión de leads para pequeñas empresas, agencias y emprendedores.",
    ogTitle: "Evian Fernández | Tu asistente virtual confiable",
    ogDesc:
      "Atención al cliente, apoyo administrativo, gestión de leads y soporte digital para pequeñas empresas, agencias y emprendedores.",
    skipLink: "Saltar al contenido",

    brandRole: "Asistente Virtual",
    navAbout: "Sobre mí",
    navServices: "Servicios",
    navExperience: "Experiencia",
    navWork: "Proyectos",
    navPricing: "Precios",
    navContact: "Contacto",
    navCta: "Hablemos <span aria-hidden=\"true\">↗</span>",

    heroStatus: "Disponible para oportunidades remotas",
    heroKicker: "Asistente Virtual · Atención al Cliente · Apoyo Administrativo",
    heroTitle: "Tu asistente virtual <em>confiable.</em>",
    heroSubtitle:
      "Ayudo a negocios a ahorrar tiempo, mantenerse organizados y ofrecer mejores experiencias a sus clientes mediante asistencia remota confiable.",
    heroDesc:
      "Ayudo a emprendedores, agencias y pequeñas empresas a ahorrar tiempo encargándome de la comunicación con clientes, las tareas administrativas, la gestión de leads y el soporte digital.",
    heroAudienceLabel: "Diseñado para",
    heroAudience:
      "pequeñas empresas, agencias de marketing, emprendedores, negocios digitales y profesionales independientes.",
    heroCtaPrimary: "Contrátame <span aria-hidden=\"true\">↗</span>",
    heroCtaSecondary: "Ver mi trabajo <span aria-hidden=\"true\">↓</span>",
    heroMeta: "Español nativo · Inglés intermedio · Remoto en todo el mundo",
    heroCardLabel: "Puedo quitarte esto de encima",
    heroCard1: "Atención al cliente",
    heroCard2: "Tareas administrativas",
    heroCard3: "Seguimiento de leads y agenda",

    aboutEyebrow: "01 — Sobre mí",
    aboutTitle: "Un poco <em>sobre mí.</em>",
    factRoleLabel: "Rol",
    factRoleVal: "Asistente Virtual · Atención al Cliente · Apoyo Administrativo",
    factLangLabel: "Idiomas",
    factLangVal: "Español (nativo) · Inglés (intermedio)",
    factLocLabel: "Ubicación",
    factLocVal: "La Habana, Cuba · Trabajo remoto en todo el mundo",
    factFocusLabel: "Enfoque",
    factFocusVal: "Comunicación con clientes · Administración · Gestión de leads · Soporte digital",
    aboutP1:
      "¡Hola! Soy Evian Fernández, asistente virtual con experiencia en comunicación con clientes, gestión de leads, agenda de citas y tareas digitales.",
    aboutP2:
      "Disfruto ayudar a los negocios a mantenerse organizados, comunicarse de forma efectiva con sus clientes y gestionar su operación diaria.",
    aboutP3: "Soy proactivo, adaptable, responsable y siempre estoy dispuesto a aprender nuevas herramientas y procesos.",
    aboutP4: "Hablo español con fluidez y tengo un nivel intermedio de inglés.",
    aboutP5:
      "Mi experiencia también incluye gestión de redes sociales y edición de vídeo corto, lo que me permite apoyar tanto tareas administrativas como de cara al cliente — y cuidar cada detalle de lo que tus clientes ven.",
    aboutCta: "Hablemos de tu negocio <span aria-hidden=\"true\">→</span>",

    servicesEyebrow: "02 — Servicios",
    servicesTitle: "Servicios que te devuelven <em>tiempo.</em>",
    servicesNote:
      "Cuatro formas en las que puedo apoyar tu negocio — elige una o combínalas en un paquete que se adapte a tu carga de trabajo.",
    srv1Title: "Atención al Cliente",
    srv1Desc: "Respuestas amables y oportunas que mantienen a tus clientes informados y proyectan una marca atenta.",
    srv1L1: "Atención al cliente por WhatsApp",
    srv1L2: "Gestión de mensajes directos de Instagram",
    srv1L3: "Comunicación por email",
    srv1L4: "Consultas de clientes y seguimientos",
    srv2Title: "Apoyo Administrativo",
    srv2Desc: "Ayuda organizada de back-office para que tu operación diaria fluya y no se escape ningún detalle.",
    srv2L1: "Entrada de datos",
    srv2L2: "Organización del correo electrónico",
    srv2L3: "Gestión de información",
    srv2L4: "Apoyo con agenda y calendario",
    srv3Title: "Ventas y Gestión de Leads",
    srv3Desc: "Un proceso estructurado que convierte el interés en conversaciones cualificadas y citas agendadas.",
    srv3L1: "Generación de leads",
    srv3L2: "Investigación de prospectos",
    srv3L3: "Cualificación de leads",
    srv3L4: "Actualización del CRM",
    srv3L5: "Seguimiento",
    srv3L6: "Agenda de citas",
    srv4Title: "Asistencia Digital",
    srv4Desc: "Soporte digital práctico para mantener tu presencia online activa, coherente y profesional.",
    srv4L1: "Apoyo en redes sociales",
    srv4L2: "Creación de contenido básico",
    srv4L3: "Edición de vídeo corto",
    srv4L4: "Soporte básico de sitio web",
    servicesFoot: "¿Necesitas una mezcla de apoyo?",
    servicesFootCta: "Definamos el alcance adecuado para tu negocio <span aria-hidden=\"true\">→</span>",

    expEyebrow: "03 — Experiencia",
    expTitle: "Experiencia en la que puedes <em>confiar.</em>",
    expNote:
      "Roles reales y trabajo independiente por proyectos, construidos con comunicación clara, constancia y seguimiento.",
    exp1Type: "Rol en agencia",
    exp1Role: "Appointment Setter y Representante de Desarrollo de Ventas (SDR)",
    exp1Summary:
      "Apoyo en prospección comercial y conversaciones de captación de clientes para clínicas estéticas mediante prospección estructurada, cualificación y agenda de reuniones.",
    exp1F1: "Prospección",
    exp1F2: "Cualificación de leads",
    exp1F3: "Contacto en frío",
    exp1F4: "Comunicación con clientes",
    exp1F5: "Manejo de objeciones",
    exp1F6: "Seguimiento",
    exp1F7: "Agenda de citas",
    exp1F8: "Conversaciones comerciales",
    exp1F9: "Coordinación de reuniones",
    exp1F10: "Organización del pipeline de ventas",
    exp2Type: "Rol digital y social",
    exp2Role: "Community Management",
    exp2Summary:
      "Gestión de la presencia diaria en redes sociales y la comunicación digital, enfocada en visibilidad de marca, publicación organizada y mensajes coherentes para la audiencia.",
    exp2F1: "Gestión de redes sociales",
    exp2F2: "Publicación de contenido",
    exp2F3: "Comunicación digital",
    exp2F4: "Promoción de marca",
    exp2F5: "Organización de contenido",
    exp3Type: "Experiencia comercial · 1 año",
    exp3Company: "Experiencia en Ventas",
    exp3Role: "Representante de Ventas",
    exp3Summary:
      "Un año promoviendo y vendiendo electrodomésticos con interacción directa con clientes, presentación clara de productos y comunicación comercial atenta.",
    exp3F1: "Promoción de productos",
    exp3F2: "Atención al cliente",
    exp3F3: "Comunicación de ventas",
    exp3F4: "Presentación de productos",
    exp3F5: "Interacción con clientes",
    exp4Type: "Práctica independiente",
    exp4Company: "Servicios Digitales Independientes",
    exp4Role: "Apoyo de Contenido y Edición por Proyectos",
    exp4Summary:
      "Trabajo independiente por proyectos, ofrecido junto a roles de apoyo empresarial — creando piezas gráficas para redes, copywriting y vídeos cortos editados cuando es necesario.",
    exp4F1: "Diseños en Canva",
    exp4F2: "Copywriting",
    exp4F3: "Contenido para redes sociales",
    exp4F4: "Edición de vídeo corto",
    exp4F5: "Adaptación de contenido de marca",
    testimonialRole: "Director · Jayson Studios",
    testimonialQuote:
      "“Evian forma parte del equipo de Appointment Setting y SDR en Jayson Studios, prospectando y cualificando leads para clínicas estéticas con disciplina y enfoque.”",
    testimonialLinkedin: "Ver perfil de LinkedIn <span aria-hidden=\"true\">↗</span>",

    workEyebrow: "04 — Mi trabajo",
    workTitle: "Trabajo seleccionado y <em>prueba real.</em>",
    workNote:
      "Proyectos, muestras y conversaciones reales. Haz clic en cualquier tarjeta de vídeo para verlo a pantalla completa.",
    filterAll: "Todo el trabajo",
    filterVideo: "Edición de vídeo",
    filterSocial: "Redes y contenido de marca",
    badgeMedical: "Médico",
    badgeSales: "Ventas",
    badgeHealthcare: "Salud",
    badgeSocial: "Redes sociales",
    badgeBrand: "Marca",
    catVideoLabel: "Edición de vídeo",
    catSocialLabel: "Redes y marca",
    roleLabel: "Mi contribución",
    toolPoster: "Póster · Reel",
    proj1Title: "Clínica Dental CDMX",
    proj1Desc:
      "Reel vertical para una clínica dental en Ciudad de México, con ritmo ágil, subtítulos dinámicos y un mensaje claro que genera confianza.",
    proj1Role: "Edición de vídeo corto",
    proj2Title: "Clínica Anna Lasuta Frolova",
    proj2Desc:
      "Vídeo vertical cuidado para reforzar la imagen visual de la clínica, con encuadres limpios y una narrativa serena orientada a la confianza.",
    proj2Role: "Edición de vídeo y ritmo visual",
    proj3Title: "Appointment Setter · Mi camino",
    proj3Desc:
      "Pieza de marca personal sobre el camino como appointment setter: disciplina, contacto constante y un enfoque estructurado de las conversaciones comerciales.",
    proj3Role: "Concepto, guion y edición",
    proj4Title: "Luna Diagnostic · Cardiovascular",
    proj4Desc:
      "Campaña de concienciación cardiovascular con un gancho emocional sobre la salud del corazón, subtítulos dinámicos y un ritmo claro para retener la atención.",
    proj4Role: "Edición de vídeo de campaña",
    proj5Title: "Luna Diagnostic · Salud Preventiva",
    proj5Desc:
      "Pieza de concienciación que usa la metáfora visual de un edificio que se derrumba para mostrar la importancia de la prevención, con un gancho inicial fuerte y un mensaje claro.",
    proj5Role: "Edición de vídeo de campaña",
    proj6Visual: "Organización y publicación de contenido",
    proj6Title: "Luna Diagnostic Imaging · Presencia social",
    proj6Desc:
      "Experiencia en community management: calendario de publicaciones, organización de contenido, comunicación digital y promoción de marca.",
    proj6Role: "Community management",
    proj7Visual: "Adaptación visual y copywriting",
    proj7Title: "Apoyo de contenido de marca independiente",
    proj7Desc:
      "Piezas gráficas digitales adaptadas, copywriting para redes y contenido corto estructurado para mantener la comunicación de marca clara y coherente en todos los canales.",
    proj7Role: "Apoyo de contenido y copy",
    workCtaEyebrow: "Tu proyecto aquí",
    workCtaTitle: "¿Tienes una tarea que prefieres delegar?",
    workCtaText: "Cuéntame qué necesita tu negocio y veamos cómo puedo ayudarte.",
    workCtaBtn: "Hablemos <span aria-hidden=\"true\">↗</span>",

    proofEyebrow: "Conversación real · Atención al cliente",
    proofTitle: "De un lead frío a una <em>reunión agendada.</em>",
    proofDesc:
      "Una conversación real de WhatsApp adaptada que muestra cómo gestiono consultas de negocios: escuchar la situación de la clínica, manejar con calma las objeciones de agenda y confirmar una llamada por Google Meet.",
    fact1: "etapas clave",
    fact2: "reunión agendada",
    fact3: "días de estrategia",
    proofBtn: "Ver captura real del chat <span aria-hidden=\"true\">↗</span>",
    proofNote: "Adaptada para facilitar la lectura · Conversación real de WhatsApp",
    clientName: "Cliente",
    onlineStatus: "en línea",
    chatDate: "11 de noviembre",
    chatStart: "Iniciar conversación",
    chatNext: "Siguiente mensaje",
    chatRestart: "Reiniciar",
    chatCompleted: "Finalizado",
    chatComplete: "Conversación completa",

    whyEyebrow: "05 — Por qué trabajar conmigo",
    whyTitle: "¿Por qué trabajar <em>conmigo?</em>",
    whyNote: "Lo que puedes esperar cuando delegas parte de tu negocio en mí.",
    why1Title: "Comunicación confiable",
    why1Desc: "Actualizaciones claras y constantes y una comunicación respetuosa, para que siempre sepas qué está pasando.",
    why2Title: "Flujo de trabajo organizado",
    why2Desc: "Las tareas, prioridades y seguimientos están estructurados para que los detalles importantes no se pierdan.",
    why3Title: "Atención al detalle",
    why3Desc: "Trabajo cuidadoso y preciso en mensajes, agendas, datos y todo lo que ven tus clientes.",
    why4Title: "Adaptabilidad",
    why4Desc: "Me adapto con facilidad a tus herramientas, procesos y tono de voz — y a los cambios de tu negocio.",
    why5Title: "Disponibilidad flexible",
    why5Desc: "Un horario acordado contigo, con margen para adaptarse cuando cambian tus prioridades.",
    why6Title: "Compromiso con la mejora continua",
    why6Desc: "Estoy abierto al feedback y sigo aprendiendo nuevas herramientas y procesos para ofrecer un mejor apoyo.",
    whyFoot: "Sin promesas de 24/7 — solo compromisos claros, comunicación honesta y trabajo confiable.",

    pricingEyebrow: "06 — Precios y paquetes",
    pricingTitle: "Trabajemos juntos, <em>a tu manera.</em>",
    pricingNote: "Precios orientativos. Cada paquete es personalizable según tus tareas, horario y volumen de trabajo.",
    plan1Name: "Asistencia Básica",
    plan1Tag: "Para la administración y organización del día a día.",
    priceUnit: "USD / mes",
    plan1For: "Para tareas administrativas sencillas y mantener tu día a día organizado.",
    plan1F1: "Entrada de datos y gestión de información",
    plan1F2: "Organización del correo electrónico",
    plan1F3: "Apoyo con agenda y calendario",
    plan1F4: "Lista de tareas acordada y seguimiento periódico",
    plan1Cta: "Elegir Básica <span aria-hidden=\"true\">↗</span>",
    plan2Badge: "Recomendado",
    plan2Name: "Apoyo Empresarial",
    plan2Tag: "Para atención al cliente, leads y operaciones organizadas.",
    plan2For:
      "Para negocios que necesitan atención al cliente, seguimiento, gestión de leads y organización en un solo lugar.",
    plan2F1: "Atención al cliente por WhatsApp, DM de Instagram y email",
    plan2F2: "Gestión de leads, cualificación y actualización del CRM",
    plan2F3: "Seguimientos y agenda de citas",
    plan2F4: "Organización administrativa",
    plan2F5: "Alcance claro y horario acordado",
    plan2Cta: "Elegir Apoyo Empresarial <span aria-hidden=\"true\">↗</span>",
    plan3Name: "Asistencia Virtual Integral",
    plan3Tag: "Apoyo administrativo, atención y ayuda digital completa.",
    plan3For:
      "Apoyo administrativo, atención al cliente y tareas digitales combinados para negocios que lo necesitan todo.",
    plan3F1: "Todo lo incluido en Apoyo Empresarial",
    plan3F2: "Apoyo administrativo y gestión de bandeja de entrada",
    plan3F3: "Apoyo en redes sociales y contenido básico",
    plan3F4: "Edición de vídeo corto",
    plan3F5: "Soporte básico de sitio web",
    plan3Cta: "Elegir Asistencia Integral <span aria-hidden=\"true\">↗</span>",
    plansNoteText:
      "<strong>Paquetes personalizables.</strong> Todos los precios son orientativos. La tarifa final depende de la carga de trabajo, el horario y las tareas acordadas. Ningún paquete incluye trabajo ilimitado.",
    plansCta: "Hablemos de lo que necesitas <span aria-hidden=\"true\">↗</span>",
    plansCtaNote:
      "¿No sabes qué paquete encaja mejor? Cuéntame lo que necesitas y te recomendaré la mejor opción.",

    optBadge: "Add-on opcional",
    optTitle: "¿Solo buscas edición de vídeo corto?",
    optToggle: "Ver planes, packs y calculadora",
    blockATier: "Plan semanal de edición de vídeo · CapCut Pro",
    blockASub:
      "Vídeo de muestra individual: <strong>$15 USD</strong> · Plan semanal: <strong>$65 USD / semana</strong> para Reels, TikTok o Shorts, dentro del volumen y la complejidad acordados.",
    planCta: "Consultar este plan <span aria-hidden=\"true\">↗</span>",
    pack1Code: "Pack 01 · Muestra",
    packUnit1: "vídeo",
    packUnit: "vídeos",
    pack1Note: "Ideal para probar estilo y ritmo",
    packCta: "Solicitar Pack 01 <span aria-hidden=\"true\">↗</span>",
    pack2Code: "Pack 02 · Creator",
    pack2Cost: "$13 USD c/u",
    packCta2: "Solicitar Pack 02 <span aria-hidden=\"true\">↗</span>",
    pack3Code: "Pack 03 · Pro",
    pack3Cost: "$12 USD c/u",
    packCta3: "Solicitar Pack 03 <span aria-hidden=\"true\">↗</span>",
    pack4Code: "Pack 04 · Master",
    pack4Cost: "$11 USD c/u",
    packCta4: "Solicitar Pack 04 <span aria-hidden=\"true\">↗</span>",
    calcEyebrow: "Calculadora de presupuesto de vídeo",
    calcTitle: "Estima tu presupuesto semanal de vídeo.",
    calcDesc:
      "Selecciona cuántos vídeos cortos necesitas por semana para ver la tarifa o el pack recomendado.",
    calcLabel: "Vídeos necesarios por semana:",
    preset1: "1 vídeo",
    preset5: "5 vídeos",
    preset10: "10 vídeos",
    preset20: "20 vídeos",
    calcCta: "Reservar con esta estimación <span aria-hidden=\"true\">↗</span>",

    faqEyebrow: "Preguntas frecuentes",
    faqTitle: "Respuestas <em>rápidas.</em>",
    faqNote: "¿Aún tienes una pregunta? Escríbeme y te responderé.",
    faqCta: "Pregúntame directamente <span aria-hidden=\"true\">→</span>",
    faq1Q: "¿Trabajas con clientes internacionales?",
    faq1A:
      "Sí. Trabajo 100 % en remoto con negocios, agencias y fundadores de distintos países. Hablo español nativo y tengo un nivel intermedio de inglés.",
    faq2Q: "¿Cómo definimos las tareas y los horarios?",
    faq2A:
      "Antes de empezar acordamos las tareas exactas, prioridades, canales de comunicación, horario de trabajo y alcance semanal, para que las expectativas sean claras.",
    faq3Q: "¿Los paquetes son personalizables?",
    faq3A:
      "Sí. Todos los precios son orientativos. Cada paquete es personalizable y la tarifa final depende de la carga de trabajo, el horario y las tareas acordadas. Ningún paquete incluye trabajo ilimitado.",
    faq4Q: "¿Qué métodos de pago aceptas?",
    faq4A: "PayPal o USDT (Binance TRC20/BEP20).",
    faq5Q: "¿Puedo incluir edición de vídeo corto?",
    faq5A:
      "Sí. La edición de vídeo corto en CapCut Pro está disponible como parte de la Asistencia Virtual Integral o como add-on separado mediante los planes y packs de vídeo.",

    contactEyebrow: "07 — Contacto",
    contactTitle: "Trabajemos <em>juntos.</em>",
    contactText: "¿Buscas a alguien confiable que apoye tu negocio? Hablemos de cómo puedo ayudarte.",
    copyEmail: "Copiar email",
    copySuccess: "¡Email copiado!",
    copyError: "No se pudo copiar. Cópialo manualmente.",
    contactBtnEmail: "Enviarme un email <span aria-hidden=\"true\">↗</span>",
    contactBtnWa: "Escribir por WhatsApp <span aria-hidden=\"true\">↗</span>",
    stepsLabel: "Empezar es muy sencillo",
    step1Title: "Cuéntame qué necesitas",
    step1Desc:
      "Envía un mensaje breve por email o WhatsApp sobre tu negocio y las tareas que quieres delegar.",
    step2Title: "Definimos el alcance",
    step2Desc: "Acordamos tareas, horario y el paquete que mejor se ajusta a tu carga de trabajo — sin sorpresas.",
    step3Title: "Me pongo a trabajar",
    step3Desc: "Recibes apoyo confiable, actualizaciones organizadas y un punto de contacto claro.",
    metaEmailLabel: "Email",
    metaWaLabel: "WhatsApp",
    metaWa2Label: "WhatsApp alternativo",
    metaLocLabel: "Ubicación",
    metaLocVal: "La Habana, Cuba · Remoto en todo el mundo",
    footerRoles: "Asistente Virtual · Atención al Cliente · Apoyo Administrativo",
    backToTop: "Volver arriba ↑"
  }
};

/* WHATSAPP PREFILLED MESSAGES (per language) */
const waMessages = {
  en: {
    header:
      "https://wa.me/17029641509?text=Hello%20Evian%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20discuss%20remote%20support%20for%20my%20business.",
    tierBasic:
      "https://wa.me/17029641509?text=Hello%20Evian%2C%20I%27m%20interested%20in%20the%20Basic%20Assistance%20package%20(%24100%2Fmonth).",
    tierBusiness:
      "https://wa.me/17029641509?text=Hello%20Evian%2C%20I%27m%20interested%20in%20the%20Business%20Support%20package%20(%24150%2Fmonth).",
    tierFull:
      "https://wa.me/17029641509?text=Hello%20Evian%2C%20I%27m%20interested%20in%20the%20Full%20Virtual%20Assistance%20package%20(%24200%2Fmonth).",
    contactWa:
      "https://wa.me/17029641509?text=Hello%20Evian%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20discuss%20remote%20support%20for%20my%20business.",
    floating:
      "https://wa.me/17029641509?text=Hello%20Evian%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20talk."
  },
  es: {
    header:
      "https://wa.me/17029641509?text=Hola%20Evian%2C%20vi%20tu%20portafolio%20y%20quiero%20hablar%20sobre%20soporte%20remoto%20para%20mi%20negocio.",
    tierBasic:
      "https://wa.me/17029641509?text=Hola%20Evian%2C%20me%20interesa%20el%20paquete%20Asistencia%20B%C3%A1sica%20(%24100%2Fmes).",
    tierBusiness:
      "https://wa.me/17029641509?text=Hola%20Evian%2C%20me%20interesa%20el%20paquete%20Apoyo%20Empresarial%20(%24150%2Fmes).",
    tierFull:
      "https://wa.me/17029641509?text=Hola%20Evian%2C%20me%20interesa%20el%20paquete%20Asistencia%20Virtual%20Integral%20(%24200%2Fmes).",
    contactWa:
      "https://wa.me/17029641509?text=Hola%20Evian%2C%20vi%20tu%20portafolio%20y%20quiero%20hablar%20sobre%20soporte%20remoto%20para%20mi%20negocio.",
    floating:
      "https://wa.me/17029641509?text=Hola%20Evian%2C%20vi%20tu%20portafolio%20y%20quiero%20conversar%20contigo."
  }
};

const MENU_LABELS = {
  en: { open: "Open menu", close: "Close menu" },
  es: { open: "Abrir menú", close: "Cerrar menú" }
};

const CONTACT_EMAIL = "evianfsetter@gmail.com";

let currentLanguage = "en";
let conversation = englishConversation;
let currentMsgIndex = 0;

/* ==========================================================
   WHATSAPP CASE STUDY SIMULATOR (preserved real conversation)
   ========================================================== */
const stage = document.querySelector("#chatStage");
const startButton = document.querySelector('[data-step="0"]');
const nextButton = document.querySelector("[data-next]");

function addBubble(message) {
  if (!stage) return;
  const bubble = document.createElement("div");
  bubble.className = `bubble ${message.type}`;
  bubble.appendChild(document.createTextNode(message.text));
  const meta = document.createElement("span");
  meta.className = "bubble-meta";
  meta.textContent = `${message.time}${message.type === "sent" ? " ✓✓" : ""}`;
  bubble.appendChild(meta);
  stage.appendChild(bubble);
  stage.scrollTop = stage.scrollHeight;
}

function playNext() {
  if (!nextButton) return;
  const dict = translations[currentLanguage];
  if (currentMsgIndex >= conversation.length) {
    nextButton.disabled = true;
    nextButton.textContent = dict.chatComplete;
    return;
  }
  addBubble(conversation[currentMsgIndex]);
  currentMsgIndex += 1;
  if (currentMsgIndex === conversation.length) {
    nextButton.textContent = dict.chatCompleted;
  }
}

if (startButton && nextButton) {
  startButton.addEventListener("click", () => {
    if (stage) stage.querySelectorAll(".bubble").forEach((b) => b.remove());
    currentMsgIndex = 0;
    const dict = translations[currentLanguage];
    startButton.textContent = dict.chatRestart;
    nextButton.disabled = false;
    nextButton.textContent = dict.chatNext;
    playNext();
  });
  nextButton.addEventListener("click", playNext);
}

/* ==========================================================
   INTERACTIVE VIDEO BUDGET CALCULATOR
   ========================================================== */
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
  const qty = Math.max(1, Math.min(50, Math.round(Number(rawQty)) || 1));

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
    badge = isEn ? "PACK 01 · SAMPLE" : "PACK 01 · MUESTRA";
    priceText = "$15";
    periodText = "USD";
    breakdown = isEn
      ? "$15 USD per video · Same-day / max 24h delivery"
      : "$15 USD por vídeo · Entrega mismo día / máx. 24h";
    waMessage = isEn
      ? "Hello Evian, I calculated 1 video ($15 USD - Pack 01 Sample) and would like to book it."
      : "Hola Evian, calculé 1 vídeo ($15 USD - Pack 01 Muestra) y quiero consultarlo.";
  } else if (qty < 5) {
    const total = qty * 15;
    badge = isEn ? "INDIVIDUAL RATE (OR $65 WEEKLY PLAN)" : "TARIFA INDIVIDUAL (O PLAN SEMANAL $65)";
    priceText = `$${total}`;
    breakdown = isEn
      ? "$15 USD/video · Tip: For $65/week you can choose Pack 02 or Weekly Plan"
      : "$15 USD/vídeo · Consejo: por $65/sem tienes 5 vídeos o el Plan Semanal";
    waMessage = isEn
      ? `Hello Evian, I calculated ${qty} videos per week ($${total} USD) and would like to discuss it.`
      : `Hola Evian, calculé ${qty} vídeos por semana ($${total} USD) y quiero consultarlo.`;
  } else if (qty === 5) {
    badge = isEn ? "PACK 02 · CREATOR / WEEKLY PLAN" : "PACK 02 · CREATOR / PLAN SEMANAL";
    priceText = "$65";
    breakdown = isEn
      ? "$13 USD per video · Same-day / max 24h delivery"
      : "$13 USD por vídeo · Entrega mismo día / máx. 24h";
    waMessage = isEn
      ? "Hello Evian, I calculated 5 videos per week ($65 USD - Pack 02 Creator) and would like to book it."
      : "Hola Evian, calculé 5 vídeos por semana ($65 USD - Pack 02 Creator) y quiero consultarlo.";
  } else if (qty < 10) {
    const total = qty * 13;
    badge = isEn ? "CREATOR TIER ($13/VIDEO)" : "TARIFA CREATOR ($13 C/U)";
    priceText = `$${total}`;
    breakdown = isEn
      ? "$13 USD per video · Or ask about the $65/week Weekly Editing Plan"
      : "$13 USD por vídeo · O consulta el Plan Semanal de Edición ($65/sem)";
    waMessage = isEn
      ? `Hello Evian, I calculated ${qty} videos per week ($${total} USD) and would like to discuss it.`
      : `Hola Evian, calculé ${qty} vídeos por semana ($${total} USD) y quiero consultarlo.`;
  } else if (qty === 10) {
    badge = "PACK 03 · PRO";
    priceText = "$120";
    breakdown = isEn
      ? "$12 USD per video · Stackable within the same month"
      : "$12 USD por vídeo · Acumulable dentro del mismo mes";
    waMessage = isEn
      ? "Hello Evian, I calculated 10 videos ($120 USD - Pack 03 PRO) and would like to book it."
      : "Hola Evian, calculé 10 vídeos ($120 USD - Pack 03 PRO) y quiero consultarlo.";
  } else if (qty < 20) {
    const total = qty * 12;
    badge = isEn ? "PRO TIER ($12/VIDEO)" : "TARIFA PRO ($12 C/U)";
    priceText = `$${total}`;
    breakdown = isEn
      ? "$12 USD per video · CapCut Pro workflow"
      : "$12 USD por vídeo · Flujo en CapCut Pro";
    waMessage = isEn
      ? `Hello Evian, I calculated ${qty} videos ($${total} USD) and would like to discuss it.`
      : `Hola Evian, calculé ${qty} vídeos ($${total} USD) y quiero consultarlo.`;
  } else if (qty === 20) {
    badge = "PACK 04 · MASTER";
    priceText = "$220";
    periodText = "USD";
    breakdown = isEn
      ? "$11 USD per video · Stackable within the same month"
      : "$11 USD por vídeo · Acumulable dentro del mismo mes";
    waMessage = isEn
      ? "Hello Evian, I calculated 20 videos ($220 USD - Pack 04 Master) and would like to book it."
      : "Hola Evian, calculé 20 vídeos ($220 USD - Pack 04 Master) y quiero consultarlo.";
  } else {
    badge = isEn ? "CUSTOM VOLUME PLAN (+20 VIDEOS)" : "PLAN PERSONALIZADO (+20 VÍDEOS)";
    priceText = isEn ? "Custom" : "A medida";
    periodText = "USD";
    breakdown = isEn
      ? "From $11 USD/video · Message me for a custom quote"
      : "Desde $11 USD/vídeo · Escríbeme para cotizar tu volumen";
    waMessage = isEn
      ? `Hello Evian, I need ${qty} videos per week (+20 videos) and would like a custom quote.`
      : `Hola Evian, necesito ${qty} vídeos por semana (más de 20 vídeos) y quiero cotizar un plan personalizado.`;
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
  numberInput.addEventListener("blur", (e) => updateCalculator(e.target.value));
  presetButtons.forEach((btn) => {
    btn.addEventListener("click", () => updateCalculator(btn.dataset.qty));
  });
}

/* ==========================================================
   LANGUAGE SWITCHER (EN PRIMARY / ES SECONDARY)
   ========================================================== */
const languageToggle = document.querySelector("#languageToggle");

function setMeta(selector, content) {
  const el = document.querySelector(selector);
  if (el) el.setAttribute("content", content);
}

function applyLanguage(language) {
  const dict = translations[language] || translations.en;
  currentLanguage = language === "es" ? "es" : "en";
  document.documentElement.lang = currentLanguage;
  document.title = dict.pageTitle;

  setMeta('meta[name="description"]', dict.pageMetaDesc);
  setMeta('meta[property="og:title"]', dict.ogTitle);
  setMeta('meta[property="og:description"]', dict.ogDesc);
  setMeta('meta[name="twitter:title"]', dict.ogTitle);
  setMeta('meta[name="twitter:description"]', dict.ogDesc);

  /* Reset the chat simulator to the selected language */
  conversation = currentLanguage === "en" ? englishConversation : spanishConversation;
  if (stage) stage.querySelectorAll(".bubble").forEach((b) => b.remove());
  currentMsgIndex = 0;
  if (startButton && nextButton) {
    startButton.textContent = dict.chatStart;
    nextButton.textContent = dict.chatNext;
    nextButton.disabled = true;
  }

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key] !== undefined) {
      el.innerHTML = dict[key];
    }
  });

  document.querySelectorAll("[data-lang]").forEach((el) => {
    el.classList.toggle("active", el.dataset.lang === currentLanguage);
  });

  document.querySelectorAll("[data-wa-link]").forEach((el) => {
    const key = el.dataset.waLink;
    if (waMessages[currentLanguage][key]) {
      el.setAttribute("href", waMessages[currentLanguage][key]);
    }
  });

  if (languageToggle) {
    languageToggle.setAttribute("aria-label", currentLanguage === "en" ? "Cambiar a español" : "Switch to English");
  }

  if (menuToggle && siteNav) {
    const isOpen = siteNav.classList.contains("open");
    menuToggle.setAttribute("aria-label", isOpen ? MENU_LABELS[currentLanguage].close : MENU_LABELS[currentLanguage].open);
  }

  if (copyStatus) {
    copyStatus.textContent = "";
    copyStatus.classList.remove("error");
  }

  if (numberInput) {
    updateCalculator(numberInput.value);
  }

  try {
    localStorage.setItem("portfolio-language", currentLanguage);
  } catch (err) {
    /* Storage can be unavailable in private mode — the toggle still works */
  }
}

if (languageToggle) {
  languageToggle.addEventListener("click", () => {
    applyLanguage(currentLanguage === "en" ? "es" : "en");
  });
}

/* ==========================================================
   MOBILE NAVIGATION DRAWER
   ========================================================== */
const menuToggle = document.querySelector("#menuToggle");
const siteNav = document.querySelector("#siteNav");

function closeMenu() {
  if (!menuToggle || !siteNav) return;
  siteNav.classList.remove("open");
  menuToggle.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", MENU_LABELS[currentLanguage].open);
}

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("open");
    menuToggle.classList.toggle("open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? MENU_LABELS[currentLanguage].close : MENU_LABELS[currentLanguage].open);
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("click", (e) => {
    if (!siteNav.contains(e.target) && !menuToggle.contains(e.target)) {
      closeMenu();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 1024) closeMenu();
  });
}

/* ==========================================================
   PORTFOLIO CATEGORY FILTERS (CTA card always visible)
   ========================================================== */
const filterButtons = document.querySelectorAll(".filter-btn");
const portfolioItems = document.querySelectorAll(".portfolio-item");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;
    filterButtons.forEach((b) => {
      const isActive = b === btn;
      b.classList.toggle("active", isActive);
      b.setAttribute("aria-pressed", String(isActive));
    });
    portfolioItems.forEach((item) => {
      const category = item.dataset.category;
      const show = filter === "all" || category === filter || category === "cta";
      item.classList.toggle("hidden", !show);
    });
  });
});

/* ==========================================================
   SCROLL REVEAL
   ========================================================== */
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!prefersReducedMotion && "IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in-view");
        revealObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -4% 0px" }
  );
  document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));
} else {
  document.querySelectorAll(".reveal").forEach((el) => el.classList.add("in-view"));
}

/* ==========================================================
   VIDEO REEL PREVIEW & LIGHTBOX MODAL
   ========================================================== */
const videoModal = document.querySelector("#videoModal");
const modalVideo = document.querySelector("#modalVideo");
const modalTitle = document.querySelector("#modalTitle");

let lastFocusedEl = null;

function unlockScrollIfNoModal() {
  const videoOpen = videoModal && videoModal.classList.contains("open");
  const imageOpen = imageModal && imageModal.classList.contains("open");
  if (!videoOpen && !imageOpen) {
    document.body.classList.remove("modal-open");
  }
}

function openReelModal(src, title, trigger) {
  if (!videoModal || !modalVideo) return;
  lastFocusedEl = trigger || document.activeElement;
  if (modalTitle) modalTitle.textContent = title;
  modalVideo.src = src;
  videoModal.classList.add("open");
  videoModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  modalVideo.play().catch(() => {});
  const closeBtn = videoModal.querySelector(".modal-close");
  if (closeBtn) closeBtn.focus();
}

function closeReelModal() {
  if (!videoModal || !modalVideo || !videoModal.classList.contains("open")) return;
  modalVideo.pause();
  modalVideo.removeAttribute("src");
  modalVideo.load();
  videoModal.classList.remove("open");
  videoModal.setAttribute("aria-hidden", "true");
  unlockScrollIfNoModal();
  if (lastFocusedEl && document.contains(lastFocusedEl)) lastFocusedEl.focus();
  lastFocusedEl = null;
}

document.querySelectorAll(".reel-trigger").forEach((trigger) => {
  const previewVideo = trigger.querySelector("video");

  if (previewVideo && !prefersReducedMotion && window.matchMedia("(hover: hover)").matches) {
    trigger.addEventListener("mouseenter", () => {
      previewVideo.play().catch(() => {});
    });
    trigger.addEventListener("mouseleave", () => {
      previewVideo.pause();
      previewVideo.currentTime = 0;
    });
    trigger.addEventListener("focus", () => {
      previewVideo.play().catch(() => {});
    });
    trigger.addEventListener("blur", () => {
      previewVideo.pause();
      previewVideo.currentTime = 0;
    });
  }

  trigger.addEventListener("click", () => {
    const src = trigger.dataset.video;
    const card = trigger.closest(".work-card");
    const titleEl = card ? card.querySelector(".work-meta h3") : null;
    if (src) openReelModal(src, titleEl ? titleEl.textContent : "Reel", trigger);
  });
});

document.querySelectorAll("[data-close-modal]").forEach((el) => {
  el.addEventListener("click", closeReelModal);
});

/* ==========================================================
   WHATSAPP SCREENSHOT LIGHTBOX
   ========================================================== */
const imageModal = document.querySelector("#imageModal");
const openChatProofBtn = document.querySelector("#openChatProof");

function openImageModal(trigger) {
  if (!imageModal) return;
  lastFocusedEl = trigger || document.activeElement;
  imageModal.classList.add("open");
  imageModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  const closeBtn = imageModal.querySelector(".modal-close");
  if (closeBtn) closeBtn.focus();
}

function closeImageModal() {
  if (!imageModal || !imageModal.classList.contains("open")) return;
  imageModal.classList.remove("open");
  imageModal.setAttribute("aria-hidden", "true");
  unlockScrollIfNoModal();
  if (lastFocusedEl && document.contains(lastFocusedEl)) lastFocusedEl.focus();
  lastFocusedEl = null;
}

if (openChatProofBtn && imageModal) {
  openChatProofBtn.addEventListener("click", () => openImageModal(openChatProofBtn));
}

document.querySelectorAll("[data-close-image-modal]").forEach((el) => {
  el.addEventListener("click", closeImageModal);
});

/* GLOBAL ESCAPE KEY */
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeReelModal();
    closeImageModal();
    closeMenu();
  }
});

/* ==========================================================
   COPY EMAIL
   ========================================================== */
const copyEmailBtn = document.querySelector("#copyEmailBtn");
const copyStatus = document.querySelector("#copyStatus");
let copyStatusTimer = null;

function legacyCopy(text) {
  const helper = document.createElement("textarea");
  helper.value = text;
  helper.setAttribute("readonly", "");
  helper.style.position = "fixed";
  helper.style.top = "0";
  helper.style.left = "-9999px";
  helper.style.opacity = "0";
  document.body.appendChild(helper);
  helper.select();
  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch (err) {
    ok = false;
  }
  helper.remove();
  return ok;
}

function showCopyStatus(message, isError) {
  if (!copyStatus) return;
  copyStatus.textContent = message;
  copyStatus.classList.toggle("error", Boolean(isError));
  if (copyStatusTimer) clearTimeout(copyStatusTimer);
  copyStatusTimer = setTimeout(() => {
    copyStatus.textContent = "";
    copyStatus.classList.remove("error");
  }, 2800);
}

if (copyEmailBtn) {
  copyEmailBtn.addEventListener("click", async () => {
    const dict = translations[currentLanguage];
    let copied = false;

    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(CONTACT_EMAIL);
        copied = true;
      } catch (err) {
        copied = false;
      }
    }
    if (!copied) {
      copied = legacyCopy(CONTACT_EMAIL);
    }

    showCopyStatus(copied ? dict.copySuccess : dict.copyError, !copied);
  });
}

/* ==========================================================
   SCROLL PROGRESS BAR + HEADER STATE
   ========================================================== */
const scrollProgress = document.querySelector("#scrollProgress");
const siteHeader = document.querySelector("#siteHeader");

if (scrollProgress || siteHeader) {
  let ticking = false;
  const updateProgress = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
    if (scrollProgress) scrollProgress.style.width = `${pct.toFixed(2)}%`;
    if (siteHeader) siteHeader.classList.toggle("scrolled", scrollTop > 8);
    ticking = false;
  };
  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        window.requestAnimationFrame(updateProgress);
        ticking = true;
      }
    },
    { passive: true }
  );
  window.addEventListener("resize", updateProgress, { passive: true });
  updateProgress();
}

/* ==========================================================
   ACTIVE NAV LINK ON SCROLL
   ========================================================== */
const navLinks = document.querySelectorAll(".site-nav a[href^='#']");
const sections = Array.from(navLinks)
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

if ("IntersectionObserver" in window && sections.length > 0) {
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = `#${entry.target.id}`;
        navLinks.forEach((link) => {
          const isActive = link.getAttribute("href") === id;
          link.classList.toggle("active", isActive);
          if (isActive) {
            link.setAttribute("aria-current", "location");
          } else {
            link.removeAttribute("aria-current");
          }
        });
      });
    },
    { rootMargin: "-40% 0px -50% 0px" }
  );
  sections.forEach((sec) => navObserver.observe(sec));
}

/* ==========================================================
   HIDE FLOATING WHATSAPP WHILE THE CONTACT SECTION IS VISIBLE
   ========================================================== */
const floatingContact = document.querySelector(".floating-contact");
const contactSection = document.querySelector("#contact");

if (floatingContact && contactSection && "IntersectionObserver" in window) {
  const contactObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        floatingContact.classList.toggle("is-hidden", entry.isIntersecting);
      });
    },
    { threshold: 0.2 }
  );
  contactObserver.observe(contactSection);
}

/* ==========================================================
   INITIALIZE SAVED LANGUAGE (DEFAULT: EN)
   ========================================================== */
let savedLanguage = "en";
try {
  savedLanguage = localStorage.getItem("portfolio-language") === "es" ? "es" : "en";
} catch (err) {
  savedLanguage = "en";
}
applyLanguage(savedLanguage);
