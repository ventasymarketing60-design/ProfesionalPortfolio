/* ==========================================================
   LEAD IT TO ME — Evian Fernández Cabrera
   Digital & Business Assistant Portfolio Script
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
    pageTitle: "Evian Fernández Cabrera — Digital & Business Assistant | Lead It To Me",
    pageMetaDesc: "Evian Fernández Cabrera — Lead It To Me. Digital & Business Assistant helping clinics, agencies, coaches, and SMBs save time, stay organized, manage client communication, and run daily operations smoothly.",
    skipLink: "Skip to content",

    navHome: "Home",
    navAbout: "About",
    navServices: "Services",
    navExperience: "Experience",
    navPortfolio: "Proof of Work",
    navPricing: "Pricing",
    navContact: "Contact",
    navCta: "Let's Talk <span aria-hidden=\"true\">↗</span>",

    heroStatus: "Digital &amp; Business Assistant · Remote Support",
    heroTitle: "Your Business Needs More Than an <span>Assistant.</span>",
    heroSubtitle: "Your remote partner for administrative support, client communication, sales assistance and digital operations.",
    heroValueProp: "“I help business owners save time, stay organized, manage client communication, and keep their daily operations running smoothly.”",
    whoIHelpLabel: "Supporting:",
    aud1: "Aesthetic &amp; Dental Clinics",
    aud2: "Marketing Agencies",
    aud3: "Coaches &amp; Consultants",
    aud4: "SMBs &amp; Founders",
    heroCtaPrimary: "Let's Work Together <span aria-hidden=\"true\">↗</span>",
    heroCtaSecondary: "Explore My Services <span aria-hidden=\"true\">↘</span>",
    heroWhatsapp: "WhatsApp",
    portraitRole: "DIGITAL &amp; BUSINESS ASSISTANT",
    locationText: "Havana, Cuba",
    remoteMode: "Remote · International Clients",

    aboutEyebrow: "01 — About Me",
    aboutTitle: "A reliable partner you can <span>delegate to with confidence.</span>",
    metaPositionLabel: "Positioning",
    metaPositionVal: "Digital &amp; Business Assistant",
    metaBrandLabel: "Personal Brand",
    metaWorkModeLabel: "Collaboration",
    metaWorkModeVal: "Remote · International Teams",
    metaLangLabel: "Languages",
    metaLangVal: "English (Intermediate) · Spanish (Native)",
    aboutP1: "I'm Evian Fernández Cabrera, a remote Digital &amp; Business Assistant focused on helping business owners stay organized, communicate clearly with clients, and keep daily operations running smoothly.",
    aboutP2: "My background spans sales, appointment setting, client communication, and social media management. That combination allows me to support your business not only with routine tasks, but also with lead follow-up, scheduling, and keeping your digital presence structured.",
    aboutP3: "When you delegate to me, you get clear updates, disciplined follow-through, and a solution-oriented mindset designed to save you time so you can focus on higher-level decisions.",
    aboutP4: "Built for long-term remote collaboration with clinics, marketing agencies, coaches, consultants, and growing businesses.",

    servicesEyebrow: "02 — Services",
    servicesTitle: "Three Core Areas of <span>Business Support.</span>",
    servicesSubtitle: "Structured remote assistance designed to reduce your workload, improve follow-up, and keep operations organized.",
    srvATitle: "Administrative Support",
    srvADesc: "Keep your daily operations, tasks, documents, and schedules structured and under control.",
    srvAL1: "Task organization",
    srvAL2: "Digital administrative management",
    srvAL3: "Document preparation",
    srvAL4: "Online research",
    srvAL5: "Information organization",
    srvAL6: "Calendar &amp; meeting coordination",
    srvAL7: "Daily operations support",
    srvBTitle: "Sales &amp; Client Support",
    srvBDesc: "Respond promptly, follow up with prospects, and maintain clear communication across your pipeline.",
    srvBL1: "Prospecting potential clients",
    srvBL2: "Lead generation",
    srvBL3: "Lead qualification",
    srvBL4: "Appointment setting",
    srvBL5: "Prospect follow-up",
    srvBL6: "Message &amp; inquiry management",
    srvBL7: "Customer communication",
    srvBL8: "Commercial pipeline organization",
    srvCTitle: "Digital Management",
    srvCDesc: "Maintain an active, organized online presence with complementary content and short-form editing support.",
    srvCL1: "Social media management",
    srvCL2: "Content scheduling &amp; publishing",
    srvCL3: "Canva graphic design",
    srvCL4: "Copywriting",
    srvCL5: "Short-form video editing (complementary)",
    srvCL6: "Reels, TikToks &amp; YouTube Shorts",
    srvCL7: "Digital content organization",
    srvCta: "Discuss this support ↗",
    stackEyebrow: "TOOLS &amp; PLATFORMS",
    stackTitle: "Tools I use to organize workflows, communication &amp; digital presence",
    toolSheetsDesc: "Cloud tracking &amp; reporting",
    toolExcelDesc: "Organization &amp; tracking",
    toolCrmDesc: "Pipeline &amp; lead management",
    toolWaDesc: "Client communication &amp; follow-up",
    toolMeetDesc: "Meeting coordination",
    toolMetaDesc: "Campaign support &amp; lead gen",
    toolAiTitle: "AI Agents",
    toolAiDesc: "Workflow support &amp; productivity",
    toolCanvaDesc: "Social graphics &amp; layouts",
    toolCapcutDesc: "Complementary video editing",
    toolSocialsTitle: "Social Platforms",
    toolSocialsDesc: "All major channels",

    expEyebrow: "03 — Experience",
    expTitle: "Real Roles &amp; <span>Proven Responsibilities.</span>",
    expNote: "Documented experience across commercial outreach, client communication, and social media management.",
    exp1Type: "Agency Experience",
    exp1Role: "Appointment Setter &amp; Sales Development Representative (SDR)",
    exp1Summary: "Supporting prospecting, lead qualification, follow-up, and meeting coordination for aesthetic clinics through structured, professional commercial conversations.",
    exp1F1: "Prospecting",
    exp1F2: "Lead qualification",
    exp1F3: "Cold outreach",
    exp1F4: "Customer communication",
    exp1F5: "Objection handling",
    exp1F6: "Lead follow-up",
    exp1F7: "Meeting coordination",
    exp1F8: "Appointment scheduling",
    exp2Type: "Digital Management Experience",
    exp2Role: "Community Management &amp; Digital Communication",
    exp2Summary: "Managed social media channels, organized content publishing, supported brand promotion, and kept digital communication clear and consistent.",
    exp2F1: "Social media management",
    exp2F2: "Digital communication",
    exp2F3: "Content organization",
    exp2F4: "Content publishing",
    exp2F5: "Brand promotion",
    exp3Type: "Commercial Experience · 1 Year",
    exp3Company: "Sales Experience",
    exp3Role: "Sales Representative",
    exp3Summary: "One year promoting and selling appliances with direct customer service, clear product presentation, and attentive sales communication.",
    exp3F1: "Product promotion",
    exp3F2: "Customer service",
    exp3F3: "Sales communication",
    exp3F4: "Product presentation",
    exp3F5: "Customer interaction",
    exp4Type: "Complementary Independent Practice",
    exp4Company: "Independent Digital Services",
    exp4Role: "Project-Based Content &amp; Editing Support",
    exp4Summary: "Independent project work offered alongside business support roles — producing social graphics, copywriting, and short-form edited videos when needed.",
    exp4F1: "Canva designs",
    exp4F2: "Copywriting",
    exp4F3: "Social media content",
    exp4F4: "Short-form video editing",
    exp4F5: "Brand content adaptation",

    whyEyebrow: "04 — Why Work With Me",
    whyTitle: "Dependable Support Built on <span>Clear Habits.</span>",
    whyNote: "What business owners can expect when delegating day-to-day responsibilities to me.",
    pil1Title: "Organization &amp; Responsibility",
    pil1Desc: "I keep tasks, documents, and priorities structured so nothing important falls through the cracks.",
    pil2Title: "Clear Communication",
    pil2Desc: "Consistent updates, respectful client messaging, and direct communication so you always know the status.",
    pil3Title: "Adaptability",
    pil3Desc: "Comfortable adjusting to your tools, workflows, and business style across remote environments.",
    pil4Title: "Attention to Detail",
    pil4Desc: "Careful execution on messages, schedules, tracking sheets, and published materials.",
    pil5Title: "Solution-Oriented Mindset",
    pil5Desc: "Instead of only flagging obstacles, I look for practical ways to keep tasks moving forward.",
    pil6Title: "Remote Work Ready",
    pil6Desc: "Equipped to collaborate reliably with international teams and business owners online.",
    pil7Title: "Commitment to Tasks &amp; Deadlines",
    pil7Desc: "I treat delegated responsibilities seriously, working with discipline to meet agreed timelines and expectations.",

    proofEyebrow: "05 — Portfolio &amp; Proof of Work",
    proofTitle: "Verified Experience, Testimonials &amp; <span>Real Samples.</span>",
    proofNote: "Real testimonials, outreach conversations, and digital content samples",
    gerardRole: "Jayson Studios · Director",
    proofCard2Quote: "“Evian is part of the Appointment Setting &amp; SDR team at Jayson Studios, prospecting and qualifying leads for aesthetic clinics with discipline and focus.”",
    viewLinkedin: "View LinkedIn profile ↗",
    zoomHint: "View full screenshot ↗",
    proofChatBadge: "REAL CONVERSATION · WHATSAPP",
    proofCard1Title: "Meeting scheduled from a cold lead",
    proofCard1Desc: "Prospecting, calendar objection handling, and confirmed Google Meet call for an aesthetic clinic.",
    jaysonSub: "Appointment Setting &amp; SDR",
    proofJaysonText: "Supporting prospecting, lead qualification, follow-up, and meeting coordination for aesthetic clinics.",
    lunaBadge: "COMMUNITY MANAGEMENT",
    proofLunaText: "Experience managing social media publishing, digital communication, and content organization.",
    settingEyebrow: "Client Communication Example",
    settingTitle: "From a cold lead to a <span>scheduled meeting.</span>",
    settingDescription: "Adapted real conversation showing how I manage business inquiries: listening to the clinic's situation, handling scheduling objections calmly, and confirming a Google Meet call.",
    fact1: "key stages",
    fact2: "booked meeting",
    fact3: "days strategy",
    clientName: "Client",
    onlineStatus: "online",
    chatDate: "November 11",
    chatStart: "Start conversation",
    chatNext: "Next message",
    samplesEyebrow: "Selected Digital Content Samples",
    samplesTitle: "Complementary content &amp; <span>short-form video work.</span>",
    portfolioNote: "Click any video reel to play it in full screen",
    filterAll: "All Work",
    filterMedical: "Medical &amp; Aesthetic Clinics",
    filterSales: "Sales &amp; Appointment Setting",
    filterHealthcare: "Healthcare Campaigns",
    filterSocial: "Social Media Content",
    filterBrand: "Business &amp; Brand Content",
    badgeClinics: "MEDICAL",
    badgeSales: "SALES",
    badgeHealth: "HEALTHCARE",
    badgeSocial: "SOCIAL MEDIA",
    badgeBrand: "BRAND",
    catMedicalLabel: "Medical &amp; Aesthetic Clinics",
    catSalesLabel: "Sales &amp; Appointment Setting",
    catHealthLabel: "Healthcare Campaigns",
    catSocialLabel: "Social Media Content",
    catBrandLabel: "Business &amp; Brand Content",
    roleLabel: "Role:",
    toolLabel: "Tool:",
    proj1Title: "Clínica Dental CDMX",
    proj1Desc: "Vertical reel designed for a dental clinic in Mexico City with agile pacing, dynamic captions, and clear trust-building for WhatsApp inquiries.",
    proj1Role: "Short-form Video Editing",
    proj2Title: "Clínica Anna Lasuta Frolova",
    proj2Desc: "Refined vertical video crafted to support the visual image of Clínica Anna Lasuta Frolova with clean framing and calm, trust-oriented storytelling.",
    proj2Role: "Video Editing &amp; Visual Pacing",
    proj3Title: "Appointment Setter · My Journey",
    proj3Desc: "Personal brand piece reflecting discipline, outreach consistency, and a structured mindset focused on commercial conversations and scheduling.",
    proj3Role: "Concept, Scripting &amp; Editing",
    proj4Title: "Luna Diagnostic · Cardiovascular",
    proj4Desc: "Cardiovascular awareness campaign for Luna Diagnostic with an emotional hook on heart health, dynamic subtitles, and clear pacing for retention.",
    proj4Role: "Campaign Video Editing",
    proj5Title: "Luna Diagnostic · Preventive Health",
    proj5Desc: "Awareness piece using the visual metaphor of a collapsing building to illustrate the importance of preventive health care with a strong hook and message.",
    proj5Role: "Campaign Video Editing",
    proj6VisualLabel: "Content Organization &amp; Publishing",
    proj6Title: "Luna Diagnostic Imaging · Social Presence",
    proj6Desc: "Community management experience covering publishing schedules, content organization, digital communication, and brand promotion.",
    proj6Role: "Community Management",
    proj7VisualLabel: "Visual Adaptation &amp; Copywriting",
    proj7Title: "Independent Brand Content Support",
    proj7Desc: "Adapted digital graphics, social copywriting, and short-form content structured to keep brand messaging clear and consistent across channels.",
    proj7Role: "Content &amp; Copy Support",

    processEyebrow: "06 — Working Process",
    processTitle: "How We Start <span>Working Together.</span>",
    processNote: "A clear, step-by-step remote onboarding process with no unnecessary friction.",
    step1Num: "Step 01",
    step1Title: "Initial Conversation",
    step1Desc: "Reach out via WhatsApp for a brief, direct conversation about your business and goals.",
    step2Num: "Step 02",
    step2Title: "Understanding Your Needs",
    step2Desc: "We review the daily bottlenecks, client messages, or operations taking up your time.",
    step3Num: "Step 03",
    step3Title: "Defining Tasks &amp; Priorities",
    step3Desc: "We agree on exact responsibilities, communication channels, schedule, and realistic deliverables.",
    step4Num: "Step 04",
    step4Title: "Starting Collaboration",
    step4Desc: "I organize your tools and workflows and begin executing the agreed tasks consistently.",
    step5Num: "Step 05",
    step5Title: "Ongoing Support",
    step5Desc: "Clear progress updates, follow-up on pending items, and continuous alignment as your needs evolve.",

    pricingEyebrow: "07 — Pricing &amp; Collaboration",
    pricingTitle: "Structured Support <span>Options.</span>",
    pricingNote: "Clear weekly scope agreed in advance — no unlimited-availability promises",
    tier1Name: "Starter Support",
    tier1Price: "Custom",
    tier1Unit: "based on scope",
    tier1Sub: "For business owners who need reliable administrative support and day-to-day organization.",
    tier1F1: "Task &amp; information organization",
    tier1F2: "Document preparation &amp; online research",
    tier1F3: "Calendar &amp; meeting coordination",
    tier1F4: "Agreed weekly hours and clear priorities",
    tier1Cta: "Request a Quote ↗",
    tier2Badge: "POPULAR",
    tier2Name: "Business Support",
    usdWeek: "USD / week",
    tier2Sub: "For businesses needing administrative organization, social presence, and ongoing client communication management.",
    tier2F1: "Everything agreed under administrative &amp; organization needs",
    tier2F2: "Message, inquiry &amp; comment management",
    tier2F3: "Social media scheduling, publishing &amp; Canva designs",
    tier2F4: "Copywriting &amp; organized lead follow-up",
    tier2F5: "Clear weekly scope (no unlimited availability)",
    tier2Cta: "Start Business Support ↗",
    tier3Name: "Business Growth Support",
    tier3Sub: "For businesses that also want commercial support, prospecting, meeting coordination, and complementary content.",
    tier3F1: "Business Support scope (communication &amp; digital management)",
    tier3F2: "Lead prospecting, qualification &amp; appointment setting",
    tier3F3: "Pipeline tracking &amp; Google Meet coordination",
    tier3F4: "Complementary short-form video editing (CapCut Pro)",
    tier3F5: "Defined weekly deliverables agreed upfront",
    tier3Cta: "Discuss Growth Support ↗",
    scopeNoteTitle: "Scope &amp; availability",
    scopeNoteText: "Every collaboration is organized around agreed tasks, working hours, and realistic weekly deliverables — never unlimited availability.",
    paymentTitle: "Payment methods",
    paymentText: "PayPal or USDT (Binance TRC20/BEP20).",
    optBadge: "COMPLEMENTARY ADD-ON",
    optTitle: "Looking only for short-form video editing plans or packs?",
    optToggle: "View options +",
    blockATier: "Weekly Video Editing Plan (CapCut Pro)",
    blockASub: "Single sample video: <strong>$15 USD</strong> · Weekly plan: <strong>$65 USD / week</strong> for short-form Reels / TikTok / Shorts within agreed volume and complexity.",
    planCta: "Ask about this plan ↗",
    pack1Code: "PACK 01 · SAMPLE",
    packUnit1: "video",
    packUnit: "videos",
    pack1Note: "Ideal to test style and pacing",
    pack2Cost: "$13 USD each",
    pack3Cost: "$12 USD each",
    pack4Cost: "$11 USD each",
    packCta: "Request Pack 01 ↗",
    packCta2: "Request Pack 02 ↗",
    packCta3: "Request Pack 03 ↗",
    packCta4: "Request Pack 04 ↗",
    calcEyebrow: "VIDEO BUDGET CALCULATOR",
    calcTitle: "Estimate your weekly video budget.",
    calcDesc: "Select how many short-form videos you need per week to see the recommended rate or pack.",
    calcLabel: "Videos needed per week:",
    preset1: "1 video",
    preset5: "5 videos",
    preset10: "10 videos",
    preset20: "20 videos",
    calcCta: "Book this estimate ↗",
    faq1Q: "Do you work with international clients remotely?",
    faq1A: "Yes. I work 100% remotely with businesses, agencies, clinics, and founders internationally.",
    faq2Q: "How do we define tasks and hours?",
    faq2A: "Before starting, we agree on exact tasks, priorities, communication channels, and weekly scope so expectations stay clear.",
    faq3Q: "What payment methods do you accept?",
    faq3A: "PayPal or USDT (Binance TRC20/BEP20).",
    faq4Q: "Can I include short-form video editing?",
    faq4A: "Yes, short-form editing in CapCut Pro is available as a complementary service or separate pack with fast turnaround.",

    contactEyebrow: "08 — Contact",
    contactTitle: "Let's Make Things <span>Happen.</span>",
    contactSub: "Ready to save time, stay organized, and delegate daily operations to a reliable remote partner? Message me directly and let's discuss how I can support your business.",
    contactBtnWa: "Contact Me on WhatsApp",
    contactBtnProject: "Discuss a Collaboration",
    contactBtnServices: "Review Services",
    contactLocLabel: "Location:",
    footerLocation: "Havana, Cuba",
    footerRoles: "Digital &amp; Business Assistant <b>·</b> Administrative Support <b>·</b> Sales &amp; Client Support <b>·</b> Digital Management",
    backToTop: "Back to top ↑"
  },
  es: {
    pageTitle: "Evian Fernández Cabrera — Digital & Business Assistant | Lead It To Me",
    pageMetaDesc: "Evian Fernández Cabrera — Lead It To Me. Digital & Business Assistant ayudando a clínicas, agencias, coaches y pymes a ahorrar tiempo, mantener el orden, gestionar la comunicación con clientes y operar mejor día a día.",
    skipLink: "Saltar al contenido",

    navHome: "Inicio",
    navAbout: "Sobre mí",
    navServices: "Servicios",
    navExperience: "Experiencia",
    navPortfolio: "Prueba de trabajo",
    navPricing: "Planes",
    navContact: "Contacto",
    navCta: "Hablemos <span aria-hidden=\"true\">↗</span>",

    heroStatus: "Digital &amp; Business Assistant · Soporte Remoto",
    heroTitle: "Tu negocio necesita más que un <span>asistente.</span>",
    heroSubtitle: "Tu aliado remoto para soporte administrativo, comunicación con clientes, asistencia comercial y operaciones digitales.",
    heroValueProp: "“Ayudo a dueños de negocio a ahorrar tiempo, mantenerse organizados, gestionar la comunicación con sus clientes y mantener sus operaciones diarias funcionando con orden.”",
    whoIHelpLabel: "Apoyando a:",
    aud1: "Clínicas estéticas y dentales",
    aud2: "Agencias de marketing",
    aud3: "Coaches y consultores",
    aud4: "Pymes y empresarios",
    heroCtaPrimary: "Trabajemos juntos <span aria-hidden=\"true\">↗</span>",
    heroCtaSecondary: "Explorar mis servicios <span aria-hidden=\"true\">↘</span>",
    heroWhatsapp: "WhatsApp",
    portraitRole: "DIGITAL &amp; BUSINESS ASSISTANT",
    locationText: "La Habana, Cuba",
    remoteMode: "Remoto · Clientes internacionales",

    aboutEyebrow: "01 — Sobre mí",
    aboutTitle: "Un aliado confiable en quien <span>delegar con tranquilidad.</span>",
    metaPositionLabel: "Posicionamiento",
    metaPositionVal: "Digital &amp; Business Assistant",
    metaBrandLabel: "Marca personal",
    metaWorkModeLabel: "Colaboración",
    metaWorkModeVal: "Remoto · Equipos internacionales",
    metaLangLabel: "Idiomas",
    metaLangVal: "Inglés (Intermedio) · Español (Nativo)",
    aboutP1: "Soy Evian Fernández Cabrera, Digital &amp; Business Assistant remoto enfocado en ayudar a empresarios a mantenerse organizados, comunicarse con claridad con sus clientes y mantener sus operaciones diarias bajo control.",
    aboutP2: "Mi experiencia abarca ventas, appointment setting, comunicación con clientes y gestión de redes sociales. Esa combinación me permite apoyar no solo con tareas operativas, sino también con seguimiento de prospectos, coordinación de agendas y orden digital.",
    aboutP3: "Cuando delegas en mí obtienes actualizaciones claras, seguimiento disciplinado y una mentalidad orientada a soluciones para que puedas concentrarte en decisiones más importantes.",
    aboutP4: "Preparado para colaboraciones remotas con clínicas, agencias de marketing, coaches, consultores y negocios en crecimiento.",

    servicesEyebrow: "02 — Servicios",
    servicesTitle: "Tres áreas clave de <span>soporte empresarial.</span>",
    servicesSubtitle: "Asistencia remota estructurada para reducir tu carga operativa, mejorar el seguimiento y mantener el orden.",
    srvATitle: "Administrative Support",
    srvADesc: "Mantén tus operaciones diarias, tareas, documentos y agendas organizados y bajo control.",
    srvAL1: "Organización de tareas",
    srvAL2: "Gestión administrativa digital",
    srvAL3: "Preparación de documentos",
    srvAL4: "Investigación online",
    srvAL5: "Organización de información",
    srvAL6: "Gestión de agendas y coordinación",
    srvAL7: "Apoyo en operaciones diarias",
    srvBTitle: "Sales &amp; Client Support",
    srvBDesc: "Responde con agilidad, da seguimiento a tus prospectos y mantén una comunicación clara en tu pipeline.",
    srvBL1: "Prospección de clientes potenciales",
    srvBL2: "Lead generation",
    srvBL3: "Lead qualification",
    srvBL4: "Appointment setting",
    srvBL5: "Seguimiento de prospectos",
    srvBL6: "Gestión de mensajes y consultas",
    srvBL7: "Customer communication",
    srvBL8: "Organización de pipelines comerciales",
    srvCTitle: "Digital Management",
    srvCDesc: "Mantén una presencia digital activa y organizada con apoyo complementario en contenido y edición de vídeo corto.",
    srvCL1: "Gestión de redes sociales",
    srvCL2: "Programación y publicación de contenido",
    srvCL3: "Creación de diseños con Canva",
    srvCL4: "Copywriting",
    srvCL5: "Edición de vídeos cortos (complementario)",
    srvCL6: "Reels, TikToks y YouTube Shorts",
    srvCL7: "Organización de contenido digital",
    srvCta: "Hablar sobre este soporte ↗",
    stackEyebrow: "HERRAMIENTAS Y PLATAFORMAS",
    stackTitle: "Herramientas que uso para organizar flujos, comunicación y presencia digital",
    toolSheetsDesc: "Control y reportes en la nube",
    toolExcelDesc: "Organización y seguimiento",
    toolCrmDesc: "Gestión de pipeline y leads",
    toolWaDesc: "Comunicación y seguimiento",
    toolMeetDesc: "Coordinación de reuniones",
    toolMetaDesc: "Apoyo en campañas y captación",
    toolAiTitle: "Agentes de IA",
    toolAiDesc: "Soporte de flujos y productividad",
    toolCanvaDesc: "Diseños y piezas para redes",
    toolCapcutDesc: "Edición de vídeo complementaria",
    toolSocialsTitle: "Plataformas sociales",
    toolSocialsDesc: "Todos los canales principales",

    expEyebrow: "03 — Experiencia",
    expTitle: "Roles reales y <span>responsabilidades comprobables.</span>",
    expNote: "Experiencia documentada en prospección comercial, comunicación con clientes y gestión de redes sociales.",
    exp1Type: "Experiencia en agencia",
    exp1Role: "Appointment Setter &amp; Sales Development Representative (SDR)",
    exp1Summary: "Apoyo en prospección, cualificación de leads, seguimiento y coordinación de reuniones para clínicas estéticas mediante conversaciones comerciales claras y estructuradas.",
    exp1F1: "Prospección",
    exp1F2: "Cualificación de leads",
    exp1F3: "Outreach en frío",
    exp1F4: "Comunicación con clientes",
    exp1F5: "Manejo de objeciones",
    exp1F6: "Seguimiento de leads",
    exp1F7: "Coordinación de reuniones",
    exp1F8: "Agendamiento de citas",
    exp2Type: "Experiencia en gestión digital",
    exp2Role: "Community Management y Comunicación Digital",
    exp2Summary: "Gestión de redes sociales, organización de contenido, publicación constante y comunicación digital clara y consistente.",
    exp2F1: "Gestión de redes sociales",
    exp2F2: "Comunicación digital",
    exp2F3: "Organización de contenido",
    exp2F4: "Publicación de contenido",
    exp2F5: "Promoción de marca",
    exp3Type: "Experiencia comercial · 1 año",
    exp3Company: "Experiencia en Ventas",
    exp3Role: "Representante de Ventas",
    exp3Summary: "Un año promocionando y vendiendo electrodomésticos con atención directa al cliente, presentación clara de productos y comunicación comercial.",
    exp3F1: "Promoción de productos",
    exp3F2: "Servicio al cliente",
    exp3F3: "Comunicación de ventas",
    exp3F4: "Presentación de productos",
    exp3F5: "Interacción con clientes",
    exp4Type: "Práctica independiente complementaria",
    exp4Company: "Servicios Digitales Independientes",
    exp4Role: "Soporte por proyecto en contenido y edición",
    exp4Summary: "Trabajos independientes desarrollados en paralelo a roles de soporte empresarial: diseños gráficos, copywriting y edición de vídeo corto cuando se requiere.",
    exp4F1: "Diseños en Canva",
    exp4F2: "Copywriting",
    exp4F3: "Contenido para redes sociales",
    exp4F4: "Edición de vídeo corto",
    exp4F5: "Adaptación de contenido de marca",

    whyEyebrow: "04 — Por qué trabajar conmigo",
    whyTitle: "Soporte confiable basado en <span>hábitos claros.</span>",
    whyNote: "Lo que puedes esperar al delegar responsabilidades diarias en mí.",
    pil1Title: "Organización y responsabilidad",
    pil1Desc: "Mantengo tareas, documentos y prioridades estructurados para que nada importante se quede pendiente.",
    pil2Title: "Comunicación clara",
    pil2Desc: "Actualizaciones constantes, trato respetuoso hacia tus clientes y comunicación directa sobre cada avance.",
    pil3Title: "Adaptabilidad",
    pil3Desc: "Me adapto con facilidad a tus herramientas, flujos de trabajo y estilo de negocio en entornos remotos.",
    pil4Title: "Atención al detalle",
    pil4Desc: "Cuidado en mensajes, agendas, hojas de seguimiento y materiales publicados.",
    pil5Title: "Mentalidad orientada a soluciones",
    pil5Desc: "Más allá de señalar un problema, busco opciones prácticas para que las tareas avancen.",
    pil6Title: "Trabajo remoto",
    pil6Desc: "Preparado para colaborar de forma confiable con equipos y empresarios internacionales online.",
    pil7Title: "Compromiso con las tareas y los plazos",
    pil7Desc: "Asumo cada responsabilidad delegada con disciplina para cumplir los tiempos y expectativas acordadas.",

    proofEyebrow: "05 — Portfolio y prueba de trabajo",
    proofTitle: "Experiencia verificada, testimonios y <span>ejemplos reales.</span>",
    proofNote: "Testimonios reales, conversaciones de prospección y muestras digitales",
    gerardRole: "Jayson Studios · Director",
    proofCard2Quote: "“Evian forma parte del equipo de Appointment Setting &amp; SDR en Jayson Studios, prospectando y calificando leads para clínicas estéticas con disciplina y foco en agenda.”",
    viewLinkedin: "Ver perfil en LinkedIn ↗",
    zoomHint: "Ver captura completa ↗",
    proofChatBadge: "CONVERSACIÓN REAL · WHATSAPP",
    proofCard1Title: "Reunión agendada desde lead en frío",
    proofCard1Desc: "Prospección, manejo de objeción de agenda y llamada confirmada en Google Meet para clínica estética.",
    jaysonSub: "Appointment Setting &amp; SDR",
    proofJaysonText: "Apoyo en prospección, cualificación de leads, seguimiento y coordinación de reuniones para clínicas estéticas.",
    lunaBadge: "COMMUNITY MANAGEMENT",
    proofLunaText: "Experiencia gestionando publicación en redes sociales, comunicación digital y organización de contenido.",
    settingEyebrow: "Ejemplo de comunicación comercial",
    settingTitle: "De un lead frío a una <span>reunión agendada.</span>",
    settingDescription: "Conversación real adaptada que muestra cómo gestiono consultas comerciales: escuchar la situación de la clínica, manejar objeciones con calma y confirmar una llamada en Google Meet.",
    fact1: "etapas clave",
    fact2: "reunión cerrada",
    fact3: "días de estrategia",
    clientName: "Cliente",
    onlineStatus: "conectado",
    chatDate: "11 de noviembre",
    chatStart: "Iniciar conversación",
    chatNext: "Siguiente mensaje",
    samplesEyebrow: "Muestras seleccionadas de contenido",
    samplesTitle: "Contenido complementario y <span>edición de vídeo corto.</span>",
    portfolioNote: "Haz clic en cualquier reel para reproducirlo en pantalla completa",
    filterAll: "Todo",
    filterMedical: "Clínicas médicas y estéticas",
    filterSales: "Ventas y Appointment Setting",
    filterHealthcare: "Campañas de salud",
    filterSocial: "Contenido para redes",
    filterBrand: "Contenido de marca",
    badgeClinics: "MÉDICO",
    badgeSales: "VENTAS",
    badgeHealth: "SALUD",
    badgeSocial: "REDES",
    badgeBrand: "MARCA",
    catMedicalLabel: "Clínicas médicas y estéticas",
    catSalesLabel: "Ventas y Appointment Setting",
    catHealthLabel: "Campañas de salud",
    catSocialLabel: "Contenido para redes",
    catBrandLabel: "Contenido de marca",
    roleLabel: "Participación:",
    toolLabel: "Herramienta:",
    proj1Title: "Clínica Dental CDMX",
    proj1Desc: "Reel vertical para clínica dental en Ciudad de México con ritmo ágil, subtítulos dinámicos y enfoque en generar confianza para consultas por WhatsApp.",
    proj1Role: "Edición de vídeo corto",
    proj2Title: "Clínica Anna Lasuta Frolova",
    proj2Desc: "Vídeo vertical cuidado para respaldar la imagen visual de Clínica Anna Lasuta Frolova con encuadre limpio y narrativa orientada a la confianza médica.",
    proj2Role: "Edición y ritmo visual",
    proj3Title: "Appointment Setter · Mi Camino",
    proj3Desc: "Pieza de marca personal sobre disciplina, constancia en outreach y mentalidad estructurada enfocada en conversaciones comerciales y agenda.",
    proj3Role: "Concepto, guion y edición",
    proj4Title: "Luna Diagnostic · Cardiovascular",
    proj4Desc: "Campaña cardiovascular para Luna Diagnostic con hook emocional sobre el cuidado del corazón, subtítulos dinámicos y ritmo ágil para retención.",
    proj4Role: "Edición de vídeo de campaña",
    proj5Title: "Luna Diagnostic · Salud Preventiva",
    proj5Desc: "Pieza de concientización con la metáfora visual de un edificio colapsando para ilustrar la importancia del cuidado preventivo de la salud.",
    proj5Role: "Edición de vídeo de campaña",
    proj6VisualLabel: "Organización y publicación",
    proj6Title: "Luna Diagnostic Imaging · Presencia digital",
    proj6Desc: "Experiencia en community management cubriendo publicación, organización de contenido, comunicación digital y promoción de marca.",
    proj6Role: "Community Management",
    proj7VisualLabel: "Adaptación visual y copywriting",
    proj7Title: "Soporte independiente de contenido",
    proj7Desc: "Adaptación de piezas gráficas, copywriting para redes y contenido de formato corto para mantener una comunicación clara y consistente.",
    proj7Role: "Soporte de contenido y copy",

    processEyebrow: "06 — Proceso de trabajo",
    processTitle: "Cómo empezamos a <span>trabajar juntos.</span>",
    processNote: "Un proceso remoto claro y paso a paso, sin complicaciones innecesarias.",
    step1Num: "Paso 01",
    step1Title: "Conversación inicial",
    step1Desc: "Escríbeme por WhatsApp para una charla breve y directa sobre tu negocio y tus objetivos.",
    step2Num: "Paso 02",
    step2Title: "Entender tus necesidades",
    step2Desc: "Revisamos qué tareas, mensajes de clientes u operaciones están consumiendo tu tiempo.",
    step3Num: "Paso 03",
    step3Title: "Definir tareas y prioridades",
    step3Desc: "Acordamos responsabilidades concretas, canales, horario y entregables realistas.",
    step4Num: "Paso 04",
    step4Title: "Iniciar la colaboración",
    step4Desc: "Organizo tus herramientas y flujos de trabajo y comienzo a ejecutar con constancia.",
    step5Num: "Paso 05",
    step5Title: "Soporte continuo",
    step5Desc: "Actualizaciones claras de progreso, seguimiento de pendientes y alineación según evolucionen tus necesidades.",

    pricingEyebrow: "07 — Planes y colaboración",
    pricingTitle: "Opciones de soporte <span>estructurado.</span>",
    pricingNote: "Alcance semanal acordado previamente — sin promesas de disponibilidad ilimitada",
    tier1Name: "Starter Support",
    tier1Price: "A medida",
    tier1Unit: "según alcance",
    tier1Sub: "Para empresarios que necesitan ayuda administrativa confiable y organización diaria.",
    tier1F1: "Organización de tareas e información",
    tier1F2: "Preparación de documentos e investigación online",
    tier1F3: "Coordinación de agendas y reuniones",
    tier1F4: "Horas semanales acordadas y prioridades claras",
    tier1Cta: "Solicitar propuesta ↗",
    tier2Badge: "DESTACADO",
    tier2Name: "Business Support",
    usdWeek: "USD / semana",
    tier2Sub: "Para empresas que necesitan organización administrativa, presencia digital y gestión continua de comunicación con clientes.",
    tier2F1: "Todo lo acordado en organización y soporte administrativo",
    tier2F2: "Gestión de mensajes, consultas y comentarios",
    tier2F3: "Programación, publicación en redes y diseños en Canva",
    tier2F4: "Copywriting y seguimiento organizado de leads",
    tier2F5: "Alcance semanal claro (sin disponibilidad ilimitada)",
    tier2Cta: "Iniciar Business Support ↗",
    tier3Name: "Business Growth Support",
    tier3Sub: "Para empresas que también necesitan apoyo comercial, prospección, coordinación de reuniones y contenido complementario.",
    tier3F1: "Alcance de Business Support (comunicación y gestión digital)",
    tier3F2: "Prospección, cualificación y appointment setting",
    tier3F3: "Seguimiento de pipeline y coordinación en Google Meet",
    tier3F4: "Edición complementaria de vídeo corto (CapCut Pro)",
    tier3F5: "Entregables semanales definidos por adelantado",
    tier3Cta: "Hablar sobre Growth Support ↗",
    scopeNoteTitle: "Alcance y disponibilidad",
    scopeNoteText: "Cada colaboración se organiza en torno a tareas, horarios y entregables semanales realistas — nunca disponibilidad ilimitada.",
    paymentTitle: "Métodos de pago",
    paymentText: "PayPal o USDT (Binance TRC20/BEP20).",
    optBadge: "SERVICIO COMPLEMENTARIO",
    optTitle: "¿Buscas únicamente planes o packs de edición de vídeo corto?",
    optToggle: "Ver opciones +",
    blockATier: "Plan Semanal de Edición de Vídeo (CapCut Pro)",
    blockASub: "Vídeo individual de muestra: <strong>$15 USD</strong> · Plan semanal: <strong>$65 USD / semana</strong> para Reels / TikTok / Shorts según volumen y complejidad acordada.",
    planCta: "Consultar este plan ↗",
    pack1Code: "PACK 01 · MUESTRA",
    packUnit1: "video",
    packUnit: "videos",
    pack1Note: "Ideal para probar estilo y ritmo",
    pack2Cost: "$13 USD c/u",
    pack3Cost: "$12 USD c/u",
    pack4Cost: "$11 USD c/u",
    packCta: "Solicitar Pack 01 ↗",
    packCta2: "Solicitar Pack 02 ↗",
    packCta3: "Solicitar Pack 03 ↗",
    packCta4: "Solicitar Pack 04 ↗",
    calcEyebrow: "CALCULADORA DE VÍDEO",
    calcTitle: "Calcula tu presupuesto semanal de vídeo.",
    calcDesc: "Selecciona cuántos vídeos cortos necesitas por semana para ver la tarifa o pack recomendado.",
    calcLabel: "Vídeos necesarios por semana:",
    preset1: "1 vídeo",
    preset5: "5 vídeos",
    preset10: "10 vídeos",
    preset20: "20 vídeos",
    calcCta: "Consultar este cálculo ↗",
    faq1Q: "¿Trabajas de forma remota con clientes internacionales?",
    faq1A: "Sí. Trabajo 100% remoto con empresas, agencias, clínicas y emprendedores a nivel internacional.",
    faq2Q: "¿Cómo definimos tareas y horarios?",
    faq2A: "Antes de empezar acordamos tareas exactas, prioridades, canales de comunicación y alcance semanal para que todo esté claro.",
    faq3Q: "¿Qué métodos de pago aceptas?",
    faq3A: "PayPal o USDT (Binance TRC20/BEP20).",
    faq4Q: "¿Puedo incluir edición de vídeo corto?",
    faq4A: "Sí, la edición en CapCut Pro está disponible como servicio complementario o en packs separados.",

    contactEyebrow: "08 — Contacto",
    contactTitle: "Hagamos que las cosas <span>pasen.</span>",
    contactSub: "¿Listo para ahorrar tiempo, mantener el orden y delegar tus operaciones diarias en un aliado remoto confiable? Escríbeme directamente y conversemos cómo puedo apoyar tu negocio.",
    contactBtnWa: "Contactar por WhatsApp",
    contactBtnProject: "Hablar de una colaboración",
    contactBtnServices: "Revisar servicios",
    contactLocLabel: "Ubicación:",
    footerLocation: "La Habana, Cuba",
    footerRoles: "Digital &amp; Business Assistant <b>·</b> Soporte Administrativo <b>·</b> Ventas y Clientes <b>·</b> Gestión Digital",
    backToTop: "Volver arriba ↑"
  }
};

const waMessages = {
  en: {
    header: "https://wa.me/17029641509?text=Hello%20Evian%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20discuss%20remote%20support%20for%20my%20business.",
    hero: "https://wa.me/17029641509?text=Hello%20Evian%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20talk%20about%20remote%20business%20support.",
    tierStarter: "https://wa.me/17029641509?text=Hello%20Evian%2C%20I%27m%20interested%20in%20Starter%20Support%20(administrative%20support%20and%20organization).",
    tierBusiness: "https://wa.me/17029641509?text=Hello%20Evian%2C%20I%27m%20interested%20in%20Business%20Support%20(%2460-%2475%20USD%2Fweek).",
    tierGrowth: "https://wa.me/17029641509?text=Hello%20Evian%2C%20I%27m%20interested%20in%20Business%20Growth%20Support%20(%2490-%24100%20USD%2Fweek).",
    contactPrimary: "https://wa.me/17029641509?text=Hello%20Evian%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20discuss%20remote%20support%20for%20my%20business.",
    contactSecondary: "https://wa.me/5356595366?text=Hello%20Evian%2C%20I%20would%20like%20to%20discuss%20a%20project%20or%20remote%20collaboration.",
    floating: "https://wa.me/17029641509?text=Hello%20Evian%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20talk."
  },
  es: {
    header: "https://wa.me/17029641509?text=Hola%20Evian%2C%20vi%20tu%20portafolio%20y%20quiero%20hablar%20sobre%20soporte%20remoto%20para%20mi%20negocio.",
    hero: "https://wa.me/17029641509?text=Hola%20Evian%2C%20vi%20tu%20portafolio%20y%20me%20gustar%C3%ADa%20conversar%20sobre%20asistencia%20digital%20remota.",
    tierStarter: "https://wa.me/17029641509?text=Hola%20Evian%2C%20me%20interesa%20Starter%20Support%20(soporte%20administrativo%20y%20organizaci%C3%B3n).",
    tierBusiness: "https://wa.me/17029641509?text=Hola%20Evian%2C%20me%20interesa%20Business%20Support%20(%2460-%2475%20USD%2Fsemana).",
    tierGrowth: "https://wa.me/17029641509?text=Hola%20Evian%2C%20me%20interesa%20Business%20Growth%20Support%20(%2490-%24100%20USD%2Fsemana).",
    contactPrimary: "https://wa.me/17029641509?text=Hola%20Evian%2C%20vi%20tu%20portafolio%20y%20quiero%20hablar%20sobre%20soporte%20remoto%20para%20mi%20negocio.",
    contactSecondary: "https://wa.me/5356595366?text=Hola%20Evian%2C%20quiero%20hablar%20contigo%20sobre%20una%20colaboraci%C3%B3n%20remota.",
    floating: "https://wa.me/17029641509?text=Hola%20Evian%2C%20vi%20tu%20portafolio%20y%20quiero%20conversar%20contigo."
  }
};

let currentLanguage = "en";
let conversation = englishConversation;
let currentMsgIndex = 0;

/* WHATSAPP CASE STUDY SIMULATOR */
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
  if (currentMsgIndex >= conversation.length) {
    nextButton.disabled = true;
    nextButton.textContent = currentLanguage === "en" ? "Conversation complete" : "Conversación completa";
    return;
  }
  addBubble(conversation[currentMsgIndex]);
  currentMsgIndex += 1;
  if (currentMsgIndex === conversation.length) {
    nextButton.textContent = currentLanguage === "en" ? "Completed" : "Finalizado";
  }
}

