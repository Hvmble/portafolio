import React, { useEffect, useRef, useState } from "react";
import {
  Bot,
  Calendar,
  CheckCircle2,
  Mail,
  MessageSquare,
  Network,
  RefreshCw,
  Send,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { usePortfolioLang } from "./usePortfolioLang";
import EmulatorLoginGate from "./EmulatorLoginGate";

type TabKey = "connectors" | "contacts" | "graph";
type ChannelId = "whatsapp" | "gmail" | "outlook";

interface DemoContact {
  id: string;
  initials: string;
  name: string;
  roleEs: string;
  roleEn: string;
  channel: ChannelId;
  handle: string;
  progress: number;
  whitelisted: boolean;
  memoriesEs: string[];
  memoriesEn: string[];
}

const INITIAL_CONTACTS: DemoContact[] = [
  {
    id: "c-elena",
    initials: "ER",
    name: "Elena Ríos (Demo)",
    roleEs: "Líder de Producto · Roadmap Q3",
    roleEn: "Product Lead · Q3 Roadmap",
    channel: "whatsapp",
    handle: "+57 300 000 1042",
    progress: 100,
    whitelisted: true,
    memoriesEs: [
      "Prefiere reuniones martes o jueves después de las 10:00 a. m.",
      "Acordó priorizar conectores de calendario y resumen de audios.",
    ],
    memoriesEn: [
      "Prefers meetings on Tuesdays or Thursdays after 10:00 AM.",
      "Agreed to prioritize calendar connectors and voice-note summaries.",
    ],
  },
  {
    id: "c-carlos",
    initials: "CM",
    name: "Carlos Méndez (Demo)",
    roleEs: "Cliente Corporativo · Renovación",
    roleEn: "Enterprise Client · Renewal",
    channel: "gmail",
    handle: "c.mendez@empresa-demo.test",
    progress: 100,
    whitelisted: true,
    memoriesEs: [
      "Envió propuesta comercial por Gmail con alcance para 45 usuarios.",
      "Solicitó seguimiento de entregables antes del viernes.",
    ],
    memoriesEn: [
      "Sent commercial proposal via Gmail covering 45 seats.",
      "Requested deliverable follow-up before Friday.",
    ],
  },
  {
    id: "c-sofia",
    initials: "SV",
    name: "Sofía Vargas (Demo)",
    roleEs: "Operaciones · Comité Semanal",
    roleEn: "Operations · Weekly Sync",
    channel: "outlook",
    handle: "sofia.vargas@corp-demo.test",
    progress: 85,
    whitelisted: true,
    memoriesEs: [
      "Evento recurrente en Outlook: Revisión operativa miércoles 9:00 a. m.",
      "Compartió acta de seguimiento y métricas de soporte.",
    ],
    memoriesEn: [
      "Recurring Outlook event: Operations review Wednesdays 9:00 AM.",
      "Shared follow-up notes and support metrics.",
    ],
  },
  {
    id: "c-andres",
    initials: "AS",
    name: "Andrés Silva (Demo)",
    roleEs: "Proveedor Externo",
    roleEn: "External Vendor",
    channel: "whatsapp",
    handle: "+57 300 000 8891",
    progress: 40,
    whitelisted: false,
    memoriesEs: [
      "Contacto detectado en WhatsApp pendiente de autorización en Lista Permitida.",
    ],
    memoriesEn: [
      "Contact detected on WhatsApp pending Whitelist authorization.",
    ],
  },
];

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  source?: string;
}

