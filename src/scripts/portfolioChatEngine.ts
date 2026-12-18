// Dynamic DOM-indexed full-text search & bilingual (ES/EN) conversational routing engine.
// Automatically reads live content from the active language's <template> sections so any future
// content update in interactivo.astro is indexed automatically without manual rules.

export type Lang = "es" | "en";
export type TopicKey = "me" | "projects" | "skills" | "contact";

export interface IndexedChunk {
  id: string;
  topic: TopicKey;
  sectionLabel: string;
  title: string;
  text: string;
  normalizedTitle: string;
  normalizedText: string;
  tokens: Set<string>;
  // Optional hint so the UI can focus/expand/select the exact correlated element
  action?: {
    type:
      | "exp"
      | "project"
      | "tech"
      | "terraform"
      | "contact-intent";
    value: string;
  };
}

export interface ChatSearchResult {
  kind: "greeting" | "thanks" | "match" | "no_match";
  reply: string;
  primaryTopic: TopicKey | null;
  secondaryTopics: TopicKey[];
  matchedChunks: IndexedChunk[];
  highlightAction?: IndexedChunk["action"];
}

const STOP_WORDS = new Set([
  // Spanish
  "a", "al", "algo", "algun", "alguna", "algunos", "ante", "aqui", "asi", "aun",
  "bajo", "bien", "como", "con", "contra", "cual", "cuales", "cuando", "cuanto",
  "cuentame", "dame", "de", "del", "desde", "dime", "donde", "dos", "el", "ella",
  "ellos", "en", "entre", "era", "eres", "es", "esa", "ese", "eso", "esta", "estas",
  "este", "esto", "estoy", "fue", "ha", "hace", "haces", "hacer", "hacia", "han",
  "has", "hasta", "hay", "he", "hecho", "hiciste", "la", "las", "le", "les", "lo", "los",
  "mas", "me", "mi", "mis", "mucho", "muy", "nada", "ni", "no", "nos", "o", "para",
  "pero", "por", "porque", "puede", "puedes", "puedo", "que", "quien", "quienes",
  "quiero", "saber", "sabes", "se", "sea", "ser", "si", "sin", "sobre", "solo",
  "son", "soy", "su", "sus", "tambien", "te", "tengo", "ti", "tiene", "tienen",
  "tienes", "todo", "todos", "tu", "tus", "un", "una", "uno", "unos", "usa", "usas",
  "usado", "usaste", "ver", "vez", "y", "ya", "yo", "muestrame", "hablame", "explicame",
  "aplicas", "manejas", "implementas", "construiste", "desarrollaste", "funciona",
  // English
  "about", "all", "am", "an", "and", "any", "are", "as", "at", "be", "been", "build", "built",
  "but", "by", "can", "could", "did", "do", "does", "for", "from", "get", "had", "has",
  "have", "he", "her", "here", "his", "how", "i", "if", "in", "into", "is", "it",
  "its", "just", "know", "like", "me", "more", "my", "no", "not", "of", "on", "or",
  "our", "out", "see", "she", "show", "so", "some", "tell", "that", "the", "their",
  "them", "then", "there", "these", "they", "this", "to", "up", "us", "use", "used",
  "very", "want", "was", "we", "were", "what", "when", "where", "which", "who",
  "why", "will", "with", "work", "would", "you", "your", "deploy", "implement", "practices",
]);