if (startButton && nextButton) {
  startButton.addEventListener("click", () => {
    stage.querySelectorAll(".bubble").forEach((b) => b.remove());
    currentMsgIndex = 0;
    startButton.textContent = currentLanguage === "en" ? "Restart" : "Reiniciar";
    nextButton.disabled = false;
    nextButton.textContent = currentLanguage === "en" ? "Next message" : "Siguiente mensaje";
    playNext();
  });
  nextButton.addEventListener("click", playNext);
}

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
  presetButtons.forEach((btn) => {
    btn.addEventListener("click", () => updateCalculator(btn.dataset.qty));
  });
}

/* LANGUAGE SWITCHER (EN PRIMARY / ES SECONDARY) */
const languageToggle = document.querySelector("#languageToggle");

function applyLanguage(language) {
  const dict = translations[language] || translations.en;
  currentLanguage = language === "es" ? "es" : "en";
  document.documentElement.lang = currentLanguage;
  document.title = dict.pageTitle;

  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute("content", dict.pageMetaDesc);

  conversation = currentLanguage === "en" ? englishConversation : spanishConversation;
  if (stage) {
    stage.querySelectorAll(".bubble").forEach((b) => b.remove());
  }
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
    languageToggle.setAttribute(
      "aria-label",
      currentLanguage === "en" ? "Cambiar a español" : "Switch to English"
    );
  }

  if (numberInput) {
    updateCalculator(numberInput.value);
  }

  localStorage.setItem("portfolio-language", currentLanguage);
}

