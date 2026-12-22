export type Lang = "es" | "en";
export type TopicKey = "me" | "projects" | "skills" | "contact";
export type CardTopic = TopicKey | "summary";

export interface FortisLayer {
  id: string;
  tag: string;
  color: string;
  ringColor: string;
  title: string;
  points: string[];
  traceMsg: string;
}

export interface ProjectItem {
  title: string;
  category: "nextjs" | "fullstack" | "cms";
  badge: string;
  desc: string;
  problem: string;
  solution: string;
  stack: string[];
  link: string;
  image: string;
}

export interface ExperienceItem {
  kind: "eng" | "web";
  period: string;
  role: string;
  company: string;
  desc: string;
  highlights: string[];
  techs: string[];
}

export interface StackGroup {
  title: string;
  dot: string;
  items: Array<{ name: string; proof: string }>;
}

export interface FortisScenario {
  id: "hit" | "miss" | "unauth";
  label: string;
  statusCode: string;
  tone: "emerald" | "blue" | "amber";
  steps: Array<{
    layerIdx: number;
    status: string;
    trace: string;
    httpPreview: string;
  }>;
}

export interface TerraformModule {
  id: string;
  name: string;
  summary: string;
  nodes: string[];
  resources: string[];
}

export interface ContactIntent {
  label: string;
  subject: string;
  body: string;
}

export interface ChatSuggestion {
  id: string;
  topic: CardTopic;
  featured?: boolean;
  label: string;
  question: string;
  reply: string;
  secondaryTopics?: TopicKey[];
  highlightAction?: {
    type: "exp" | "project" | "tech" | "contact-intent";
    value: string;
  };
}

export interface LocaleBundle {
  metaTitle: string;
  metaDesc: string;
  nav: {
    manifestoTitle: string;
    availableFull: string;
    availableShort: string;
    home: string;
    fullView: string;
    interactiveMode: string;
    switchToDark: string;
    switchToLight: string;
    langAria: string;
  };
  hero: {
    greeting: string;
    headline: string;
    subtitle: string;
    inputPlaceholder: string;
    sendAria: string;
    shortcutTitle: string;
    quickCards: Record<TopicKey, string>;
  };
  chat: {
    subtitle: string;
    suggestionsHeading: string;
    hideSuggestions: string;
    showSuggestions: string;
    inputPlaceholder: string;
    sendAria: string;
    jumpFullPrefix: string;
    jumpFullSuffix: string;
    alsoIn: string;
    openSection: string;
    matchBadge: string;
    suggestions: ChatSuggestion[];
  };
  fullView: {
    eyebrow: string;
    bio: string;
  };
  manifesto: {
    eyebrow: string;
    title: string;
    bodyHtml: string;
    cta: string;
    closeAria: string;
  };
  projectModal: {
    closeAria: string;
    problemLabel: string;
    solutionLabel: string;
    openLive: string;
  };
  topics: Record<TopicKey, { label: string; intro: string }>;
  meCard: {
    eyebrow: string;
    heading: string;
    bio: string;
    bentoClockLabel: string;
    bentoExpValue: string;
    bentoExpLabel: string;
    bentoFocusLabel: string;
    bentoFocusValue: string;
    timelineLabel: string;
    timelineHint: string;
    filterAll: string;
    filterEng: string;
    howIWorkHeading: string;
    howIWorkSubtitle: string;
    howIWorkItems: Array<{ title: string; detail: string }>;
  };
  fortisCard: {
    eyebrow: string;
    heading: string;
    simIdle: string;
    simRunning: string;
    simAgain: string;
    scenarioLabel: string;
    inspectorHttpLabel: string;
    tabTopology: string;
    tabSecurity: string;
    tabQa: string;
    inspectLabel: string;
    statusReady: string;
    statusSelected: string;
    statusStepPrefix: string;
    statusStepSuffix: string;
    statusComplete: string;
    disclaimer: string;
    phoneHint: string;
    canvasHeading: string;
    canvasHint: string;
    tabCard: string;
    tabPolicies: string;
    tabBalances: string;
    tabAuth: string;
    cardHolderLabel: string;
    cardHolderDemo: string;
    cardStatusActive: string;
    btnSyncApi: string;
    btnExportPdf: string;
    policiesHeading: string;
    policyAuto: string;
    policyHealth: string;
    policyHome: string;
    policyQueryBtn: string;
    authTitle: string;
    authSubtitle: string;
    btnOauthLogin: string;
    btnTrigger401: string;
    btnTriggerFcm: string;
    liveStreamLabel: string;
  };
  projectsCard: {
    eyebrow: string;
    heading: string;
    labHeading: string;
    labSubtitle: string;
    dragHint: string;
    prevAria: string;
    nextAria: string;
    filterAll: string;
    filterNextjs: string;
    filterFullstack: string;
    filterCms: string;
    quickLook: string;
    live: string;
    openSiteTitle: string;
    screenshotPrefix: string;
  };
  skillsCard: {
    eyebrow: string;
    heading: string;
    headingHint: string;
    graphHint: string;
    clusterAll: string;
    clusterFrontend: string;
    clusterBackend: string;
    clusterAws: string;
    proofPrefix: string;
    proofHint: string;
    proofOpenPrefix: string;
    awsHeading: string;
    awsDiagramHint: string;
  };
  contactCard: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    tzMauricioLabel: string;
    tzVisitorLabel: string;
    subjectLabel: string;
    messageLabel: string;
    sendEmail: string;
    copy: string;
    copied: string;
    copyMessage: string;
    messageCopied: string;
    defaultSubject: string;
  };
  fortisLayers: FortisLayer[];
  fortisScenarios: FortisScenario[];
  fortisPanels: {
    security: Array<{ label: string; detail: string }>;
    qa: Array<{ label: string; detail: string }>;
  };
  projects: ProjectItem[];
  experience: ExperienceItem[];
  stackGroups: StackGroup[];
  terraformModules: TerraformModule[];
  contactIntents: ContactIntent[];
}