// Light bilingual alias expansion so natural phrasing in ES or EN correlates reliably with page text
const SYNONYM_MAP: Record<string, string[]> = {
  movil: ["mobile", "flutter", "android", "ios", "app"],
  mobile: ["movil", "flutter", "android", "ios", "app"],
  web: ["nextjs", "react", "laravel", "javascript", "typescript", "html5", "css3", "tailwind"],
  tecnologias: ["stack", "herramientas", "nextjs", "react", "laravel", "flutter", "postgresql"],
  technologies: ["stack", "tools", "nextjs", "react", "laravel", "flutter", "postgresql"],
  celular: ["mobile", "flutter", "android", "ios"],
  nube: ["cloud", "aws", "terraform", "rds", "ec2", "alb"],
  cloud: ["nube", "aws", "terraform", "infraestructura", "infrastructure"],
  infra: ["infraestructura", "infrastructure", "terraform", "aws", "docker", "iac"],
  seguridad: ["security", "oauth", "pkce", "jwt", "jwks", "keycloak", "helmet"],
  security: ["seguridad", "oauth", "pkce", "jwt", "jwks", "keycloak", "helmet"],
  auth: ["autenticacion", "authentication", "oauth", "pkce", "keycloak", "jwt", "roles"],
  autenticacion: ["auth", "authentication", "oauth", "pkce", "keycloak", "jwt", "roles"],
  authentication: ["auth", "autenticacion", "oauth", "pkce", "keycloak", "jwt", "roles"],
  pruebas: ["testing", "tests", "jest", "playwright", "flutter_test", "qa"],
  testing: ["pruebas", "tests", "jest", "playwright", "qa", "automated"],
  tests: ["pruebas", "testing", "jest", "playwright", "qa"],
  correo: ["email", "mail", "contacto", "contact", "mmontoyaabadia"],
  email: ["correo", "mail", "contacto", "contact", "mmontoyaabadia"],
  contactar: ["contacto", "contact", "correo", "email", "linkedin", "github"],
  contactarte: ["contacto", "contact", "correo", "email", "linkedin", "github"],
  contact: ["contacto", "correo", "email", "linkedin", "github", "hiring"],
  hire: ["hiring", "contact", "full-time", "available", "remote", "consulting"],
  hiring: ["hire", "contact", "full-time", "available", "remote"],
  hablar: ["contacto", "contact", "correo", "email", "linkedin"],
  escribir: ["contacto", "contact", "correo", "email"],
  disponibilidad: ["disponible", "available", "remoto", "remote", "contacto", "contact", "full-time"],
  disponible: ["disponibilidad", "available", "remoto", "remote", "contacto", "contact", "full-time"],
  available: ["disponible", "remote", "contact", "full-time", "hiring"],
  contratar: ["contacto", "contact", "full-time", "disponible", "remoto", "consultoria"],
  trabajo: ["experiencia", "experience", "trayectoria", "momentum", "creatic", "rol", "laboral"],
  trabajaste: ["experiencia", "experience", "trayectoria", "momentum", "creatic", "rol", "laboral"],
  trabajas: ["experiencia", "experience", "trayectoria", "fortis", "remoto"],
  experiencia: ["trayectoria", "experience", "trabajo", "anos", "momentum", "creatic", "fortis"],
  experience: ["experiencia", "career", "roles", "momentum", "creatic", "fortis"],
  ciudad: ["cartago", "colombia", "remoto", "remote"],
  city: ["cartago", "colombia", "remote"],
  pais: ["colombia", "cartago", "remoto"],
  country: ["colombia", "cartago", "remote"],
  ubicacion: ["cartago", "colombia", "remoto"],
  location: ["cartago", "colombia", "remote"],
  vives: ["cartago", "colombia", "sobre"],
  live: ["cartago", "colombia", "about"],
  proyecto: ["proyectos", "project", "projects", "web", "produccion", "production"],
  proyectos: ["proyecto", "project", "projects", "web", "produccion", "production"],
  project: ["projects", "proyectos", "web", "production"],
  projects: ["project", "proyectos", "web", "production"],
  cv: ["trayectoria", "experiencia", "experience", "perfil", "profile", "engineer", "ingeniero"],
  resume: ["experience", "career", "profile", "engineer", "momentum", "fortis"],
  habilidades: ["stack", "tecnologias", "herramientas", "skills", "tools"],
  skills: ["stack", "tools", "tecnologias", "herramientas"],
  base: ["datos", "database", "postgresql", "mysql", "redis", "rds"],
  datos: ["postgresql", "mysql", "redis", "rds", "elasticache"],
  database: ["postgresql", "mysql", "redis", "rds", "elasticache", "data"],
  databases: ["postgresql", "mysql", "redis", "rds", "elasticache", "data"],
  cache: ["redis", "ttl", "elasticache"],
  pagos: ["payments", "fortis", "polizas", "flutter", "bff"],
  payments: ["pagos", "fortis", "policies", "flutter", "bff"],
  seguros: ["insurance", "fortis", "insurtech", "polizas", "carnet"],
  insurance: ["seguros", "fortis", "insurtech", "policies", "cards"],
  juegos: ["games", "buscador", "finder", "react", "api"],
  games: ["juegos", "finder", "react", "api"],
  inmobiliaria: ["inmobiliario", "real", "estate", "colraices", "momentum", "next"],
  estate: ["inmobiliario", "colraices", "momentum", "next"],
  turismo: ["tourism", "dashi", "wordpress", "seo"],
  tourism: ["turismo", "dashi", "wordpress", "seo"],
  cooperativa: ["cooperative", "coagroinduquibdo", "wordpress", "seo"],
  cooperative: ["cooperativa", "coagroinduquibdo", "wordpress", "seo"],
  empleo: ["job", "jobs", "vacantes", "recruitment", "roles", "dashboard"],
  jobs: ["job", "empleo", "recruitment", "roles", "dashboard"],
};

