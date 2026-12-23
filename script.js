/* ==========================================================
   EVIAN FERNÁNDEZ — Multi-specialty Portfolio
   Virtual Assistant · Appointment Setting · Social Media · Video Editing
   Zero dependencies · Lightweight · Full EN / ES i18n
   ========================================================== */

/* ==========================================================
   EVIAN FERNÁNDEZ — Portfolio data (EN / ES)
   Multi-page: Virtual Assistant · Appointment Setting ·
   Social Media Management · Video Editing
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

    brandRoleVA: "Virtual Assistant",
    brandRoleAS: "Appointment Setting",
    brandRoleSM: "Social Media Management",
    brandRoleVE: "Video Editing",
    navVA: "Virtual Assistant",
    navAS: "Appointment Setting",
    navSM: "Social Media",
    navVE: "Video Editing",
    navContact: "Contact",
    navAria: "Primary navigation",
    footerNavAria: "Footer navigation",
    brandAria: "Evian Fernández — Home",
    navCta: "Let's talk <span aria-hidden=\"true\">↗</span>",

    heroStatus: "Available for remote opportunities",
    heroCtaPrimary: "Hire me <span aria-hidden=\"true\">↗</span>",
    heroCtaSecondary: "View my work <span aria-hidden=\"true\">↓</span>",
    heroMeta: "Spanish native · English intermediate · Remote worldwide",
    heroCardLabel: "I can take this off your plate",
    heroAltVA: "Evian Fernández — Virtual Assistant, Customer Support and Administrative Support",
    heroAltAS: "Evian Fernández — Appointment Setter and Sales Development Representative",
    heroAltSM: "Evian Fernández — Social Media Management and Content Support",
    heroAltVE: "Evian Fernández — Short-form Video Editor",

    heroKicker: "Virtual Assistant · Customer Support · Administrative Support",
    heroTitle: "Your reliable <em>virtual assistant.</em>",
    heroSubtitle:
      "I help businesses save time, stay organized and provide better customer experiences through reliable remote assistance.",
    heroDesc:
      "I help entrepreneurs, agencies and small businesses save time by taking care of customer communication, administrative tasks, lead management and digital support.",
    heroAudienceLabel: "Built for",
    heroAudience:
      "small businesses, marketing agencies, entrepreneurs, digital businesses and independent professionals.",
    heroCard1: "Customer support",
    heroCard2: "Administrative tasks",
    heroCard3: "Lead follow-up &amp; scheduling",

    asHeroKicker: "Appointment Setting · Sales Development · Lead Qualification",
    asHeroTitle: "More booked meetings, <em>less busywork.</em>",
    asHeroLead:
      "I help clinics, agencies and service businesses fill their calendar with qualified conversations — from first outreach to a confirmed appointment.",
    asHeroDesc:
      "Structured prospecting, respectful follow-up and an organized pipeline, so no interested lead is left waiting.",
    asHeroAudienceLabel: "Built for",
    asHeroAudience: "aesthetic clinics, agencies, consultants and service businesses that rely on booked calls.",
    asHeroCard1: "Prospecting &amp; lead research",
    asHeroCard2: "Qualification &amp; follow-up",
    asHeroCard3: "Appointment scheduling",

    smHeroKicker: "Social Media Management · Content · Community",
    smHeroTitle: "Your social media, <em>organized and consistent.</em>",
    smHeroLead:
      "I help clinics, brands and small businesses keep their channels active with organized publishing, clear messaging and content that matches their image.",
    smHeroDesc:
      "From content planning and Canva graphics to community management and short-form video, I take care of the day-to-day so your brand shows up consistently.",
    smHeroAudienceLabel: "Built for",
    smHeroAudience: "clinics, health brands, local businesses, creators and independent professionals.",
    smHeroCard1: "Content planning &amp; publishing",
    smHeroCard2: "Community management",
    smHeroCard3: "Canva graphics &amp; copywriting",

    veHeroKicker: "Video Editing · Short-form Content · CapCut Pro",
    veHeroTitle: "Short-form videos that <em>hold attention.</em>",
    veHeroLead:
      "I edit vertical reels for clinics, health brands and creators — with clean pacing, dynamic captions and a clear message from the first seconds.",
    veHeroDesc:
      "From hook to final export, I turn raw clips into polished Reels, TikTok and Shorts with dynamic captions and a rhythm built for retention.",
    veHeroAudienceLabel: "Built for",
    veHeroAudience: "clinics, healthcare brands, coaches, creators and small businesses that publish short-form video.",
    veHeroCard1: "Reels · TikTok · Shorts",
    veHeroCard2: "Hooks, captions &amp; sound",
    veHeroCard3: "Clean, brand-aligned edits",

    aboutEyebrow: "About me",
    servicesEyebrow: "Services",
    expEyebrow: "Experience",
    workEyebrow: "My work",
    whyEyebrow: "Why work with me",
    plansEyebrow: "Work together",
    faqEyebrow: "FAQ",
    contactEyebrow: "Contact",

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
    aboutP3: "I'm proactive, adaptable, responsible and always willing to learn new tools and processes.",
    aboutP4: "I speak Spanish fluently and have an intermediate level of English.",
    aboutP5:
      "My background also includes social media management and short-form video editing, which lets me support both administrative and customer-facing tasks — and keep an eye for detail on everything your customers see.",
    aboutCta: "Let's talk about your business <span aria-hidden=\"true\">→</span>",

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

    asSrvTitle: "From first contact to <em>booked meeting.</em>",
    asSrvNote: "A structured appointment-setting process adapted to your offer, your audience and your calendar.",
    asSrv1Title: "Prospecting &amp; Lead Research",
    asSrv1Desc: "Identifying and organizing potential clients that fit your ideal customer profile.",
    asSrv1L1: "Prospect research",
    asSrv1L2: "Lead generation",
    asSrv1L3: "Lead list organization",
    asSrv1L4: "CRM updates",
    asSrv2Title: "Outreach &amp; Qualification",
    asSrv2Desc: "Starting respectful conversations and asking the right questions to identify real interest.",
    asSrv2L1: "Cold outreach",
    asSrv2L2: "Lead qualification",
    asSrv2L3: "Objection handling",
    asSrv2L4: "Commercial conversations",
    asSrv3Title: "Follow-up &amp; Pipeline",
    asSrv3Desc: "Consistent follow-up that keeps warm leads moving forward without pressure.",
    asSrv3L1: "Follow-up",
    asSrv3L2: "Customer communication",
    asSrv3L3: "Sales pipeline organization",
    asSrv3L4: "Lead status updates",
    asSrv4Title: "Appointment Scheduling",
    asSrv4Desc: "Coordinating calendars and confirming meetings so your agenda stays full and organized.",
    asSrv4L1: "Appointment scheduling",
    asSrv4L2: "Meeting coordination",
    asSrv4L3: "Calendar organization",
    asSrv4L4: "Confirmation &amp; reminders",

    smSrvTitle: "A consistent presence, <em>without the daily chaos.</em>",
    smSrvNote: "Practical social media support built on real community-management and content experience.",
    smSrv1Title: "Content Planning &amp; Organization",
    smSrv1Desc: "A clear plan for what to publish, when and on which channel.",
    smSrv1L1: "Content calendar &amp; organization",
    smSrv1L2: "Content ideas",
    smSrv1L3: "Publishing schedule",
    smSrv1L4: "Brand messaging consistency",
    smSrv2Title: "Publishing &amp; Community Management",
    smSrv2Desc: "Day-to-day channel management and audience communication.",
    smSrv2L1: "Social media management",
    smSrv2L2: "Content publishing",
    smSrv2L3: "Digital communication",
    smSrv2L4: "Brand promotion",
    smSrv3Title: "Social Graphics &amp; Copywriting",
    smSrv3Desc: "Visuals and captions that keep your brand clear and recognizable.",
    smSrv3L1: "Canva designs",
    smSrv3L2: "Copywriting",
    smSrv3L3: "Social media content",
    smSrv3L4: "Brand content adaptation",
    smSrv4Title: "Short-form Video Support",
    smSrv4Desc: "Vertical video for Reels, TikTok and Shorts — edited to match your brand.",
    smSrv4L1: "Short-form video editing",
    smSrv4L2: "Dynamic captions",
    smSrv4L3: "Reels · TikTok · Shorts",
    smSrv4L4: "Poster · Reel delivery",
    smSrv4Link: "See video editing portfolio <span aria-hidden=\"true\">→</span>",

    veSrvTitle: "Edits that look clean and <em>keep people watching.</em>",
    veSrvNote: "Short-form video support from hook to final export — in CapCut Pro.",
    veSrv1Title: "Reels, TikTok &amp; Shorts",
    veSrv1Desc: "Vertical videos built for mobile: clean framing, smooth pacing and a polished finish.",
    veSrv1L1: "Short-form video editing",
    veSrv1L2: "Vertical format (9:16)",
    veSrv1L3: "Clean pacing &amp; transitions",
    veSrv1L4: "Brand-aligned style",
    veSrv2Title: "Hooks &amp; Dynamic Captions",
    veSrv2Desc:
      "The first seconds decide whether people stay. Captions make every message easy to follow on mute.",
    veSrv2L1: "Visual &amp; sound hooks",
    veSrv2L2: "Dynamic subtitles",
    veSrv2L3: "Animations &amp; SFX",
    veSrv2L4: "Color &amp; rhythm",
    veSrv3Title: "Story &amp; Scripting",
    veSrv3Desc: "A clear message and structure so each video has a purpose.",
    veSrv3L1: "Concept &amp; scripting",
    veSrv3L2: "Storytelling",
    veSrv3L3: "Message structuring",
    veSrv3L4: "Audience-focused angle",
    veSrv4Title: "Clinic &amp; Campaign Videos",
    veSrv4Desc: "Videos for clinics and health brands that inform, raise awareness and build trust.",
    veSrv4L1: "Clinic &amp; healthcare content",
    veSrv4L2: "Trust-building messages",
    veSrv4L3: "Awareness campaigns",
    veSrv4L4: "Poster · Reel delivery",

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

    asExpTitle: "Experience in <em>real conversations.</em>",
    asExpNote: "Hands-on appointment setting and sales experience with clinics and customers.",
    smExpTitle: "Where I've <em>done this work.</em>",
    smExpNote: "Real roles and project work in community management, publishing and content creation.",
    veExpTitle: "Editing rooted in <em>real projects.</em>",
    veExpNote: "Real videos edited for clinics, health campaigns and a personal brand — check the work below.",

    workTitle: "Selected work &amp; <em>real proof.</em>",
    workNote: "A selection of real projects and a real conversation that show how I support businesses day to day.",
    asWorkTitle: "Proof, not <em>promises.</em>",
    asWorkNote:
      "A real WhatsApp conversation and a personal brand reel that show how I communicate, follow up and structure outreach.",
    smWorkTitle: "Content that keeps brands <em>present.</em>",
    smWorkNote:
      'Two examples of social presence and brand content support. For video samples, visit my <a class="inline-link" href="video-editing.html">Video Editing portfolio</a>.',
    veWorkTitle: "Selected reels &amp; <em>campaign videos.</em>",
    veWorkNote: "Click any card to play the full video. Filter by sector to see the style that fits your brand.",

    filterAll: "All work",
    filterClinics: "Clinics",
    filterHealthcare: "Healthcare",
    filterBrand: "Personal brand",
    filterAria: "Filter portfolio projects",
    badgeMedical: "Medical",
    badgeSales: "Sales",
    badgeHealthcare: "Healthcare",
    badgeSocial: "Social media",
    badgeBrand: "Brand",
    badgePersonal: "Personal brand",
    catVideoLabel: "Video editing",
    catSocialLabel: "Social &amp; brand content",
    catPersonalLabel: "Personal brand",
    roleLabel: "My contribution",
    toolPoster: "Poster · Reel",
    proj1Title: "Clínica Dental CDMX",
    proj1Desc:
      "Vertical reel for a dental clinic in Mexico City, built with agile pacing, dynamic captions and a clear trust-building message.",
    proj1Role: "Short-form video editing",
    playProj1: "Play Clínica Dental CDMX video",
    proj2Title: "Clínica Anna Lasuta Frolova",
    proj2Desc:
      "Refined vertical video designed to support the clinic's visual image with clean framing and calm, trust-oriented storytelling.",
    proj2Role: "Video editing &amp; visual pacing",
    playProj2: "Play Clínica Anna Lasuta Frolova video",
    proj3Title: "Appointment Setter · My Journey",
    proj3Desc:
      "Personal brand piece about the appointment-setting journey: discipline, consistent outreach and a structured approach to commercial conversations.",
    proj3Role: "Concept, scripting &amp; editing",
    playProj3: "Play Appointment Setter · My Journey video",
    proj4Title: "Luna Diagnostic · Cardiovascular",
    proj4Desc:
      "Cardiovascular awareness campaign with an emotional hook on heart health, dynamic subtitles and clear pacing for retention.",
    proj4Role: "Campaign video editing",
    playProj4: "Play Luna Diagnostic Cardiovascular video",
    proj5Title: "Luna Diagnostic · Preventive Health",
    proj5Desc:
      "Awareness piece using the visual metaphor of a collapsing building to show the importance of preventive care, with a strong opening hook and a clear message.",
    proj5Role: "Campaign video editing",
    playProj5: "Play Luna Diagnostic Preventive Health video",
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

    proofEyebrow: "Real conversation · Lead follow-up",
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
    chatAria: "Interactive WhatsApp conversation simulation",
    modalCloseVideo: "Close video",
    modalCloseImage: "Close screenshot",

    exploreEyebrow: "Explore other portfolios",
    exploreTitle: "Looking for a different kind of support?",
    exploreVA: "Virtual Assistant",
    exploreVADesc: "Customer support, admin, lead management and digital support.",
    exploreAS: "Appointment Setting",
    exploreASDesc: "Prospecting, qualification and booked meetings.",
    exploreSM: "Social Media Management",
    exploreSMDesc: "Content organization, publishing, community and Canva graphics.",
    exploreVE: "Video Editing",
    exploreVEDesc: "Short-form reels and campaign videos in CapCut Pro.",
    exploreLink: "View portfolio <span aria-hidden=\"true\">→</span>",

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
    why5Desc: "A working schedule we agree on together, with room to adapt when your priorities shift.",
    why6Title: "Commitment to continuous improvement",
    why6Desc: "I stay open to feedback and keep learning new tools and processes to deliver better support.",
    whyFoot: "No 24/7 promises — just clear commitments, honest communication and dependable work.",

    plansTitle: "Work together, <em>your way.</em>",
    plansNote:
      "Choose a starting point. Every package is adapted to your tasks, schedule and workload — and the rate is agreed directly on WhatsApp.",
    plan1Name: "Basic Assistance",
    plan1Tag: "For everyday admin and organization.",
    plan1For: "For simple administrative tasks and keeping your day-to-day organized.",
    plan1F1: "Data entry &amp; information management",
    plan1F2: "Email organization",
    plan1F3: "Scheduling &amp; calendar assistance",
    plan1F4: "Agreed task list &amp; regular check-ins",
    plan1Cta: "Discuss Basic Assistance <span aria-hidden=\"true\">↗</span>",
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
    plan2Cta: "Discuss Business Support <span aria-hidden=\"true\">↗</span>",
    plan3Name: "Full Virtual Assistance",
    plan3Tag: "Complete administrative, support and digital help.",
    plan3For:
      "Administrative support, customer service and digital tasks combined for businesses that need it all.",
    plan3F1: "Everything in Business Support",
    plan3F2: "Administrative support &amp; inbox management",
    plan3F3: "Social media assistance &amp; basic content",
    plan3F4: "Short-form video editing",
    plan3F5: "Basic website support",
    plan3Cta: "Discuss Full Assistance <span aria-hidden=\"true\">↗</span>",
    plansNoteText:
      "<strong>Customizable packages.</strong> Scope, schedule and rate are agreed together on WhatsApp according to your workload and the tasks you need. No package includes unlimited work.",
    plansCta: "Let's discuss your needs <span aria-hidden=\"true\">↗</span>",
    plansCtaNote: "Not sure which package fits? Tell me what you need and I'll recommend the best option.",

    asPlansTitle: "Let's fill your <em>calendar.</em>",
    asPlansNote: "Choose the support that fits your stage. Scope and rate are agreed directly on WhatsApp.",
    asPlan1Name: "Prospecting Support",
    asPlan1Tag: "For building a steady flow of potential clients.",
    asPlan1For: "For businesses that need an organized lead list before outreach starts.",
    asPlan1F1: "Prospect research &amp; lead generation",
    asPlan1F2: "Lead list organization",
    asPlan1F3: "CRM updates",
    asPlan1F4: "Agreed task list &amp; regular check-ins",
    asPlan1Cta: "Discuss Prospecting <span aria-hidden=\"true\">↗</span>",
    asPlan2Name: "Appointment Setting",
    asPlan2Tag: "For turning conversations into booked meetings.",
    asPlan2For: "For clinics, agencies and service businesses that need more qualified calls on the calendar.",
    asPlan2F1: "Cold outreach &amp; follow-up",
    asPlan2F2: "Lead qualification",
    asPlan2F3: "Objection handling",
    asPlan2F4: "Appointment scheduling &amp; confirmation",
    asPlan2F5: "Sales pipeline organization",
    asPlan2Cta: "Discuss Appointment Setting <span aria-hidden=\"true\">↗</span>",
    asPlan3Name: "Full Sales Development Support",
    asPlan3Tag: "For an organized pipeline from first touch to booked call.",
    asPlan3For: "For teams that want prospecting, outreach and scheduling handled as one structured process.",
    asPlan3F1: "Everything in Appointment Setting",
    asPlan3F2: "Prospecting &amp; lead research",
    asPlan3F3: "Commercial conversation support",
    asPlan3F4: "CRM &amp; pipeline organization",
    asPlan3F5: "Agreed scope &amp; schedule",
    asPlan3Cta: "Discuss Full SDR Support <span aria-hidden=\"true\">↗</span>",

    smPlansTitle: "Let's make your brand <em>show up.</em>",
    smPlansNote: "Pick a starting point. Scope, schedule and rate are agreed directly on WhatsApp.",
    smPlan1Name: "Content Organization",
    smPlan1Tag: "For brands that need a clear publishing plan.",
    smPlan1For: "For getting your content calendar, files and publishing routine in order.",
    smPlan1F1: "Content calendar &amp; organization",
    smPlan1F2: "Publishing schedule",
    smPlan1F3: "Content ideas",
    smPlan1F4: "Agreed task list &amp; regular check-ins",
    smPlan1Cta: "Discuss Content Organization <span aria-hidden=\"true\">↗</span>",
    smPlan2Name: "Community &amp; Publishing",
    smPlan2Tag: "For keeping your channels active and your audience attended.",
    smPlan2For: "For businesses that need consistent publishing and day-to-day digital communication.",
    smPlan2F1: "Social media management",
    smPlan2F2: "Content publishing",
    smPlan2F3: "Digital communication",
    smPlan2F4: "Brand promotion",
    smPlan2F5: "Agreed schedule &amp; scope",
    smPlan2Cta: "Discuss Community &amp; Publishing <span aria-hidden=\"true\">↗</span>",
    smPlan3Name: "Content + Video",
    smPlan3Tag: "For a complete presence: graphics, copy and short-form video.",
    smPlan3For: "For brands that want their social graphics, captions and reels handled in one place.",
    smPlan3F1: "Everything in Community &amp; Publishing",
    smPlan3F2: "Canva designs &amp; copywriting",
    smPlan3F3: "Brand content adaptation",
    smPlan3F4: "Short-form video editing",
    smPlan3F5: "Agreed scope &amp; schedule",
    smPlan3Cta: "Discuss Content + Video <span aria-hidden=\"true\">↗</span>",

    vePlansTitle: "Flexible editing, <em>built around your volume.</em>",
    vePlansNote:
      "Packs for a steady flow of content. The rate is agreed directly on WhatsApp based on volume, video length and complexity.",
    vePlansEyebrow: "Packs &amp; planner",
    pack1Code: "Pack 01 · Sample",
    packUnit1: "video",
    packUnit: "videos",
    pack1Note: "Ideal to test style and pacing",
    packCta: "Request Pack 01 <span aria-hidden=\"true\">↗</span>",
    pack2Code: "Pack 02 · Creator",
    pack2Note: "For creators publishing every week",
    packCta2: "Request Pack 02 <span aria-hidden=\"true\">↗</span>",
    pack3Code: "Pack 03 · Pro",
    pack3Note: "For brands with a steady content rhythm",
    packCta3: "Request Pack 03 <span aria-hidden=\"true\">↗</span>",
    pack4Code: "Pack 04 · Master",
    pack4Note: "For high-volume content and agencies",
    packCta4: "Request Pack 04 <span aria-hidden=\"true\">↗</span>",
    vePacksNote:
      "Packs are accumulable within the same month. Need more than 20 videos? Tell me and I'll prepare a custom plan.",
    calcEyebrow: "Video volume planner",
    calcTitle: "How many videos do you need?",
    calcDesc:
      "Move the slider or type a number to see the suggested pack. I'll send you a personalized quote on WhatsApp.",
    calcLabel: "Videos you need:",
    calcRangeAria: "Video count slider",
    calcNumberAria: "Exact video count",
    preset1: "1 video",
    preset5: "5 videos",
    preset10: "10 videos",
    preset20: "20 videos",
    calcCta: "Request my quote on WhatsApp <span aria-hidden=\"true\">↗</span>",
    calcBadgeCustom: "Custom volume plan",
    calcMaxPlus: "20+",
    calcSuggestion: "For {n} videos, the suggested pack is {pack}.",
    calcCustomText: "For {n} videos, I'll prepare a custom plan.",
    calcQuoteNote: "The rate is agreed directly on WhatsApp.",

    faqTitle: "Quick <em>answers.</em>",
    faqNote: "Still have a question? Message me and I'll get back to you.",
    faqCta: "Ask me directly <span aria-hidden=\"true\">→</span>",
    faq1Q: "Do you work with international clients?",
    faq1A:
      "Yes. I work fully remotely with businesses, agencies and founders internationally. I speak Spanish natively and have an intermediate level of English.",
    faq2Q: "How do we define tasks and hours?",
    faq2A:
      "Before starting, we agree on exact tasks, priorities, communication channels, working hours and weekly scope so expectations are clear.",
    faq3Q: "How is the rate decided?",
    faq3A:
      "Every project is quoted individually. After a short conversation about your tasks, schedule and workload, I send you a clear proposal by WhatsApp. No package includes unlimited work.",
    faq4Q: "What payment methods do you accept?",
    faq4A: "PayPal or USDT (Binance TRC20/BEP20).",
    faq5Q: "Can I include short-form video editing?",
    faq5A:
      "Yes. Short-form video editing has its own portfolio page with reels, packs and a volume planner — and it can also be combined with a virtual assistance package.",

    asFaq1Q: "What does appointment setting include?",
    asFaq1A:
      "Prospecting and lead research, cold outreach, lead qualification, objection handling, follow-up and scheduling confirmed meetings on your calendar.",
    asFaq2Q: "Which businesses do you work with?",
    asFaq2A:
      "I have hands-on experience prospecting and qualifying leads for aesthetic clinics, and the same process adapts well to agencies, consultants and service businesses that rely on booked calls.",
    asFaq3Q: "Do you follow a script or adapt to our offer?",
    asFaq3A:
      "I adapt to your offer, ideal client profile and tone of voice. If you already use a script or playbook, I follow it and suggest improvements based on real conversations.",
    asFaq4Q: "How is the rate decided?",
    asFaq4A:
      "Every project is quoted individually. After a short conversation about your goals, channels and outreach volume, I send you a clear proposal by WhatsApp. No package includes unlimited work.",
    smFaq1Q: "Which platforms do you manage?",
    smFaq1A:
      "Instagram, Facebook, TikTok and LinkedIn, depending on where your audience is. We agree on the channels and publishing rhythm before starting.",
    smFaq2Q: "Do you create the content as well?",
    smFaq2A:
      "Yes. I can organize your content calendar, design social graphics in Canva, write captions and adapt brand content — or edit short-form video for Reels, TikTok and Shorts.",
    smFaq3Q: "How do you handle community management?",
    smFaq3A:
      "I take care of publishing and day-to-day digital communication: replying to comments and messages in your tone of voice, keeping brand promotion consistent and flagging anything that needs your decision.",
    smFaq4Q: "How is the rate decided?",
    smFaq4A:
      "Every project is quoted individually. After a short conversation about your channels, publishing rhythm and workload, I send you a clear proposal by WhatsApp. No package includes unlimited work.",

    veFaq1Q: "What video formats do you edit?",
    veFaq1A: "Short-form vertical videos: Instagram Reels, TikTok and YouTube Shorts. I edit in CapCut Pro.",
    veFaq2Q: "Do you add captions, hooks and sound effects?",
    veFaq2A:
      "Yes. A strong opening hook, dynamic captions, animations, sound effects, color and clean pacing are part of every short-form edit.",
    veFaq3Q: "What do you need from me to start?",
    veFaq3A:
      "Your footage or clips, brand colors and logo if you have them, the message you want to share and any reference videos you like.",
    veFaq4Q: "How do volume and rates work?",
    veFaq4A:
      "Tell me how many videos you need and what kind of content. I'll recommend a pack and send you a clear quote on WhatsApp before we start. No pack includes unlimited work.",
    veFaq5Q: "How fast are videos delivered?",
    veFaq5A:
      "Delivery timing is agreed before we start, based on the scope and volume of the edit. For larger packs, we set a delivery schedule together so you always know what to expect.",

    contactTitle: "Let's work <em>together.</em>",
    contactText: "Looking for someone reliable to support your business? Let's talk about how I can help.",
    copyEmail: "Copy email",
    copyEmailAria: "Copy email address",
    copySuccess: "Email copied!",
    copyError: "Could not copy. Please copy it manually.",
    contactBtnEmail: "Email me <span aria-hidden=\"true\">↗</span>",
    contactBtnWa: "Message on WhatsApp <span aria-hidden=\"true\">↗</span>",
    stepsLabel: "Getting started is simple",
    step1Title: "Tell me what you need",
    step1Desc:
      "Send a short message by email or WhatsApp about your business and the tasks you'd like to delegate.",
    step2Title: "We define the scope",
    step2Desc: "We agree on tasks, schedule and the package that fits your workload — no surprises.",
    step3Title: "I get to work",
    step3Desc: "You get reliable support, organized updates and a clear point of contact.",
    metaEmailLabel: "Email",
    metaWaLabel: "WhatsApp",
    metaWa2Label: "Alternate WhatsApp",
    metaLocLabel: "Based in",
    metaLocVal: "Havana, Cuba · Remote worldwide",
    footerRoles: "Virtual Assistant · Appointment Setting · Social Media · Video Editing",
    backToTop: "Back to top ↑",
    floatingAria: "Contact on WhatsApp"
  },

  es: {
    pageTitle: "Evian Fernández | Asistente Virtual y Atención al Cliente",
    pageMetaDesc:
      "Asistente virtual hispanohablante con servicios de atención al cliente, apoyo administrativo remoto y gestión de leads para pequeñas empresas, agencias y emprendedores.",
    ogTitle: "Evian Fernández | Tu asistente virtual confiable",
    ogDesc:
      "Atención al cliente, apoyo administrativo, gestión de leads y soporte digital para pequeñas empresas, agencias y emprendedores.",
    skipLink: "Saltar al contenido",

    brandRoleVA: "Asistente Virtual",
    brandRoleAS: "Appointment Setting",
    brandRoleSM: "Gestión de Redes Sociales",
    brandRoleVE: "Edición de Video",
    navVA: "Asistente Virtual",
    navAS: "Appointment Setting",
    navSM: "Redes Sociales",
    navVE: "Edición de Video",
    navContact: "Contacto",
    navAria: "Navegación principal",
    footerNavAria: "Navegación del pie de página",
    brandAria: "Evian Fernández — Inicio",
    navCta: "Hablemos <span aria-hidden=\"true\">↗</span>",

    heroStatus: "Disponible para oportunidades remotas",
    heroCtaPrimary: "Contrátame <span aria-hidden=\"true\">↗</span>",
    heroCtaSecondary: "Ver mi trabajo <span aria-hidden=\"true\">↓</span>",
    heroMeta: "Español nativo · Inglés intermedio · Remoto en todo el mundo",
    heroCardLabel: "Puedo quitarte esto de encima",
    heroAltVA: "Evian Fernández — Asistente Virtual, Atención al Cliente y Apoyo Administrativo",
    heroAltAS: "Evian Fernández — Appointment Setter y Representante de Desarrollo de Ventas",
    heroAltSM: "Evian Fernández — Gestión de Redes Sociales y Apoyo de Contenido",
    heroAltVE: "Evian Fernández — Editor de Video Corto",

    heroKicker: "Asistente Virtual · Atención al Cliente · Apoyo Administrativo",
    heroTitle: "Tu asistente virtual <em>confiable.</em>",
    heroSubtitle:
      "Ayudo a negocios a ahorrar tiempo, mantenerse organizados y ofrecer mejores experiencias a sus clientes mediante asistencia remota confiable.",
    heroDesc:
      "Ayudo a emprendedores, agencias y pequeñas empresas a ahorrar tiempo encargándome de la comunicación con clientes, las tareas administrativas, la gestión de leads y el soporte digital.",
    heroAudienceLabel: "Diseñado para",
    heroAudience:
      "pequeñas empresas, agencias de marketing, emprendedores, negocios digitales y profesionales independientes.",
    heroCard1: "Atención al cliente",
    heroCard2: "Tareas administrativas",
    heroCard3: "Seguimiento de leads y agenda",

    asHeroKicker: "Appointment Setting · Desarrollo de Ventas · Cualificación de Leads",
    asHeroTitle: "Más reuniones agendadas, <em>menos carga.</em>",
    asHeroLead:
      "Ayudo a clínicas, agencias y negocios de servicios a llenar su agenda con conversaciones cualificadas: desde el primer contacto hasta la cita confirmada.",
    asHeroDesc:
      "Prospección estructurada, seguimiento respetuoso y un pipeline organizado para que ningún lead interesado se quede esperando.",
    asHeroAudienceLabel: "Diseñado para",
    asHeroAudience: "clínicas estéticas, agencias, consultores y negocios de servicios que dependen de reuniones agendadas.",
    asHeroCard1: "Prospección e investigación de leads",
    asHeroCard2: "Cualificación y seguimiento",
    asHeroCard3: "Agenda de citas",

    smHeroKicker: "Gestión de Redes Sociales · Contenido · Comunidad",
    smHeroTitle: "Tus redes sociales, <em>organizadas y constantes.</em>",
    smHeroLead:
      "Ayudo a clínicas, marcas y pequeñas empresas a mantener sus canales activos con publicación organizada, mensajes claros y contenido que encaja con su imagen.",
    smHeroDesc:
      "Desde la planificación de contenido y diseños en Canva hasta community management y vídeo corto, me encargo del día a día para que tu marca se muestre de forma constante.",
    smHeroAudienceLabel: "Diseñado para",
    smHeroAudience: "clínicas, marcas de salud, negocios locales, creadores y profesionales independientes.",
    smHeroCard1: "Planificación y publicación de contenido",
    smHeroCard2: "Community management",
    smHeroCard3: "Diseños en Canva y copywriting",

    veHeroKicker: "Edición de Video · Contenido Corto · CapCut Pro",
    veHeroTitle: "Videos cortos que <em>retienen la atención.</em>",
    veHeroLead:
      "Edito reels verticales para clínicas, marcas de salud y creadores — con ritmo limpio, subtítulos dinámicos y un mensaje claro desde los primeros segundos.",
    veHeroDesc:
      "Del hook al export final, convierto tus clips en Reels, TikTok y Shorts cuidados, con subtítulos dinámicos y un ritmo pensado para retener la atención.",
    veHeroAudienceLabel: "Diseñado para",
    veHeroAudience: "clínicas, marcas de salud, coaches, creadores y pequeñas empresas que publican vídeo corto.",
    veHeroCard1: "Reels · TikTok · Shorts",
    veHeroCard2: "Hooks, subtítulos y sonido",
    veHeroCard3: "Ediciones limpias y fieles a tu marca",

    aboutEyebrow: "Sobre mí",
    servicesEyebrow: "Servicios",
    expEyebrow: "Experiencia",
    workEyebrow: "Mi trabajo",
    whyEyebrow: "Por qué trabajar conmigo",
    plansEyebrow: "Trabajemos juntos",
    faqEyebrow: "Preguntas frecuentes",
    contactEyebrow: "Contacto",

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

    asSrvTitle: "Del primer contacto a la <em>cita confirmada.</em>",
    asSrvNote: "Un proceso de appointment setting estructurado y adaptado a tu oferta, tu audiencia y tu calendario.",
    asSrv1Title: "Prospección e Investigación de Leads",
    asSrv1Desc: "Identifico y organizo clientes potenciales que encajan con tu perfil de cliente ideal.",
    asSrv1L1: "Investigación de prospectos",
    asSrv1L2: "Generación de leads",
    asSrv1L3: "Organización de la lista de leads",
    asSrv1L4: "Actualización del CRM",
    asSrv2Title: "Contacto y Cualificación",
    asSrv2Desc: "Inicio conversaciones respetuosas y hago las preguntas correctas para identificar interés real.",
    asSrv2L1: "Contacto en frío",
    asSrv2L2: "Cualificación de leads",
    asSrv2L3: "Manejo de objeciones",
    asSrv2L4: "Conversaciones comerciales",
    asSrv3Title: "Seguimiento y Pipeline",
    asSrv3Desc: "Seguimiento constante para que los leads interesados avancen sin presión.",
    asSrv3L1: "Seguimiento",
    asSrv3L2: "Comunicación con clientes",
    asSrv3L3: "Organización del pipeline de ventas",
    asSrv3L4: "Actualización del estado de cada lead",
    asSrv4Title: "Agenda de Citas",
    asSrv4Desc: "Coordino calendarios y confirmo reuniones para que tu agenda esté llena y organizada.",
    asSrv4L1: "Agenda de citas",
    asSrv4L2: "Coordinación de reuniones",
    asSrv4L3: "Organización del calendario",
    asSrv4L4: "Confirmación y recordatorios",

    smSrvTitle: "Una presencia constante, <em>sin el caos diario.</em>",
    smSrvNote: "Apoyo práctico en redes sociales basado en experiencia real en community management y contenido.",
    smSrv1Title: "Planificación y Organización de Contenido",
    smSrv1Desc: "Un plan claro sobre qué publicar, cuándo y en qué canal.",
    smSrv1L1: "Calendario y organización de contenido",
    smSrv1L2: "Ideas de contenido",
    smSrv1L3: "Calendario de publicación",
    smSrv1L4: "Coherencia del mensaje de marca",
    smSrv2Title: "Publicación y Community Management",
    smSrv2Desc: "Gestión diaria de tus canales y comunicación con tu audiencia.",
    smSrv2L1: "Gestión de redes sociales",
    smSrv2L2: "Publicación de contenido",
    smSrv2L3: "Comunicación digital",
    smSrv2L4: "Promoción de marca",
    smSrv3Title: "Diseño Gráfico y Copywriting",
    smSrv3Desc: "Piezas visuales y textos que mantienen tu marca clara y reconocible.",
    smSrv3L1: "Diseños en Canva",
    smSrv3L2: "Copywriting",
    smSrv3L3: "Contenido para redes sociales",
    smSrv3L4: "Adaptación de contenido de marca",
    smSrv4Title: "Apoyo con Vídeo Corto",
    smSrv4Desc: "Vídeo vertical para Reels, TikTok y Shorts — editado para encajar con tu marca.",
    smSrv4L1: "Edición de vídeo corto",
    smSrv4L2: "Subtítulos dinámicos",
    smSrv4L3: "Reels · TikTok · Shorts",
    smSrv4L4: "Entrega de póster y reel",
    smSrv4Link: "Ver portafolio de edición de video <span aria-hidden=\"true\">→</span>",

    veSrvTitle: "Ediciones limpias que <em>mantienen la atención.</em>",
    veSrvNote: "Apoyo con vídeo corto desde el hook hasta el export final — en CapCut Pro.",
    veSrv1Title: "Reels, TikTok y Shorts",
    veSrv1Desc: "Vídeos verticales pensados para móvil: encuadre limpio, ritmo fluido y un acabado cuidado.",
    veSrv1L1: "Edición de vídeo corto",
    veSrv1L2: "Formato vertical (9:16)",
    veSrv1L3: "Ritmo y transiciones limpias",
    veSrv1L4: "Estilo fiel a tu marca",
    veSrv2Title: "Hooks y Subtítulos Dinámicos",
    veSrv2Desc:
      "Los primeros segundos deciden si la gente se queda. Los subtítulos hacen que cada mensaje se siga incluso en silencio.",
    veSrv2L1: "Hooks visuales y sonoros",
    veSrv2L2: "Subtítulos dinámicos",
    veSrv2L3: "Animaciones y SFX",
    veSrv2L4: "Color y ritmo",
    veSrv3Title: "Historia y Guion",
    veSrv3Desc: "Un mensaje y una estructura claros para que cada vídeo tenga un propósito.",
    veSrv3L1: "Concepto y guion",
    veSrv3L2: "Storytelling",
    veSrv3L3: "Estructura del mensaje",
    veSrv3L4: "Enfoque en tu audiencia",
    veSrv4Title: "Vídeos para Clínicas y Campañas",
    veSrv4Desc: "Vídeos para clínicas y marcas de salud que informan, conciencian y generan confianza.",
    veSrv4L1: "Contenido para clínicas y salud",
    veSrv4L2: "Mensajes que generan confianza",
    veSrv4L3: "Campañas de concienciación",
    veSrv4L4: "Entrega de póster y reel",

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

    asExpTitle: "Experiencia en <em>conversaciones reales.</em>",
    asExpNote: "Experiencia práctica en appointment setting y ventas con clínicas y clientes.",
    smExpTitle: "Donde he <em>hecho este trabajo.</em>",
    smExpNote: "Roles reales y trabajo por proyectos en community management, publicación y creación de contenido.",
    veExpTitle: "Edición basada en <em>proyectos reales.</em>",
    veExpNote: "Vídeos reales editados para clínicas, campañas de salud y una marca personal — míralos abajo.",

    workTitle: "Trabajo seleccionado y <em>prueba real.</em>",
    workNote: "Una selección de proyectos reales y una conversación real que muestran cómo apoyo a los negocios día a día.",
    asWorkTitle: "Pruebas, no <em>promesas.</em>",
    asWorkNote:
      "Una conversación real de WhatsApp y un reel de marca personal que muestran cómo comunico, doy seguimiento y estructuro la prospección.",
    smWorkTitle: "Contenido que mantiene a las marcas <em>presentes.</em>",
    smWorkNote:
      'Dos ejemplos de presencia social y apoyo de contenido de marca. Para ver muestras de vídeo, visita mi <a class="inline-link" href="video-editing.html">portafolio de Edición de Video</a>.',
    veWorkTitle: "Reels seleccionados y <em>videos de campaña.</em>",
    veWorkNote: "Haz clic en cualquier tarjeta para ver el vídeo completo. Filtra por sector para ver el estilo que encaja con tu marca.",

    filterAll: "Todo el trabajo",
    filterClinics: "Clínicas",
    filterHealthcare: "Salud",
    filterBrand: "Marca personal",
    filterAria: "Filtrar proyectos del portafolio",
    badgeMedical: "Médico",
    badgeSales: "Ventas",
    badgeHealthcare: "Salud",
    badgeSocial: "Redes sociales",
    badgeBrand: "Marca",
    badgePersonal: "Marca personal",
    catVideoLabel: "Edición de vídeo",
    catSocialLabel: "Redes y marca",
    catPersonalLabel: "Marca personal",
    roleLabel: "Mi contribución",
    toolPoster: "Póster · Reel",
    proj1Title: "Clínica Dental CDMX",
    proj1Desc:
      "Reel vertical para una clínica dental en Ciudad de México, con ritmo ágil, subtítulos dinámicos y un mensaje claro que genera confianza.",
    proj1Role: "Edición de vídeo corto",
    playProj1: "Reproducir vídeo de Clínica Dental CDMX",
    proj2Title: "Clínica Anna Lasuta Frolova",
    proj2Desc:
      "Vídeo vertical cuidado para reforzar la imagen visual de la clínica, con encuadres limpios y una narrativa serena orientada a la confianza.",
    proj2Role: "Edición de vídeo y ritmo visual",
    playProj2: "Reproducir vídeo de Clínica Anna Lasuta Frolova",
    proj3Title: "Appointment Setter · Mi camino",
    proj3Desc:
      "Pieza de marca personal sobre el camino como appointment setter: disciplina, contacto constante y un enfoque estructurado de las conversaciones comerciales.",
    proj3Role: "Concepto, guion y edición",
    playProj3: "Reproducir vídeo de Appointment Setter · Mi camino",
    proj4Title: "Luna Diagnostic · Cardiovascular",
    proj4Desc:
      "Campaña de concienciación cardiovascular con un gancho emocional sobre la salud del corazón, subtítulos dinámicos y un ritmo claro para retener la atención.",
    proj4Role: "Edición de vídeo de campaña",
    playProj4: "Reproducir vídeo de Luna Diagnostic Cardiovascular",
    proj5Title: "Luna Diagnostic · Salud Preventiva",
    proj5Desc:
      "Pieza de concienciación que usa la metáfora visual de un edificio que se derrumba para mostrar la importancia de la prevención, con un gancho inicial fuerte y un mensaje claro.",
    proj5Role: "Edición de vídeo de campaña",
    playProj5: "Reproducir vídeo de Luna Diagnostic Salud Preventiva",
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

    proofEyebrow: "Conversación real · Seguimiento de leads",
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
    chatAria: "Simulación interactiva de conversación de WhatsApp",
    modalCloseVideo: "Cerrar vídeo",
    modalCloseImage: "Cerrar captura",

    exploreEyebrow: "Explora otros portafolios",
    exploreTitle: "¿Buscas otro tipo de apoyo?",
    exploreVA: "Asistente Virtual",
    exploreVADesc: "Atención al cliente, administración, gestión de leads y soporte digital.",
    exploreAS: "Appointment Setting",
    exploreASDesc: "Prospección, cualificación y reuniones agendadas.",
    exploreSM: "Gestión de Redes Sociales",
    exploreSMDesc: "Organización de contenido, publicación, comunidad y diseños en Canva.",
    exploreVE: "Edición de Video",
    exploreVEDesc: "Reels cortos y vídeos de campaña en CapCut Pro.",
    exploreLink: "Ver portafolio <span aria-hidden=\"true\">→</span>",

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

    plansTitle: "Trabajemos juntos, <em>a tu manera.</em>",
    plansNote:
      "Elige un punto de partida. Cada paquete se adapta a tus tareas, horario y carga de trabajo — y la tarifa se acuerda directamente por WhatsApp.",
    plan1Name: "Asistencia Básica",
    plan1Tag: "Para la administración y organización del día a día.",
    plan1For: "Para tareas administrativas sencillas y mantener tu día a día organizado.",
    plan1F1: "Entrada de datos y gestión de información",
    plan1F2: "Organización del correo electrónico",
    plan1F3: "Apoyo con agenda y calendario",
    plan1F4: "Lista de tareas acordada y seguimiento periódico",
    plan1Cta: "Consultar Asistencia Básica <span aria-hidden=\"true\">↗</span>",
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
    plan2Cta: "Consultar Apoyo Empresarial <span aria-hidden=\"true\">↗</span>",
    plan3Name: "Asistencia Virtual Integral",
    plan3Tag: "Apoyo administrativo, atención y ayuda digital completa.",
    plan3For:
      "Apoyo administrativo, atención al cliente y tareas digitales combinados para negocios que lo necesitan todo.",
    plan3F1: "Todo lo incluido en Apoyo Empresarial",
    plan3F2: "Apoyo administrativo y gestión de bandeja de entrada",
    plan3F3: "Apoyo en redes sociales y contenido básico",
    plan3F4: "Edición de vídeo corto",
    plan3F5: "Soporte básico de sitio web",
    plan3Cta: "Consultar Asistencia Integral <span aria-hidden=\"true\">↗</span>",
    plansNoteText:
      "<strong>Paquetes personalizables.</strong> El alcance, el horario y la tarifa se acuerdan juntos por WhatsApp según tu carga de trabajo y las tareas que necesitas. Ningún paquete incluye trabajo ilimitado.",
    plansCta: "Hablemos de lo que necesitas <span aria-hidden=\"true\">↗</span>",
    plansCtaNote: "¿No sabes qué paquete encaja mejor? Cuéntame lo que necesitas y te recomendaré la mejor opción.",

    asPlansTitle: "Llenemos tu <em>agenda.</em>",
    asPlansNote: "Elige el apoyo que encaja con tu momento. El alcance y la tarifa se acuerdan directamente por WhatsApp.",
    asPlan1Name: "Apoyo de Prospección",
    asPlan1Tag: "Para construir un flujo constante de clientes potenciales.",
    asPlan1For: "Para negocios que necesitan una lista de leads organizada antes de empezar la prospección.",
    asPlan1F1: "Investigación de prospectos y generación de leads",
    asPlan1F2: "Organización de la lista de leads",
    asPlan1F3: "Actualización del CRM",
    asPlan1F4: "Lista de tareas acordada y seguimiento periódico",
    asPlan1Cta: "Consultar Prospección <span aria-hidden=\"true\">↗</span>",
    asPlan2Name: "Appointment Setting",
    asPlan2Tag: "Para convertir conversaciones en reuniones agendadas.",
    asPlan2For: "Para clínicas, agencias y negocios de servicios que necesitan más llamadas cualificadas en la agenda.",
    asPlan2F1: "Contacto en frío y seguimiento",
    asPlan2F2: "Cualificación de leads",
    asPlan2F3: "Manejo de objeciones",
    asPlan2F4: "Agenda y confirmación de citas",
    asPlan2F5: "Organización del pipeline de ventas",
    asPlan2Cta: "Consultar Appointment Setting <span aria-hidden=\"true\">↗</span>",
    asPlan3Name: "Apoyo Integral de SDR",
    asPlan3Tag: "Para un pipeline organizado desde el primer contacto hasta la llamada agendada.",
    asPlan3For: "Para equipos que quieren prospección, contacto y agenda dentro de un mismo proceso estructurado.",
    asPlan3F1: "Todo lo incluido en Appointment Setting",
    asPlan3F2: "Prospección e investigación de leads",
    asPlan3F3: "Apoyo en conversaciones comerciales",
    asPlan3F4: "Organización de CRM y pipeline",
    asPlan3F5: "Alcance y horario acordados",
    asPlan3Cta: "Consultar Apoyo SDR <span aria-hidden=\"true\">↗</span>",

    smPlansTitle: "Hagamos que tu marca <em>se vea.</em>",
    smPlansNote: "Elige un punto de partida. El alcance, el horario y la tarifa se acuerdan directamente por WhatsApp.",
    smPlan1Name: "Organización de Contenido",
    smPlan1Tag: "Para marcas que necesitan un plan de publicación claro.",
    smPlan1For: "Para poner en orden tu calendario de contenido, tus archivos y tu rutina de publicación.",
    smPlan1F1: "Calendario y organización de contenido",
    smPlan1F2: "Calendario de publicación",
    smPlan1F3: "Ideas de contenido",
    smPlan1F4: "Lista de tareas acordada y seguimiento periódico",
    smPlan1Cta: "Consultar Organización <span aria-hidden=\"true\">↗</span>",
    smPlan2Name: "Comunidad y Publicación",
    smPlan2Tag: "Para mantener tus canales activos y a tu audiencia atendida.",
    smPlan2For: "Para negocios que necesitan publicación constante y comunicación digital diaria.",
    smPlan2F1: "Gestión de redes sociales",
    smPlan2F2: "Publicación de contenido",
    smPlan2F3: "Comunicación digital",
    smPlan2F4: "Promoción de marca",
    smPlan2F5: "Horario y alcance acordados",
    smPlan2Cta: "Consultar Comunidad y Publicación <span aria-hidden=\"true\">↗</span>",
    smPlan3Name: "Contenido + Video",
    smPlan3Tag: "Para una presencia completa: piezas gráficas, textos y vídeo corto.",
    smPlan3For: "Para marcas que quieren sus piezas para redes, textos y reels en un mismo lugar.",
    smPlan3F1: "Todo lo incluido en Comunidad y Publicación",
    smPlan3F2: "Diseños en Canva y copywriting",
    smPlan3F3: "Adaptación de contenido de marca",
    smPlan3F4: "Edición de vídeo corto",
    smPlan3F5: "Alcance y horario acordados",
    smPlan3Cta: "Consultar Contenido + Video <span aria-hidden=\"true\">↗</span>",

    vePlansTitle: "Edición flexible, <em>según tu volumen.</em>",
    vePlansNote:
      "Packs para un flujo constante de contenido. La tarifa se acuerda directamente por WhatsApp según el volumen, la duración y la complejidad del vídeo.",
    vePlansEyebrow: "Packs y planificador",
    pack1Code: "Pack 01 · Muestra",
    packUnit1: "vídeo",
    packUnit: "vídeos",
    pack1Note: "Ideal para probar estilo y ritmo",
    packCta: "Solicitar Pack 01 <span aria-hidden=\"true\">↗</span>",
    pack2Code: "Pack 02 · Creator",
    pack2Note: "Para creadores que publican cada semana",
    packCta2: "Solicitar Pack 02 <span aria-hidden=\"true\">↗</span>",
    pack3Code: "Pack 03 · Pro",
    pack3Note: "Para marcas con un ritmo de contenido constante",
    packCta3: "Solicitar Pack 03 <span aria-hidden=\"true\">↗</span>",
    pack4Code: "Pack 04 · Master",
    pack4Note: "Para alto volumen de contenido y agencias",
    packCta4: "Solicitar Pack 04 <span aria-hidden=\"true\">↗</span>",
    vePacksNote:
      "Los packs son acumulables dentro del mismo mes. ¿Necesitas más de 20 vídeos? Cuéntame y preparo un plan a medida.",
    calcEyebrow: "Planificador de volumen de video",
    calcTitle: "¿Cuántos vídeos necesitas?",
    calcDesc:
      "Mueve el control o escribe un número para ver el pack sugerido. Te envío una cotización personalizada por WhatsApp.",
    calcLabel: "Vídeos que necesitas:",
    calcRangeAria: "Control deslizante de cantidad de vídeos",
    calcNumberAria: "Cantidad exacta de vídeos",
    preset1: "1 vídeo",
    preset5: "5 vídeos",
    preset10: "10 vídeos",
    preset20: "20 vídeos",
    calcCta: "Pedir mi cotización por WhatsApp <span aria-hidden=\"true\">↗</span>",
    calcBadgeCustom: "Plan personalizado",
    calcMaxPlus: "20+",
    calcSuggestion: "Para {n} vídeos, el pack sugerido es {pack}.",
    calcCustomText: "Para {n} vídeos, preparo un plan a medida.",
    calcQuoteNote: "La tarifa se acuerda directamente por WhatsApp.",

    faqTitle: "Respuestas <em>rápidas.</em>",
    faqNote: "¿Aún tienes una pregunta? Escríbeme y te responderé.",
    faqCta: "Pregúntame directamente <span aria-hidden=\"true\">→</span>",
    faq1Q: "¿Trabajas con clientes internacionales?",
    faq1A:
      "Sí. Trabajo 100 % en remoto con negocios, agencias y fundadores de distintos países. Hablo español nativo y tengo un nivel intermedio de inglés.",
    faq2Q: "¿Cómo definimos las tareas y los horarios?",
    faq2A:
      "Antes de empezar acordamos las tareas exactas, prioridades, canales de comunicación, horario de trabajo y alcance semanal, para que las expectativas sean claras.",
    faq3Q: "¿Cómo se define la tarifa?",
    faq3A:
      "Cada proyecto se cotiza de forma individual. Después de una conversación breve sobre tus tareas, horario y carga de trabajo, te envío una propuesta clara por WhatsApp. Ningún paquete incluye trabajo ilimitado.",
    faq4Q: "¿Qué métodos de pago aceptas?",
    faq4A: "PayPal o USDT (Binance TRC20/BEP20).",
    faq5Q: "¿Puedo incluir edición de vídeo corto?",
    faq5A:
      "Sí. La edición de vídeo corto tiene su propio portafolio con reels, packs y un planificador de volumen — y también puede combinarse con un paquete de asistencia virtual.",

    asFaq1Q: "¿Qué incluye el appointment setting?",
    asFaq1A:
      "Prospección e investigación de leads, contacto en frío, cualificación, manejo de objeciones, seguimiento y agenda de reuniones confirmadas en tu calendario.",
    asFaq2Q: "¿Con qué negocios trabajas?",
    asFaq2A:
      "Tengo experiencia práctica prospectando y cualificando leads para clínicas estéticas, y el mismo proceso se adapta bien a agencias, consultores y negocios de servicios que dependen de llamadas agendadas.",
    asFaq3Q: "¿Sigues un guion o te adaptas a nuestra oferta?",
    asFaq3A:
      "Me adapto a tu oferta, tu cliente ideal y tu tono de voz. Si ya usas un guion o playbook, lo sigo y propongo mejoras a partir de conversaciones reales.",
    asFaq4Q: "¿Cómo se define la tarifa?",
    asFaq4A:
      "Cada proyecto se cotiza de forma individual. Después de una conversación breve sobre tus objetivos, canales y volumen de prospección, te envío una propuesta clara por WhatsApp. Ningún paquete incluye trabajo ilimitado.",
    smFaq1Q: "¿Qué plataformas gestionas?",
    smFaq1A:
      "Instagram, Facebook, TikTok y LinkedIn, según dónde esté tu audiencia. Acordamos los canales y el ritmo de publicación antes de empezar.",
    smFaq2Q: "¿También creas el contenido?",
    smFaq2A:
      "Sí. Puedo organizar tu calendario de contenido, diseñar piezas para redes en Canva, escribir textos y adaptar contenido de marca — o editar vídeo corto para Reels, TikTok y Shorts.",
    smFaq3Q: "¿Cómo gestionas la comunidad?",
    smFaq3A:
      "Me encargo de la publicación y la comunicación digital diaria: responder comentarios y mensajes con tu tono de voz, mantener coherente la promoción de marca y avisarte de cualquier tema que requiera tu decisión.",
    smFaq4Q: "¿Cómo se define la tarifa?",
    smFaq4A:
      "Cada proyecto se cotiza de forma individual. Después de una conversación breve sobre tus canales, ritmo de publicación y carga de trabajo, te envío una propuesta clara por WhatsApp. Ningún paquete incluye trabajo ilimitado.",

    veFaq1Q: "¿Qué formatos de vídeo editas?",
    veFaq1A: "Vídeos verticales cortos: Reels de Instagram, TikTok y YouTube Shorts. Edito en CapCut Pro.",
    veFaq2Q: "¿Añades subtítulos, hooks y efectos de sonido?",
    veFaq2A:
      "Sí. Un hook inicial fuerte, subtítulos dinámicos, animaciones, efectos de sonido, color y un ritmo limpio forman parte de cada edición de vídeo corto.",
    veFaq3Q: "¿Qué necesitas de mí para empezar?",
    veFaq3A:
      "Tu material o clips, los colores y el logo de tu marca si los tienes, el mensaje que quieres transmitir y vídeos de referencia que te gusten.",
    veFaq4Q: "¿Cómo funcionan el volumen y las tarifas?",
    veFaq4A:
      "Cuéntame cuántos vídeos necesitas y qué tipo de contenido. Te recomendaré un pack y te enviaré una cotización clara por WhatsApp antes de empezar. Ningún pack incluye trabajo ilimitado.",
    veFaq5Q: "¿Con cuánta rapidez se entregan los vídeos?",
    veFaq5A:
      "El tiempo de entrega se acuerda antes de empezar según el alcance y el volumen de la edición. En packs más grandes fijamos juntos un calendario de entrega para que siempre sepas qué esperar.",

    contactTitle: "Trabajemos <em>juntos.</em>",
    contactText: "¿Buscas a alguien confiable que apoye tu negocio? Hablemos de cómo puedo ayudarte.",
    copyEmail: "Copiar email",
    copyEmailAria: "Copiar dirección de email",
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
    footerRoles: "Asistente Virtual · Appointment Setting · Redes Sociales · Edición de Video",
    backToTop: "Volver arriba ↑",
    floatingAria: "Contactar por WhatsApp"
  }
};

/* WHATSAPP PREFILLED MESSAGES (plain text; URLs are built in script.js) */
const waMessages = {
  en: {
    header: "Hello Evian, I saw your Virtual Assistant portfolio and would like to discuss remote support for my business.",
    headerAs: "Hello Evian, I saw your Appointment Setting portfolio and would like to talk about outreach and booking support.",
    headerSm: "Hello Evian, I saw your Social Media portfolio and would like to talk about managing my channels.",
    headerVe: "Hello Evian, I saw your Video Editing portfolio and would like to talk about editing short-form videos.",
    contactWa: "Hello Evian, I saw your Virtual Assistant portfolio and would like to discuss remote support for my business.",
    contactWaAs: "Hello Evian, I saw your Appointment Setting portfolio and would like to discuss appointment setting for my business.",
    contactWaSm: "Hello Evian, I saw your Social Media portfolio and would like to discuss social media support for my brand.",
    contactWaVe: "Hello Evian, I saw your Video Editing portfolio and would like to discuss a video project.",
    floating: "Hello Evian, I saw your Virtual Assistant portfolio and would like to talk.",
    floatingAs: "Hello Evian, I saw your Appointment Setting portfolio and would like to talk.",
    floatingSm: "Hello Evian, I saw your Social Media portfolio and would like to talk.",
    floatingVe: "Hello Evian, I saw your Video Editing portfolio and would like to talk.",
    tierBasic: "Hello Evian, I'm interested in the Basic Assistance package and would like to discuss the scope and rate.",
    tierBusiness: "Hello Evian, I'm interested in the Business Support package and would like to discuss the scope and rate.",
    tierFull: "Hello Evian, I'm interested in the Full Virtual Assistance package and would like to discuss the scope and rate.",
    asPlan1: "Hello Evian, I'm interested in Prospecting Support and would like to discuss scope and rate.",
    asPlan2: "Hello Evian, I'm interested in Appointment Setting and would like to discuss scope and rate.",
    asPlan3: "Hello Evian, I'm interested in Full Sales Development Support and would like to discuss scope and rate.",
    smPlan1: "Hello Evian, I'm interested in Content Organization and would like to discuss scope and rate.",
    smPlan2: "Hello Evian, I'm interested in Community & Publishing and would like to discuss scope and rate.",
    smPlan3: "Hello Evian, I'm interested in Content + Video and would like to discuss scope and rate.",
    vePack1: "Hello Evian, I'm interested in Pack 01 · Sample (1 video) and would like a quote.",
    vePack2: "Hello Evian, I'm interested in Pack 02 · Creator (5 videos) and would like a quote.",
    vePack3: "Hello Evian, I'm interested in Pack 03 · Pro (10 videos) and would like a quote.",
    vePack4: "Hello Evian, I'm interested in Pack 04 · Master (20 videos) and would like a quote.",
    calcPack: "Hello Evian, I need about {n} short-form videos (suggested pack: {pack}) and would like a quote.",
    calcCustom: "Hello Evian, I need about {n} short-form videos (more than 20) and would like a custom quote."
  },
  es: {
    header: "Hola Evian, vi tu portafolio de Asistente Virtual y quiero hablar sobre soporte remoto para mi negocio.",
    headerAs: "Hola Evian, vi tu portafolio de Appointment Setting y quiero hablar sobre prospección y agenda de citas.",
    headerSm: "Hola Evian, vi tu portafolio de Redes Sociales y quiero hablar sobre la gestión de mis canales.",
    headerVe: "Hola Evian, vi tu portafolio de Edición de Video y quiero hablar sobre la edición de mis vídeos cortos.",
    contactWa: "Hola Evian, vi tu portafolio de Asistente Virtual y quiero hablar sobre soporte remoto para mi negocio.",
    contactWaAs: "Hola Evian, vi tu portafolio de Appointment Setting y quiero hablar sobre appointment setting para mi negocio.",
    contactWaSm: "Hola Evian, vi tu portafolio de Redes Sociales y quiero hablar sobre gestión de redes sociales para mi marca.",
    contactWaVe: "Hola Evian, vi tu portafolio de Edición de Video y quiero hablar sobre un proyecto de vídeo.",
    floating: "Hola Evian, vi tu portafolio de Asistente Virtual y quiero conversar contigo.",
    floatingAs: "Hola Evian, vi tu portafolio de Appointment Setting y quiero conversar contigo.",
    floatingSm: "Hola Evian, vi tu portafolio de Redes Sociales y quiero conversar contigo.",
    floatingVe: "Hola Evian, vi tu portafolio de Edición de Video y quiero conversar contigo.",
    tierBasic: "Hola Evian, me interesa el paquete Asistencia Básica y quiero hablar del alcance y la tarifa.",
    tierBusiness: "Hola Evian, me interesa el paquete Apoyo Empresarial y quiero hablar del alcance y la tarifa.",
    tierFull: "Hola Evian, me interesa el paquete Asistencia Virtual Integral y quiero hablar del alcance y la tarifa.",
    asPlan1: "Hola Evian, me interesa el apoyo de Prospección y quiero hablar del alcance y la tarifa.",
    asPlan2: "Hola Evian, me interesa el Appointment Setting y quiero hablar del alcance y la tarifa.",
    asPlan3: "Hola Evian, me interesa el apoyo integral de SDR y quiero hablar del alcance y la tarifa.",
    smPlan1: "Hola Evian, me interesa la Organización de Contenido y quiero hablar del alcance y la tarifa.",
    smPlan2: "Hola Evian, me interesa Comunidad y Publicación y quiero hablar del alcance y la tarifa.",
    smPlan3: "Hola Evian, me interesa Contenido + Video y quiero hablar del alcance y la tarifa.",
    vePack1: "Hola Evian, me interesa el Pack 01 · Muestra (1 vídeo) y quiero una cotización.",
    vePack2: "Hola Evian, me interesa el Pack 02 · Creator (5 vídeos) y quiero una cotización.",
    vePack3: "Hola Evian, me interesa el Pack 03 · Pro (10 vídeos) y quiero una cotización.",
    vePack4: "Hola Evian, me interesa el Pack 04 · Master (20 vídeos) y quiero una cotización.",
    calcPack: "Hola Evian, necesito unos {n} vídeos cortos (pack sugerido: {pack}) y quiero una cotización.",
    calcCustom: "Hola Evian, necesito unos {n} vídeos cortos (más de 20) y quiero una cotización para un plan a medida."
  }
};