if (languageToggle) {
  languageToggle.addEventListener("click", () => {
    applyLanguage(currentLanguage === "en" ? "es" : "en");
  });
}

/* MOBILE NAVIGATION DRAWER */
const menuToggle = document.querySelector("#menuToggle");
const siteNav = document.querySelector("#siteNav");

function closeMenu() {
  if (!menuToggle || !siteNav) return;
  siteNav.classList.remove("open");
  menuToggle.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", currentLanguage === "en" ? "Open menu" : "Abrir menú");
}

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("open");
    menuToggle.classList.toggle("open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen
        ? (currentLanguage === "en" ? "Close menu" : "Cerrar menú")
        : (currentLanguage === "en" ? "Open menu" : "Abrir menú")
    );
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("click", (e) => {
    if (!siteNav.contains(e.target) && !menuToggle.contains(e.target)) {
      closeMenu();
    }
  });
}

/* PORTFOLIO CATEGORY FILTERS */
const filterButtons = document.querySelectorAll(".filter-btn");
const portfolioItems = document.querySelectorAll(".portfolio-item");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;
    filterButtons.forEach((b) => {
      const isActive = b === btn;
      b.classList.toggle("active", isActive);
      b.setAttribute("aria-selected", String(isActive));
    });
    portfolioItems.forEach((item) => {
      const show = filter === "all" || item.dataset.category === filter;
      item.classList.toggle("hidden", !show);
    });
  });
});