export default function NoovatarEmulator() {
  const lang = usePortfolioLang();
  const isEn = lang === "en";

  const [signedIn, setSignedIn] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<TabKey>("connectors");
  const [channels, setChannels] = useState<Record<ChannelId, boolean>>({
    whatsapp: true,
    gmail: true,
    outlook: false,
  });
  const [syncingChannel, setSyncingChannel] = useState<ChannelId | null>(null);
  const [contacts, setContacts] = useState<DemoContact[]>(INITIAL_CONTACTS);
  const [onlyWhitelist, setOnlyWhitelist] = useState<boolean>(false);
  const [selectedNodeId, setSelectedNodeId] = useState<string>("c-elena");
  const [chatInput, setChatInput] = useState<string>("");
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      text: isEn
        ? "Hi! I'm your Noovatar Digital Twin. Ask me about your synced WhatsApp chats, Gmail threads, or calendar availability."
        : "¡Hola! Soy tu Gemelo Digital en Noovatar. Pregúntame sobre tus chats de WhatsApp, correos de Gmail o disponibilidad en calendario.",
      source: isEn ? "Multi-Agent Memory · Ready" : "Memoria Multi-Agente · Lista",
    },
  ]);
  const chatEndRef = useRef<HTMLDivElement | null>(null);
  const [workerLogs, setWorkerLogs] = useState<string[]>([
    "worker.celery · WhatsApp & Gmail connectors active (2 channels synced)",
    "memory.graph · 3 whitelisted contacts indexed in Knowledge Graph",
  ]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [messages, isTyping]);

  const whitelistedContacts = contacts.filter((c) => c.whitelisted);
  const visibleContacts = onlyWhitelist ? whitelistedContacts : contacts;
  const activeContact = contacts.find((c) => c.id === selectedNodeId) || contacts[0];

  function toggleChannel(ch: ChannelId) {
    setSyncingChannel(ch);
    window.setTimeout(() => {
      setChannels((prev) => {
        const nextState = !prev[ch];
        setWorkerLogs((logs) => [
          nextState
            ? `worker.${ch}_tasks · Channel connected -> syncing contacts & context asynchronously`
            : `worker.${ch}_tasks · Connector paused by user`,
          ...logs.slice(0, 3),
        ]);
        return { ...prev, [ch]: nextState };
      });
      setSyncingChannel(null);
    }, 320);
  }

  function toggleWhitelist(id: string) {
    setContacts((prev) =>
      prev.map((c) => {
        if (c.id !== id) return c;
        const nextWl = !c.whitelisted;
        setWorkerLogs((logs) => [
          nextWl
            ? `contacts.whitelist · ${c.name} authorized -> indexing memories & graph relations`
            : `contacts.whitelist · ${c.name} removed from AI assistant context`,
          ...logs.slice(0, 3),
        ]);
        return { ...c, whitelisted: nextWl, progress: nextWl ? 100 : 40 };
      })
    );
  }

  const assistantPrompts = isEn
    ? [
        {
          q: "When can I schedule the Q3 review with Elena?",
          a: "Based on WhatsApp voice notes and Google Calendar, Elena prefers Tuesdays or Thursdays after 10:00 AM. You both have an open slot Thursday at 10:30 AM.",
          sources: "WhatsApp + Google Calendar · Knowledge Graph",
        },
        {
          q: "What is pending with Carlos Méndez this week?",
          a: "Carlos sent a 45-seat proposal via Gmail and requested deliverable feedback before Friday. Want me to draft the reply?",
          sources: "Gmail Thread + Persistent Memory",
        },
        {
          q: "Summarize commitments across my connected channels",
          a: `Active context across ${Object.values(channels).filter(Boolean).length} connected channels and ${whitelistedContacts.length} whitelisted contacts: Q3 roadmap sync (Elena), Friday proposal reply (Carlos), and Wednesday 9:00 AM ops review (Sofía).`,
          sources: "Multi-Agent Orchestrator · Graph + Vector Search",
        },
      ]
    : [
        {
          q: "¿Cuándo puedo agendar la revisión Q3 con Elena?",
          a: "Según sus mensajes de WhatsApp y tu disponibilidad en Google Calendar, Elena prefiere martes o jueves después de las 10:00 a. m. Tienen espacio libre este jueves a las 10:30 a. m.",
          sources: "WhatsApp + Google Calendar · Grafo de Conocimiento",
        },
        {
          q: "¿Qué tenemos pendiente con Carlos Méndez esta semana?",
          a: "Carlos envió por Gmail la propuesta para 45 usuarios y pidió respuesta sobre entregables antes del viernes. ¿Quieres que prepare el borrador?",
          sources: "Hilo de Gmail + Memoria Persistente",
        },
        {
          q: "Resume mis compromisos en los canales conectados",
          a: `Contexto activo en ${Object.values(channels).filter(Boolean).length} canales conectados y ${whitelistedContacts.length} contactos autorizados: roadmap Q3 (Elena), respuesta comercial antes del viernes (Carlos) y comité miércoles 9:00 a. m. (Sofía).`,
          sources: "Orquestador Multi-Agente · Grafo + Búsqueda Vectorial",
        },
      ];

  function sendTwinMessage(rawText: string) {
    const trimmed = rawText.trim();
    if (!trimmed || isTyping) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      text: trimmed,
    };
    setMessages((prev) => [...prev, userMsg]);
    setChatInput("");
    setIsTyping(true);

    const lower = trimmed.toLowerCase();
    const matchedPreset = assistantPrompts.find((p) => p.q.toLowerCase() === lower);

    window.setTimeout(() => {
      let replyText = "";
      let source = isEn ? "Multi-Agent Orchestrator · Graph + Vector Search" : "Orquestador Multi-Agente · Grafo + Búsqueda Vectorial";

      if (matchedPreset) {
        replyText = matchedPreset.a;
        source = matchedPreset.sources;
        if (lower.includes("elena")) setSelectedNodeId("c-elena");
        if (lower.includes("carlos")) setSelectedNodeId("c-carlos");
      } else if (/elena|reunion|meeting|agendar|schedule|calendar|jueves|martes/i.test(lower)) {
        setSelectedNodeId("c-elena");
        replyText = assistantPrompts[0].a;
        source = assistantPrompts[0].sources;
      } else if (/carlos|propuesta|proposal|gmail|correo|email|viernes/i.test(lower)) {
        setSelectedNodeId("c-carlos");
        replyText = assistantPrompts[1].a;
        source = assistantPrompts[1].sources;
      } else if (/sofia|sofía|outlook|comite|comité|operacion/i.test(lower)) {
        setSelectedNodeId("c-sofia");
        replyText = isEn
          ? "Sofía Vargas has a recurring Operations Review in Outlook every Wednesday at 9:00 AM and shared the latest support metrics."
          : "Sofía Vargas tiene programada la Revisión Operativa en Outlook los miércoles a las 9:00 a. m. y compartió las métricas de soporte.";
        source = isEn ? "Outlook Calendar + Knowledge Graph" : "Calendario Outlook + Grafo de Conocimiento";
      } else {
        replyText = assistantPrompts[2].a;
        source = assistantPrompts[2].sources;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          text: replyText,
          source,
        },
      ]);
      setWorkerLogs((logs) => [
        `langgraph.agent · Answered query using ${whitelistedContacts.length} whitelisted contacts (${source})`,
        ...logs.slice(0, 3),
      ]);
      setIsTyping(false);
    }, 360);
  }

  function resetTwinChat() {
    setMessages([
      {
        id: `welcome-${Date.now()}`,
        role: "assistant",
        text: isEn
          ? "Hi! I'm your Noovatar Digital Twin. Ask me about your synced WhatsApp chats, Gmail threads, or calendar availability."
          : "¡Hola! Soy tu Gemelo Digital en Noovatar. Pregúntame sobre tus chats de WhatsApp, correos de Gmail o disponibilidad en calendario.",
        source: isEn ? "Multi-Agent Memory · Ready" : "Memoria Multi-Agente · Lista",
      },
    ]);
  }

  if (!signedIn) {
    return (
      <EmulatorLoginGate
        brandName={isEn ? "Noovatar · AI Assistant & Digital Twin" : "Noovatar · Asistente & Gemelo Digital IA"}
        subtitleEs="Accede al panel interactivo para conectar canales (WhatsApp, Gmail, Outlook), gestionar contactos permitidos y explorar el grafo de conocimiento."
        subtitleEn="Sign in to the interactive workspace to connect channels (WhatsApp, Gmail, Outlook), manage whitelisted contacts, and explore the knowledge graph."
        demoUser="mauricio.demo@noovatar.test"
        demoRoleEs="Workspace Personal · Conectores, Contactos y Grafo IA"
        demoRoleEn="Personal Workspace · Connectors, Contacts & AI Graph"
        authBadge="Next.js · Python FastAPI · LangGraph · PostgreSQL"
        accentHex="#111827"
        onLogin={() => setSignedIn(true)}
      />
    );
  }

  const radialPositions = [
    { x: 18, y: 22 },
    { x: 82, y: 24 },
    { x: 20, y: 78 },
    { x: 80, y: 78 },
  ];

  return (
    <div className="space-y-6">
      {/* Top Workspace Bar mirroring Noovatar clean monochrome + emerald status UI */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[oklch(0.922_0_0)] dark:border-white/10">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex items-center justify-center size-7 rounded-lg bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 font-serif italic font-bold text-[15px]">
            ν
          </span>
          <div>
            <p className="text-[14px] font-bold text-black dark:text-white leading-tight">Noovatar</p>
            <p className="font-mono text-[11px] text-neutral-500 dark:text-zinc-400">
              {Object.values(channels).filter(Boolean).length}/3 {isEn ? "channels active" : "canales activos"} ·{" "}
              {whitelistedContacts.length} {isEn ? "whitelisted" : "en lista permitida"}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setSignedIn(false)}
          className="text-[12px] font-medium text-neutral-500 hover:text-black dark:text-zinc-400 dark:hover:text-white cursor-pointer"
        >
          {isEn ? "Sign out" : "Cerrar sesión"}
        </button>
      </div>

      {/* Navigation Tabs mirroring Noovatar Sidebar: Connectors | Contacts (Whitelist) | Knowledge Graph & AI */}
      <div className="w-full sm:w-auto grid grid-cols-1 sm:inline-flex items-center gap-1 sm:gap-0 p-1 sm:p-0.5 rounded-2xl sm:rounded-full bg-black/[0.05] dark:bg-white/[0.07] border border-[oklch(0.922_0_0)] dark:border-white/10">
        <button
          type="button"
          onClick={() => setActiveTab("connectors")}
          className={`inline-flex items-center justify-center gap-1.5 px-3.5 py-2 sm:py-1.5 rounded-xl sm:rounded-full text-[13px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
            activeTab === "connectors" ? "bg-[rgb(1,113,227)] text-white" : "text-neutral-600 dark:text-zinc-300"
          }`}
        >
          <Sparkles className="size-3.5 shrink-0" />
          <span>{isEn ? "1. Connectors" : "1. Conectores"}</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("contacts")}
          className={`inline-flex items-center justify-center gap-1.5 px-3.5 py-2 sm:py-1.5 rounded-xl sm:rounded-full text-[13px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
            activeTab === "contacts" ? "bg-[rgb(1,113,227)] text-white" : "text-neutral-600 dark:text-zinc-300"
          }`}
        >
          <Users className="size-3.5 shrink-0" />
          <span>{isEn ? "2. Contacts & Whitelist" : "2. Contactos y Whitelist"}</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("graph")}
          className={`inline-flex items-center justify-center gap-1.5 px-3.5 py-2 sm:py-1.5 rounded-xl sm:rounded-full text-[13px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
            activeTab === "graph" ? "bg-[rgb(1,113,227)] text-white" : "text-neutral-600 dark:text-zinc-300"
          }`}
        >
          <Network className="size-3.5 shrink-0" />
          <span>{isEn ? "3. Knowledge Graph & AI" : "3. Grafo y Asistente IA"}</span>
        </button>
      </div>

      {/* TAB 1: MULTI-CHANNEL CONNECTORS (WhatsApp, Gmail, Outlook + Calendar) */}
      {activeTab === "connectors" && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {(
              [
                {
                  id: "whatsapp" as ChannelId,
                  title: "WhatsApp",
                  icon: MessageSquare,
                  descEs: "Sincronización de contactos, conversaciones y transcripción automática de notas de voz.",
                  descEn: "Contact sync, conversation context, and automatic voice-note transcription.",
                  featuresEs: ["Sincronizar contactos", "Transcribir audios", "Contexto en tiempo real"],
                  featuresEn: ["Sync contacts", "Transcribe voice notes", "Real-time context"],
                },
                {
                  id: "gmail" as ChannelId,
                  title: "Gmail & Google Calendar",
                  icon: Mail,
                  descEs: "Integración de correos y disponibilidad de agenda para detectar compromisos y coordinar citas.",
                  descEn: "Email and calendar availability integration to detect commitments and schedule meetings.",
                  featuresEs: ["Lectura de hilos clave", "Consulta de disponibilidad", "Agendamiento asistido"],
                  featuresEn: ["Key thread analysis", "Availability lookup", "Assisted scheduling"],
                },
                {
                  id: "outlook" as ChannelId,
                  title: "Outlook & Microsoft 365",
                  icon: Calendar,
                  descEs: "Conexión con correo corporativo y calendario empresarial para unificar toda la agenda.",
                  descEn: "Corporate email and calendar integration unifying work schedules.",
                  featuresEs: ["Bandeja corporativa", "Eventos recurrentes", " Sincronización en segundo plano"],
                  featuresEn: ["Corporate inbox", "Recurring events", "Background sync"],
                },
              ] as const
            ).map((item) => {
              const Icon = item.icon;
              const connected = channels[item.id];
              const busy = syncingChannel === item.id;
              return (
                <div
                  key={item.id}
                  className="rounded-2xl p-4 border border-[oklch(0.922_0_0)] dark:border-white/10 bg-black/[0.015] dark:bg-white/[0.02] flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <Icon className="size-4 text-black dark:text-white" />
                        <p className="text-[15px] font-bold text-black dark:text-white">{item.title}</p>
                      </div>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                          connected
                            ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                            : "bg-neutral-500/15 text-neutral-600 dark:text-zinc-400"
                        }`}
                      >
                        {connected ? (isEn ? "✓ Connected" : "✓ Conectado") : isEn ? "Disconnected" : "Desconectado"}
                      </span>
                    </div>
                    <p className="text-[13px] text-neutral-600 dark:text-zinc-400 leading-relaxed">
                      {isEn ? item.descEn : item.descEs}
                    </p>
                    <ul className="space-y-1 text-[12px] text-neutral-600 dark:text-zinc-300">
                      {(isEn ? item.featuresEn : item.featuresEs).map((f) => (
                        <li key={f}>• {f}</li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleChannel(item.id)}
                    disabled={busy}
                    className={`w-full py-2 px-3.5 rounded-xl text-[12px] font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                      connected
                        ? "bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 hover:opacity-90"
                        : "bg-[rgb(1,113,227)] text-white hover:bg-blue-600"
                    }`}
                  >
                    <RefreshCw className={`size-3.5 ${busy ? "animate-spin" : ""}`} />
                    <span>
                      {busy
                        ? isEn
                          ? "Syncing..."
                          : "Sincronizando..."
                        : connected
                          ? isEn
                            ? "Manage / Pause Sync"
                            : "Gestionar / Pausar"
                          : isEn
                            ? `Connect ${item.title}`
                            : `Conectar ${item.title}`}
                    </span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: CONTACTS & WHITELIST (Mirrors app.noovatar.ai/contacts) */}
      {activeTab === "contacts" && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center p-0.5 rounded-full bg-black/[0.05] dark:bg-white/[0.07]">
              <button
                type="button"
                onClick={() => setOnlyWhitelist(false)}
                className={`px-3 py-1 rounded-full text-[12px] font-semibold cursor-pointer ${
                  !onlyWhitelist ? "bg-[rgb(1,113,227)] text-white" : "text-neutral-600 dark:text-zinc-300"
                }`}
              >
                {isEn ? `All Contacts (${contacts.length})` : `Todos (${contacts.length})`}
              </button>
              <button
                type="button"
                onClick={() => setOnlyWhitelist(true)}
                className={`px-3 py-1 rounded-full text-[12px] font-semibold cursor-pointer ${
                  onlyWhitelist ? "bg-[rgb(1,113,227)] text-white" : "text-neutral-600 dark:text-zinc-300"
                }`}
              >
                {isEn ? `Whitelist (${whitelistedContacts.length})` : `Lista Permitida (${whitelistedContacts.length})`}
              </button>
            </div>

            <p className="text-[12px] text-neutral-500 dark:text-zinc-400 flex items-center gap-1.5">
              <ShieldCheck className="size-3.5 text-emerald-500 shrink-0" />
              <span>
                {isEn
                  ? "Only whitelisted contacts feed the AI Twin memory"
                  : "Solo los contactos en Lista Permitida alimentan la memoria IA"}
              </span>
            </p>
          </div>

          <div className="divide-y divide-[oklch(0.922_0_0)] dark:divide-white/10 border-y border-[oklch(0.922_0_0)] dark:border-white/10">
            {visibleContacts.map((c) => (
              <div key={c.id} className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="size-9 rounded-full bg-zinc-800 dark:bg-zinc-700 text-white text-[12px] font-bold flex items-center justify-center shrink-0">
                    {c.initials}
                  </span>
                  <div className="min-w-0">
                    <p className="text-[14px] font-semibold text-black dark:text-white truncate">{c.name}</p>
                    <p className="text-[12px] text-neutral-500 dark:text-zinc-400 truncate">
                      {isEn ? c.roleEn : c.roleEs} · <span className="uppercase font-mono text-[11px]">{c.channel}</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
                  <div className="w-28 space-y-1 tabular-nums">
                    <div className="flex justify-between text-[11px] text-neutral-500 dark:text-zinc-400">
                      <span>{isEn ? "Knowledge" : "Memoria"}</span>
                      <span className="font-semibold text-black dark:text-white">{c.progress}%</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-black/10 dark:bg-white/10 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          c.whitelisted ? "bg-emerald-500" : "bg-neutral-400"
                        }`}
                        style={{ width: `${c.progress}%` }}
                      />
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleWhitelist(c.id)}
                    className={`px-3 py-1.5 rounded-full text-[12px] font-semibold transition-colors cursor-pointer ${
                      c.whitelisted
                        ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/25"
                        : "bg-black/[0.06] dark:bg-white/10 text-black dark:text-white hover:bg-[rgb(1,113,227)] hover:text-white"
                    }`}
                  >
                    {c.whitelisted ? (isEn ? "Whitelisted ✓" : "Autorizado ✓") : isEn ? "Add to Whitelist" : "Autorizar"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: RADIAL KNOWLEDGE GRAPH & DIGITAL TWIN ASSISTANT */}
      {activeTab === "graph" && (
        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-6 items-start">
          {/* Radial Graph Canvas Card mirroring Live knowledge 2.png */}
          <div className="space-y-3">
            <div className="relative h-[250px] rounded-2xl border border-[oklch(0.922_0_0)] dark:border-white/10 bg-white dark:bg-zinc-950 overflow-hidden p-4">
              <svg className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true">
                {contacts.map((c, idx) => {
                  const pos = radialPositions[idx];
                  const active = c.id === activeContact.id;
                  return (
                    <line
                      key={c.id}
                      x1="50%"
                      y1="50%"
                      x2={`${pos.x}%`}
                      y2={`${pos.y}%`}
                      stroke={active ? "#0171E3" : "rgba(148,163,184,0.38)"}
                      strokeWidth={active ? "2" : "1.2"}
                      strokeDasharray={c.whitelisted ? undefined : "4 4"}
                    />
                  );
                })}
              </svg>

              {/* Center Hub Node */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 px-3.5 py-2 rounded-xl bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 shadow-lg text-center">
                <p className="text-[12px] font-bold leading-tight">
                  {isEn ? "My Digital Twin" : "Mi Gemelo Digital"}
                </p>
                <p className="font-mono text-[10px] opacity-75">
                  {whitelistedContacts.length} {isEn ? "active relations" : "relaciones activas"}
                </p>
              </div>

              {/* Surrounding Entity Nodes */}
              {contacts.map((c, idx) => {
                const pos = radialPositions[idx];
                const isSelected = c.id === activeContact.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setSelectedNodeId(c.id)}
                    style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                    className={`-translate-x-1/2 -translate-y-1/2 absolute px-2.5 py-1.5 rounded-xl border text-left transition-colors cursor-pointer ${
                      isSelected
                        ? "bg-[rgb(1,113,227)] text-white border-[rgb(1,113,227)] shadow-md"
                        : "bg-white/95 dark:bg-zinc-900/95 text-black dark:text-zinc-200 border-black/15 dark:border-white/15 hover:border-[rgb(1,113,227)]"
                    }`}
                  >
                    <p className="text-[11px] font-semibold whitespace-nowrap">{c.name.replace(" (Demo)", "")}</p>
                    <p className={`font-mono text-[9px] uppercase ${isSelected ? "text-blue-100" : "text-neutral-500 dark:text-zinc-400"}`}>
                      {c.channel}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Selected Node Extracted Memories */}
            <div className="rounded-2xl p-3.5 border border-[oklch(0.922_0_0)] dark:border-white/10 space-y-1.5">
              <p className="text-[12px] font-semibold text-[rgb(1,113,227)] dark:text-[#60A5FA]">
                {isEn ? "Extracted graph context:" : "Contexto extraído en el grafo:"} {activeContact.name}
              </p>
              <ul className="space-y-1 text-[13px] text-neutral-700 dark:text-zinc-300">
                {(isEn ? activeContact.memoriesEn : activeContact.memoriesEs).map((m) => (
                  <li key={m} className="flex items-start gap-2">
                    <CheckCircle2 className="size-3.5 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{m}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: Interactive Digital Twin Chat */}
          <div className="flex flex-col rounded-2xl border border-[oklch(0.922_0_0)] dark:border-white/10 bg-black/[0.02] dark:bg-white/[0.02] overflow-hidden">
            {/* Chat Header */}
            <div className="flex items-center justify-between gap-2 px-4 py-3 border-b border-[oklch(0.922_0_0)] dark:border-white/10">
              <div className="flex items-center gap-2 text-[14px] font-bold text-black dark:text-white">
                <Bot className="size-4 text-[rgb(1,113,227)]" />
                <span>{isEn ? "Noovatar AI Chat" : "Chat con Asistente IA"}</span>
              </div>
              <button
                type="button"
                onClick={resetTwinChat}
                className="text-[11px] font-medium text-neutral-500 hover:text-black dark:text-zinc-400 dark:hover:text-white cursor-pointer"
              >
                {isEn ? "Clear chat" : "Limpiar"}
              </button>
            </div>

            {/* Scrollable Message Thread */}
            <div className="p-3.5 space-y-3 h-[215px] overflow-y-auto">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed space-y-1.5 ${
                      msg.role === "user"
                        ? "bg-[rgb(1,113,227)] text-white rounded-br-sm"
                        : "bg-white dark:bg-zinc-900 border border-[oklch(0.922_0_0)] dark:border-white/10 text-neutral-800 dark:text-zinc-200 rounded-bl-sm"
                    }`}
                  >
                    <p>{msg.text}</p>
                    {msg.source && (
                      <p className="font-mono text-[10px] text-emerald-600 dark:text-emerald-400">✓ {msg.source}</p>
                    )}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="px-3.5 py-2 rounded-2xl rounded-bl-sm bg-white dark:bg-zinc-900 border border-[oklch(0.922_0_0)] dark:border-white/10 text-[12px] text-neutral-500 dark:text-zinc-400">
                    {isEn ? "Searching graph & memory..." : "Consultando grafo y memoria..."}
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Preset Quick Prompts + Chat Input */}
            <div className="p-3 border-t border-[oklch(0.922_0_0)] dark:border-white/10 bg-white/60 dark:bg-zinc-900/60 space-y-2.5">
              <div className="flex flex-wrap gap-1.5">
                {assistantPrompts.map((p) => (
                  <button
                    key={p.q}
                    type="button"
                    onClick={() => sendTwinMessage(p.q)}
                    disabled={isTyping}
                    className="px-2.5 py-1 rounded-full border border-[oklch(0.922_0_0)] dark:border-white/15 bg-white dark:bg-zinc-900 text-[11px] font-medium text-neutral-700 dark:text-zinc-300 hover:border-[rgb(1,113,227)] hover:text-[rgb(1,113,227)] dark:hover:text-[#60A5FA] transition-colors cursor-pointer disabled:opacity-50"
                  >
                    {p.q}
                  </button>
                ))}
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  sendTwinMessage(chatInput);
                }}
                className="flex items-center gap-2"
              >
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder={isEn ? "Ask your Digital Twin (e.g. Elena, Carlos, Outlook)..." : "Escribe a tu Gemelo Digital (ej. Elena, Carlos, Outlook)..."}
                  className="flex-1 min-w-0 px-3.5 py-2 rounded-full bg-white dark:bg-zinc-950 border border-[oklch(0.922_0_0)] dark:border-white/15 text-[13px] text-black dark:text-white placeholder:text-neutral-400 focus:outline-none focus:border-[rgb(1,113,227)]"
                />
                <button
                  type="submit"
                  disabled={isTyping || !chatInput.trim()}
                  aria-label={isEn ? "Send message" : "Enviar mensaje"}
                  className="size-9 rounded-full bg-[rgb(1,113,227)] hover:bg-blue-600 text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer disabled:opacity-45"
                >
                  <Send className="size-3.5" />
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Background Async Worker Log Strip */}
      <div className="rounded-2xl bg-zinc-950 text-zinc-300 p-3.5 font-mono text-[11px] space-y-1 border border-white/10">
        {workerLogs.map((log, i) => (
          <p key={`${log}-${i}`} className={i === 0 ? "text-emerald-400" : "text-zinc-400"}>
            {">"} {log}
          </p>
        ))}
      </div>
    </div>
  );
}
