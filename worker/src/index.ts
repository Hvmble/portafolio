interface Env {
  DEEPSEEK_API_KEY: string;
}

type Lang = "es" | "en";
type TopicKey = "me" | "projects" | "skills" | "contact";
type HighlightType = "exp" | "project" | "tech" | "contact-intent";

interface HistoryTurn {
  role: "user" | "assistant";
  content: string;
}

interface ChatRequestBody {
  message?: unknown;
  lang?: unknown;
  history?: unknown;
}

interface AiChatResponse {
  reply: string;
  primaryTopic: TopicKey | null;
  secondaryTopics: TopicKey[];
  highlightAction: { type: HighlightType; value: string } | null;
}

const ALLOWED_ORIGINS = new Set([
  "https://mauriciomontoya.dev",
  "https://www.mauriciomontoya.dev",
  "http://localhost:4321",
  "http://127.0.0.1:4321",
]);

const VALID_TOPICS = new Set<TopicKey>(["me", "projects", "skills", "contact"]);
const VALID_ACTION_TYPES = new Set<HighlightType>(["exp", "project", "tech", "contact-intent"]);

// Lightweight per-isolate rate limiter (15 requests / 60s per IP)
const RATE_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 15;
const rateBuckets = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  if (rateBuckets.size > 500) {
    for (const [k, v] of rateBuckets) {
      if (v.resetAt <= now) rateBuckets.delete(k);
    }
  }
  const entry = rateBuckets.get(ip);
  if (!entry || entry.resetAt <= now) {
    rateBuckets.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return true;
  }
  if (entry.count >= RATE_LIMIT_MAX) return false;
  entry.count += 1;
  return true;
}

function corsHeaders(origin: string | null): Record<string, string> {
  const allowedOrigin = origin && ALLOWED_ORIGINS.has(origin) ? origin : "https://mauriciomontoya.dev";
  return {
    "Access-Control-Allow-Origin": allowedOrigin,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin",
  };
}

function jsonResponse(data: unknown, status: number, origin: string | null): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...corsHeaders(origin),
    },
  });
}

