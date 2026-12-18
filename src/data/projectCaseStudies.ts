export type CaseStudySlug =
  | "fortis-go"
  | "noovatar"
  | "eurosupermercados-movil"
  | "eurosupermercados-erp"
  | "marca-blanca"
  | "banistmo"
  | "preaprobado"
  | "colraices"
  | "portal-inmobiliario";

export type CaseCategory = "enterprise" | "fintech" | "web";

export interface LocalizedCaseCopy {
  title: string;
  subtitle: string;
  role: string;
  domain: string;
  summaryProblem: string;
  summaryDecision: string;
  summarySolution: string;
  problem: string;
  decision: string;
  solution: string;
  impact: string[];
  architecture: Array<{ layer: string; detail: string }>;
}

export interface ProjectCaseStudy {
  slug: CaseStudySlug;
  category: CaseCategory;
  featured?: boolean;
  hasInteractiveEmulator: boolean;
  accentHex: string;
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
  previewImage?: string;
  es: LocalizedCaseCopy;
  en: LocalizedCaseCopy;
}

export const PROJECT_CASE_STUDIES: ProjectCaseStudy[] = [
  {
    slug: "noovatar",
    category: "enterprise",
    featured: true,
    hasInteractiveEmulator: true,
    accentHex: "#10B981",
    stack: ["Next.js", "TypeScript", "Python", "FastAPI", "LangGraph", "LangChain", "PostgreSQL", "Redis", "Docker"],
    previewImage: "/projects/noovatar.svg",
    es: {
      title: "Noovatar",
      subtitle: "Plataforma de asistente y gemelo digital con creación de agentes IA, conectores multicanal y grafo de conocimiento",
      role: "Desarrollador Full-Stack · Web, Backend Python & Agentes IA",
      domain: "IA Aplicada & Agentes · Multicanal",
      summaryProblem:
        "Conversaciones, correos y agendas estaban dispersos entre WhatsApp, Gmail y Outlook sin una memoria común.",
      summaryDecision:
        "Next.js + FastAPI con colas asíncronas (Celery/Redis) y agentes LangGraph/LangChain sobre grafo y búsqueda vectorial.",
      summarySolution:
        "Asistente IA multicanal que centraliza mensajes y agenda con agentes especializados, memoria persistente y privacidad por Whitelist.",
      problem:
        "Los usuarios gestionaban conversaciones, contactos, correos y reuniones dispersos entre WhatsApp, Gmail, Outlook y sus calendarios, perdiendo contexto entre canales y dedicando horas a recordar acuerdos, revisar notas de voz o coordinar disponibilidad.",
      decision:
        "Se eligió una arquitectura desacoplada orientada a agentes y tareas asíncronas: frontend y panel administrativo en Next.js y TypeScript para gestionar conectores, listas permitidas (Whitelist) y visualización del grafo; backend en Python (FastAPI) con trabajadores en segundo plano (Celery y Redis) para sincronizar canales sin bloquear la interfaz; y creación de agentes especializados con LangGraph y LangChain sobre grafo de relaciones y búsqueda vectorial aislados por usuario.",
      solution:
        "Una plataforma de gemelo digital y asistente IA multicanal que conecta WhatsApp, Gmail, Outlook y calendarios en un chat con memoria persistente, grafo de relaciones y control estricto de contactos autorizados (Whitelist), capaz de resumir hilos, transcribir notas de voz y coordinar agenda. Trabajé de forma full-stack en las aplicaciones web y admin, la creación de agentes con LangGraph y LangChain, las tareas asíncronas de sincronización y el panel de trazabilidad de consumo de IA.",
      impact: [
        "Creación de agentes IA conectados a WhatsApp, Gmail, Outlook y calendarios capaces de consultar memoria, resumir conversaciones y coordinar disponibilidad.",
        "Procesamiento asíncrono en segundo plano para sincronizar contactos, transcribir audios y extraer contexto sin degradar la velocidad web.",
        "Control granular de privacidad por usuario mediante listas permitidas (Whitelist), soporte bilingüe (ES/EN) y visibilidad de costos por flujo.",
      ],
      architecture: [
        { layer: "Web & Panel Admin", detail: "Aplicaciones en Next.js, React y TypeScript con chat, grafo interactivo, Whitelist y monitoreo de consumo." },
        { layer: "Creación de Agentes IA", detail: "Backend en Python (FastAPI) con agentes especializados, herramientas y memoria orquestados con LangGraph y LangChain." },
        { layer: "Colas Asíncronas", detail: "Trabajadores Celery sobre Redis para sincronizar WhatsApp, Gmail, Outlook y notas de voz." },
        { layer: "Memoria & Datos", detail: "PostgreSQL aislado por usuario junto con grafo de conocimiento (Neo4j) y búsqueda vectorial (Qdrant) en Docker." },
      ],
    },
    en: {
      title: "Noovatar",
      subtitle: "AI digital twin & assistant platform with custom AI agents, multi-channel connectors, and knowledge graph",
      role: "Full-Stack Developer · Web, Python Backend & AI Agents",
      domain: "Applied AI & Agents · Multi-Channel",
      summaryProblem:
        "Chats, emails, and calendars were fragmented across WhatsApp, Gmail, and Outlook with no shared memory.",
      summaryDecision:
        "Next.js + FastAPI with async Celery/Redis workers and LangGraph/LangChain agents over graph and vector memory.",
      summarySolution:
        "Multi-channel AI assistant unifying messages and schedules with specialized agents, persistent memory, and Whitelist privacy.",
      problem:
        "Professionals managed conversations, contacts, emails, and schedules fragmented across WhatsApp, Gmail, Outlook, and calendars, losing critical context across channels and spending hours tracking commitments or availability.",
      decision:
        "A decoupled, async agent architecture was chosen: Next.js and TypeScript web/admin apps for managing connectors, contact Whitelists, and graph visualization; a Python (FastAPI) backend with Celery and Redis background workers so heavy channel ingestion never blocks the UI; and custom multi-agent workflows built with LangGraph and LangChain over per-user relational, graph, and vector memory.",
      solution:
        "A multi-channel AI digital twin and assistant platform connecting WhatsApp, Gmail, Outlook, and calendars into a unified chat with persistent memory, a relationship graph, and strict Whitelist privacy controls—capable of summarizing threads, transcribing voice notes, and checking availability. I worked full-stack across the web and admin apps, LangGraph/LangChain agent creation, async sync workers, and the AI usage dashboard.",
      impact: [
        "Built specialized AI agents connected to WhatsApp, Gmail, Outlook, and calendars to retrieve context, summarize threads, and check availability.",
        "Asynchronous background pipelines syncing contacts, transcribing voice notes, and extracting knowledge without slowing down the web UI.",
        "Granular user privacy via contact Whitelists, bilingual ES/EN localization, and transparent AI token/cost attribution.",
      ],
      architecture: [
        { layer: "Web & Admin Apps", detail: "Next.js, React, and TypeScript interfaces for AI chat, connectors, Whitelists, graph view, and cost tracking." },
        { layer: "AI Agent Creation", detail: "Python FastAPI backend with specialized agents, tools, and memory orchestrated via LangGraph and LangChain." },
        { layer: "Async Workers", detail: "Celery and Redis task queues ingesting WhatsApp, Gmail, Outlook, and audio transcriptions." },
        { layer: "Memory & Data", detail: "Per-user PostgreSQL schemas combined with knowledge graph (Neo4j) and vector search (Qdrant) on Docker." },
      ],
    },
  },
  {
    slug: "fortis-go",
    category: "fintech",
    hasInteractiveEmulator: true,
    accentHex: "#04A1FC",
    stack: ["Flutter", "Dart", "TypeScript", "Node.js", "PostgreSQL", "Redis", "Docker"],
    es: {
      title: "Fortis GO",
      subtitle: "Aplicación móvil de seguros y backend intermedio en TypeScript",
      role: "Ingeniero de Software · Mobile & Backend",
      domain: "InsurTech · Seguros y Pagos",
      summaryProblem:
        "Los asegurados dependían de atención manual para consultar pólizas, revisar vencimientos y pagar cuotas.",
      summaryDecision:
        "Flutter para iOS y Android con una sola base de código, respaldado por una capa BFF en TypeScript y caché en Redis.",
      summarySolution:
        "App móvil de autogestión donde el cliente consulta pólizas, descarga su carnet digital, renueva coberturas y paga en línea.",
      problem:
        "Los asegurados dependían de canales manuales y llamadas para consultar sus pólizas vigentes, verificar fechas de vencimiento, renovar coberturas o pagar cuotas desde su teléfono, generando alta carga operativa y fricción en la experiencia.",
      decision:
        "Se eligió Flutter para mantener una sola base de código en iOS y Android con experiencia nativa, una capa intermedia (BFF) en TypeScript para desacoplar la app del sistema core sin sobrecargarlo, y caché en Redis para responder rápido en pagos y consultas frecuentes.",
      solution:
        "Una aplicación móvil de autogestión conectada a un backend intermedio ágil que permite a los asegurados revisar el detalle de sus pólizas, descargar su carnet digital, recibir alertas de renovación y completar pagos en línea en pocos pasos. Aporté en el desarrollo de los flujos móviles y la capa backend bajo metodologías ágiles, integrando pasarelas de pago y consultas desacopladas del sistema core.",
      impact: [
        "Autogestión móvil completa para consultar pólizas, carnet digital, cuotas pendientes y renovaciones en pocos pasos.",
        "Desacoplamiento entre la app móvil y el sistema central, mejorando tiempos de respuesta y mantenimiento.",
        "Pruebas automatizadas y arquitectura desacoplada preparada para crecer sin afectar a los usuarios activos.",
      ],
      architecture: [
        { layer: "Aplicación Móvil", detail: "Desarrollo multiplataforma en Flutter y Dart enfocado en fluidez y usabilidad." },
        { layer: "Capa Intermedia (BFF)", detail: "Node.js y TypeScript para adaptar los datos del negocio al cliente móvil." },
        { layer: "Datos & Caché", detail: "PostgreSQL para persistencia y Redis para reducir latencia en consultas frecuentes." },
        { layer: "Calidad & Metodología", detail: "Contenedores con Docker, pruebas automatizadas y entregas ágiles." },
      ],
    },
    en: {
      title: "Fortis GO",
      subtitle: "Insurance mobile application and TypeScript backend layer",
      role: "Software Engineer · Mobile & Backend",
      domain: "InsurTech · Insurance & Payments",
      summaryProblem:
        "Policyholders relied on manual channels to check policies, track renewals, and pay installments.",
      summaryDecision:
        "Flutter single codebase for iOS and Android, backed by a TypeScript BFF layer and Redis caching.",
      summarySolution:
        "Self-service mobile app where policyholders view policies, access digital ID cards, renew coverage, and pay online.",
      problem:
        "Policyholders depended on manual support and phone calls to check active policies, verify renewal dates, or pay installments from their mobile devices, creating friction and high support overhead.",
      decision:
        "Flutter was chosen to deliver one codebase for iOS and Android with smooth UX, paired with a TypeScript BFF layer to decouple the mobile client from the legacy core, plus Redis caching for fast responses on payments and frequent queries.",
      solution:
        "A self-service mobile app backed by a streamlined middleware layer that lets policyholders inspect policy details, download digital ID cards, get renewal alerts, and pay installments online in a few taps. I contributed across the mobile flows and TypeScript backend under agile workflows, integrating payment gateways and decoupled core queries.",
      impact: [
        "End-to-end mobile self-service for policies, digital ID cards, installments, and renewals.",
        "Decoupled mobile-to-core architecture improving response times and long-term maintainability.",
        "Automated testing and decoupled architecture designed for reliable growth.",
      ],
      architecture: [
        { layer: "Mobile App", detail: "Cross-platform Flutter and Dart development focused on smooth UX." },
        { layer: "Backend Layer (BFF)", detail: "Node.js and TypeScript shaping business data cleanly for mobile." },
        { layer: "Data & Caching", detail: "PostgreSQL persistence paired with Redis to cut latency on frequent reads." },
        { layer: "Quality & Process", detail: "Docker containers, automated testing, and agile delivery." },
      ],
    },
  },
  {
    slug: "eurosupermercados-movil",
    category: "enterprise",
    hasInteractiveEmulator: true,
    accentHex: "#E11D48",
    stack: ["Laravel", "PHP", "JavaScript", "HTML/CSS", "Bootstrap", "Docker", "APIs REST"],
    es: {
      title: "Eurosupermercados Móvil",
      subtitle: "Aplicación en handhelds para alistamiento de pedidos en tienda y coordinación de despachos",
      role: "Desarrollador Full-Stack · Retail & Logística",
      domain: "Retail Omnicanal · Handheld & Despacho",
      summaryProblem:
        "Al alistar pedidos en pasillos había demoras y errores de sustitución por falta de sincronía con despacho.",
      summaryDecision:
        "App web ligera en Laravel, PHP y JavaScript optimizada para terminales handheld en tienda, sin instalaciones nativas.",
      summarySolution:
        "Sistema de alistamiento en handheld y tablero de despacho en vivo que coordina pedidos Express, notas y sustituciones.",
      problem:
        "Los operadores en tienda necesitaban alistar pedidos de clientes y entregas Express usando terminales handheld en los pasillos, pero la falta de sincronización con facturación y despacho generaba demoras y errores de sustitución.",
      decision:
        "Se desarrolló una aplicación web móvil ligera en Laravel, PHP y JavaScript optimizada para terminales handheld, porque los operadores recorren los pasillos con estos dispositivos y requieren respuesta inmediata sin instalaciones nativas complejas.",
      solution:
        "Una aplicación operativa para terminales handheld conectada a un tablero de despacho en tiempo real, permitiendo a los Shoppers alistar cada pedido del cliente en los pasillos, consultar notas especiales, gestionar sustituciones al instante y sincronizar el avance con facturación y envío Express. Aporté en la evolución funcional y técnica de la app handheld y el tablero de asignación sobre Laravel y Docker.",
      impact: [
        "Alistamiento más ágil desde terminales handheld en pasillos, conectando tienda, facturación y despacho Express.",
        "Seguimiento claro por producto en la handheld, incluyendo notas del cliente y sustituciones en tiempo real.",
        "Interfaz responsiva diseñada específicamente para la ergonomía y velocidad de operación en handheld.",
      ],
      architecture: [
        { layer: "App en Handheld", detail: "Interfaz web móvil en Laravel, PHP y JavaScript optimizada para terminales handheld en tienda." },
        { layer: "Coordinación", detail: "Tablero de asignación conectando estaciones de tienda, cargue y envío." },
        { layer: "Integración", detail: "Comunicación con facturación, impresión y notificaciones de estado." },
        { layer: "Despliegue", detail: "Entorno estandarizado con Docker y trabajo colaborativo con QA." },
      ],
    },
    en: {
      title: "Eurosupermercados Mobile",
      subtitle: "Handheld order-picking app and dispatch coordination board for retail stores",
      role: "Full-Stack Developer · Retail & Logistics",
      domain: "Omnichannel Retail · Handheld & Dispatch",
      summaryProblem:
        "In-aisle order picking suffered delays and substitution errors due to poor sync with billing and dispatch.",
      summaryDecision:
        "Lightweight Laravel, PHP, and JavaScript web app built for in-store handheld terminals with zero native install friction.",
      summarySolution:
        "Handheld picking app and live dispatch board coordinating Express orders, customer notes, and real-time substitutions.",
      problem:
        "Store operators needed to pick customer and Express grocery orders using handheld terminals in the aisles, but lack of sync with billing and dispatch caused delays and substitution errors.",
      decision:
        "A lightweight mobile web app built with Laravel, PHP, and JavaScript was tailored for handheld screens so floor shoppers walking the aisles get instant speed without complex native app installs.",
      solution:
        "An operational handheld application connected to a live dispatch board, letting floor Shoppers pick customer orders directly from the aisles, review special notes, handle item substitutions on the spot, and sync progress with billing and Express delivery. I contributed to evolving the handheld app and dispatch workflows on Laravel and Docker.",
      impact: [
        "Faster order preparation from store-floor handhelds, connecting picking, billing, and Express delivery.",
        "Clear item-level workflow on the handheld supporting customer notes and real-time substitutions.",
        "Responsive UI designed specifically for handheld ergonomics and daily retail speed.",
      ],
      architecture: [
        { layer: "Handheld App", detail: "Mobile-first web interface in Laravel, PHP, and JavaScript built for store handhelds." },
        { layer: "Coordination", detail: "Dispatch board connecting store stations, loading, and delivery." },
        { layer: "Integration", detail: "Order status updates linked to billing and customer notifications." },
        { layer: "Delivery", detail: "Containerized with Docker and delivered under agile QA workflows." },
      ],
    },
  },
  {
    slug: "eurosupermercados-erp",
    category: "enterprise",
    hasInteractiveEmulator: true,
    accentHex: "#F59E0B",
    stack: ["CakePHP", "Python", "PHP", "SQL", "Docker", "APIs REST"],
    es: {
      title: "Eurosupermercados ERP & Sincronización",
      subtitle: "Sistema operativo en CakePHP y automatización en Python para inventarios y precios",
      role: "Desarrollador Backend & Integraciones",
      domain: "Retail ERP · Integración de Sistemas",
      summaryProblem:
        "Desfases de precios e inventarios entre el ERP, las sucursales físicas y el canal digital causaban reprocesos manuales.",
      summaryDecision:
        "Procesos automatizados en Python y APIs REST separados del backoffice en CakePHP para reintentos sin frenar la tienda.",
      summarySolution:
        "Plataforma operativa con sincronización automática que mantiene alineados catálogos, precios y stock entre ERP y tiendas.",
      problem:
        "Las diferencias de precios e inventarios entre el ERP, las tiendas físicas y el canal digital generaban reprocesos manuales, quiebres de stock y catálogos desactualizados en los canales de venta.",
      decision:
        "Se separaron las tareas pesadas de sincronización en procesos automatizados con Python y servicios REST independientes del backoffice en CakePHP, evitando bloquear la operación diaria y permitiendo reintentos controlados ante fallos externos.",
      solution:
        "Una plataforma de sincronización y monitoreo operativo que mantiene alineados productos, precios e inventarios entre el ERP, las sucursales y la tienda digital, con alertas por sede para corregir inconsistencias antes de afectar ventas. Construí y mantuve módulos administrativos en CakePHP, procesos automatizados en Python y servicios REST en PHP sobre entornos Docker.",
      impact: [
        "Reducción de errores y tareas manuales mediante sincronización automatizada de catálogos, precios e inventarios.",
        "Monitoreo por sucursal para detectar y corregir inconsistencias operativas con rapidez.",
        "Arquitectura desacoplada que facilita aislar fallos y mantener el sistema a largo plazo.",
      ],
      architecture: [
        { layer: "Backoffice Web", detail: "Módulos administrativos y reportes operativos construidos en CakePHP." },
        { layer: "Automatización", detail: "Procesos programados en Python para sincronización de productos y precios." },
        { layer: "Integración APIs", detail: "Servicios REST en PHP conectando plataformas de e-commerce y tiendas." },
        { layer: "Base de Datos", detail: "Consultas y monitoreo sobre SQL en entornos reproducibles con Docker." },
      ],
    },
    en: {
      title: "Eurosupermercados ERP & Sync",
      subtitle: "CakePHP operations platform and Python automation for inventory and pricing",
      role: "Backend & Integrations Developer",
      domain: "Retail ERP · Systems Integration",
      summaryProblem:
        "Price and stock mismatches between the ERP, physical branches, and online channels caused manual rework.",
      summaryDecision:
        "Scheduled Python sync jobs and REST services decoupled from the CakePHP backoffice so store operations never stall.",
      summarySolution:
        "Automated sync and monitoring platform keeping catalogs, pricing, and inventory aligned across ERP, stores, and e-commerce.",
      problem:
        "Price and inventory discrepancies between the ERP, physical stores, and digital channels created manual rework, stock mismatches, and outdated product catalogs.",
      decision:
        "Heavy synchronization workloads were decoupled into scheduled Python processes and REST services separate from the CakePHP backoffice so daily store operations never stall and failed syncs can be retried cleanly.",
      solution:
        "An operational sync and branch-monitoring platform that keeps products, pricing, and inventory aligned across the ERP, physical stores, and online storefronts, flagging branch discrepancies before they impact sales. I built and maintained CakePHP backoffice modules, automated Python sync jobs, and PHP REST services in Dockerized environments.",
      impact: [
        "Reduced manual errors and turnaround times through automated catalog and stock synchronization.",
        "Branch-level monitoring to quickly detect and resolve operational discrepancies.",
        "Decoupled architecture isolating external failures and simplifying long-term maintenance.",
      ],
      architecture: [
        { layer: "Web Backoffice", detail: "Operational modules and reporting dashboards built in CakePHP." },
        { layer: "Automation", detail: "Scheduled Python jobs synchronizing products, pricing, and inventory." },
        { layer: "API Integration", detail: "PHP REST services bridging e-commerce platforms and store branches." },
        { layer: "Database", detail: "SQL monitoring and persistence running in Dockerized environments." },
      ],
    },
  },
  {
    slug: "marca-blanca",
    category: "fintech",
    hasInteractiveEmulator: true,
    accentHex: "#8B5CF6",
    stack: ["React", "Next.js", "TypeScript", "Node.js", "Express", "PostgreSQL", "AWS"],
    previewImage: "/projects/marca-blanca.svg",
    es: {
      title: "Marca Blanca · Plataforma FinTech",
      subtitle: "Solución multi-marca construida a partir de la arquitectura base de Transágil",
      role: "Desarrollador Full-Stack · TypeScript, React & Next.js",
      domain: "FinTech · Arquitectura White-Label",
      summaryProblem:
        "Lanzar portales financieros para nuevas entidades obligaba a clonar código o reconstruir flujos desde cero.",
      summaryDecision:
        "Se generalizó la arquitectura de 3 capas de Transágil (React, Next.js y Node/PostgreSQL) en un núcleo multi-marca.",
      summarySolution:
        "Plataforma financiera multi-marca configurable con portal de usuarios, backoffice analítico y reglas compartidas sin duplicar código.",
      problem:
        "Lanzar el ecosistema de productos y servicios financieros para nuevas entidades clientes implicaba clonar código manualmente o reconstruir flujos desde cero, elevando el costo y el tiempo de mantenimiento.",
      decision:
        "En lugar de crear otro desarrollo aislado, se tomó la arquitectura probada de 3 capas de Transágil (Portal React, Backoffice Next.js y API Node.js/TypeScript con PostgreSQL) y se generalizó hacia un modelo Marca Blanca configurable por identidad visual y reglas de negocio.",
      solution:
        "Una plataforma financiera multi-marca que permite habilitar nuevas entidades con su propia identidad visual, portal para usuarios, backoffice analítico con generación de PDFs y motor de negocio centralizado sin duplicar sistemas. Trabajé en la adaptación de las tres capas del ecosistema (frontend React, backoffice en Next.js y API en TypeScript sobre PostgreSQL) para sostener múltiples marcas desde un mismo núcleo mantenible.",
      impact: [
        "Reutilización de la arquitectura de Transágil para acelerar la entrega a nuevas entidades sin duplicar plataformas.",
        "Separación limpia entre identidad visual por marca, backoffice analítico en Next.js y reglas centrales en backend.",
        "Base de código estandarizada en TypeScript que reduce costos evolutivos y facilita pruebas automatizadas.",
      ],
      architecture: [
        { layer: "Portal Configurable", detail: "React, TypeScript y Tailwind con estilos e identidad adaptables por cliente." },
        { layer: "Backoffice Next.js", detail: "Panel administrativo con tablas de gestión, analítica y generación de PDFs." },
        { layer: "Núcleo Backend", detail: "API en Node.js, Express y TypeScript desacoplada por capas de negocio." },
        { layer: "Datos & Nube", detail: "PostgreSQL para persistencia relacional e integración con servicios AWS." },
      ],
    },
    en: {
      title: "White-Label FinTech (Marca Blanca)",
      subtitle: "Multi-brand platform built from Transágil's base 3-layer architecture",
      role: "Full-Stack Developer · TypeScript, React & Next.js",
      domain: "FinTech · White-Label Architecture",
      summaryProblem:
        "Launching financial portals for new client brands required cloning codebases or rebuilding flows from scratch.",
      summaryDecision:
        "Generalized Transágil's 3-layer architecture (React, Next.js, Node/PostgreSQL) into one configurable multi-brand core.",
      summarySolution:
        "Configurable white-label financial platform with branded user portals, analytics backoffice, and shared business rules.",
      problem:
        "Launching financial product portals for new client institutions previously meant manually cloning codebases or rebuilding flows from scratch, driving up delivery and maintenance costs.",
      decision:
        "Instead of building another isolated system, we took Transágil's proven 3-layer architecture (React portal, Next.js backoffice, and Node.js/TypeScript API with PostgreSQL) and generalized it into a configurable White-Label platform.",
      solution:
        "A configurable multi-brand financial platform enabling new institutions to launch with custom visual identity, a user portal, an analytics backoffice with PDF generation, and a centralized rules engine without duplicating codebases. I contributed across all three layers (React frontend, Next.js backoffice, and TypeScript/PostgreSQL API) to power multiple brands from one maintainable core.",
      impact: [
        "Leveraged Transágil's proven architecture to onboard new client brands faster without duplicating platforms.",
        "Clean separation between brand theming, Next.js analytics backoffice, and shared backend business rules.",
        "Standardized TypeScript codebase reducing ongoing maintenance overhead.",
      ],
      architecture: [
        { layer: "Configurable Portal", detail: "React, TypeScript, and Tailwind supporting per-client branding." },
        { layer: "Next.js Backoffice", detail: "Administrative suite with data grids, charts, and PDF generation." },
        { layer: "Core Backend", detail: "Modular Node.js, Express, and TypeScript REST services." },
        { layer: "Data & Cloud", detail: "PostgreSQL relational persistence integrated with AWS services." },
      ],
    },
  },
  {
    slug: "banistmo",
    category: "fintech",
    hasInteractiveEmulator: true,
    accentHex: "#6366F1",
    stack: ["React", "TypeScript", "NestJS", "PostgreSQL", "AWS", "Generación PDF"],
    es: {
      title: "Banistmo · Vinculación Digital",
      subtitle: "Plataforma de vinculación digital y generación automática de documentos PDF",
      role: "Desarrollador Full-Stack · React & NestJS",
      domain: "Banca Digital · Onboarding & Documentos",
      summaryProblem:
        "La vinculación bancaria era lenta por formularios extensos y el armado manual de expedientes PDF.",
      summaryDecision:
        "Flujo guiado paso a paso en React conectado a servicios modulares en NestJS con ensamblado automático de PDFs.",
      summarySolution:
        "Plataforma de vinculación digital guiada que valida personas naturales o jurídicas y genera expedientes PDF listos para firma.",
      problem:
        "El proceso de vinculación para personas naturales y jurídicas dependía de formularios extensos y armado manual de documentos, generando deuda técnica, errores de captura y tiempos altos de diligenciamiento.",
      decision:
        "Se decidió refactorizar el formulario en un flujo guiado por pasos en React y organizar el backend por módulos en NestJS con generación automática de PDFs, para bajar la fricción del usuario, reducir errores de captura y facilitar el mantenimiento a largo plazo.",
      solution:
        "Una plataforma de vinculación digital por pasos que guía al solicitante (persona natural o jurídica), valida la información en cada etapa y ensambla automáticamente expedientes PDF consolidados listos para firma y archivo regulatorio. Aporté en la refactorización del flujo crítico en React y su integración con el backend en NestJS y PostgreSQL, reduciendo deuda técnica y agilizando el diligenciamiento.",
      impact: [
        "Reducción de deuda técnica y mayor fluidez en un formulario crítico de vinculación bancaria.",
        "Generación automática y consolidada de documentos PDF a partir de la información diligenciada.",
        "Estandarización de buenas prácticas en React, TypeScript y NestJS.",
      ],
      architecture: [
        { layer: "Frontend React", detail: "Wizard paso a paso en React y TypeScript con experiencia responsiva." },
        { layer: "Backend NestJS", detail: "API modular en NestJS y TypeScript para reglas de negocio y validaciones." },
        { layer: "Motor Documental", detail: "Ensamblado automático de anexos y documentos PDF listos para firma." },
        { layer: "Datos & Nube", detail: "Persistencia en PostgreSQL y almacenamiento escalable en AWS." },
      ],
    },
    en: {
      title: "Banistmo · Digital Onboarding",
      subtitle: "Digital banking onboarding platform with automated PDF document generation",
      role: "Full-Stack Developer · React & NestJS",
      domain: "Digital Banking · Onboarding & Documents",
      summaryProblem:
        "Client banking onboarding was slow due to lengthy forms and manual PDF dossier assembly.",
      summaryDecision:
        "Guided multi-step React wizard connected to modular NestJS services with automated PDF generation.",
      summarySolution:
        "Step-by-step digital onboarding platform validating personal or corporate data and auto-generating signature-ready PDF dossiers.",
      problem:
        "Onboarding natural and legal banking clients relied on lengthy forms and manual document assembly, creating technical debt, input errors, and long completion times.",
      decision:
        "We refactored the lengthy form into a guided multi-step wizard in React backed by modular NestJS services and automated PDF assembly, reducing user drop-off, manual errors, and maintenance overhead.",
      solution:
        "A guided multi-step digital onboarding platform that walks personal and corporate applicants through validated stages and automatically compiles consolidated, signature-ready PDF dossiers. I contributed to refactoring the mission-critical React flow and integrating the NestJS and PostgreSQL backend to reduce technical debt and speed up completion.",
      impact: [
        "Reduced technical debt and improved usability across a mission-critical banking form.",
        "Automated generation of consolidated PDF dossiers directly from user-submitted data.",
        "Standardized React, TypeScript, and NestJS practices for long-term maintainability.",
      ],
      architecture: [
        { layer: "React Frontend", detail: "Step-by-step onboarding wizard in React and TypeScript." },
        { layer: "NestJS Backend", detail: "Modular NestJS API handling business rules and form processing." },
        { layer: "PDF Generation", detail: "Automated assembly of regulatory annexes into consolidated PDFs." },
        { layer: "Data & Cloud", detail: "PostgreSQL persistence paired with scalable cloud storage on AWS." },
      ],
    },
  },
  {
    slug: "preaprobado",
    category: "fintech",
    hasInteractiveEmulator: true,
    accentHex: "#00C864",
    stack: ["React", "JavaScript", "Node.js", "Express", "MySQL", "Sass"],
    repoUrl: "https://github.com/Hvmble/preaprobado",
    previewImage: "/projects/preaprobado.svg",
    es: {
      title: "Preaprobado Hipotecario",
      subtitle: "Simulador Full-Stack de cupo, cuota mensual y viabilidad bancaria en tiempo real",
      role: "Desarrollador Full-Stack · React & Node.js",
      domain: "PropTech / FinTech · Crédito de Vivienda",
      summaryProblem:
        "Compradores de vivienda en el exterior esperaban días para conocer su cupo hipotecario y cuota mensual.",
      summaryDecision:
        "Simulador reactivo en React conectado a una API ligera en Node.js y MySQL para respuestas financieras inmediatas.",
      summarySolution:
        "Simulador hipotecario en tiempo real que calcula cupo, cuota y banco aliado al instante, bajando la respuesta de 1 semana a 1 día.",
      problem:
        "Los compradores de vivienda desde el exterior debían esperar días por un estudio manual para conocer su cupo estimado, su cuota mensual y el banco aliado más adecuado.",
      decision:
        "Se diseñó un simulador reactivo en cliente (React) conectado a una API ligera en Node.js y MySQL para entregar respuestas financieras inmediatas al usuario mientras el equipo comercial recibe solicitudes ya estructuradas y calificadas.",
      solution:
        "Un simulador hipotecario interactivo que calcula al instante la viabilidad, el monto máximo estimado, la cuota mensual y el banco aliado sugerido, registrando cada solicitud estructurada para agilizar la gestión comercial de 1 semana a 1 día. Diseñé e implementé la aplicación completa en React y Sass junto con su API REST en Node.js, Express y MySQL.",
      impact: [
        "Contribución directa a reducir el tiempo de respuesta a leads de 1 semana a 1 día con resultados en tiempo real.",
        "Experiencia de usuario ágil con validaciones inmediatas y cálculo claro de cuota y cupo.",
        "Registro estructurado de solicitudes en MySQL para agilizar el seguimiento comercial.",
      ],
      architecture: [
        { layer: "Frontend React", detail: "Aplicación interactiva en React, JavaScript y Sass con estado reactivo." },
        { layer: "Lógica Financiera", detail: "Cálculo inmediato de cuota mensual, cupo estimado y banco sugerido." },
        { layer: "API Backend", detail: "Servidor REST modular en Node.js y Express." },
        { layer: "Base de Datos", detail: "Persistencia relacional en MySQL para gestión comercial." },
      ],
    },
    en: {
      title: "Preaprobado Mortgage Engine",
      subtitle: "Full-Stack real-time mortgage quota, credit limit, and viability simulator",
      role: "Full-Stack Developer · React & Node.js",
      domain: "PropTech / FinTech · Home Lending",
      summaryProblem:
        "Overseas homebuyers waited days for manual loan eligibility and monthly payment estimates.",
      summaryDecision:
        "Reactive React calculator backed by a lightweight Node.js and MySQL API for instant financial answers.",
      summarySolution:
        "Real-time mortgage simulator calculating credit cap, monthly payment, and partner bank instantly—cutting response from 1 week to 1 day.",
      problem:
        "Overseas homebuyers waited days for manual assessments to learn their eligible loan limit, monthly payment, and matching partner bank.",
      decision:
        "A reactive client-side simulator in React backed by a lightweight Node.js + MySQL API was designed to give buyers instant financial clarity while feeding structured, pre-qualified leads straight to advisors.",
      solution:
        "An interactive mortgage simulator that instantly computes loan eligibility, estimated credit cap, monthly payment, and matching partner bank while capturing structured leads—helping cut commercial response time from 1 week to 1 day. I built the end-to-end React and Sass application along with its Node.js, Express, and MySQL REST API.",
      impact: [
        "Helped cut lead response times from 1 week to 1 day by showing real-time viability results.",
        "Frictionless user experience with instant form validation and clear financial breakdown.",
        "Structured MySQL lead persistence streamlining follow-up for the sales team.",
      ],
      architecture: [
        { layer: "React Frontend", detail: "Interactive React, JavaScript, and Sass application with reactive state." },
        { layer: "Financial Logic", detail: "Instant estimation of monthly payment, credit cap, and partner bank." },
        { layer: "Backend API", detail: "Modular REST server built with Node.js and Express." },
        { layer: "Database", detail: "Relational MySQL storage supporting commercial workflows." },
      ],
    },
  },
  {
    slug: "colraices",
    category: "web",
    hasInteractiveEmulator: false,
    accentHex: "#0171E3",
    stack: ["Next.js", "React", "JavaScript", "Sass", "APIs REST", "Metodologías Ágiles"],
    liveUrl: "https://colraices.com/",
    previewImage: "/projects/colraices.webp",
    es: {
      title: "Colraices (colraices-site)",
      subtitle: "Rediseño corporativo y plataforma de autogestión financiera en Next.js y React",
      role: "Desarrollador Frontend · Next.js & React",
      domain: "PropTech · Servicios Financieros Internacionales",
      summaryProblem:
        "El sitio institucional requería modernizar su experiencia, ganar velocidad y habilitar trámites de autogestión.",
      summaryDecision:
        "Next.js sobre React para unir posicionamiento SEO internacional, carga rápida y componentes reutilizables.",
      summarySolution:
        "Plataforma corporativa y herramientas de autogestión financiera que digitalizaron trámites y bajaron ciclos de 4 horas a 5 minutos.",
      problem:
        "La presencia web institucional requería modernizar su interfaz, mejorar el rendimiento y permitir a los usuarios gestionar servicios financieros e inmobiliarios de forma autónoma sin depender de trámites lentos.",
      decision:
        "Se eligió Next.js sobre React para combinar posicionamiento SEO internacional, tiempos rápidos de carga y una arquitectura de componentes reutilizables que acelerara las entregas del equipo y la automatización comercial.",
      solution:
        "Una plataforma web corporativa moderna con flujos de autogestión, formularios internacionales, pagos en línea y herramientas internas de automatización que redujeron ciclos operativos comerciales de 4 horas a 5 minutos. Aporté en el diseño e implementación frontend en Next.js y React, integración de APIs REST y estandarización de componentes y convenciones del equipo.",
      impact: [
        "Aumento de productividad comercial reduciendo ciclos operativos de 4 horas a 5 minutos mediante herramientas internas de automatización.",
        "Arquitectura modular y responsiva en Next.js y React orientada a conversión y velocidad.",
        "Consolidación de convenciones de código y documentación técnica para acelerar entregas del equipo.",
      ],
      architecture: [
        { layer: "Frontend Next.js", detail: "Aplicación web moderna en Next.js y React optimizada para SEO y velocidad." },
        { layer: "Sistema UI", detail: "Componentes reutilizables, diseño responsivo y estilos modulares en Sass." },
        { layer: "Integraciones", detail: "Consumo de APIs REST, formularios internacionales y pagos en línea." },
        { layer: "Metodología", detail: "Prácticas ágiles, revisión de código y trabajo colaborativo." },
      ],
    },
    en: {
      title: "Colraices (colraices-site)",
      subtitle: "Corporate redesign and financial self-service platform in Next.js and React",
      role: "Frontend Developer · Next.js & React",
      domain: "PropTech · Cross-Border Real Estate",
      summaryProblem:
        "The corporate site needed a modernized UI, stronger speed, and digital self-service financial flows.",
      summaryDecision:
        "Next.js over React to combine international SEO, fast loads, and a reusable component architecture.",
      summarySolution:
        "Modern corporate platform and financial self-service tools that digitized workflows and cut operational cycles from 4 hours to 5 minutes.",
      problem:
        "The corporate website needed a modernized UI, stronger performance, and autonomous digital flows for financial and real-estate services without slow manual bottlenecks.",
      decision:
        "Next.js over React was chosen to combine international SEO, fast load times, and a modular component architecture that sped up team delivery and commercial automation.",
      solution:
        "A modernized corporate web platform featuring self-service flows, international lead capture, online payments, and internal automation tools that cut commercial operational cycles from 4 hours to 5 minutes. I contributed to the Next.js and React frontend implementation, REST API integrations, and shared UI component standards.",
      impact: [
        "Boosted commercial productivity by cutting operational cycles from 4 hours to 5 minutes via internal automation tools.",
        "Modular, responsive Next.js and React architecture focused on speed and conversion.",
        "Consolidated team coding standards and documentation to accelerate delivery.",
      ],
      architecture: [
        { layer: "Next.js Frontend", detail: "Modern Next.js and React web platform optimized for SEO and speed." },
        { layer: "UI System", detail: "Reusable components, responsive design, and modular Sass styling." },
        { layer: "Integrations", detail: "REST API consumption, international lead forms, and online payments." },
        { layer: "Methodology", detail: "Agile practices, clean conventions, and collaborative engineering." },
      ],
    },
  },
  {
    slug: "portal-inmobiliario",
    category: "web",
    hasInteractiveEmulator: false,
    accentHex: "#2563EB",
    stack: ["Next.js", "React", "JavaScript", "APIs REST", "UI Responsiva"],
    liveUrl: "https://web-colraices.vercel.app/tour-de-la-vivienda",
    previewImage: "/projects/portal-inmobiliario.webp",
    es: {
      title: "Portal Inmobiliario",
      subtitle: "Migración de React a Next.js y optimización de filtros de búsqueda de vivienda",
      role: "Desarrollador Frontend · Next.js & React",
      domain: "PropTech · Buscador de Vivienda",
      summaryProblem:
        "El buscador de vivienda presentaba filtros lentos y margen de mejora en SEO y exploración de propiedades.",
      summaryDecision:
        "Migración de React SPA a Next.js optimizando las consultas de filtrado tanto en frontend como en backend.",
      summarySolution:
        "Buscador inmobiliario más veloz (-30% en carga de filtros) con persistencia de preferencias y mejor posicionamiento orgánico.",
      problem:
        "El buscador de inmuebles presentaba tiempos altos de carga en filtros y oportunidades de mejora en rendimiento, SEO y experiencia de exploración para compradores.",
      decision:
        "Se migró de una SPA tradicional en React a Next.js y se optimizaron los filtros tanto en frontend como en backend para mejorar el SEO del catálogo y recortar los tiempos de espera al buscar propiedades.",
      solution:
        "Un portal de búsqueda de vivienda más rápido y mejor posicionado en buscadores que conserva las preferencias del comprador, conecta cada inmueble con asesoría comercial y redujo en un 30% el tiempo de carga de filtros. Ejecuté la migración progresiva de React a Next.js, la integración de APIs del catálogo inmobiliario y la optimización de filtros de extremo a extremo.",
      impact: [
        "Reducción del 30% en el tiempo de carga de los filtros de búsqueda de inmuebles.",
        "Mejor rendimiento y posicionamiento orgánico tras la migración hacia Next.js.",
        "Experiencia responsiva fluida que conserva las preferencias del comprador mientras explora propiedades.",
      ],
      architecture: [
        { layer: "Frontend Next.js", detail: "Migración progresiva desde ReactJS hacia rutas optimizadas en Next.js." },
        { layer: "Catálogo & APIs", detail: "Consumo estructurado de APIs REST para proyectos de vivienda y precios." },
        { layer: "Filtros & UX", detail: "Optimización de consultas y persistencia de filtros en el navegador." },
        { layer: "Conversión", detail: "Conexión directa desde cada inmueble hacia asesoría comercial." },
      ],
    },
    en: {
      title: "Real Estate Portal",
      subtitle: "React to Next.js migration and property search filter optimization",
      role: "Frontend Developer · Next.js & React",
      domain: "PropTech · Property Discovery",
      summaryProblem:
        "The property finder had slow search filters and room to improve SEO and browsing speed.",
      summaryDecision:
        "Migrated the React SPA to Next.js while optimizing property filter queries across frontend and backend.",
      summarySolution:
        "Faster housing search portal (-30% filter load time) with saved buyer preferences and stronger organic visibility.",
      problem:
        "The property search experience had slow filter load times and room to improve SEO, speed, and browsing ergonomics for homebuyers.",
      decision:
        "Migrating from a traditional React SPA to Next.js while optimizing search filters across frontend and backend improved organic catalog visibility and cut search wait times significantly.",
      solution:
        "A faster, better-indexed housing search portal that preserves buyer filter preferences, connects each listing directly to sales advisors, and cut search filter load times by 30%. I carried out the structured migration from React to Next.js, catalog REST API integrations, and end-to-end filter optimizations.",
      impact: [
        "Reduced property search filter load times by 30%, improving user experience.",
        "Stronger performance and organic visibility following the Next.js migration.",
        "Smooth responsive browsing preserving user filter preferences.",
      ],
      architecture: [
        { layer: "Next.js Frontend", detail: "Structured migration from ReactJS into optimized Next.js routes." },
        { layer: "Catalog APIs", detail: "REST API integration for housing listings, galleries, and pricing." },
        { layer: "Filters & UX", detail: "Optimized search queries and browser-side filter persistence." },
        { layer: "Conversion", detail: "Direct handoff from property listings to commercial advisors." },
      ],
    },
  },
];

export function getCaseStudyBySlug(slug: string): ProjectCaseStudy | undefined {
  return PROJECT_CASE_STUDIES.find((p) => p.slug === slug);
}