/* SCROLL REVEAL */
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
    { threshold: 0.1 }
  );
  document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));
} else {
  document.querySelectorAll(".reveal").forEach((el) => el.classList.add("in-view"));
}

/* VIDEO REEL HOVER PREVIEW & LIGHTBOX MODAL */
const videoModal = document.querySelector("#videoModal");
const modalVideo = document.querySelector("#modalVideo");
const modalTitle = document.querySelector("#modalTitle");

function openReelModal(src, title) {
  if (!videoModal || !modalVideo) return;
  if (modalTitle) modalTitle.textContent = title;
  modalVideo.src = src;
  videoModal.classList.add("open");
  videoModal.setAttribute("aria-hidden", "false");
  modalVideo.play().catch(() => {});
}

function closeReelModal() {
  if (!videoModal || !modalVideo) return;
  modalVideo.pause();
  modalVideo.removeAttribute("src");
  modalVideo.load();
  videoModal.classList.remove("open");
  videoModal.setAttribute("aria-hidden", "true");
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
    const titleEl = card.querySelector("h3");
    if (src) openReelModal(src, titleEl ? titleEl.textContent : "Reel");
  });
});

document.querySelectorAll("[data-close-modal]").forEach((el) => {
  el.addEventListener("click", closeReelModal);
});