/* PER-PAGE SEO METADATA (title, description, social cards) */
const pageMeta = {
  home: {
    en: {
      title: "Evian Fernández | Virtual Assistant & Customer Support",
      desc: "Spanish-speaking Virtual Assistant providing customer support, remote administrative assistance and lead management for small businesses, agencies and entrepreneurs.",
      ogTitle: "Evian Fernández | Your Reliable Virtual Assistant",
      ogDesc:
        "Customer support, administrative assistance, lead management and digital support for small businesses, agencies and entrepreneurs."
    },
    es: {
      title: "Evian Fernández | Asistente Virtual y Atención al Cliente",
      desc: "Asistente virtual hispanohablante con servicios de atención al cliente, apoyo administrativo remoto y gestión de leads para pequeñas empresas, agencias y emprendedores.",
      ogTitle: "Evian Fernández | Tu asistente virtual confiable",
      ogDesc:
        "Atención al cliente, apoyo administrativo, gestión de leads y soporte digital para pequeñas empresas, agencias y emprendedores."
    }
  },
  appointment: {
    en: {
      title: "Evian Fernández | Appointment Setting & Lead Qualification",
      desc: "Appointment setter with hands-on experience in prospecting, lead qualification, follow-up and scheduling for aesthetic clinics. Spanish native, English intermediate — remote worldwide.",
      ogTitle: "Evian Fernández | Appointment Setting & Lead Qualification",
      ogDesc:
        "Prospecting, qualification, follow-up and appointment scheduling for clinics, agencies and service businesses."
    },
    es: {
      title: "Evian Fernández | Appointment Setting y Cualificación de Leads",
      desc: "Appointment setter con experiencia en prospección, cualificación de leads, seguimiento y agenda de citas para clínicas estéticas. Español nativo, inglés intermedio — remoto.",
      ogTitle: "Evian Fernández | Appointment Setting y Cualificación de Leads",
      ogDesc: "Prospección, cualificación, seguimiento y agenda de citas para clínicas, agencias y negocios de servicios."
    }
  },
  social: {
    en: {
      title: "Evian Fernández | Social Media Management & Content Support",
      desc: "Social media management support: content organization, publishing, community management, Canva graphics and copywriting for clinics, brands and small businesses.",
      ogTitle: "Evian Fernández | Social Media Management & Content Support",
      ogDesc:
        "Content planning, publishing, community management, Canva graphics and copywriting that keep your brand present."
    },
    es: {
      title: "Evian Fernández | Gestión de Redes Sociales y Contenido",
      desc: "Apoyo en gestión de redes sociales: organización de contenido, publicación, community management, diseños en Canva y copywriting para clínicas, marcas y pequeñas empresas.",
      ogTitle: "Evian Fernández | Gestión de Redes Sociales y Contenido",
      ogDesc:
        "Planificación de contenido, publicación, community management, diseños en Canva y copywriting para mantener tu marca presente."
    }
  },
  video: {
    en: {
      title: "Evian Fernández | Short-Form Video Editing — Reels, TikTok & Shorts",
      desc: "Short-form video editing in CapCut Pro for clinics, health brands and creators: hooks, dynamic captions, clean pacing and vertical video for Reels, TikTok and Shorts.",
      ogTitle: "Evian Fernández | Short-Form Video Editing",
      ogDesc:
        "Reels, TikTok and Shorts edited in CapCut Pro with hooks, dynamic captions and clean pacing."
    },
    es: {
      title: "Evian Fernández | Edición de Video Corto — Reels, TikTok y Shorts",
      desc: "Edición de vídeo corto en CapCut Pro para clínicas, marcas de salud y creadores: hooks, subtítulos dinámicos, ritmo limpio y vídeo vertical para Reels, TikTok y Shorts.",
      ogTitle: "Evian Fernández | Edición de Video Corto",
      ogDesc:
        "Reels, TikTok y Shorts editados en CapCut Pro con hooks, subtítulos dinámicos y un ritmo limpio."
    }
  }
};

