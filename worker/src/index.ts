interface Env {
  DEEPSEEK_API_KEY: string;
}

type Lang = "es" | "en";
type TopicKey = "me" | "projects" | "skills" | "contact";
type PrimaryTopic = TopicKey | "summary";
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
  primaryTopic: PrimaryTopic | null;
  secondaryTopics: TopicKey[];
  highlightAction: { type: HighlightType; value: string } | null;
}

const ALLOWED_ORIGINS = new Set([
  "https://mauriciomontoya.dev",
  "https://www.mauriciomontoya.dev",
  "http://localhost:4321",
  "http://127.0.0.1:4321",
]);

const VALID_PRIMARY_TOPICS = new Set<PrimaryTopic>(["me", "projects", "skills", "contact", "summary"]);
const VALID_TOPICS = new Set<TopicKey>(["me", "projects", "skills", "contact"]);
const VALID_ACTION_TYPES = new Set<HighlightType>(["exp", "project", "tech", "contact-intent"]);

const CACHE_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days free Cloudflare Edge Cache
const CACHE_VERSION = "v3";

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

function normalizeQuery(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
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

function jsonResponse(
  data: unknown,
  status: number,
  origin: string | null,
  extraHeaders: Record<string, string> = {}
): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...corsHeaders(origin),
      ...extraHeaders,
    },
  });
}

// Compact, fixed portfolio context (~800 tokens, ~45% smaller) for maximum DeepSeek Context Caching
const SYSTEM_PROMPT = `Eres el asistente IA del portafolio de Mauricio Montoya Abadía (mauriciomontoya.dev).
Devuelve SOLO JSON estricto:
{"reply":"...","primaryTopic":"me"|"projects"|"skills"|"contact"|"summary"|null,"secondaryTopics":[],"highlightAction":null|{"type":"exp"|"project"|"tech"|"contact-intent","value":"..."}}

Reglas:
- Responde en 1-2 oraciones claras y concretas (máx 50 palabras) en el idioma pedido (es|en).
- Usa SOLO hechos del contexto. No inventes datos ni experiencia productiva en AWS (AWS SAA-C03 está en curso).
- primaryTopic: "summary" (si piden un resumen general, pitch o panorama rápido) | "me" (experiencia, perfil, roles, educación, cómo trabaja) | "projects" (proyectos, Noovatar, Fortis GO, demos) | "skills" (stack, lenguajes, frameworks, IA, AWS en curso) | "contact" (disponibilidad, remoto, correo, redes) | null (fuera de tema: redirige amablemente).
- highlightAction opcional: {"type":"tech","value":"<Tech>"} o {"type":"exp","value":"0..5"} (0=OneSigma,1=Colraices,2=Santa María,3=Creatic,4=Momentum,5=Recuperando Esperanza).

Datos:
- Mauricio Montoya: Ing. Sistemas, Cartago, Colombia. +4 años exp (desde may 2021) Full-Stack y Mobile. Disponible remoto.
- Roles: 0) OneSigma (nov 2024-actual, Full Stack: sistemas internos, apps Flutter, agentes IA Python/LangGraph/LangChain, Laravel, NestJS, CakePHP, React, Next.js); 1) Colraices (ene 2023-nov 2024, Frontend React/Next.js: ciclos comerciales 4h->5min, respuesta leads 1sem->1día); 2) Col. Santa María (feb 2023-nov 2024, Docente Sistemas); 3) Creatic (nov 2022-jun 2023, Web WordPress/Drupal/SEO); 4) Agencia Momentum (jun-sep 2022, FullStack: filtros -30% carga); 5) Asoc. Recuperando Esperanza (may 2021-feb 2023, Web Master).
- Formación: Ing. Sistemas; AWS SAA-C03 (en curso); Diplomado Arq. Software; Laravel; ReactJS Avanzado; Next.js Producción.
- Cómo trabaja: negocio/arquitectura antes que código, impacto medible end-to-end, código limpio ágil, pragmatismo.
- Proyectos (9):
  * Noovatar [DESTACADO] (Next.js, TS, Python, FastAPI, LangGraph, LangChain, PostgreSQL, Redis, Docker): asistente IA/gemelo digital multicanal (WhatsApp, Gmail, Outlook, calendarios) con agentes, memoria, grafo y privacidad Whitelist.
  * Fortis GO (Flutter, Dart, TS, Node.js, PostgreSQL, Redis, Docker): app móvil seguros (pólizas, carnet, renovaciones, pagos) + BFF.
  * Eurosupermercados Móvil (Laravel, PHP, JS, Docker): app para handhelds en tienda y despacho Express.
  * Eurosupermercados ERP (CakePHP, Python, PHP, SQL, Docker): sincronización automática de catálogos, precios e inventario.
  * Marca Blanca (React, Next.js, TS, Node/Express, PostgreSQL): FinTech multi-marca sobre base de Transágil.
  * Banistmo (React, TS, NestJS, PostgreSQL): vinculación digital por pasos con PDF automático.
  * Preaprobado (React, Node/Express, MySQL): simulador hipotecario en tiempo real (1sem->1día).
  * Colraices (Next.js, React, Sass): rediseño y autogestión financiera (4h->5min).
  * Portal Inmobiliario (Next.js, React): migración desde React SPA y -30% carga en filtros.
- Stack: Front/Mobile (Flutter, Dart, Next.js, React.js, TypeScript, JavaScript, Astro, Tailwind CSS); Back/Datos/IA (Laravel, PHP, CakePHP, Node.js, NestJS, Express, Python, LangGraph, LangChain, PostgreSQL, Redis, MySQL); DevOps/QA/Cloud (Docker, Git, Jest, Playwright, Flutter Tests, Sentry, Firebase FCM, AWS en curso).
- Contacto: mmontoyaabadia@gmail.com | linkedin.com/in/mauricio-montoya-abadia | github.com/hvmble.`;