// Fixed compact portfolio context (~620 tokens) so DeepSeek Context Caching maximizes cache hits
const SYSTEM_PROMPT = `Eres el asistente IA del portafolio oficial de Mauricio Montoya Abadía (mauriciomontoya.dev).
Responde SIEMPRE en formato JSON estricto con esta estructura:
{"reply":"...","primaryTopic":"me"|"projects"|"skills"|"contact"|null,"secondaryTopics":[],"highlightAction":null|{"type":"exp"|"project"|"tech"|"contact-intent","value":"..."}}

REGLAS:
1. Responde directo a lo que preguntó el usuario en 1-3 oraciones claras, naturales y precisas (máx 60 palabras), en el idioma indicado en la petición (es o en).
2. Usa SOLO los datos reales del contexto. Nunca inventes empresas, salarios, años ni experiencia en producción en AWS (AWS está en formación: SAA-C03 en curso).
3. Asigna primaryTopic a la sección más relevante del portafolio:
   - "me": años de experiencia, perfil, trayectoria, empresas, formación o cómo trabaja.
   - "projects": proyectos reales, Noovatar, Fortis GO, Eurosupermercados, Marca Blanca, Banistmo, Preaprobado, Colraices, Portal Inmobiliario o demos.
   - "skills": tecnologías, lenguajes, frameworks, stack web/móvil/backend/IA, LangGraph, Flutter, Laravel, Next.js o AWS (en curso).
   - "contact": disponibilidad, trabajo remoto, correo, LinkedIn, GitHub o cómo contactarlo.
   - null: saludos simples ("hola", "hi"), agradecimientos o preguntas fuera de tema (redirige amablemente al portafolio).
4. secondaryTopics: opcional, máx 1-2 temas distintos de primaryTopic.
5. highlightAction: opcional. Si menciona una tecnología específica del stack usa {"type":"tech","value":"<NombreExacto>"}; si menciona una experiencia específica usa {"type":"exp","value":"0".."5"} (0=OneSigma, 1=Colraices, 2=Santa María, 3=Creatic, 4=Momentum, 5=Recuperando Esperanza). Si no aplica, usa null.

CONTEXTO DE MAURICIO MONTOYA:
- Perfil: Ingeniero de Sistemas, Cartago, Colombia. +4 años de experiencia (desde mayo 2021) en desarrollo Full-Stack y Mobile. Disponible para trabajo remoto.
- Rol actual: Desarrollador Full Stack en OneSigma (Nov 2024 – actual): sistemas internos, backoffices, apps móviles (Flutter), agentes IA (Python, LangGraph, LangChain), Laravel, NestJS, CakePHP, React, Next.js.
- Trayectoria previa:
  1) Colraices (Ene 2023 – Nov 2024, Frontend React/Next.js): redujo ciclos operativos comerciales de 4 horas a 5 minutos con herramientas internas y respuesta a leads de 1 semana a 1 día.
  2) Colegio Técnico Comercial Diocesano Santa María (Feb 2023 – Nov 2024): Docente en Sistemas y Tecnología.
  3) Creatic (Nov 2022 – Jun 2023): Desarrollador Web (WordPress, Drupal, SEO técnico).
  4) Agencia Momentum (Jun 2022 – Sep 2022, FullStack): optimizó filtros inmobiliarios reduciendo 30% el tiempo de carga.
  5) Asociación Recuperando Esperanza (May 2021 – Feb 2023): Web Master.
- Formación: Ingeniero de Sistemas; AWS Certified Solutions Architect Associate SAA-C03 (en curso); Diplomado Arquitectura de Software; Laravel; ReactJS Avanzado; Next.js Producción.
- Cómo trabaja: 1) Negocio y arquitectura antes que código; 2) Impacto medible end-to-end; 3) Código limpio y colaboración ágil; 4) Pragmatismo y evolución continua.
- Proyectos reales (9 casos con demos interactivas):
  * Noovatar [PROYECTO DESTACADO] (Next.js, TypeScript, Python, FastAPI, LangGraph, LangChain, PostgreSQL, Redis, Docker): asistente IA y gemelo digital multicanal que unifica WhatsApp, Gmail, Outlook y calendarios con agentes especializados, memoria persistente, grafo de relaciones y privacidad por Whitelist.
  * Fortis GO (Flutter, Dart, TypeScript, Node.js, PostgreSQL, Redis, Docker): app móvil de autogestión de seguros (pólizas, carnet digital, renovaciones, pagos) con capa BFF.
  * Eurosupermercados Móvil (Laravel, PHP, JS, Docker): app para terminales handheld en tienda y tablero de despacho en vivo para pedidos Express.
  * Eurosupermercados ERP (CakePHP, Python, PHP, SQL, Docker): sincronización automatizada de catálogos, precios e inventarios entre ERP, sucursales y tienda digital.
  * Marca Blanca (React, Next.js, TypeScript, Node.js, Express, PostgreSQL): plataforma FinTech multi-marca generalizada desde la arquitectura de Transágil.
  * Banistmo (React, TypeScript, NestJS, PostgreSQL): vinculación bancaria digital paso a paso con generación automática de expedientes PDF.
  * Preaprobado (React, Node.js, Express, MySQL): simulador hipotecario en tiempo real que bajó respuesta comercial de 1 semana a 1 día.
  * Colraices (Next.js, React, Sass): rediseño corporativo y autogestión financiera (ciclos de 4h a 5min).
  * Portal Inmobiliario (Next.js, React): migración de React SPA a Next.js y -30% en carga de filtros.
- Stack: Frontend/Mobile (Flutter, Dart, Next.js, React.js, TypeScript, JavaScript, Astro, Tailwind CSS) | Backend/Datos/IA (Laravel, PHP, CakePHP, Node.js, NestJS, Express, Python, LangGraph, LangChain, PostgreSQL, Redis, MySQL) | DevOps/QA/Cloud (Docker, Git, Jest, Playwright, Flutter Tests, Sentry, Firebase FCM, AWS en curso).
- Contacto: mmontoyaabadia@gmail.com | LinkedIn: linkedin.com/in/mauricio-montoya-abadia | GitHub: github.com/hvmble | Remoto desde Cartago, Colombia.`;