const MENU_LABELS = {
  en: { open: "Open menu", close: "Close menu" },
  es: { open: "Abrir menú", close: "Cerrar menú" }
};

/* ==========================================================
   PAGE CONTEXT & WHATSAPP MESSAGES PER SPECIALTY
   ========================================================== */
const CONTACT_EMAIL = "evianfsetter@gmail.com";
const WA_NUMBER = "17029641509";
const PAGE = document.body.dataset.page || "home";
const WA_KEY_BY_PAGE = {
  home: { header: "header", contactWa: "contactWa", floating: "floating" },
  appointment: { header: "headerAs", contactWa: "contactWaAs", floating: "floatingAs" },
  social: { header: "headerSm", contactWa: "contactWaSm", floating: "floatingSm" },
  video: { header: "headerVe", contactWa: "contactWaVe", floating: "floatingVe" }
};
const PAGE_WA_KEYS = WA_KEY_BY_PAGE[PAGE] || WA_KEY_BY_PAGE.home;

function waUrl(message) {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
}

function waMessage(key, language) {
  const dict = waMessages[language] || waMessages.en;
  const resolved = PAGE_WA_KEYS[key] || key;
  return dict[resolved] || dict[key] || "";
}

let currentLanguage = "en";
let conversation = englishConversation;
let currentMsgIndex = 0;