const SECTION_LABELS: Record<Lang, Record<TopicKey, string>> = {
  es: {
    me: "Sobre mí y Trayectoria",
    projects: "Proyectos y Emuladores",
    skills: "Stack Tecnológico",
    contact: "Contacto",
  },
  en: {
    me: "About Me & Experience",
    projects: "Projects & Emulators",
    skills: "Tech Stack",
    contact: "Contact",
  },
};

export function normalizeText(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9.#+\-/\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function tokenize(input: string): string[] {
  const norm = normalizeText(input);
  if (!norm) return [];
  const raw = norm.split(/[\s/·,|]+/).filter(Boolean);
  const cleaned: string[] = [];
  for (const w of raw) {
    const token = w.replace(/^[.\-]+|[.\-]+$/g, "");
    if (token.length >= 2 && !STOP_WORDS.has(token)) {
      cleaned.push(token);
    }
  }
  return cleaned;
}

function expandTokens(tokens: string[]): { primary: string[]; expanded: string[] } {
  const expanded = new Set<string>();
  for (const t of tokens) {
    if (t.includes(".")) {
      expanded.add(t.replace(/\./g, ""));
      t.split(".").forEach((part) => {
        if (part.length >= 2 && !STOP_WORDS.has(part)) expanded.add(part);
      });
    }
    const aliases = SYNONYM_MAP[t];
    if (aliases) {
      aliases.forEach((a) => expanded.add(a));
    }
  }
  tokens.forEach((t) => expanded.delete(t));
  return { primary: tokens, expanded: Array.from(expanded) };
}

function cleanDomText(el: Element | null): string {
  if (!el) return "";
  return (el.textContent || "").replace(/\s+/g, " ").trim();
}

export class PortfolioChatEngine {
  private chunks: IndexedChunk[] = [];
  private indexedSignature = "";
  private lang: Lang;

  constructor(initialLang: Lang = "es") {
    this.lang = initialLang;
    this.reindex();
  }

  public setLang(lang: Lang): void {
    if (this.lang === lang) return;
    this.lang = lang;
    this.indexedSignature = "";
    this.reindex();
  }

  public getLang(): Lang {
    return this.lang;
  }

  private getTemplate(topic: TopicKey): HTMLTemplateElement | null {
    return (
      (document.getElementById(`tpl-${topic}-${this.lang}`) as HTMLTemplateElement | null) ||
      (document.getElementById(`tpl-${topic}`) as HTMLTemplateElement | null)
    );
  }