/* WHATSAPP SCREENSHOT LIGHTBOX */
const imageModal = document.querySelector("#imageModal");
const openChatProofBtn = document.querySelector("#openChatProof");

function closeImageModal() {
  if (!imageModal) return;
  imageModal.classList.remove("open");
  imageModal.setAttribute("aria-hidden", "true");
}

if (openChatProofBtn && imageModal) {
  openChatProofBtn.addEventListener("click", () => {
    imageModal.classList.add("open");
    imageModal.setAttribute("aria-hidden", "false");
  });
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

/* SCROLL PROGRESS BAR */
const scrollProgress = document.querySelector("#scrollProgress");
if (scrollProgress) {
  let ticking = false;
  const updateProgress = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
    scrollProgress.style.width = `${pct.toFixed(2)}%`;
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
  updateProgress();
}

/* CURSOR SPOTLIGHT GLOW ON CARDS */
if (!prefersReducedMotion && window.matchMedia("(hover: hover)").matches) {
  document.querySelectorAll(".glass-card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${((e.clientX - rect.left) / rect.width) * 100}%`);
      card.style.setProperty("--my", `${((e.clientY - rect.top) / rect.height) * 100}%`);
    });
  });
}

/* ACTIVE NAV LINK ON SCROLL */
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
          link.classList.toggle("active", link.getAttribute("href") === id);
        });
      });
    },
    { rootMargin: "-40% 0px -50% 0px" }
  );
  sections.forEach((sec) => navObserver.observe(sec));
}

/* INITIALIZE SAVED LANGUAGE (DEFAULT: EN) */
const savedLanguage = localStorage.getItem("portfolio-language");
applyLanguage(savedLanguage === "es" ? "es" : "en");