const menuToggle = document.querySelector("#menuToggle");
const siteNav = document.querySelector("#siteNav");
const languageToggle = document.querySelector("#languageToggle");
const stage = document.querySelector("#chatStage");
const startButton = document.querySelector('[data-step="0"]');
const nextButton = document.querySelector("[data-next]");
const copyEmailBtn = document.querySelector("#copyEmailBtn");
const copyStatus = document.querySelector("#copyStatus");
const videoModal = document.querySelector("#videoModal");
const modalVideo = document.querySelector("#modalVideo");
const modalTitle = document.querySelector("#modalTitle");
const imageModal = document.querySelector("#imageModal");
const openChatProofBtn = document.querySelector("#openChatProof");

/* ==========================================================
   WHATSAPP CASE STUDY SIMULATOR (preserved real conversation)
   ========================================================== */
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
   VIDEO VOLUME PLANNER (no prices — quote agreed on WhatsApp)
   ========================================================== */
const rangeInput = document.querySelector("#videoCountRange");
const numberInput = document.querySelector("#videoCountInput");
const presetButtons = document.querySelectorAll(".preset-btn");
const calcRecommendation = document.querySelector("#calcRecommendation");
const calcQty = document.querySelector("#calcQty");
const calcUnit = document.querySelector("#calcUnit");
const calcBreakdown = document.querySelector("#calcBreakdown");
const calcWhatsappBtn = document.querySelector("#calcWhatsappBtn");