export const INTERACTIVO_CONTENT: Record<Lang, LocaleBundle> = {
  es: {
    metaTitle: "Mauricio Montoya · Ingeniero de Software",
    metaDesc:
      "Mauricio Montoya, Ingeniero de Software Full-Stack y Mobile (Flutter). Aplicaciones web, integraciones escalables y apps móviles.",
    nav: {
      manifestoTitle: "Volver al inicio",
      availableFull: "Disponible · Remoto",
      availableShort: "Disponible",
      home: "Inicio",
      fullView: "Vista completa",
      interactiveMode: "Modo interactivo",
      switchToDark: "Cambiar a modo oscuro",
      switchToLight: "Cambiar a modo claro",
      langAria: "Cambiar idioma entre español e inglés",
    },
    hero: {
      greeting: "Hola, soy Mauricio",
      headline: "Ingeniero de Software",
      subtitle: "Transformo necesidades de negocio en productos web y móviles escalables, eligiendo la arquitectura adecuada para cada etapa.",
      inputPlaceholder: "Pregunta por proyectos, stack o disponibilidad.",
      sendAria: "Enviar pregunta",
      shortcutTitle: "Atajo rápido",
      quickCards: {
        me: "Sobre mí",
        projects: "Proyectos",
        skills: "Stack tecnológico",
        contact: "Contacto",
      },
    },
    chat: {
      subtitle: "Ingeniero de Software · Búsqueda conversacional en vivo",
      suggestionsHeading: "Sugerencias de preguntas",
      hideSuggestions: "Ocultar",
      showSuggestions: "Ver sugerencias",
      inputPlaceholder: "Pregunta por proyectos, stack o disponibilidad.",
      sendAria: "Enviar",
      jumpFullPrefix: "Ir a ",
      jumpFullSuffix: " en Vista completa ↗",
      alsoIn: "También en: ",
      openSection: "Abrir ",
      matchBadge: "Coincidencia",
      suggestions: [
        {
          id: "s-summary",
          topic: "summary",
          featured: true,
          label: "Resumen en 30 seg",
          question: "Dame un resumen ejecutivo de tu perfil, proyecto más complejo, stack y contacto.",
          reply:
            "Aquí tienes el resumen ejecutivo de Mauricio Montoya en una sola vista: experiencia, cómo resuelve problemas, su proyecto más complejo (Noovatar), stack clave y contacto directo.",
          secondaryTopics: ["projects", "skills"],
        },
        {
          id: "s-me",
          topic: "me",
          label: "Cómo trabajo",
          question: "¿Cuál es tu experiencia actual y cómo trabajas?",
          reply:
            "Mauricio tiene +4 años de experiencia Full-Stack y Mobile; hoy es Desarrollador Full Stack en OneSigma. Trabaja priorizando el contexto de negocio y la arquitectura antes que el código, buscando impacto medible de punta a punta.",
          secondaryTopics: ["projects"],
          highlightAction: { type: "exp", value: "0" },
        },
        {
          id: "s-proj",
          topic: "projects",
          label: "Proyecto destacado",
          question: "¿Qué problema resolviste en Noovatar y cómo funciona su arquitectura de agentes IA?",
          reply:
            "En Noovatar (proyecto destacado) resolvió la dispersión entre WhatsApp, Gmail, Outlook y calendarios mediante un asistente IA multicanal en Next.js, FastAPI, LangGraph/LangChain y Celery/Redis con memoria persistente, grafo de relaciones y privacidad por Whitelist.",
          secondaryTopics: ["skills"],
        },
        {
          id: "s-web",
          topic: "skills",
          label: "Stack web",
          question: "¿Qué tecnologías usas para desarrollo web?",
          reply:
            "Para desarrollo web trabaja con Next.js, React y TypeScript en frontend, junto con Laravel (PHP), Node.js, NestJS, Express, Python (FastAPI) y PostgreSQL/MySQL en backend, además de Docker y Git.",
          secondaryTopics: ["projects"],
          highlightAction: { type: "tech", value: "Next.js" },
        },
        {
          id: "s-mobile",
          topic: "skills",
          label: "App móvil",
          question: "¿Qué tecnologías usaste para desarrollo mobile?",
          reply:
            "Para desarrollo móvil utiliza Flutter y Dart sobre una sola base de código para iOS y Android (como en la app de seguros Fortis GO), integrando backends BFF en Node.js/TypeScript, Redis, notificaciones FCM y pruebas automatizadas.",
          secondaryTopics: ["projects"],
          highlightAction: { type: "tech", value: "Flutter" },
        },
        {
          id: "s-contact",
          topic: "contact",
          label: "Disponibilidad",
          question: "¿Estás disponible para trabajo remoto y cómo te contacto?",
          reply:
            "Sí, Mauricio está disponible para roles remotos desde Cartago, Colombia. Puedes escribirle directo a mmontoyaabadia@gmail.com o conectarte por LinkedIn y GitHub aquí abajo.",
        },
      ],
    },
    fullView: {
      eyebrow: "Vista Completa Escaneable",
      bio: "Ingeniero de Sistemas · +4 años construyendo aplicaciones web, integraciones escalables y apps móviles que han permitido reducir ciclos comerciales de 4 horas a 5 minutos, mientras me formo en arquitectura cloud con AWS.",
    },
    manifesto: {
      eyebrow: "Portafolio Interactivo",
      title: "Directo a lo que necesitas evaluar",
      bodyHtml:
        'Cada sección responde e interactúa al instante, puedes simular una petición en <strong>Fortis GO</strong>, hacer clic en cualquier tecnología de <strong>Stack & AWS</strong> para ver dónde la apliqué, filtrar <strong>Proyectos</strong> con vista rápida y cambiar a <strong>Vista completa</strong> en un clic.',
      cta: "Explorar portafolio",
      closeAria: "Cerrar",
    },
    projectModal: {
      closeAria: "Cerrar vista rápida",
      problemLabel: "Problema",
      solutionLabel: "Solución",
      openLive: "Abrir sitio en vivo",
    },
    topics: {
      me: {
        label: "Sobre mí y Trayectoria",
        intro: "Aquí tienes mi perfil, trayectoria y decisiones técnicas clave:",
      },
      projects: {
        label: "Proyectos y Emuladores",
        intro: "Explora el panorama de 9 proyectos reales, sus decisiones de arquitectura y emuladores interactivos:",
      },
      skills: {
        label: "Stack Tecnológico",
        intro: "Haz clic en cualquier tecnología para ver cómo se conecta con el resto del stack y en qué proyecto real la apliqué:",
      },
      contact: {
        label: "Contacto",
        intro: "Selecciona el motivo para preparar el correo al instante o copia mi dirección:",
      },
    },
    meCard: {
      eyebrow: "Sobre mí · Cartago, Colombia",
      heading: "Mauricio Montoya Abadía · Ingeniero de Sistemas",
      bio: "+4 años analizando problemas de negocio para elegir la arquitectura adecuada: construyendo aplicaciones web, integraciones escalables y apps móviles que han permitido reducir ciclos comerciales de 4 horas a 5 minutos, mientras me formo en arquitectura cloud con AWS.",
      bentoClockLabel: "Ubicación · Cartago, Colombia",
      bentoExpValue: "+4 años",
      bentoExpLabel: "Full-Stack · Mobile · Aprendiendo AWS",
      bentoFocusLabel: "Rol actual",
      bentoFocusValue: "Full Stack en OneSigma",
      timelineLabel: "Trayectoria Laboral y Formación",
      timelineHint: "(clic en un rol para ver logros clave)",
      filterAll: "Todos (6)",
      filterEng: "Ingeniería & Full-Stack",
      howIWorkHeading: "Cómo trabajo",
      howIWorkSubtitle: "Principios con los que convierto requerimientos de negocio en software confiable y mantenible.",
      howIWorkItems: [
        {
          title: "1. Negocio y arquitectura antes que código",
          detail: "Analizo las restricciones reales, el flujo operativo y el tiempo de entrega antes de elegir herramientas, evitando sobre-ingeniería.",
        },
        {
          title: "2. Impacto medible end-to-end",
          detail: "Acompaño el producto desde los datos y APIs hasta la interfaz final y pruebas, enfocándome en resultados concretos.",
        },
        {
          title: "3. Código limpio y colaboración ágil",
          detail: "Trabajo con convenciones claras, documentación útil y comunicación directa con producto, diseño y QA para entregar con ritmo constante.",
        },
        {
          title: "4. Pragmatismo y evolución continua",
          detail: "Me adapto con rapidez a ecosistemas productivos (Laravel, Next.js, NestJS, Flutter) mientras fortalezco mi criterio en arquitectura cloud con AWS.",
        },
      ],
    },
    fortisCard: {
      eyebrow: "Caso de Estudio Principal · InsurTech End-to-End",
      heading: "Fortis GO, Mobile Flutter, BFF TypeScript & AWS Multi-AZ",
      simIdle: "Simular flujo",
      simRunning: "Simulando...",
      simAgain: "Repetir flujo",
      scenarioLabel: "Escenario:",
      inspectorHttpLabel: "Inspección HTTP / JSON",
      tabTopology: "Topología (4 Capas)",
      tabSecurity: "Seguridad (PKCE · JWKS · RFC 7807)",
      tabQa: "Calidad & QA",
      inspectLabel: "Inspeccionar",
      statusReady: "LISTO",
      statusSelected: "CAPA SELECCIONADA",
      statusStepPrefix: "PASO ",
      statusStepSuffix: " / 4 · EN CURSO",
      statusComplete: "200 OK · FLUJO COMPLETO",
      disclaimer: "Demo interactiva sanitizada · Arquitectura real de Fortis GO sin credenciales ni datos confidenciales.",
      phoneHint: "Toca la app en el iPhone →",
      canvasHeading: "Monitor de Red & Cloud en Vivo",
      canvasHint: "Cada toque en el iPhone dispara paquetes reales (clic en nodos también interactúa)",
      tabCard: "Carnet",
      tabPolicies: "Pólizas",
      tabBalances: "Saldos",
      tabAuth: "Auth·FCM",
      cardHolderLabel: "ASEGURADO · DEMO",
      cardHolderDemo: "Titular Verificado",
      cardStatusActive: "Póliza Activa",
      btnSyncApi: "Refrescar RDS",
      btnExportPdf: "PDF / QR",
      policiesHeading: "Pólizas activas (Demo)",
      policyAuto: "Seguro Automóvil · Vigente",
      policyHealth: "Plan Salud Plus · Vigente",
      policyHome: "Protección Hogar · Vigente",
      policyQueryBtn: "Consultar BFF",
      authTitle: "OAuth 2.0 + PKCE",
      authSubtitle: "Autenticación federada con Keycloak + SecureStorage sin secrets embebidos.",
      btnOauthLogin: "Iniciar sesión PKCE",
      btnTrigger401: "Simular 401 (RFC 7807)",
      btnTriggerFcm: "Enviar Push FCM",
      liveStreamLabel: "Eventos recientes",
    },
    projectsCard: {
      eyebrow: "Trabajo en producción",
      heading: "Proyectos web y repositorios",
      labHeading: "Laboratorio interactivo de proyectos reales",
      labSubtitle: "Demos interactivas basadas en flujos reales: picking en handheld, ERP SIESA, crédito corporativo, vinculación bancaria y asistente IA.",
      dragHint: "Arrastra las tarjetas, usa las flechas o filtra por tecnología.",
      prevAria: "Proyecto anterior",
      nextAria: "Siguiente proyecto",
      filterAll: "Todos (7)",
      filterNextjs: "Next.js",
      filterFullstack: "Full-Stack",
      filterCms: "WordPress",
      quickLook: "Ver problema y solución",
      live: "Abrir sitio en vivo ↗",
      openSiteTitle: "Abrir sitio en vivo",
      screenshotPrefix: "Captura del proyecto ",
    },
    skillsCard: {
      eyebrow: "Stack Tecnológico",
      heading: "Stack tecnológico y herramientas",
      headingHint: "Arrastra o toca cualquier nodo para ver sus conexiones y uso real.",
      graphHint: "Nodos interactivos con física: arrastra cualquiera para explorar conexiones",
      clusterAll: "Todo",
      clusterFrontend: "Frontend y móvil",
      clusterBackend: "Backend y datos",
      clusterAws: "DevOps, Cloud y QA",
      proofPrefix: "Uso en producción: ",
      proofHint: "Selecciona cualquier nodo",
      proofOpenPrefix: "Ver en ",
      awsHeading: "Módulos Terraform en AWS",
      awsDiagramHint: "Elige un stack Terraform para iluminar los recursos AWS que aprovisiona.",
    },
    contactCard: {
      eyebrow: "Contacto Directo · Disponible Remoto",
      heading: "¿Construimos algo sólido juntos?",
      subtitle: "Elige el motivo, ajusta el mensaje si deseas y envíalo o cópialo en un clic:",
      tzMauricioLabel: "Hora de Mauricio (COT)",
      tzVisitorLabel: "Tu hora local",
      subjectLabel: "Asunto:",
      messageLabel: "Mensaje editable:",
      sendEmail: "Enviar correo listo",
      copy: "Copiar",
      copied: "¡Copiado!",
      copyMessage: "Copiar mensaje",
      messageCopied: "¡Mensaje copiado!",
      defaultSubject: "Contacto, Mauricio Montoya",
    },
    fortisScenarios: [
      {
        id: "hit",
        label: "Cache HIT (Redis)",
        statusCode: "200 OK",
        tone: "emerald",
        steps: [
          {
            layerIdx: 0,
            status: "PASO 1 / 3 · REQUEST MÓVIL",
            trace: "Flutter adjunta Bearer JWT desde SecureStorage y solicita GET /api/v1/policies/summary.",
            httpPreview: "GET /api/v1/policies/summary\nAuthorization: Bearer eyJhbGciOiJSUzI1Ni...\nX-Client: fortis-flutter/3.10",
          },
          {
            layerIdx: 1,
            status: "PASO 2 / 3 · ALB & JWKS",
            trace: "AWS ALB enruta al BFF y valida identidad federada contra llaves públicas JWKS de Keycloak.",
            httpPreview: "X-Forwarded-Proto: https\nKeycloak-Issuer: oidc/fortis-realm\nJWKS-Signature: VERIFIED (RSA)",
          },
          {
            layerIdx: 2,
            status: "200 OK · REDIS CACHE HIT",
            trace: "BFF encuentra la respuesta vigente en ElastiCache Redis por TTL y responde al instante sin consultar el Core.",
            httpPreview: "HTTP/1.1 200 OK\nX-Cache: HIT (Redis TTL)\nX-Correlation-Id: corr_9f4a21c8\n{ \"policies\": [...], \"source\": \"redis-cache\" }",
          },
        ],
      },
      {
        id: "miss",
        label: "Cache MISS (Core + AWS)",
        statusCode: "200 OK",
        tone: "blue",
        steps: [
          {
            layerIdx: 0,
            status: "PASO 1 / 4 · REQUEST MÓVIL",
            trace: "App Flutter solicita el carnet digital QR/PDF con token OAuth 2.0 + PKCE activo.",
            httpPreview: "GET /api/v1/cards/digital\nAuthorization: Bearer eyJhbGciOiJSUzI1Ni...\nAccept: application/json",
          },
          {
            layerIdx: 1,
            status: "PASO 2 / 4 · ALB + KEYCLOAK",
            trace: "AWS ALB balancea entre nodos EC2 y confirma claims/roles vigentes vía Keycloak OIDC.",
            httpPreview: "Target-Group: bff-ha-nodes\nAuth-State: VALID_OIDC_SESSION",
          },
          {
            layerIdx: 2,
            status: "PASO 3 / 4 · BFF AGREGACIÓN",
            trace: "BFF registra Cache MISS en Redis, asigna Correlation ID y agrega datos mínimos desde el Core API.",
            httpPreview: "X-Cache: MISS\nX-Correlation-Id: corr_3b8e04d1\nRateLimit-Remaining: 59/60",
          },
          {
            layerIdx: 3,
            status: "200 OK · AWS MULTI-AZ",
            trace: "Datos persistidos en RDS PostgreSQL Multi-AZ (subred privada) y cacheados en ElastiCache con failover.",
            httpPreview: "HTTP/1.1 200 OK\nSubnet: private-us-east-1a/1b\nCache-Store: ElastiCache-TTL-300s\n{ \"cardStatus\": \"ACTIVE\", \"qrReady\": true }",
          },
        ],
      },
      {
        id: "unauth",
        label: "Token Expirado (401 RFC 7807)",
        statusCode: "401",
        tone: "amber",
        steps: [
          {
            layerIdx: 0,
            status: "PASO 1 / 3 · TOKEN EXPIRADO",
            trace: "Cliente móvil envía un access token expirado tras inactividad prolongada.",
            httpPreview: "GET /api/v1/policies/summary\nAuthorization: Bearer eyJhbGciOi...[EXPIRED]",
          },
          {
            layerIdx: 1,
            status: "PASO 2 / 3 · VERIFICACIÓN JWKS",
            trace: "Middleware JWT/JWKS detecta claim `exp` vencido antes de tocar el Core API o la base de datos.",
            httpPreview: "JWT-Check: FAILED (TokenExpiredError)\nCore-API-Calls: 0 (Blocked at Edge/BFF)",
          },
          {
            layerIdx: 2,
            status: "401 · RFC 7807 PROBLEM+JSON",
            trace: "BFF devuelve error estándar RFC 7807; Flutter intercepta 401 y refresca sesión PKCE automáticamente.",
            httpPreview: "HTTP/1.1 401 Unauthorized\nContent-Type: application/problem+json\n{ \"status\": 401, \"title\": \"Token Expired\", \"correlationId\": \"corr_71d2a\" }",
          },
        ],
      },
    ],
    fortisLayers: [
      {
        id: "mobile",
        tag: "01 · MOBILE",
        color: "text-[#60A5FA]",
        ringColor: "ring-[#60A5FA]",
        title: "Flutter App (iOS & Android)",
        points: [
          "OAuth 2.0 + PKCE (flutter_appauth)",
          "Carnet digital QR/PDF & almacenamiento seguro",
          "Push Firebase FCM, Intercom, Sentry & flutter_test",
        ],
        traceMsg:
          "01 · Cliente Flutter inicia login OAuth 2.0 + PKCE (flutter_appauth), guarda tokens en SecureStorage y envía Bearer JWT al gateway.",
      },
      {
        id: "edge",
        tag: "02 · EDGE & IAM",
        color: "text-[#38BDF8]",
        ringColor: "ring-[#38BDF8]",
        title: "AWS ALB + Keycloak HA",
        points: [
          "Balanceo HTTP/HTTPS con AWS ALB",
          "Keycloak OIDC con tema personalizado",
          "Validación JWT/JWKS & Security Groups",
        ],
        traceMsg:
          "02 · AWS Application Load Balancer enruta el tráfico entre nodos EC2 y Keycloak OIDC emite/valida identidad federada vía JWKS RSA.",
      },
      {
        id: "bff",
        tag: "03 · BFF API",
        color: "text-[#A78BFA]",
        ringColor: "ring-[#A78BFA]",
        title: "Node.js + TypeScript BFF",
        points: [
          "Express + Helmet + Rate Limit",
          "Caché Redis con TTL & agregación de peticiones",
          "Correlation IDs, errores RFC 7807, Winston & Jest",
        ],
        traceMsg:
          "03 · BFF Express/TS verifica firma JWT, asigna Correlation ID, revisa caché Redis por TTL y agrega solo los datos necesarios del Core API.",
      },
      {
        id: "cloud",
        tag: "04 · CLOUD & IAC",
        color: "text-[#FBBF24]",
        ringColor: "ring-[#FBBF24]",
        title: "AWS Multi-AZ + Terraform",
        points: [
          "RDS PostgreSQL Multi-AZ en subredes privadas",
          "ElastiCache Redis con failover automático",
          "EC2 Multi-AZ, AWS SSM, Docker & Playwright E2E",
        ],
        traceMsg:
          "04 · Infraestructura declarativa en Terraform sobre subredes privadas us-east-1a/1b con RDS PostgreSQL Multi-AZ, ElastiCache failover y SSM.",
      },
    ],
    fortisPanels: {
      security: [
        {
          label: "OAuth 2.0 + PKCE",
          detail: "Flujo nativo móvil sin client secrets embebidos y tokens en flutter_secure_storage.",
        },
        {
          label: "JWT & JWKS RSA",
          detail: "Validación criptográfica de tokens Keycloak en el BFF antes de consultar el Core API.",
        },
        {
          label: "Hardening Express",
          detail: "Helmet, CORS estricto, Rate Limiting por usuario/global, Zod y errores estándar RFC 7807.",
        },
        {
          label: "Red Privada AWS",
          detail: "Bases RDS y Redis en subredes privadas, Security Groups restringidos y acceso sin bastión vía SSM.",
        },
      ],
      qa: [
        {
          label: "Flutter Widget & Flow Tests",
          detail: "Suites automatizadas cubriendo carnet digital, pólizas, renovaciones, pagos y contacto.",
        },
        {
          label: "Jest & TypeScript Strict",
          detail: "Pruebas unitarias e integración sobre servicios, middlewares y utilidades del BFF.",
        },
        {
          label: "Playwright E2E",
          detail: "Validación automatizada de flujos críticos extremo a extremo.",
        },
        {
          label: "Observabilidad & CLIs",
          detail: "Sentry APM en móvil, logs rotados Winston con Correlation IDs y CLIs internas de auditoría.",
        },
      ],
    },
    projects: [
      {
        title: "Portal Inmobiliario",
        category: "nextjs",
        badge: "Next.js · Migración",
        desc: "Migración de aplicación ReactJS a Next.js, consumo de APIs, manipulación de eventos y persistencia en Local Storage.",
        problem:
          "Aplicación React previa con oportunidades de mejora en estructura UI, rendimiento y experiencia de filtrado de propiedades.",
        solution:
          "Migración de ReactJS a Next.js, consumo estructurado de APIs, manejo de eventos interactivos y persistencia de filtros en Local Storage.",
        stack: ["Next.js", "React.js", "REST APIs", "Local Storage"],
        link: "https://web-colraices.vercel.app/tour-de-la-vivienda",
        image: "/projects/portal-inmobiliario.webp",
      },
      {
        title: "Colraices (colraices-site)",
        category: "nextjs",
        badge: "Next.js · UI System",
        desc: "Rediseño corporativo completo en Next.js y React con Material UI, SWR, PayPal, React Hook Form y experiencia responsiva.",
        problem:
          "Necesidad de renovar la identidad digital institucional con una interfaz modular, formularios internacionales y pagos integrados.",
        solution:
          "Implementación del nuevo sitio corporativo en Next.js con componentes reutilizables en MUI/Sass, consumo SWR, React Hook Form y PayPal.",
        stack: ["Next.js", "React", "MUI", "SWR", "PayPal", "Sass"],
        link: "https://colraices.com/",
        image: "/projects/colraices.webp",
      },
      {
        title: "Preaprobado Hipotecario",
        category: "fullstack",
        badge: "Full-Stack · FinTech",
        desc: "Simulador Full-Stack de preaprobación hipotecaria en React 18 y API Node/Express + Sequelize + MySQL con cálculo de cuota, cupo y viabilidad bancaria.",
        problem:
          "Evaluar rápidamente la viabilidad financiera, el monto de crédito y el banco aliado para solicitantes de vivienda desde el exterior.",
        solution:
          "Cliente React 18 con Context API, máscaras de moneda y React Hook Form conectado a API REST en Express/Sequelize/MySQL para persistir solicitudes.",
        stack: ["React 18", "Node.js", "Express", "Sequelize", "MySQL", "Sass"],
        link: "https://github.com/Hvmble/preaprobado",
        image: "/projects/preaprobado.svg",
      },
      {
        title: "Plataforma de Empleo",
        category: "fullstack",
        badge: "Full-Stack · Roles",
        desc: "Dashboard para gestión de vacantes, frontend de usuario final y sistema de roles y autenticación.",
        problem:
          "Centralizar el proceso de reclutamiento y publicación de vacantes separando permisos entre administradores y candidatos.",
        solution:
          "Dashboard administrativo de vacantes, interfaz para usuario final y sistema completo de roles y autenticación.",
        stack: ["Full-Stack", "Autenticación", "Roles", "Dashboard"],
        link: "https://github.com/Hvmble/coldisama",
        image: "/projects/recruitment-project.webp",
      },
      {
        title: "Marca Blanca (White-Label)",
        category: "fullstack",
        badge: "React · Next.js · Node/TS",
        desc: "Plataforma financiera marca blanca construida a partir de la arquitectura base de Transágil para desplegar portales corporativos con identidad y reglas adaptables.",
        problem:
          "Cada nueva entidad financiera requería replicar desarrollos completos desde cero, multiplicando tiempos de entrega y esfuerzo de mantenimiento.",
        solution:
          "Se adaptó y generalizó el ecosistema de 3 capas de Transágil (Portal React, Backoffice Next.js y API Node/TypeScript con PostgreSQL) hacia un modelo configurable multi-marca.",
        stack: ["React", "Next.js", "TypeScript", "Node.js", "PostgreSQL"],
        link: "/proyectos/marca-blanca",
        image: "/projects/marca-blanca.svg",
      },
      {
        title: "Turismo Dashi",
        category: "cms",
        badge: "WordPress · SEO",
        desc: "Diseño y desarrollo para empresa turística enfocado en estrategias SEO y experiencia de usuario.",
        problem:
          "Posicionar orgánicamente una empresa del sector turístico con una navegación clara orientada a consultas.",
        solution:
          "Diseño e implementación en WordPress y Elementor aplicando estructura semántica y buenas prácticas de SEO técnico.",
        stack: ["WordPress", "Elementor", "SEO Técnico"],
        link: "https://turismodashi.com/",
        image: "/projects/turismo-dashi.webp",
      },
      {
        title: "Coagroinduquibdo",
        category: "cms",
        badge: "Corporativo · SEO",
        desc: "Sitio web empresarial para cooperativa nacional con WordPress, Elementor y buenas prácticas SEO.",
        problem:
          "Fortalecer la presencia digital de una cooperativa nacional con información accesible y autogestionable.",
        solution:
          "Sitio empresarial desarrollado con WordPress y Elementor enfocado en claridad informativa y posicionamiento orgánico.",
        stack: ["WordPress", "Elementor", "SEO Corporativo"],
        link: "https://coagroinduquibdo.com/",
        image: "/projects/agroquibdo.webp",
      },
    ],
    experience: [
      {
        kind: "eng",
        period: "Nov 2024 · Actual",
        role: "Desarrollador Full Stack",
        company: "OneSigma",
        desc: "Desarrollo de sistemas internos, backoffices, apps móviles, plataformas de agentes IA e integraciones críticas usando Laravel, Nest.js, Python (LangGraph / LangChain), CakePHP, React, Next.js y Flutter.",
        highlights: [
          "Creación y orquestación de agentes IA en Noovatar con Python, LangGraph y LangChain integrados con WhatsApp, Gmail, Outlook, calendarios, memoria persistente y grafo de conocimiento.",
          "Integración y automatización de inventarios, pedidos y usuarios con APIs externas reduciendo errores y tiempos manuales.",
          "Refactorización de un formulario crítico generador automático de documentos PDF y estandarización en React, Next.js y Nest.js.",
          "Creación de dashboards de productividad, ventas y flujo operativo, junto con desarrollo móvil en Flutter y TypeScript bajo metodologías ágiles.",
        ],
        techs: ["React", "Next.js", "NestJS", "Laravel", "Python", "LangGraph", "LangChain", "CakePHP", "Flutter"],
      },
      {
        kind: "eng",
        period: "Ene 2023 · Nov 2024",
        role: "Desarrollador Frontend",
        company: "Colraices",
        desc: "Diseño y desarrollo de plataformas financieras e inmobiliarias en React y Next.js orientadas a autogestión y conversión internacional.",
        highlights: [
          "Reduje el ciclo operativo del equipo comercial de 4 horas a 5 minutos por cliente mediante software interno de automatización.",
          "Disminuí el tiempo de respuesta a leads de 1 semana a 1 día con resultados en tiempo real, elevando la conversión comercial.",
          "Consolidé convenciones de código y documentación técnica ágil en proyectos React y Next.js (colraices-site, Portal Inmobiliario y Preaprobado).",
        ],
        techs: ["React.js", "Next.js", "JavaScript", "APIs REST", "SWR", "Sass"],
      },
      {
        kind: "web",
        period: "Feb 2023 · Nov 2024",
        role: "Docente en Sistemas y Tecnología",
        company: "Colegio Técnico Comercial Diocesano Santa María",
        desc: "Formación tecnológica, planeación pedagógica y seguimiento detallado del progreso académico en el área de sistemas.",
        highlights: [
          "Diseño de ambientes de aprendizaje prácticos en tecnología y sistemas con seguimiento continuo de desempeño estudiantil.",
          "Implementación de reportes detallados que mejoraron la evaluación y comunicación del avance académico.",
        ],
        techs: ["Docencia TIC", "Sistemas", "Comunicación", "Liderazgo"],
      },
      {
        kind: "web",
        period: "Nov 2022 · Jun 2023",
        role: "Desarrollador Web",
        company: "Centro de Desarrollo Tecnológico Creatic",
        desc: "Desarrollo de sitios web dinámicos en WordPress y Drupal para sectores de transporte fluvial, turismo y productos del Pacífico colombiano.",
        highlights: [
          "Lideré la creación de sitios en WordPress y Drupal enfocados en rendimiento, accesibilidad y SEO técnico.",
          "Implementé soluciones personalizadas y multimedia que incrementaron el tráfico, la retención y las conversiones.",
        ],
        techs: ["WordPress", "Drupal", "SEO Técnico", "Accesibilidad"],
      },
      {
        kind: "eng",
        period: "Jun 2022 · Sep 2022",
        role: "Desarrollador FullStack",
        company: "Agencia Momentum",
        desc: "Desarrollo de landing pages y optimización integral de filtros de búsqueda de inmuebles en Frontend y Backend.",
        highlights: [
          "Optimicé la funcionalidad del filtro de búsqueda de inmuebles reduciendo el tiempo de carga en un 30%.",
          "Mejoré la experiencia de exploración y velocidad de respuesta en proyectos inmobiliarios productivos.",
        ],
        techs: ["Frontend", "Backend", "Filtros dinámicos", "Optimización -30%"],
      },
      {
        kind: "web",
        period: "May 2021 · Feb 2023",
        role: "Web Master",
        company: "Asociación Recuperando Esperanza",
        desc: "Gestión integral, seguridad, mantenimiento de formularios y soporte técnico continuo del sitio institucional.",
        highlights: [
          "Optimicé la experiencia de usuario con formularios más intuitivos y actualizaciones continuas de seguridad y contenido.",
          "Incrementé el tráfico y la participación de los usuarios en el portal institucional.",
        ],
        techs: ["Seguridad Web", "CMS", "Formularios", "Soporte"],
      },
    ],
    stackGroups: [
      {
        title: "Frontend & Mobile",
        dot: "bg-[#0171E3]",
        items: [
          { name: "Flutter", proof: "App móvil Fortis GO (iOS/Android): carnets QR/PDF, pólizas, pagos, FCM y widget tests." },
          { name: "Dart", proof: "Lenguaje principal en la app móvil de Fortis GO (SDK 3.10+, GetX, AppAuth)." },
          { name: "Next.js", proof: "Noovatar (frontend y panel admin IA), Portal Inmobiliario y sitio corporativo de Colraices." },
          { name: "React.js", proof: "Marca Blanca, Banistmo, Preaprobado y proyectos en Colraices." },
          { name: "TypeScript", proof: "Servicio BFF completo en Fortis GO (Express, middlewares, validación y CLIs) + Astro." },
          { name: "JavaScript", proof: "Desarrollo web full-stack, interactividad en DOM y consumo de APIs REST." },
          { name: "Astro", proof: "Este portafolio estático de alto rendimiento con múltiples propuestas visuales." },
          { name: "Tailwind CSS", proof: "Diseño de interfaces modernas, responsivas y sistemas visuales consistentes." },
          { name: "HTML5 & CSS3", proof: "Maquetación semántica, accesibilidad, SEO y animaciones modernas." },
          { name: "Sass", proof: "Estilización modular y mantenimiento de hojas de estilo en proyectos web." },
        ],
      },
      {
        title: "Backend, Datos & Auth",
        dot: "bg-[#16A34A]",
        items: [
          { name: "Laravel", proof: "Módulos internos, handhelds de Eurosupermercados Móvil y backoffices en OneSigma." },
          { name: "PHP", proof: "Servicios REST, lógica de negocio e integraciones en Laravel y CakePHP." },
          { name: "CakePHP", proof: "Plataforma operativa de retail gestionando pedidos, inventarios, precios y reportes." },
          { name: "Node.js", proof: "BFF TypeScript en Fortis GO, APIs en Marca Blanca y Preaprobado." },
          { name: "NestJS", proof: "Desarrollo backend modular en TypeScript con PostgreSQL y arquitectura limpia." },
          { name: "Express (BFF)", proof: "Orquestación hacia Core API, Rate Limiting y errores estructurados en Fortis GO." },
          { name: "Keycloak & Auth0", proof: "Flujos OAuth 2.0 + PKCE en Fortis GO y autenticación en Marca Blanca." },
          { name: "PostgreSQL", proof: "Persistencia relacional en Noovatar (multi-esquema), Fortis GO, Marca Blanca y Banistmo." },
          { name: "Redis", proof: "Colas asíncronas con Celery en Noovatar y caché de respuestas con TTL en Fortis GO." },
          { name: "MySQL", proof: "Modelado relacional en Preaprobado (Sequelize) y sistemas Laravel/CakePHP." },
          { name: "Python", proof: "Backend FastAPI, creación de agentes IA (LangGraph/LangChain) y tareas Celery en Noovatar + sincronización ERP en Eurosupermercados." },
          { name: "LangGraph", proof: "Orquestación de agentes IA con estado y herramientas (Gmail, Outlook, calendario, WhatsApp y memoria) en Noovatar." },
          { name: "LangChain", proof: "Construcción de flujos, herramientas y extracción estructurada de conocimiento para agentes IA en Noovatar." },
        ],
      },
      {
        title: "AWS (En curso), DevOps & QA",
        dot: "bg-[#D97706]",
        items: [
          { name: "AWS (SAA-C03 · En curso)", proof: "Formación activa en arquitectura cloud (VPC, IAM, EC2, RDS, S3 y Serverless) aplicada a diseño de sistemas." },
          { name: "Docker", proof: "Entornos reproducibles en desarrollo y producción para Laravel, Node.js, PostgreSQL y Redis." },
          { name: "Git", proof: "Control de versiones, flujo de ramas y colaboración en Laravel, Next.js, PHP y proyectos full-stack." },
          { name: "Jest", proof: "Tests unitarios y de integración en el servicio BFF TypeScript de Fortis GO." },
          { name: "Flutter Tests", proof: "Pruebas de widgets y flujos en la app móvil Fortis GO." },
          { name: "Playwright", proof: "Pruebas automatizadas E2E para validar flujos críticos de API y web." },
          { name: "Sentry", proof: "Monitoreo de errores en producción integrado en la app Flutter." },
        ],
      },
    ],
    terraformModules: [
      {
        id: "backend-ha",
        name: "backend-ha",
        summary: "Alta disponibilidad para el BFF en Node.js/TypeScript sin tocar el Terraform heredado.",
        nodes: ["alb", "ec2-a", "ec2-b"],
        resources: [
          "Etiqueta la instancia existente como parte del clúster backend",
          "Aprovisiona segunda EC2 en otra subred pública / Zona de Disponibilidad",
          "Adjunta la segunda instancia al Target Group del Application Load Balancer (ALB)",
        ],
      },
      {
        id: "keycloak-ha",
        name: "keycloak-ha",
        summary: "Persistencia compartida y balanceo redundante para Keycloak en las dos EC2 de Fortis.",
        nodes: ["alb", "ec2-a", "ec2-b", "rds"],
        resources: [
          "Instancia RDS PostgreSQL Multi-AZ dedicada para Keycloak",
          "Security Group permitiendo PostgreSQL solo desde el workload EC2",
          "DB Subnet Group en subredes privadas + Target Group ALB en puerto 8080",
        ],
      },
      {
        id: "data-services",
        name: "data-services",
        summary: "Capa de datos aislada en AWS para la evolución de Fortis GO.",
        nodes: ["private-subnets", "rds", "redis"],
        resources: [
          "Dos subredes privadas en us-east-1a y us-east-1b",
          "Instancia PostgreSQL RDS Multi-AZ",
          "Grupo de replicación Redis ElastiCache con failover automático",
        ],
      },
    ],
    contactIntents: [
      {
        label: "Contratación Full-Time",
        subject: "Oportunidad Software Engineer, Mauricio Montoya",
        body: "Hola Mauricio, vimos tu portafolio y nos gustaría conversar sobre una oportunidad Full-Time en nuestro equipo.",
      },
      {
        label: "Consultoría / BFF / Next.js",
        subject: "Consultoría Técnica (Next.js / BFF / Flutter), Mauricio Montoya",
        body: "Hola Mauricio, necesitamos apoyo técnico en arquitectura/desarrollo para un proyecto web o móvil y queremos agendar una llamada.",
      },
      {
        label: "Desarrollo MVP",
        subject: "Desarrollo de Producto MVP, Mauricio Montoya",
        body: "Hola Mauricio, tenemos una idea de producto digital y nos interesa construir el MVP contigo de principio a fin.",
      },
    ],
  },

  en: {
    metaTitle: "Mauricio Montoya · Software Engineer",
    metaDesc:
      "Mauricio Montoya, Full-Stack & Mobile (Flutter) Software Engineer. Web applications, scalable integrations, and mobile apps.",
    nav: {
      manifestoTitle: "Back to home",
      availableFull: "Available · Remote",
      availableShort: "Available",
      home: "Home",
      fullView: "Full view",
      interactiveMode: "Interactive mode",
      switchToDark: "Switch to dark mode",
      switchToLight: "Switch to light mode",
      langAria: "Switch language between Spanish and English",
    },
    hero: {
      greeting: "Hi, I'm Mauricio",
      headline: "Software Engineer",
      subtitle: "I turn business goals into scalable web and mobile products, choosing the right architecture for each stage.",
      inputPlaceholder: "Ask about projects, stack, or availability.",
      sendAria: "Send question",
      shortcutTitle: "Quick shortcut",
      quickCards: {
        me: "About me",
        projects: "Projects",
        skills: "Tech stack",
        contact: "Contact",
      },
    },
    chat: {
      subtitle: "Software Engineer · Live conversational search",
      suggestionsHeading: "Suggested questions",
      hideSuggestions: "Hide",
      showSuggestions: "Show suggestions",
      inputPlaceholder: "Ask about projects, stack, or availability.",
      sendAria: "Send",
      jumpFullPrefix: "Open ",
      jumpFullSuffix: " in Full view ↗",
      alsoIn: "Also mentioned in: ",
      openSection: "Open ",
      matchBadge: "Match",
      suggestions: [
        {
          id: "s-summary",
          topic: "summary",
          featured: true,
          label: "30-sec summary",
          question: "Give me an executive summary of your profile, most complex project, tech stack, and contact.",
          reply:
            "Here is Mauricio Montoya's executive summary in one view: 4+ years of impact, how he solves engineering problems, his flagship project (Noovatar), core stack, and direct contact.",
          secondaryTopics: ["projects", "skills"],
        },
        {
          id: "s-me",
          topic: "me",
          label: "How I work",
          question: "What is your current experience and how do you work?",
          reply:
            "Mauricio has 4+ years of Full-Stack and Mobile experience and currently works as a Full Stack Developer at OneSigma. He prioritizes business context and clean architecture before coding, focusing on measurable end-to-end impact.",
          secondaryTopics: ["projects"],
          highlightAction: { type: "exp", value: "0" },
        },
        {
          id: "s-proj",
          topic: "projects",
          label: "Featured project",
          question: "What business problem did you solve in Noovatar and how does its AI agent architecture work?",
          reply:
            "In Noovatar (featured project), he solved fragmented context across WhatsApp, Gmail, Outlook, and calendars with a multi-channel AI assistant built in Next.js, FastAPI, LangGraph/LangChain, and Celery/Redis featuring persistent memory, a knowledge graph, and Whitelist privacy.",
          secondaryTopics: ["skills"],
        },
        {
          id: "s-web",
          topic: "skills",
          label: "Web stack",
          question: "What technologies do you use for web development?",
          reply:
            "For web development, Mauricio builds with Next.js, React, and TypeScript on the frontend, paired with Laravel (PHP), Node.js, NestJS, Express, Python (FastAPI), PostgreSQL/MySQL, Docker, and Git on the backend.",
          secondaryTopics: ["projects"],
          highlightAction: { type: "tech", value: "Next.js" },
        },
        {
          id: "s-mobile",
          topic: "skills",
          label: "Mobile stack",
          question: "What technologies did you use for mobile development?",
          reply:
            "For mobile apps, he uses Flutter and Dart with a single codebase for iOS and Android (as in the Fortis GO insurance app), backed by Node.js/TypeScript BFF services, Redis caching, FCM push notifications, and automated tests.",
          secondaryTopics: ["projects"],
          highlightAction: { type: "tech", value: "Flutter" },
        },
        {
          id: "s-contact",
          topic: "contact",
          label: "Availability",
          question: "Are you available for remote roles and how can I contact you?",
          reply:
            "Yes, Mauricio is available for remote roles from Cartago, Colombia. You can email him directly at mmontoyaabadia@gmail.com or connect via LinkedIn and GitHub below.",
        },
      ],
    },
    fullView: {
      eyebrow: "Full Scannable Overview",
      bio: "Systems Engineer · 4+ years building web applications, scalable integrations, and mobile apps that helped cut commercial cycles from 4 hours to 5 minutes, while training in AWS cloud architecture.",
    },
    manifesto: {
      eyebrow: "Interactive Portfolio",
      title: "Straight to what you need to evaluate",
      bodyHtml:
        'Every section responds interactively in real time, you can simulate a live request in <strong>Fortis GO</strong>, click any technology in <strong>Stack & AWS</strong> to see where I applied it, filter <strong>Projects</strong> with Quick Look, and switch to <strong>Full view</strong> in one click.',
      cta: "Explore portfolio",
      closeAria: "Close",
    },
    projectModal: {
      closeAria: "Close quick look",
      problemLabel: "Problem",
      solutionLabel: "Solution",
      openLive: "Open live site",
    },
    topics: {
      me: {
        label: "About Me & Experience",
        intro: "Here is my profile, career timeline, and key engineering decisions:",
      },
      projects: {
        label: "Projects & Emulators",
        intro: "Explore the 9 real-world projects, their architectural decisions, and interactive emulators:",
      },
      skills: {
        label: "Tech Stack",
        intro: "Click any technology to see how it connects with the rest of the stack and where I applied it in production:",
      },
      contact: {
        label: "Contact",
        intro: "Pick an inquiry intent to pre-fill your email in one click or copy my address directly:",
      },
    },
    meCard: {
      eyebrow: "About me · Cartago, Colombia",
      heading: "Mauricio Montoya Abadía · Systems Engineer",
      bio: "4+ years analyzing business constraints to choose the right architecture: building web applications, scalable integrations, and mobile apps that have cut commercial workflows from 4 hours to 5 minutes, while actively learning AWS cloud architecture.",
      bentoClockLabel: "Location · Cartago, Colombia",
      bentoExpValue: "4+ yrs",
      bentoExpLabel: "Full-Stack · Mobile · Learning AWS",
      bentoFocusLabel: "Current role",
      bentoFocusValue: "Full Stack at OneSigma",
      timelineLabel: "Work Experience & Background",
      timelineHint: "(click any role for key achievements)",
      filterAll: "All (6)",
      filterEng: "Engineering & Full-Stack",
      howIWorkHeading: "How I work",
      howIWorkSubtitle: "The engineering habits I use to turn business requirements into reliable, maintainable software.",
      howIWorkItems: [
        {
          title: "1. Business context before code",
          detail: "I evaluate real constraints, workflows, and delivery goals before choosing a stack, keeping solutions pragmatic and free of over-engineering.",
        },
        {
          title: "2. End-to-end measurable impact",
          detail: "I own features from data modeling and APIs through UI and QA, focusing on tangible business outcomes.",
        },
        {
          title: "3. Clean code & agile ownership",
          detail: "I establish clear conventions, useful documentation, and direct communication with product, design, and QA for predictable delivery.",
        },
        {
          title: "4. Fast adaptation & continuous growth",
          detail: "I ramp up quickly across production stacks (Laravel, Next.js, NestJS, Flutter) while deepening my cloud architecture skills in AWS.",
        },
      ],
    },
    fortisCard: {
      eyebrow: "Flagship Case Study · End-to-End InsurTech",
      heading: "Fortis GO, Flutter Mobile, TypeScript BFF & AWS Multi-AZ",
      simIdle: "Simulate flow",
      simRunning: "Simulating...",
      simAgain: "Run again",
      scenarioLabel: "Scenario:",
      inspectorHttpLabel: "HTTP / JSON Inspector",
      tabTopology: "Topology (4 Layers)",
      tabSecurity: "Security (PKCE · JWKS · RFC 7807)",
      tabQa: "Quality & QA",
      inspectLabel: "Inspect",
      statusReady: "READY",
      statusSelected: "LAYER SELECTED",
      statusStepPrefix: "STEP ",
      statusStepSuffix: " / 4 · RUNNING",
      statusComplete: "200 OK · FLOW COMPLETE",
      disclaimer: "Sanitized interactive demo · Real Fortis GO architecture without credentials or confidential data.",
      phoneHint: "Tap the iPhone app →",
      canvasHeading: "Live Network & Cloud Visualizer",
      canvasHint: "Every tap on the iPhone fires live packets (you can click canvas nodes too)",
      tabCard: "ID Card",
      tabPolicies: "Policies",
      tabBalances: "Balances",
      tabAuth: "Auth·FCM",
      cardHolderLabel: "POLICYHOLDER · DEMO",
      cardHolderDemo: "Verified Member",
      cardStatusActive: "Active Policy",
      btnSyncApi: "Sync RDS",
      btnExportPdf: "PDF / QR",
      policiesHeading: "Active policies (Demo)",
      policyAuto: "Auto Coverage · Active",
      policyHealth: "Health Plus Plan · Active",
      policyHome: "Home Protection · Active",
      policyQueryBtn: "Query BFF",
      authTitle: "OAuth 2.0 + PKCE",
      authSubtitle: "Federated Keycloak auth + SecureStorage with zero embedded client secrets.",
      btnOauthLogin: "Sign in with PKCE",
      btnTrigger401: "Trigger 401 (RFC 7807)",
      btnTriggerFcm: "Send FCM Push",
      liveStreamLabel: "Recent live events",
    },
    projectsCard: {
      eyebrow: "Production work",
      heading: "Web projects & repositories",
      labHeading: "Interactive real-project product lab",
      labSubtitle: "Interactive demos modeled on real workflows: handheld picking, SIESA ERP sync, corporate loans, bank onboarding, and AI assistant.",
      dragHint: "Drag the cards, use arrow keys, or filter by technology.",
      prevAria: "Previous project",
      nextAria: "Next project",
      filterAll: "All (7)",
      filterNextjs: "Next.js",
      filterFullstack: "Full-Stack",
      filterCms: "WordPress",
      quickLook: "Problem & solution",
      live: "Open live site ↗",
      openSiteTitle: "Open live site",
      screenshotPrefix: "Screenshot of project ",
    },
    skillsCard: {
      eyebrow: "Tech Stack",
      heading: "Tech stack & tools",
      headingHint: "Drag or click any node to explore connections and real production use.",
      graphHint: "Physics-driven nodes: drag any tool to inspect live relationships",
      clusterAll: "All",
      clusterFrontend: "Frontend & Mobile",
      clusterBackend: "Backend & Data",
      clusterAws: "DevOps, Cloud & QA",
      proofPrefix: "Production use: ",
      proofHint: "Select any node",
      proofOpenPrefix: "Open in ",
      awsHeading: "AWS Terraform modules",
      awsDiagramHint: "Select a Terraform stack to highlight the AWS resources it provisions.",
    },
    contactCard: {
      eyebrow: "Direct Contact · Available Remote",
      heading: "Let's build something solid together?",
      subtitle: "Pick your intent, tweak the draft if you'd like, and send or copy in one click:",
      tzMauricioLabel: "Mauricio's time (COT)",
      tzVisitorLabel: "Your local time",
      subjectLabel: "Subject:",
      messageLabel: "Editable draft:",
      sendEmail: "Send ready email",
      copy: "Copy",
      copied: "Copied!",
      copyMessage: "Copy message",
      messageCopied: "Message copied!",
      defaultSubject: "Contact, Mauricio Montoya",
    },
    fortisScenarios: [
      {
        id: "hit",
        label: "Cache HIT (Redis)",
        statusCode: "200 OK",
        tone: "emerald",
        steps: [
          {
            layerIdx: 0,
            status: "STEP 1 / 3 · MOBILE REQUEST",
            trace: "Flutter attaches Bearer JWT from SecureStorage and requests GET /api/v1/policies/summary.",
            httpPreview: "GET /api/v1/policies/summary\nAuthorization: Bearer eyJhbGciOiJSUzI1Ni...\nX-Client: fortis-flutter/3.10",
          },
          {
            layerIdx: 1,
            status: "STEP 2 / 3 · ALB & JWKS",
            trace: "AWS ALB routes to the BFF and validates federated identity against Keycloak's RSA JWKS public keys.",
            httpPreview: "X-Forwarded-Proto: https\nKeycloak-Issuer: oidc/fortis-realm\nJWKS-Signature: VERIFIED (RSA)",
          },
          {
            layerIdx: 2,
            status: "200 OK · REDIS CACHE HIT",
            trace: "BFF finds a fresh cached response in ElastiCache Redis by TTL and replies immediately without hitting Core.",
            httpPreview: "HTTP/1.1 200 OK\nX-Cache: HIT (Redis TTL)\nX-Correlation-Id: corr_9f4a21c8\n{ \"policies\": [...], \"source\": \"redis-cache\" }",
          },
        ],
      },
      {
        id: "miss",
        label: "Cache MISS (Core + AWS)",
        statusCode: "200 OK",
        tone: "blue",
        steps: [
          {
            layerIdx: 0,
            status: "STEP 1 / 4 · MOBILE REQUEST",
            trace: "Flutter app requests the digital QR/PDF ID card using an active OAuth 2.0 + PKCE token.",
            httpPreview: "GET /api/v1/cards/digital\nAuthorization: Bearer eyJhbGciOiJSUzI1Ni...\nAccept: application/json",
          },
          {
            layerIdx: 1,
            status: "STEP 2 / 4 · ALB + KEYCLOAK",
            trace: "AWS ALB load-balances across EC2 nodes and verifies active OIDC claims/roles via Keycloak.",
            httpPreview: "Target-Group: bff-ha-nodes\nAuth-State: VALID_OIDC_SESSION",
          },
          {
            layerIdx: 2,
            status: "STEP 3 / 4 · BFF AGGREGATION",
            trace: "BFF logs a Redis Cache MISS, assigns a Correlation ID, and aggregates minimal payload from Core API.",
            httpPreview: "X-Cache: MISS\nX-Correlation-Id: corr_3b8e04d1\nRateLimit-Remaining: 59/60",
          },
          {
            layerIdx: 3,
            status: "200 OK · AWS MULTI-AZ",
            trace: "Persisted in private-subnet Multi-AZ RDS PostgreSQL and cached in ElastiCache Redis with failover.",
            httpPreview: "HTTP/1.1 200 OK\nSubnet: private-us-east-1a/1b\nCache-Store: ElastiCache-TTL-300s\n{ \"cardStatus\": \"ACTIVE\", \"qrReady\": true }",
          },
        ],
      },
      {
        id: "unauth",
        label: "Expired Token (401 RFC 7807)",
        statusCode: "401",
        tone: "amber",
        steps: [
          {
            layerIdx: 0,
            status: "STEP 1 / 3 · EXPIRED TOKEN",
            trace: "Mobile client sends an expired access token after extended background inactivity.",
            httpPreview: "GET /api/v1/policies/summary\nAuthorization: Bearer eyJhbGciOi...[EXPIRED]",
          },
          {
            layerIdx: 1,
            status: "STEP 2 / 3 · JWKS CHECK",
            trace: "JWT/JWKS middleware detects the expired `exp` claim before touching Core API or databases.",
            httpPreview: "JWT-Check: FAILED (TokenExpiredError)\nCore-API-Calls: 0 (Blocked at Edge/BFF)",
          },
          {
            layerIdx: 2,
            status: "401 · RFC 7807 PROBLEM+JSON",
            trace: "BFF returns a standard RFC 7807 Problem Details response; Flutter intercepts 401 and refreshes PKCE silently.",
            httpPreview: "HTTP/1.1 401 Unauthorized\nContent-Type: application/problem+json\n{ \"status\": 401, \"title\": \"Token Expired\", \"correlationId\": \"corr_71d2a\" }",
          },
        ],
      },
    ],
    fortisLayers: [
      {
        id: "mobile",
        tag: "01 · MOBILE",
        color: "text-[#60A5FA]",
        ringColor: "ring-[#60A5FA]",
        title: "Flutter App (iOS & Android)",
        points: [
          "OAuth 2.0 + PKCE (flutter_appauth)",
          "Digital QR/PDF ID card & secure token storage",
          "Firebase FCM push, Intercom, Sentry & flutter_test",
        ],
        traceMsg:
          "01 · Flutter client starts OAuth 2.0 + PKCE login (flutter_appauth), stores tokens in SecureStorage, and sends Bearer JWT to the gateway.",
      },
      {
        id: "edge",
        tag: "02 · EDGE & IAM",
        color: "text-[#38BDF8]",
        ringColor: "ring-[#38BDF8]",
        title: "AWS ALB + Keycloak HA",
        points: [
          "HTTP/HTTPS load balancing with AWS ALB",
          "Custom-themed Keycloak OIDC identity provider",
          "JWT/JWKS validation & Security Groups",
        ],
        traceMsg:
          "02 · AWS Application Load Balancer routes traffic across EC2 nodes while Keycloak OIDC issues and validates federated identity via RSA JWKS.",
      },
      {
        id: "bff",
        tag: "03 · BFF API",
        color: "text-[#A78BFA]",
        ringColor: "ring-[#A78BFA]",
        title: "Node.js + TypeScript BFF",
        points: [
          "Express + Helmet + Rate Limiting",
          "Redis TTL caching & request aggregation",
          "Correlation IDs, RFC 7807 errors, Winston & Jest",
        ],
        traceMsg:
          "03 · Express/TS BFF verifies JWT signature, assigns a Correlation ID, checks Redis TTL cache, and aggregates only the needed Core API payload.",
      },
      {
        id: "cloud",
        tag: "04 · CLOUD & IAC",
        color: "text-[#FBBF24]",
        ringColor: "ring-[#FBBF24]",
        title: "AWS Multi-AZ + Terraform",
        points: [
          "Multi-AZ RDS PostgreSQL in private subnets",
          "ElastiCache Redis with automatic failover",
          "Multi-AZ EC2, AWS SSM, Docker & Playwright E2E",
        ],
        traceMsg:
          "04 · Declarative Terraform infrastructure across private subnets us-east-1a/1b with Multi-AZ RDS PostgreSQL, ElastiCache failover, and SSM.",
      },
    ],
    fortisPanels: {
      security: [
        {
          label: "OAuth 2.0 + PKCE",
          detail: "Native mobile auth flow with no embedded client secrets and tokens stored in flutter_secure_storage.",
        },
        {
          label: "JWT & RSA JWKS",
          detail: "Cryptographic verification of Keycloak JWT tokens at the BFF layer before calling the Core API.",
        },
        {
          label: "Express Hardening",
          detail: "Helmet, strict CORS, per-user and global Rate Limiting, Zod validation, and RFC 7807 error responses.",
        },
        {
          label: "Private AWS Networking",
          detail: "RDS and Redis in private subnets, locked-down Security Groups, and bastion-less access via AWS SSM.",
        },
      ],
      qa: [
        {
          label: "Flutter Widget & Flow Tests",
          detail: "Automated test suites covering digital ID cards, policies, renewals, payments, and contact flows.",
        },
        {
          label: "Jest & Strict TypeScript",
          detail: "Unit and integration tests across BFF services, middlewares, and core utility modules.",
        },
        {
          label: "Playwright E2E",
          detail: "Automated end-to-end verification of critical user journeys.",
        },
        {
          label: "Observability & CLIs",
          detail: "Sentry APM on mobile, rotated Winston logs with Correlation IDs, and internal audit CLIs.",
        },
      ],
    },
    projects: [
      {
        title: "Portal Inmobiliario",
        category: "nextjs",
        badge: "Next.js · Migration",
        desc: "Migration from ReactJS to Next.js, structured REST API consumption, event handling, and Local Storage persistence.",
        problem:
          "Legacy React application with opportunities to improve UI structure, performance, and property filtering UX.",
        solution:
          "Migrated ReactJS to Next.js with structured API integration, interactive event handling, and filter persistence in Local Storage.",
        stack: ["Next.js", "React.js", "REST APIs", "Local Storage"],
        link: "https://web-colraices.vercel.app/tour-de-la-vivienda",
        image: "/projects/portal-inmobiliario.webp",
      },
      {
        title: "Colraices (colraices-site)",
        category: "nextjs",
        badge: "Next.js · UI System",
        desc: "Full corporate redesign built with Next.js and React using Material UI, SWR, PayPal, React Hook Form, and responsive Sass.",
        problem:
          "Needed to modernize the institutional web presence with modular UI, international phone/lead forms, and integrated payments.",
        solution:
          "Built the redesigned corporate UI on Next.js with reusable MUI/Sass components, SWR data fetching, React Hook Form, and PayPal checkout.",
        stack: ["Next.js", "React", "MUI", "SWR", "PayPal", "Sass"],
        link: "https://colraices.com/",
        image: "/projects/colraices.webp",
      },
      {
        title: "Preaprobado Mortgage Engine",
        category: "fullstack",
        badge: "Full-Stack · FinTech",
        desc: "Full-Stack mortgage pre-approval calculator in React 18 + Node/Express, Sequelize, and MySQL computing monthly quota, credit limit, and bank viability.",
        problem:
          "Quickly evaluate financial viability, eligible credit amount, and partner bank matches for real-estate applicants abroad.",
        solution:
          "Built a React 18 SPA with Context API, currency-masked inputs, and React Hook Form backed by an Express + Sequelize + MySQL REST API.",
        stack: ["React 18", "Node.js", "Express", "Sequelize", "MySQL", "Sass"],
        link: "https://github.com/Hvmble/preaprobado",
        image: "/projects/preaprobado.svg",
      },
      {
        title: "Job Board Platform",
        category: "fullstack",
        badge: "Full-Stack · Roles",
        desc: "Vacancy management dashboard, candidate-facing frontend, and role-based authentication system.",
        problem:
          "Centralize recruitment workflows and job postings while separating admin permissions from applicant views.",
        solution:
          "Built an administrative job dashboard, end-user candidate frontend, and complete role-based authentication.",
        stack: ["Full-Stack", "Authentication", "Roles", "Dashboard"],
        link: "https://github.com/Hvmble/coldisama",
        image: "/projects/recruitment-project.webp",
      },
      {
        title: "White-Label FinTech (Marca Blanca)",
        category: "fullstack",
        badge: "React · Next.js · Node/TS",
        desc: "Multi-brand financial platform built by adapting Transágil's base architecture so new client institutions launch with custom branding and configurable workflows.",
        problem:
          "Onboarding a new financial institution previously meant rebuilding portals from scratch, multiplying delivery timelines and maintenance overhead.",
        solution:
          "Adapted and generalized Transágil's 3-layer ecosystem (React portal, Next.js backoffice, and Node.js/TypeScript API with PostgreSQL) into a reusable white-label architecture.",
        stack: ["React", "Next.js", "TypeScript", "Node.js", "PostgreSQL"],
        link: "/proyectos/marca-blanca",
        image: "/projects/marca-blanca.svg",
      },
      {
        title: "Turismo Dashi",
        category: "cms",
        badge: "WordPress · SEO",
        desc: "Design and implementation for a tourism company focused on technical SEO strategy and conversion UX.",
        problem:
          "Grow organic search visibility for a regional tourism company with clear inquiry-driven navigation.",
        solution:
          "Designed and built the WordPress + Elementor site using semantic structure and technical SEO best practices.",
        stack: ["WordPress", "Elementor", "Technical SEO"],
        link: "https://turismodashi.com/",
        image: "/projects/turismo-dashi.webp",
      },
      {
        title: "Coagroinduquibdo",
        category: "cms",
        badge: "Corporate · SEO",
        desc: "Corporate website for a national cooperative built with WordPress, Elementor, and SEO best practices.",
        problem:
          "Strengthen the digital presence of a national cooperative with clear, self-manageable content.",
        solution:
          "Delivered a corporate WordPress and Elementor site optimized for readability and organic search visibility.",
        stack: ["WordPress", "Elementor", "Corporate SEO"],
        link: "https://coagroinduquibdo.com/",
        image: "/projects/agroquibdo.webp",
      },
    ],
    experience: [
      {
        kind: "eng",
        period: "Nov 2024 · Present",
        role: "Full Stack Developer",
        company: "OneSigma",
        desc: "Building internal systems, backoffices, mobile apps, AI agent platforms, and critical integrations using Laravel, Nest.js, Python (LangGraph / LangChain), CakePHP, React, Next.js, and Flutter.",
        highlights: [
          "Built and orchestrated AI agents in Noovatar with Python, LangGraph, and LangChain integrated across WhatsApp, Gmail, Outlook, calendars, persistent memory, and a knowledge graph.",
          "Automated product, order, and user syncs with external APIs, reducing manual errors and turnaround times.",
          "Refactored a critical form generating PDF documents automatically and standardized React, Next.js, and Nest.js practices.",
          "Built operational KPI dashboards (productivity, sales, workflows) alongside Flutter mobile and TypeScript development using agile practices.",
        ],
        techs: ["React", "Next.js", "NestJS", "Laravel", "Python", "LangGraph", "LangChain", "CakePHP", "Flutter"],
      },
      {
        kind: "eng",
        period: "Jan 2023 · Nov 2024",
        role: "Frontend Developer",
        company: "Colraices",
        desc: "Designed and engineered financial and real-estate web applications in React and Next.js for self-service and international conversion.",
        highlights: [
          "Boosted sales team productivity by reducing client processing cycles from 4 hours to 5 minutes via internal automation software.",
          "Increased lead conversion by cutting response times from 1 week to 1 day with real-time results and streamlined UX.",
          "Established clean code conventions and agile technical documentation across React and Next.js apps (colraices-site, Portal Inmobiliario, Preaprobado).",
        ],
        techs: ["React.js", "Next.js", "JavaScript", "REST APIs", "SWR", "Sass"],
      },
      {
        kind: "web",
        period: "Feb 2023 · Nov 2024",
        role: "Systems & Technology Teacher",
        company: "Colegio Técnico Comercial Diocesano Santa María",
        desc: "Technology instruction, curriculum planning, and structured academic progress tracking in systems and IT.",
        highlights: [
          "Created practical, inclusive learning environments in technology and systems supporting holistic student growth.",
          "Implemented structured progress reports improving evaluation and academic follow-up.",
        ],
        techs: ["IT Teaching", "Systems", "Communication", "Leadership"],
      },
      {
        kind: "web",
        period: "Nov 2022 · Jun 2023",
        role: "Web Developer",
        company: "Centro de Desarrollo Tecnológico Creatic",
        desc: "Built dynamic WordPress and Drupal websites tailored to river transport, tourism, and Colombian Pacific regional businesses.",
        highlights: [
          "Led creation of WordPress and Drupal web platforms focused on performance, accessibility, and technical SEO.",
          "Delivered custom interactive and multimedia features that grew organic traffic, retention, and conversions.",
        ],
        techs: ["WordPress", "Drupal", "Technical SEO", "Accessibility"],
      },
      {
        kind: "eng",
        period: "Jun 2022 · Sep 2022",
        role: "Full-Stack Developer",
        company: "Agencia Momentum",
        desc: "Built landing pages and upgraded property search filters end-to-end across Frontend and Backend.",
        highlights: [
          "Significantly optimized the real-estate search filter, reducing load times by 30% and improving search UX.",
          "Collaborated across the dev team to keep live real-estate sites fast and reliable.",
        ],
        techs: ["Frontend", "Backend", "Dynamic Filters", "Performance -30%"],
      },
      {
        kind: "web",
        period: "May 2021 · Feb 2023",
        role: "Web Master",
        company: "Asociación Recuperando Esperanza",
        desc: "Managed institutional website security updates, intuitive forms, media assets, and continuous technical support.",
        highlights: [
          "Improved user experience with clearer forms and consistent security/content updates, increasing traffic and engagement.",
          "Partnered with internal teams to keep institutional information accurate and reliable.",
        ],
        techs: ["Web Security", "CMS", "Forms", "Support"],
      },
    ],
    stackGroups: [
      {
        title: "Frontend & Mobile",
        dot: "bg-[#0171E3]",
        items: [
          { name: "Flutter", proof: "Fortis GO mobile app (iOS/Android): QR/PDF digital cards, policies, payments, FCM, and widget tests." },
          { name: "Dart", proof: "Primary language in the Fortis GO mobile app (SDK 3.10+, GetX, AppAuth)." },
          { name: "Next.js", proof: "Noovatar (AI workspace & admin apps), Portal Inmobiliario, and the redesigned Colraices corporate site." },
          { name: "React.js", proof: "Marca Blanca, Banistmo, Preaprobado, and Colraices projects." },
          { name: "TypeScript", proof: "Complete Fortis GO BFF service (Express, middlewares, validation, CLIs) + Astro." },
          { name: "JavaScript", proof: "Full-stack web development, DOM interactivity, and REST API integrations." },
          { name: "Astro", proof: "This high-performance static portfolio featuring multiple interactive design proposals." },
          { name: "Tailwind CSS", proof: "Modern responsive interfaces and consistent visual design systems." },
          { name: "HTML5 & CSS3", proof: "Semantic markup, accessibility, technical SEO, and modern CSS animations." },
          { name: "Sass", proof: "Modular styling and maintainable stylesheets across production web projects." },
        ],
      },
      {
        title: "Backend, Data & Auth",
        dot: "bg-[#16A34A]",
        items: [
          { name: "Laravel", proof: "Internal modules, Eurosupermercados Mobile handhelds, and OneSigma backoffices." },
          { name: "PHP", proof: "REST services, business logic, and integrations across Laravel and CakePHP." },
          { name: "CakePHP", proof: "Retail operations platform handling orders, inventory, pricing, and reporting." },
          { name: "Node.js", proof: "TypeScript BFF in Fortis GO plus backend APIs in Marca Blanca and Preaprobado." },
          { name: "NestJS", proof: "Modular TypeScript backend development with PostgreSQL and clean architecture." },
          { name: "Express (BFF)", proof: "Core API orchestration, rate limiting, and structured errors in Fortis GO." },
          { name: "Keycloak & Auth0", proof: "OAuth 2.0 + PKCE flows in Fortis GO and authentication in Marca Blanca." },
          { name: "PostgreSQL", proof: "Relational persistence in Noovatar (multi-schema), Fortis GO, Marca Blanca, and Banistmo." },
          { name: "Redis", proof: "Async Celery task queues in Noovatar and TTL response caching in Fortis GO." },
          { name: "MySQL", proof: "Relational schema modeling in Preaprobado (Sequelize) and Laravel/CakePHP apps." },
          { name: "Python", proof: "FastAPI backend, AI agent creation (LangGraph/LangChain), and Celery workers in Noovatar + ERP sync in Eurosupermercados." },
          { name: "LangGraph", proof: "Stateful multi-agent AI orchestration with tools (Gmail, Outlook, calendars, WhatsApp, and memory) in Noovatar." },
          { name: "LangChain", proof: "Agent toolchains, prompts, and structured knowledge extraction pipelines in Noovatar." },
        ],
      },
      {
        title: "AWS (In progress), DevOps & QA",
        dot: "bg-[#D97706]",
        items: [
          { name: "AWS (SAA-C03 · In progress)", proof: "Active cloud architecture training (VPC, IAM, EC2, RDS, S3, Serverless) applied to system design." },
          { name: "Docker", proof: "Reproducible dev/prod container orchestration for Laravel, Node.js, PostgreSQL, and Redis." },
          { name: "Git", proof: "Version control, branching workflows, and collaboration across Laravel, Next.js, PHP, and full-stack apps." },
          { name: "Jest", proof: "Unit and integration test suites for the Fortis GO TypeScript BFF service." },
          { name: "Flutter Tests", proof: "Automated widget and user-flow test suites in the Fortis GO mobile app." },
          { name: "Playwright", proof: "Automated end-to-end tests validating critical web and API flows." },
          { name: "Sentry", proof: "Production error monitoring and performance tracking integrated into Flutter." },
        ],
      },
    ],
    terraformModules: [
      {
        id: "backend-ha",
        name: "backend-ha",
        summary: "High availability for the Node.js/TypeScript BFF without altering legacy Terraform state.",
        nodes: ["alb", "ec2-a", "ec2-b"],
        resources: [
          "Tags the existing EC2 instance as part of the backend cluster",
          "Provisions a second EC2 instance in another public subnet / Availability Zone",
          "Attaches the second instance to the Application Load Balancer (ALB) Target Group",
        ],
      },
      {
        id: "keycloak-ha",
        name: "keycloak-ha",
        summary: "Shared persistence and redundant load balancing for Keycloak across both Fortis EC2 nodes.",
        nodes: ["alb", "ec2-a", "ec2-b", "rds"],
        resources: [
          "Dedicated Multi-AZ PostgreSQL RDS instance for Keycloak",
          "Security Group allowing PostgreSQL access exclusively from the EC2 workload",
          "DB Subnet Group in private subnets + ALB Target Group on port 8080",
        ],
      },
      {
        id: "data-services",
        name: "data-services",
        summary: "Isolated AWS data tier designed for Fortis GO's cloud evolution.",
        nodes: ["private-subnets", "rds", "redis"],
        resources: [
          "Two private subnets across us-east-1a and us-east-1b",
          "Multi-AZ PostgreSQL RDS database instance",
          "ElastiCache Redis replication group with automatic failover",
        ],
      },
    ],
    contactIntents: [
      {
        label: "Full-Time Hiring",
        subject: "Software Engineer Opportunity, Mauricio Montoya",
        body: "Hi Mauricio, we reviewed your portfolio and would love to talk about a Full-Time role on our engineering team.",
      },
      {
        label: "Consulting / BFF / Next.js",
        subject: "Technical Consulting (Next.js / BFF / Flutter), Mauricio Montoya",
        body: "Hi Mauricio, we are looking for technical architecture/development support on a web or mobile project and would like to schedule a call.",
      },
      {
        label: "MVP Development",
        subject: "MVP Product Development, Mauricio Montoya",
        body: "Hi Mauricio, we have a digital product idea and are interested in building the MVP end-to-end with you.",
      },
    ],
  },
};