  /**
   * Reads the live <template> DOM nodes for the active language and builds a fresh search index.
   * Re-runs automatically whenever content or language changes.
   */
  public reindex(): void {
    const topics: TopicKey[] = ["me", "projects", "skills", "contact"];
    const labels = SECTION_LABELS[this.lang];

    const signature =
      `${this.lang}::` +
      topics.map((t) => this.getTemplate(t)?.innerHTML || "").join("||");

    if (signature === this.indexedSignature && this.chunks.length > 0) return;

    const nextChunks: IndexedChunk[] = [];

    const addChunk = (
      id: string,
      topic: TopicKey,
      sectionLabel: string,
      title: string,
      text: string,
      action?: IndexedChunk["action"]
    ) => {
      const normalizedTitle = normalizeText(title);
      const normalizedText = normalizeText(`${sectionLabel} ${title} ${text}`);
      const tokens = new Set(tokenize(`${sectionLabel} ${title} ${text}`));
      nextChunks.push({
        id,
        topic,
        sectionLabel,
        title: title.trim(),
        text: text.trim(),
        normalizedTitle,
        normalizedText,
        tokens,
        action,
      });
    };

    // 1. Index About Me & Experience
    const meTpl = this.getTemplate("me");
    if (meTpl) {
      const root = meTpl.content;
      const headerMeta = cleanDomText(root.querySelector("span"));
      const headerHeading = cleanDomText(root.querySelector("h3"));
      const bioP = cleanDomText(root.querySelector("h3 + p"));
      if (headerHeading || bioP) {
        addChunk("me-bio", "me", labels.me, headerHeading || "Mauricio Montoya", `${headerMeta} ${bioP}`.trim());
      }
      root.querySelectorAll<HTMLElement>("[data-exp-item]").forEach((item, idx) => {
        const titleText = cleanDomText(item.querySelector("p.font-semibold"));
        const fullText = cleanDomText(item);
        addChunk(`me-exp-${idx}`, "me", labels.me, titleText || `Experience ${idx + 1}`, fullText, {
          type: "exp",
          value: String(idx),
        });
      });
    }

    // 2. Index Case Studies & Projects (case items + 3D Deck slides)
    const projTpl = this.getTemplate("projects");
    if (projTpl) {
      const root = projTpl.content;
      root.querySelectorAll<HTMLElement>("[data-case-item]").forEach((item, idx) => {
        const title = cleanDomText(item.querySelector("h4"));
        const fullText = cleanDomText(item);
        addChunk(`case-${idx}`, "projects", labels.projects, title || `Case ${idx + 1}`, fullText);
      });

      const slides = root.querySelectorAll<HTMLElement>("[data-deck-slide], [data-proj-card]");
      slides.forEach((card, idx) => {
        const ql = card.querySelector<HTMLElement>("[data-quick-look]") || card;
        const title = ql.dataset.pmTitle || cleanDomText(card.querySelector("h4"));
        const badge = ql.dataset.pmBadge || "";
        const problem = ql.dataset.pmProblem || "";
        const solution = ql.dataset.pmSolution || "";
        const stack = (ql.dataset.pmStack || "").replace(/\|/g, " ");
        const desc = ql.dataset.pmDesc || cleanDomText(card.querySelector("p"));
        addChunk(`proj-${idx}`, "projects", labels.projects, title, `${badge} ${desc} ${problem} ${solution} ${stack}`, {
          type: "project",
          value: title,
        });
      });
    }

    // 4. Index Stack & AWS
    const skillsTpl = this.getTemplate("skills");
    if (skillsTpl) {
      const root = skillsTpl.content;
      root.querySelectorAll<HTMLElement>("[data-tech-pill]").forEach((pill, idx) => {
        const name = pill.dataset.techName || cleanDomText(pill);
        const proof = pill.dataset.techProof || "";
        addChunk(`skill-${idx}`, "skills", labels.skills, name, `${name}: ${proof}`, {
          type: "tech",
          value: name,
        });
      });

    }

    // 5. Index Contact
    const contactTpl = this.getTemplate("contact");
    if (contactTpl) {
      const root = contactTpl.content;
      const fullContact = cleanDomText(root.querySelector('[data-card="contact"]'));
      addChunk(
        "contact-main",
        "contact",
        labels.contact,
        this.lang === "en" ? "Direct contact with Mauricio Montoya" : "Contacto directo con Mauricio Montoya",
        `${fullContact} mmontoyaabadia@gmail.com LinkedIn GitHub Instagram remote remoto Colombia`
      );
      root.querySelectorAll<HTMLElement>("[data-intent-btn]").forEach((btn, idx) => {
        const label = cleanDomText(btn);
        addChunk(
          `contact-intent-${idx}`,
          "contact",
          labels.contact,
          label,
          `contact contacto email correo hire contratar available disponible ${label}`,
          { type: "contact-intent", value: label }
        );
      });
    }

    this.chunks = nextChunks;
    this.indexedSignature = signature;
  }