function updatePlanner(rawQty, source) {
  if (!calcQty || !calcWhatsappBtn) return;
  const dict = translations[currentLanguage] || translations.en;
  const waDict = waMessages[currentLanguage] || waMessages.en;
  const qty = Math.max(1, Math.min(50, Math.round(Number(rawQty)) || 1));

  if (rangeInput) rangeInput.value = String(Math.min(qty, 25));
  if (numberInput && source !== "number") numberInput.value = String(qty);
  presetButtons.forEach((btn) => {
    btn.classList.toggle("active", Number(btn.dataset.qty) === qty);
  });

  let code = "";
  let shown = qty;
  let unit = dict.packUnit;
  let breakdown = "";
  let waText = "";

  if (qty === 1) {
    code = dict.pack1Code;
    shown = 1;
    unit = dict.packUnit1;
    waText = waDict.calcPack.replace("{n}", qty).replace("{pack}", code);
  } else if (qty <= 5) {
    code = dict.pack2Code;
    shown = 5;
    waText = waDict.calcPack.replace("{n}", qty).replace("{pack}", code);
  } else if (qty <= 10) {
    code = dict.pack3Code;
    shown = 10;
    waText = waDict.calcPack.replace("{n}", qty).replace("{pack}", code);
  } else if (qty <= 20) {
    code = dict.pack4Code;
    shown = 20;
    waText = waDict.calcPack.replace("{n}", qty).replace("{pack}", code);
  } else {
    code = dict.calcBadgeCustom;
    shown = qty;
    breakdown = `${dict.calcCustomText.replace("{n}", qty)} ${dict.calcQuoteNote}`;
    waText = waDict.calcCustom.replace("{n}", qty);
  }

  if (!breakdown) {
    breakdown = `${dict.calcSuggestion.replace("{n}", qty).replace("{pack}", code)} ${dict.calcQuoteNote}`;
  }

  if (calcRecommendation) calcRecommendation.textContent = code;
  calcQty.textContent = String(shown);
  if (calcUnit) calcUnit.textContent = unit;
  if (calcBreakdown) calcBreakdown.textContent = breakdown;
  calcWhatsappBtn.href = waUrl(waText);
}