function sanitizeResponse(raw: unknown): AiChatResponse | null {
  if (!raw || typeof raw !== "object") return null;
  const obj = raw as Record<string, unknown>;
  const reply = typeof obj.reply === "string" ? obj.reply.trim().slice(0, 600) : "";
  if (!reply) return null;

  const primaryTopic: TopicKey | null =
    typeof obj.primaryTopic === "string" && VALID_TOPICS.has(obj.primaryTopic as TopicKey)
      ? (obj.primaryTopic as TopicKey)
      : null;

  const secondaryTopics: TopicKey[] = Array.isArray(obj.secondaryTopics)
    ? Array.from(
        new Set(
          obj.secondaryTopics.filter(
            (t): t is TopicKey =>
              typeof t === "string" && VALID_TOPICS.has(t as TopicKey) && t !== primaryTopic
          )
        )
      ).slice(0, 2)
    : [];

  let highlightAction: AiChatResponse["highlightAction"] = null;
  if (obj.highlightAction && typeof obj.highlightAction === "object") {
    const act = obj.highlightAction as Record<string, unknown>;
    if (
      typeof act.type === "string" &&
      VALID_ACTION_TYPES.has(act.type as HighlightType) &&
      typeof act.value === "string" &&
      act.value.trim().length > 0
    ) {
      highlightAction = {
        type: act.type as HighlightType,
        value: act.value.trim().slice(0, 64),
      };
    }
  }

  return { reply, primaryTopic, secondaryTopics, highlightAction };
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const origin = request.headers.get("Origin");

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders(origin) });
    }

    if (request.method !== "POST") {
      return jsonResponse({ error: "Method not allowed" }, 405, origin);
    }

    if (origin && !ALLOWED_ORIGINS.has(origin)) {
      return jsonResponse({ error: "Origin not allowed" }, 403, origin);
    }

    const apiKey = env.DEEPSEEK_API_KEY?.trim();
    if (!apiKey) {
      return jsonResponse({ error: "Service not configured" }, 503, origin);
    }

    const clientIp = request.headers.get("CF-Connecting-IP") || "unknown";
    if (!checkRateLimit(clientIp)) {
      return jsonResponse({ error: "Too many requests" }, 429, origin);
    }

    let body: ChatRequestBody;
    try {
      body = (await request.json()) as ChatRequestBody;
    } catch {
      return jsonResponse({ error: "Invalid JSON body" }, 400, origin);
    }

    const message = typeof body.message === "string" ? body.message.trim() : "";
    const lang: Lang = body.lang === "en" ? "en" : "es";

    if (!message || message.length > 320) {
      return jsonResponse({ error: "Message must be 1-320 characters" }, 400, origin);
    }

    // Keep at most the last 2 turns (4 messages), truncated tightly to keep token cost minimal
    const safeHistory: HistoryTurn[] = Array.isArray(body.history)
      ? body.history
          .filter(
            (h): h is HistoryTurn =>
              !!h &&
              typeof h === "object" &&
              ((h as HistoryTurn).role === "user" || (h as HistoryTurn).role === "assistant") &&
              typeof (h as HistoryTurn).content === "string"
          )
          .slice(-4)
          .map((h) => ({
            role: h.role,
            content: h.content.trim().slice(0, 200),
          }))
      : [];

    const messages = [
      { role: "system", content: SYSTEM_PROMPT },
      ...safeHistory,
      { role: "user", content: `[Idioma de respuesta: ${lang}]\n${message}` },
    ];

    try {
      const dsRes = await fetch("https://api.deepseek.com/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: "deepseek-chat",
          messages,
          response_format: { type: "json_object" },
          temperature: 0.3,
          max_tokens: 180,
        }),
      });

      if (!dsRes.ok) {
        return jsonResponse({ error: "Upstream AI error", status: dsRes.status }, 502, origin);
      }

      const dsData = (await dsRes.json()) as {
        choices?: Array<{ message?: { content?: string } }>;
      };
      const content = dsData.choices?.[0]?.message?.content;
      if (!content) {
        return jsonResponse({ error: "Empty AI response" }, 502, origin);
      }

      const parsed = sanitizeResponse(JSON.parse(content));
      if (!parsed) {
        return jsonResponse({ error: "Invalid AI payload" }, 502, origin);
      }

      return jsonResponse(parsed, 200, origin);
    } catch {
      return jsonResponse({ error: "AI request failed" }, 502, origin);
    }
  },
};