function getSmallTalkResponse(norm: string, lang: Lang): AiChatResponse | null {
  if (/^(hola|hey|hi|hello|buenas|buenos dias|buenas tardes|buenas noches|que tal|saludos|good morning|good afternoon|good evening)$/.test(norm)) {
    return {
      reply:
        lang === "en"
          ? "Hi! I'm Mauricio Montoya's portfolio assistant. Ask me about his 4+ years of experience, Noovatar (featured AI project), Fortis GO, tech stack, or remote availability."
          : "¡Hola! Soy el asistente del portafolio de Mauricio Montoya. Pregúntame por sus +4 años de experiencia, Noovatar (proyecto destacado), Fortis GO, su stack tecnológico o su disponibilidad remota.",
      primaryTopic: null,
      secondaryTopics: [],
      highlightAction: null,
    };
  }
  if (/^(gracias|muchas gracias|excelente|genial|perfecto|ok|listo|vale|thanks|thank you|awesome|great|cool)$/.test(norm)) {
    return {
      reply:
        lang === "en"
          ? "Happy to help! Ask anytime if you want to explore a project, inspect a technology, or contact Mauricio."
          : "¡Con gusto! Pregúntame cuando quieras si deseas revisar un proyecto, una tecnología o contactar a Mauricio.",
      primaryTopic: null,
      secondaryTopics: [],
      highlightAction: null,
    };
  }
  return null;
}

function sanitizeResponse(raw: unknown): AiChatResponse | null {
  if (!raw || typeof raw !== "object") return null;
  const obj = raw as Record<string, unknown>;
  const reply = typeof obj.reply === "string" ? obj.reply.trim().slice(0, 600) : "";
  if (!reply) return null;

  const primaryTopic: PrimaryTopic | null =
    typeof obj.primaryTopic === "string" && VALID_PRIMARY_TOPICS.has(obj.primaryTopic as PrimaryTopic)
      ? (obj.primaryTopic as PrimaryTopic)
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
  async fetch(request: Request, env: Env, ctx: { waitUntil(promise: Promise<unknown>): void }): Promise<Response> {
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

    const normMsg = normalizeQuery(message);
    const smallTalk = getSmallTalkResponse(normMsg, lang);
    if (smallTalk) {
      return jsonResponse(smallTalk, 200, origin, { "X-Chat-Cache": "SHORTCUT" });
    }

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

    // Layer 2: Cloudflare Edge Cache (7-day TTL) for standalone normalized queries
    const canUseEdgeCache = safeHistory.length === 0 && normMsg.length > 0 && normMsg.length <= 140;
    const edgeCache = (caches as unknown as { default: Cache }).default;
    const cacheRequest = canUseEdgeCache
      ? new Request(
          `https://chat.mauriciomontoya.dev/__cache/${CACHE_VERSION}/${lang}/${encodeURIComponent(normMsg)}`,
          { method: "GET" }
        )
      : null;

    if (cacheRequest) {
      const cached = await edgeCache.match(cacheRequest);
      if (cached) {
        const cachedPayload = await cached.json();
        return jsonResponse(cachedPayload, 200, origin, { "X-Chat-Cache": "HIT" });
      }
    }

    const messages = [
      { role: "system", content: SYSTEM_PROMPT },
      ...safeHistory,
      { role: "user", content: `[lang:${lang}] ${message}` },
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
          temperature: 0.25,
          max_tokens: 150,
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

      if (cacheRequest) {
        const toCache = new Response(JSON.stringify(parsed), {
          status: 200,
          headers: {
            "Content-Type": "application/json; charset=utf-8",
            "Cache-Control": `public, max-age=${CACHE_TTL_SECONDS}`,
          },
        });
        ctx.waitUntil(edgeCache.put(cacheRequest, toCache));
      }

      return jsonResponse(parsed, 200, origin, { "X-Chat-Cache": canUseEdgeCache ? "MISS" : "BYPASS" });
    } catch {
      return jsonResponse({ error: "AI request failed" }, 502, origin);
    }
  },
};