  public query(rawInput: string, forcedTopic?: TopicKey): ChatSearchResult {
    this.reindex();

    const isEn = this.lang === "en";
    const trimmed = rawInput.trim();
    const norm = normalizeText(trimmed);

    // Pure greeting
    if (/^(hola|hey|hi|hello|buenas|buenos dias|buenas tardes|buenas noches|que tal|saludos|good morning|good afternoon)[!.?\s]*$/.test(norm)) {
      return {
        kind: "greeting",
        reply: isEn
          ? "Hi! I'm Mauricio Montoya's portfolio assistant. Ask me anything about his experience, Noovatar (featured AI project), Fortis GO, web projects, tech stack, or how to get in touch."
          : "¡Hola! Soy el asistente del portafolio de Mauricio Montoya. Puedes preguntarme cualquier cosa sobre su experiencia, Noovatar (proyecto destacado), Fortis GO, sus proyectos web, su stack y aprendizaje en AWS, o cómo contactarlo.",
        primaryTopic: null,
        secondaryTopics: [],
        matchedChunks: [],
      };
    }

    // Gratitude / closing
    if (/^(gracias|muchas gracias|excelente|genial|perfecto|ok|listo|vale|thanks|thank you|awesome|great|cool)[!.?\s]*$/.test(norm)) {
      return {
        kind: "thanks",
        reply: isEn
          ? "Glad to help! If you'd like to dive into a specific project, inspect a technology, or reach out directly to Mauricio, just ask."
          : "¡Con gusto! Si quieres profundizar en algún proyecto, revisar una tecnología específica o contactar directamente a Mauricio, pregúntame lo que necesites.",
        primaryTopic: null,
        secondaryTopics: [],
        matchedChunks: [],
      };
    }

    const rawTokens = tokenize(trimmed);
    const { primary, expanded } = expandTokens(rawTokens);

    if (primary.length === 0) {
      return {
        kind: "no_match",
        reply: isEn
          ? "What topic would you like to explore? I can search across everything on this portfolio: Noovatar (AI agents), Fortis GO, web projects, work history, tech stack, or AWS."
          : "¿Sobre qué tema específico te gustaría consultar? Puedo buscar en toda la información del portafolio: Noovatar (agentes IA), Fortis GO, proyectos web, experiencia laboral, tecnologías o AWS.",
        primaryTopic: null,
        secondaryTopics: [],
        matchedChunks: [],
      };
    }

    const contactIntentQuery =
      /(contact|correo|email|mail|contrat|hire|hiring|consult|disponib|availab|mvp|linkedin|github|instagram|remot|escrib|hablar|full-time)/.test(
        norm
      );
    const techIntentQuery =
      /(tecnolog|stack|herramient|framework|lenguaj|tech|tools|mobile|movil|flutter|laravel|next|react|postgres|mysql|redis|docker|php|langgraph|langchain|fastapi|agentes|agents)/.test(
        norm
      );
    const workIntentQuery =
      /(experienc|trayector|trabaj|empresa|rol|momentum|creatic|esperanza|cv|resume|career|laboral|como trabaj)/.test(
        norm
      );
    const projectIntentQuery =
      /(proyect|project|portafolio|portfolio|sitio|pagina|site|demo|fortis|noovatar|langgraph|gemelo|eurosupermercados|marca blanca|banistmo|preaprobado|colraices|inmobiliario)/.test(
        norm
      );

    const scored: Array<{ chunk: IndexedChunk; score: number }> = [];

    for (const chunk of this.chunks) {
      let score = 0;

      if (norm.length >= 4 && chunk.normalizedText.includes(norm)) {
        score += 12;
      }
      if (norm.length >= 3 && chunk.normalizedTitle.includes(norm)) {
        score += 10;
      }

      for (const tok of primary) {
        if (chunk.tokens.has(tok)) {
          score += 6;
          if (chunk.normalizedTitle.includes(tok)) score += 4;
        } else if (tok.length >= 4 && chunk.normalizedText.includes(tok)) {
          score += 4;
          if (chunk.normalizedTitle.includes(tok)) score += 2.5;
        } else if (tok.length >= 5) {
          const stem = tok.slice(0, tok.length - 2);
          if (chunk.normalizedText.includes(stem)) {
            score += 2;
          }
        }
      }

      for (const syn of expanded) {
        if (chunk.tokens.has(syn)) {
          score += 2.2;
        } else if (syn.length >= 4 && chunk.normalizedText.includes(syn)) {
          score += 1.4;
        }
      }

      if (score > 0) {
        if (forcedTopic) {
          if (chunk.topic === forcedTopic) {
            score += 20;
          } else {
            score *= 0.25;
          }
        }
        if (chunk.topic === "contact" && !contactIntentQuery) {
          score *= 0.45;
        }
        if (chunk.topic === "projects" && projectIntentQuery) {
          score += 5;
        }
        if (chunk.topic === "me" && workIntentQuery && !techIntentQuery) {
          score += 4;
        }
        if (chunk.topic === "skills" && techIntentQuery && !projectIntentQuery) {
          score += 8;
          if (/mobile|movil/.test(norm) && /flutter|dart/i.test(chunk.title)) {
            score += 5;
          }
          if (/web/.test(norm) && /next\.js|react|laravel|typescript/i.test(chunk.title)) {
            score += 5;
          }
        } else if (chunk.topic === "skills" && !workIntentQuery && !projectIntentQuery) {
          score += 1.5;
        }
        if (techIntentQuery && !workIntentQuery && !projectIntentQuery && chunk.topic !== "skills") {
          score *= 0.4;
        }
        scored.push({ chunk, score });
      }
    }

    scored.sort((a, b) => b.score - a.score);

    if (scored.length === 0 || scored[0].score < 3.5) {
      return {
        kind: "no_match",
        reply: isEn
          ? `I didn't find direct mentions of "${trimmed}" in the current portfolio content. Verified experience here covers Laravel, Next.js/React, Flutter, Node.js + TypeScript, PostgreSQL/MySQL/Redis, and live web projects. If you'd like to confirm something outside what's published, feel free to contact Mauricio directly.`
          : `No encontré menciones directas de «${trimmed}» en el contenido actual del portafolio. Aquí hay información verificable sobre Laravel, Next.js/React, Flutter, Node.js + TypeScript, PostgreSQL/MySQL/Redis y los proyectos en producción. Si necesitas confirmar algo adicional, puedes contactar directo a Mauricio.`,
        primaryTopic: null,
        secondaryTopics: ["contact"],
        matchedChunks: [],
      };
    }

    const topicTotals = new Map<TopicKey, number>();
    for (const entry of scored.slice(0, 8)) {
      topicTotals.set(entry.chunk.topic, (topicTotals.get(entry.chunk.topic) || 0) + entry.score);
    }

    const bestChunk = (forcedTopic ? scored.find((s) => s.chunk.topic === forcedTopic)?.chunk : undefined) || scored[0].chunk;
    const primaryTopic = forcedTopic || bestChunk.topic;
    const topMatches = scored
      .filter((s) => s.score >= scored[0].score * 0.45)
      .slice(0, 3)
      .map((s) => s.chunk);

    const secondaryTopics = Array.from(topicTotals.entries())
      .filter(([topic, total]) => topic !== primaryTopic && total >= 6)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 2)
      .map(([topic]) => topic);