if (rangeInput && numberInput) {
  rangeInput.addEventListener("input", (e) => updatePlanner(e.target.value, "range"));
  numberInput.addEventListener("input", (e) => updatePlanner(e.target.value, "number"));
  numberInput.addEventListener("blur", (e) => updatePlanner(e.target.value));
  presetButtons.forEach((btn) => {
    btn.addEventListener("click", () => updatePlanner(btn.dataset.qty));
  });
}

/* ==========================================================
   LANGUAGE SWITCHER (EN PRIMARY / ES SECONDARY)
   ========================================================== */
function setMeta(selector, content) {
  const el = document.querySelector(selector);
  if (el) el.setAttribute("content", content);
}

function applyLanguage(language) {
  const dict = translations[language] || translations.en;
  const info = (pageMeta[PAGE] && pageMeta[PAGE][language]) || pageMeta.home[language];
  currentLanguage = language === "es" ? "es" : "en";
  document.documentElement.lang = currentLanguage;
  document.title = info.title;

  setMeta('meta[name="description"]', info.desc);
  setMeta('meta[property="og:title"]', info.ogTitle);
  setMeta('meta[property="og:description"]', info.ogDesc);
  setMeta('meta[name="twitter:title"]', info.ogTitle);
  setMeta('meta[name="twitter:description"]', info.ogDesc);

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

  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    const key = el.dataset.i18nAria;
    if (dict[key] !== undefined) {
      el.setAttribute("aria-label", dict[key].replace(/<[^>]*>/g, ""));
    }
  });

  document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
    const key = el.dataset.i18nAlt;
    if (dict[key] !== undefined) {
      el.setAttribute("alt", dict[key].replace(/<[^>]*>/g, ""));
    }
  });

  document.querySelectorAll("[data-lang]").forEach((el) => {
    el.classList.toggle("active", el.dataset.lang === currentLanguage);
  });

  document.querySelectorAll("[data-wa-link]").forEach((el) => {
    const message = waMessage(el.dataset.waLink, currentLanguage);
    if (message) el.setAttribute("href", waUrl(message));
  });

  if (languageToggle) {
    languageToggle.setAttribute(
      "aria-label",
      currentLanguage === "en" ? "Cambiar a español" : "Switch to English"
    );
  }

  if (menuToggle && siteNav) {
    const isOpen = siteNav.classList.contains("open");
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? MENU_LABELS[currentLanguage].close : MENU_LABELS[currentLanguage].open
    );
  }

  if (copyStatus) {
    copyStatus.textContent = "";
    copyStatus.classList.remove("error");
  }

  if (numberInput) {
    updatePlanner(numberInput.value);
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
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? MENU_LABELS[currentLanguage].close : MENU_LABELS[currentLanguage].open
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

  window.addEventListener("resize", () => {
    if (window.innerWidth > 1024) closeMenu();
  });
}