    const primaryMatches = topMatches.filter((c) => c.topic === primaryTopic);
    const snippetSource = primaryMatches[0] || bestChunk;

    let reply = "";
    if (snippetSource.action?.type === "tech") {
      reply = isEn
        ? `Yes. ${snippetSource.text} Opening the Tech Stack graph focused on ${snippetSource.title}:`
        : `Sí. ${snippetSource.text} Abro el grafo de Stack Tecnológico enfocado en ${snippetSource.title}:`;
    } else if (snippetSource.action?.type === "terraform") {
      const cleaned = snippetSource.text.replace(/^AWS Terraform \S+\s*/, "");
      reply = isEn
        ? `In the AWS Terraform setup, the ${snippetSource.action.value} module covers this: ${cleaned} Opening that section:`
        : `En la infraestructura de AWS con Terraform, el módulo ${snippetSource.action.value} cubre esto: ${cleaned} Abro esa sección:`;
    } else if (snippetSource.action?.type === "project") {
      const otherProjs = primaryMatches.slice(1).map((c) => c.title);
      const extra = otherProjs.length
        ? isEn
          ? ` (also related to ${otherProjs.join(" and ")})`
          : ` (también relacionado con ${otherProjs.join(" y ")})`
        : "";
      reply = isEn
        ? `This matches the "${snippetSource.title}" project${extra}. Focusing the interactive project deck on that work:`
        : `Esto coincide con el proyecto "${snippetSource.title}"${extra}. Enfoco el mazo interactivo de proyectos en ese caso:`;
    } else if (snippetSource.action?.type === "exp") {
      reply = isEn
        ? `That is part of my work history under "${snippetSource.title}". Opening Experience with that role expanded:`
        : `Eso forma parte de mi trayectoria en "${snippetSource.title}". Abro la sección de trayectoria con ese rol expandido:`;
    } else if (primaryTopic === "contact") {
      reply = isEn
        ? `You can reach Mauricio directly via email (mmontoyaabadia@gmail.com), LinkedIn, or GitHub:`
        : `Puedes contactar directamente a Mauricio por correo (mmontoyaabadia@gmail.com), LinkedIn o GitHub:`;
    } else {
      reply = isEn
        ? `Found matching information in "${snippetSource.sectionLabel}" (${snippetSource.title}):`
        : `Encontré información relacionada en "${snippetSource.sectionLabel}" (${snippetSource.title}):`;
    }

    return {
      kind: "match",
      reply,
      primaryTopic,
      secondaryTopics,
      matchedChunks: topMatches,
      highlightAction: bestChunk.action,
    };
  }
}