/* ==========================================================
   PORTFOLIO CATEGORY FILTERS (CTA card always visible)
   ========================================================== */
const filterButtons = document.querySelectorAll(".filter-btn");
const portfolioItems = document.querySelectorAll(".portfolio-item");
const workGrid = document.querySelector("#workGrid");
const workCta = workGrid ? workGrid.querySelector(".work-cta") : null;
const gridHasFilters = Boolean(document.querySelector(".filter-bar"));

function updateWorkCtaSpan() {
  if (!gridHasFilters || !workGrid || !workCta) return;
  const template = window.getComputedStyle(workGrid).gridTemplateColumns;
  const cols = template && template !== "none" ? template.split(" ").filter(Boolean).length : 1;
  const visible = Array.from(workGrid.querySelectorAll(".portfolio-item:not(.work-cta)")).filter(
    (item) => !item.classList.contains("hidden")
  ).length;
  const span = visible === 0 ? cols : ((cols - (visible % cols) - 1 + cols) % cols) + 1;
  workCta.style.gridColumn = `span ${Math.max(1, Math.min(span, cols))}`;
}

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
    updateWorkCtaSpan();
  });
});

if (gridHasFilters) {
  window.addEventListener("resize", updateWorkCtaSpan, { passive: true });
  updateWorkCtaSpan();
}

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
   VIDEO REEL LIGHTBOX MODAL (click only — no hover autoplay)
   ========================================================== */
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
