// Code-faithful Fortis GO v2 Interactive iPhone Emulator + 60fps HiDPI HTML5 Canvas Network Visualizer.
// Inspired directly by the real Flutter new_ui architecture (new_ui_theme.dart, policyTrafficLight.ts,
// renovar_poliza_screen_v2.dart, realizar_pago_screen_v2.dart) using 100% sanitized demo data.
import { withBase } from "../utils/paths";

export type FortisActionType =
  | "oauth-login"
  | "cache-hit"
  | "cache-miss"
  | "renewal-quote"
  | "autopay-toggle"
  | "payment-billcentrix"
  | "payment-yappy"
  | "payment-failed"
  | "non-renewal"
  | "token-401"
  | "fcm-push"
  | "export-pdf";

type PhoneRoute =
  | "login"
  | "home"
  | "detail"
  | "renew-options"
  | "checkout"
  | "payment-success"
  | "payment-failed"
  | "no-renew"
  | "balances"
  | "card"
  | "auth";

type TrafficLightState = "red" | "yellow" | "white" | "blue" | "green";

interface DemoPolicy {
  id: string;
  number: string;
  typeEs: string;
  typeEn: string;
  title: string;
  insurer: string;
  daysLeft: number;
  endDate: string;
  currentPremium: number;
  renewalPremium: number;
  traffic: TrafficLightState;
  autopay: boolean;
  coveragesEs: string[];
  coveragesEn: string[];
  installmentsPaid: number;
  installmentsTotal: number;
  nextDueDate: string;
}

interface CanvasNode {
  id: number;
  code: string;
  label: string;
  sub: string;
  nx: number;
  ny: number;
  color: string;
  pulse: number;
  active: number;
}

interface DataPacket {
  from: number;
  to: number;
  t: number;
  speed: number;
  color: string;
  label: string;
  onArrive?: () => void;
}

interface ActionSpec {
  islandText: string;
  islandTone: "blue" | "emerald" | "amber" | "violet" | "rose";
  statusBadge: string;
  badgeTone: "emerald" | "blue" | "amber" | "violet" | "rose";
  summary: string;
  httpSnippet: string;
  toast?: { title: string; body: string };
}

// Real business constants mirrored from realizar_pago_screen_v2.dart
const DISCOUNT_RATE = 0.05;
const TOTAL_INSTALLMENTS = 10;

function createInitialPolicies(): DemoPolicy[] {
  return [
    {
      id: "pol-auto",
      number: "88-204517",
      typeEs: "Auto Cobertura Completa",
      typeEn: "Full Coverage Auto",
      title: "Sedan Híbrido 2024",
      insurer: "Aseguradora Demo S.A.",
      daysLeft: 7,
      endDate: "12 Dic 2026",
      currentPremium: 840.0,
      renewalPremium: 890.0,
      traffic: "red",
      autopay: false,
      coveragesEs: [
        "Daños propios y colisión (Deducible $250)",
        "Responsabilidad civil hasta $100,000",
        "Asistencia vial y grúa 24/7",
      ],
      coveragesEn: [
        "Collision & comprehensive ($250 deductible)",
        "Third-party liability up to $100,000",
        "24/7 roadside & towing assistance",
      ],
      installmentsPaid: 9,
      installmentsTotal: 10,
      nextDueDate: "10 Dic 2026",
    },
    {
      id: "pol-health",
      number: "44-918203",
      typeEs: "Salud Integral Familiar",
      typeEn: "Family Health Plan",
      title: "Plan Azul · 2 Beneficiarios",
      insurer: "Salud Global Demo",
      daysLeft: 22,
      endDate: "27 Dic 2026",
      currentPremium: 1260.0,
      renewalPremium: 1320.0,
      traffic: "yellow",
      autopay: true,
      coveragesEs: [
        "Hospitalización y cirugía red nacional",
        "Consultas externas y laboratorios (80%)",
        "Reembolso digital desde app móvil",
      ],
      coveragesEn: [
        "National network hospitalization & surgery",
        "Outpatient visits & lab tests (80%)",
        "In-app digital reimbursement claims",
      ],
      installmentsPaid: 8,
      installmentsTotal: 10,
      nextDueDate: "18 Dic 2026",
    },
    {
      id: "pol-home",
      number: "31-509844",
      typeEs: "Hogar Protegido",
      typeEn: "Protected Home",
      title: "Apartamento Residencial",
      insurer: "Patrimonio Demo Corp.",
      daysLeft: 145,
      endDate: "28 Abr 2027",
      currentPremium: 460.0,
      renewalPremium: 460.0,
      traffic: "white",
      autopay: false,
      coveragesEs: [
        "Incendio, terremoto y daños por agua",
        "Contenido del hogar hasta $35,000",
        "Asistencia plomería y cerrajería",
      ],
      coveragesEn: [
        "Fire, earthquake & water damage",
        "Home contents up to $35,000",
        "Plumbing & locksmith emergency aid",
      ],
      installmentsPaid: 5,
      installmentsTotal: 10,
      nextDueDate: "05 Ene 2027",
    },
  ];
}

function getActionSpecs(lang: "es" | "en", extra?: { policyNum?: string; amount?: string; reason?: string }): Record<FortisActionType, ActionSpec> {
  const isEn = lang === "en";
  const pNum = extra?.policyNum || "88-204517";
  const amt = extra?.amount || "$845.50";
  const rsn = extra?.reason || (isEn ? "Comparing new quote" : "Evaluando nueva cotización");

  return {
    "oauth-login": {
      islandText: isEn ? "PKCE Verified ✓" : "PKCE Verificado ✓",
      islandTone: "emerald",
      statusBadge: "200 · OIDC PKCE",
      badgeTone: "emerald",
      summary: isEn
        ? "flutter_appauth completed OAuth 2.0 + PKCE (S256) against Keycloak HA behind AWS ALB; tokens saved to flutter_secure_storage."
        : "flutter_appauth completó OAuth 2.0 + PKCE (S256) contra Keycloak HA tras AWS ALB; tokens guardados en flutter_secure_storage.",
      httpSnippet:
        'POST /realms/fortis/protocol/openid-connect/token → 200 OK\nGrant: authorization_code + code_verifier (S256)\nStorage: flutter_secure_storage (Keychain / Keystore)',
    },
    "cache-hit": {
      islandText: isEn ? "Redis Cache HIT" : "Caché Redis HIT",
      islandTone: "emerald",
      statusBadge: "200 OK · HIT",
      badgeTone: "emerald",
      summary: isEn
        ? "BFF verified JWT via JWKS and returned policies with computed 5-state renewal traffic-light directly from ElastiCache Redis."
        : "El BFF validó el JWT vía JWKS y devolvió las pólizas con semáforo de renovación (5 estados) desde ElastiCache Redis.",
      httpSnippet:
        `GET /api/v1/policies?trafficLight=v2 → 200 OK\nX-Cache: HIT (ElastiCache TTL 240s)\nX-Correlation-Id: corr_9f4a21c8\n{ "policies": 3, "urgentRenewals": 1 }`,
    },
    "cache-miss": {
      islandText: isEn ? "Querying AWS RDS..." : "Consultando RDS...",
      islandTone: "blue",
      statusBadge: "200 OK · MISS",
      badgeTone: "blue",
      summary: isEn
        ? `Cache MISS: BFF fetched full coverages & installment schedule for policy ${pNum} from Multi-AZ PostgreSQL RDS and hydrated Redis TTL.`
        : `Cache MISS: el BFF consultó coberturas y cuotas de la póliza ${pNum} en PostgreSQL RDS Multi-AZ e hidrató caché Redis.`,
      httpSnippet:
        `GET /api/v1/policies/${pNum}/detail → 200 OK\nX-Cache: MISS → STORED (TTL 300s)\nSubnet: private-us-east-1a/1b (Multi-AZ)\n{ "policy": "${pNum}", "coverages": 3 }`,
    },
    "renewal-quote": {
      islandText: isEn ? "Renewal Quote OK" : "Cotización Lista",
      islandTone: "blue",
      statusBadge: "200 · RENEWAL",
      badgeTone: "blue",
      summary: isEn
        ? `BFF calculated renewal options for ${pNum}: 5% single-payment discount vs. 10 monthly installments plus AutoPay eligibility.`
        : `El BFF calculó opciones de renovación para ${pNum}: 5% de descuento pago único vs. 10 cuotas mensuales y elegibilidad AutoPay.`,
      httpSnippet:
        `GET /api/v1/policies/${pNum}/renovation-info → 200 OK\n{ "discountRate": 0.05, "maxInstallments": 10,\n  "status": "ELIGIBLE", "cashTotal": "${amt}" }`,
    },
    "autopay-toggle": {
      islandText: isEn ? "AutoPay Updated" : "AutoPay Actualizado",
      islandTone: "blue",
      statusBadge: "200 · AUTOPAY",
      badgeTone: "blue",
      summary: isEn
        ? `BFF persisted AutoPay mandate authorization for policy ${pNum} in PostgreSQL RDS with audit trail and Correlation ID.`
        : `El BFF registró la autorización de débito automático (AutoPay) para la póliza ${pNum} en RDS PostgreSQL con trazabilidad.`,
      httpSnippet:
        `POST /api/v1/payments/autopay-authorization → 200 OK\nX-Correlation-Id: corr_ap7812\n{ "policy": "${pNum}", "autopayAuthorized": true }`,
    },
    "payment-billcentrix": {
      islandText: isEn ? "Billcentrix Approved" : "Billcentrix Aprobado",
      islandTone: "emerald",
      statusBadge: "200 · PAID",
      badgeTone: "emerald",
      summary: isEn
        ? `Billcentrix card checkout authorized ${amt} for ${pNum}. BillcentrixPaymentWatcher confirmed webhook and updated policy state to Renewed.`
        : `Checkout con tarjeta Billcentrix autorizó ${amt} para ${pNum}. El watcher confirmó el webhook y pasó la póliza a Renovada.`,
      httpSnippet:
        `POST /api/v1/payments/billcentrix/charge → 200 OK\nGateway: Billcentrix · Card: **** 4242 · Amount: ${amt}\n{ "status": "APPROVED", "policyState": "RENEWED" }`,
      toast: {
        title: "Fortis GO · Billcentrix",
        body: isEn ? `Renewal payment (${amt}) approved for ${pNum}.` : `Pago de renovación (${amt}) aprobado para ${pNum}.`,
      },
    },
    "payment-yappy": {
      islandText: isEn ? "Yappy Confirmed ✓" : "Yappy Confirmado ✓",
      islandTone: "emerald",
      statusBadge: "200 · YAPPY",
      badgeTone: "emerald",
      summary: isEn
        ? `Yappy mobile payment request (${amt}) confirmed via BFF callback. Policy ${pNum} transitioned to green Renewed state.`
        : `Solicitud de pago móvil Yappy (${amt}) confirmada vía callback en el BFF. La póliza ${pNum} pasó a estado verde Renovada.`,
      httpSnippet:
        `POST /api/v1/payments/yappy/order → 200 OK\nPhone: +507 6XXX-4821 · Amount: ${amt}\n{ "yappyStatus": "COMPLETED", "policyState": "RENEWED" }`,
      toast: {
        title: "Fortis GO · Yappy",
        body: isEn ? `Yappy payment (${amt}) confirmed. Policy renewed.` : `Pago Yappy (${amt}) confirmado. Póliza renovada.`,
      },
    },
    "payment-failed": {
      islandText: isEn ? "Payment Declined" : "Pago Rechazado",
      islandTone: "rose",
      statusBadge: "402 · DECLINED",
      badgeTone: "rose",
      summary: isEn
        ? `Payment gateway declined transaction for ${pNum}. BFF returned RFC 7807 Problem Details without mutating policy state; safe retry ready.`
        : `La pasarela rechazó el cobro de ${pNum}. El BFF devolvió RFC 7807 sin alterar la póliza; reintento seguro habilitado.`,
      httpSnippet:
        `HTTP/1.1 402 Payment Required\nContent-Type: application/problem+json\n{ "title": "Gateway Declined", "code": "INSUFFICIENT_FUNDS",\n  "policy": "${pNum}", "retryable": true }`,
    },
    "non-renewal": {
      islandText: isEn ? "Reason Logged" : "Motivo Registrado",
      islandTone: "amber",
      statusBadge: "200 · IN REVIEW",
      badgeTone: "amber",
      summary: isEn
        ? `Non-renewal reason ("${rsn}") logged via BFF for retention follow-up; policy ${pNum} marked In Process (blue).`
        : `Motivo de no renovación ("${rsn}") enviado al BFF para retención; póliza ${pNum} marcada En proceso (azul).`,
      httpSnippet:
        `POST /api/v1/policies/${pNum}/non-renewal → 200 OK\n{ "reason": "${rsn}", "trafficLight": "BLUE_IN_PROCESS" }`,
    },
    "token-401": {
      islandText: isEn ? "401 · Auto-Refresh" : "401 · Refrescando",
      islandTone: "amber",
      statusBadge: "401 · RFC 7807",
      badgeTone: "amber",
      summary: isEn
        ? "Expired JWT rejected cryptographically at BFF JWKS middleware (0 DB calls). Returned RFC 7807; Flutter refreshed PKCE silently."
        : "JWT expirado rechazado criptográficamente en el middleware JWKS del BFF (0 llamadas a BD). Respondió RFC 7807 y Flutter refrescó PKCE.",
      httpSnippet:
        'HTTP/1.1 401 Unauthorized\nContent-Type: application/problem+json\n{ "status": 401, "title": "Token Expired", "correlationId": "corr_71d2a" }',
    },
    "fcm-push": {
      islandText: isEn ? "FCM Push Delivered" : "Push FCM Recibido",
      islandTone: "violet",
      statusBadge: "FCM · PUSH",
      badgeTone: "violet",
      summary: isEn
        ? "BFF cron scheduler dispatched a renewal reminder via firebase-admin using registered device tokens stored in PostgreSQL."
        : "El scheduler del BFF despachó un recordatorio de renovación vía firebase-admin usando device tokens guardados en PostgreSQL.",
      httpSnippet:
        'POST fcm.googleapis.com/v1/messages:send → 200 OK\nProvider: firebase-admin (BFF TS)\n{ "topic": "policy-renewal-7d", "priority": "high" }',
      toast: {
        title: "Fortis GO · Firebase FCM",
        body: isEn ? "Auto policy 88-204517 expires in 7 days. Tap to renew with 5% off." : "Tu póliza Auto 88-204517 vence en 7 días. Renueva con 5% de descuento.",
      },
    },
    "export-pdf": {
      islandText: isEn ? "PDF Card Ready" : "Carnet PDF Listo",
      islandTone: "emerald",
      statusBadge: "200 · PDF",
      badgeTone: "emerald",
      summary: isEn
        ? "Flutter requested the verifiable QR/PDF digital card through the TypeScript BFF with Rate Limiting and Correlation ID tracing."
        : "Flutter solicitó el carnet digital QR/PDF verificable a través del BFF TypeScript con Rate Limiting y Correlation ID.",
      httpSnippet:
        'GET /api/v1/cards/digital.pdf → 200 OK\nContent-Type: application/pdf\nRateLimit-Remaining: 58/60 · Sentry-Trace: OK',
      toast: {
        title: "Fortis GO",
        body: isEn ? "Digital QR/PDF pass generated successfully." : "Carnet digital QR/PDF generado correctamente.",
      },
    },
  };
}

function money(n: number): string {
  return `$${n.toFixed(2)}`;
}

function getTrafficMeta(state: TrafficLightState, isEn: boolean): { label: string; dot: string; text: string; bg: string } {
  switch (state) {
    case "red":
      return {
        label: isEn ? "Renew soon" : "Renovar",
        dot: "bg-[#E03030]",
        text: "text-[#FCA5A5]",
        bg: "bg-[#E03030]/20 border-[#E03030]/45",
      };
    case "yellow":
      return {
        label: isEn ? "Expiring" : "Por vencer",
        dot: "bg-[#F5C800]",
        text: "text-[#FDE047]",
        bg: "bg-[#F5C800]/15 border-[#F5C800]/40",
      };
    case "blue":
      return {
        label: isEn ? "In process" : "En proceso",
        dot: "bg-[#04A1FC]",
        text: "text-[#7DD3FC]",
        bg: "bg-[#04A1FC]/20 border-[#04A1FC]/45",
      };
    case "green":
      return {
        label: isEn ? "Renewed" : "Renovada",
        dot: "bg-[#00C864]",
        text: "text-[#6EE7B7]",
        bg: "bg-[#00C864]/20 border-[#00C864]/45",
      };
    default:
      return {
        label: isEn ? "Active" : "Vigente",
        dot: "bg-white",
        text: "text-slate-200",
        bg: "bg-white/10 border-white/20",
      };
  }
}

export function initFortisExperience(card: HTMLElement, getLang: () => "es" | "en"): void {
  if (card.dataset.fortisCanvasBound === "true") return;
  card.dataset.fortisCanvasBound = "true";

  const canvas = card.querySelector<HTMLCanvasElement>("[data-fortis-canvas]");
  const viewport = card.querySelector<HTMLElement>("[data-fortis-phone-viewport]");
  const navBar = card.querySelector<HTMLElement>("[data-fortis-phone-nav]");
  const islandPill = card.querySelector<HTMLElement>("[data-island-pill]");
  const islandText = card.querySelector<HTMLElement>("[data-island-text]");
  const islandDot = card.querySelector<HTMLElement>("[data-island-dot]");
  const iosToast = card.querySelector<HTMLElement>("[data-ios-toast]");
  const iosToastTitle = card.querySelector<HTMLElement>("[data-ios-toast-title]");
  const iosToastBody = card.querySelector<HTMLElement>("[data-ios-toast-body]");
  const logSummary = card.querySelector<HTMLElement>("[data-fortis-summary]");
  const logBadge = card.querySelector<HTMLElement>("[data-fortis-badge]");
  const logHttp = card.querySelector<HTMLElement>("[data-fortis-http]");
  const logFeed = card.querySelector<HTMLElement>("[data-fortis-feed]");
  const iosClock = card.querySelector<HTMLElement>("[data-ios-clock]");

  // Live iPhone clock
  if (iosClock) {
    const now = new Date();
    iosClock.textContent = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false });
  }

  // Interactive Flutter App State
  const policies = createInitialPolicies();
  let isLoggedIn = false;
  let route: PhoneRoute = "login";
  let selectedPolicyId = policies[0].id;
  let renewalOption: 0 | 1 = 0; // 0 = Contado (5% off), 1 = 10 Cuotas
  let paymentMethod: "billcentrix" | "yappy" = "billcentrix";
  let yappyPhone = "6412-8890";
  let lastReceipt = { ref: "FG-2026-9841", amount: "$845.50", method: "Billcentrix" };

  function getPolicy(): DemoPolicy {
    return policies.find((p) => p.id === selectedPolicyId) || policies[0];
  }

  // Dynamic Island feedback
  let islandTimer: number | null = null;
  function showDynamicIsland(text: string, tone: ActionSpec["islandTone"]) {
    if (!islandPill || !islandText || !islandDot) return;
    islandText.textContent = text;
    const dotColors: Record<ActionSpec["islandTone"], string> = {
      blue: "bg-[#04A1FC]",
      emerald: "bg-[#00C864]",
      amber: "bg-[#F5C800]",
      violet: "bg-violet-400",
      rose: "bg-[#E03030]",
    };
    islandDot.className = `size-1.5 rounded-full shrink-0 ${dotColors[tone]}`;
    islandPill.classList.add("is-expanded");
    if (islandTimer) window.clearTimeout(islandTimer);
    islandTimer = window.setTimeout(() => {
      islandPill.classList.remove("is-expanded");
    }, 2800);
  }

  // iOS Push Banner
  let toastTimer: number | null = null;
  function showIosToast(title: string, body: string) {
    if (!iosToast || !iosToastTitle || !iosToastBody) return;
    iosToastTitle.textContent = title;
    iosToastBody.textContent = body;
    iosToast.classList.remove("-translate-y-24", "opacity-0", "pointer-events-none");
    iosToast.classList.add("translate-y-0", "opacity-100");
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      iosToast.classList.add("-translate-y-24", "opacity-0", "pointer-events-none");
      iosToast.classList.remove("translate-y-0", "opacity-100");
    }, 3400);
  }

  // Streaming DevTools Log
  function pushLogEntry(spec: ActionSpec) {
    if (logSummary) logSummary.textContent = spec.summary;
    if (logHttp) logHttp.textContent = spec.httpSnippet;
    if (logBadge) {
      logBadge.textContent = spec.statusBadge;
      const clsMap: Record<ActionSpec["badgeTone"], string> = {
        emerald: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
        blue: "bg-sky-500/15 text-sky-300 border-sky-500/30",
        amber: "bg-amber-500/15 text-amber-300 border-amber-500/30",
        violet: "bg-violet-500/15 text-violet-300 border-violet-500/30",
        rose: "bg-rose-500/15 text-rose-300 border-rose-500/30",
      };
      logBadge.className = `px-2.5 py-0.5 rounded-full border font-mono text-[10px] font-bold ${clsMap[spec.badgeTone]}`;
    }

    if (logFeed) {
      const nowStr = new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      });
      const row = document.createElement("div");
      row.className =
        "flex items-center justify-between gap-2 px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/[0.07] font-mono text-[10px] text-slate-300";
      const colorText =
        spec.badgeTone === "emerald"
          ? "text-emerald-400"
          : spec.badgeTone === "blue"
            ? "text-sky-400"
            : spec.badgeTone === "amber"
              ? "text-amber-400"
              : spec.badgeTone === "rose"
                ? "text-rose-400"
                : "text-violet-400";
      row.innerHTML = `<span class="truncate"><strong class="${colorText}">${spec.statusBadge}</strong> · ${spec.islandText}</span><span class="text-slate-500 shrink-0">${nowStr}</span>`;
      logFeed.prepend(row);
      while (logFeed.children.length > 3) {
        logFeed.lastElementChild?.remove();
      }
    }
  }

  // =========================================================================
  // 60FPS HTML5 CANVAS LIVE ARCHITECTURE VISUALIZER
  // =========================================================================
  const nodes: CanvasNode[] = [
    { id: 0, code: "APP", label: "Flutter App", sub: "new_ui · PKCE", nx: 0.15, ny: 0.5, color: "#04A1FC", pulse: 0, active: 0 },
    { id: 1, code: "IAM", label: "ALB + Keycloak", sub: "OIDC / JWKS", nx: 0.37, ny: 0.24, color: "#38BDF8", pulse: 0, active: 0 },
    { id: 2, code: "BFF", label: "Node TS BFF", sub: "Express + Redis", nx: 0.6, ny: 0.5, color: "#A78BFA", pulse: 0, active: 0 },
    { id: 3, code: "AWS", label: "RDS + Gateways", sub: "Billcentrix · Yappy", nx: 0.84, ny: 0.28, color: "#FBBF24", pulse: 0, active: 0 },
    { id: 4, code: "FCM", label: "Firebase FCM", sub: "Push Scheduler", nx: 0.6, ny: 0.77, color: "#34D399", pulse: 0, active: 0 },
  ];

  const edges: Array<[number, number]> = [
    [0, 1],
    [1, 2],
    [0, 2],
    [2, 3],
    [2, 4],
    [4, 0],
  ];

  const packets: DataPacket[] = [];
  let hoveredNodeId = -1;

  function spawnPacket(from: number, to: number, color: string, label: string, speed = 0.022, onArrive?: () => void) {
    nodes[from].pulse = 1;
    nodes[from].active = 1;
    packets.push({ from, to, t: 0, speed, color, label, onArrive });
  }

  function triggerAction(action: FortisActionType, extra?: { policyNum?: string; amount?: string; reason?: string }) {
    const spec = getActionSpecs(getLang(), extra)[action];
    showDynamicIsland(spec.islandText, spec.islandTone);
    pushLogEntry(spec);
    if (spec.toast) {
      showIosToast(spec.toast.title, spec.toast.body);
    }

    if (action === "cache-hit") {
      spawnPacket(0, 1, "#38BDF8", "JWT", 0.028, () => {
        spawnPacket(1, 2, "#A78BFA", "JWKS ✓", 0.03, () => {
          spawnPacket(2, 0, "#00C864", "REDIS HIT", 0.028);
        });
      });
    } else if (action === "cache-miss" || action === "renewal-quote" || action === "autopay-toggle") {
      spawnPacket(0, 2, "#04A1FC", "GET", 0.026, () => {
        spawnPacket(2, 3, "#FBBF24", "RDS", 0.026, () => {
          spawnPacket(3, 2, "#38BDF8", "DATA", 0.026, () => {
            spawnPacket(2, 0, "#04A1FC", "200 OK", 0.028);
          });
        });
      });
    } else if (action === "payment-billcentrix" || action === "payment-yappy") {
      const gwLabel = action === "payment-yappy" ? "YAPPY" : "CARD";
      spawnPacket(0, 2, "#04A1FC", gwLabel, 0.024, () => {
        spawnPacket(2, 3, "#00C864", "CHARGE", 0.024, () => {
          spawnPacket(3, 2, "#00C864", "WEBHOOK", 0.026, () => {
            spawnPacket(2, 0, "#00C864", "RENEWED", 0.028);
          });
        });
      });
    } else if (action === "payment-failed") {
      spawnPacket(0, 2, "#F59E0B", "PAY", 0.026, () => {
        spawnPacket(2, 3, "#E03030", "DECLINE", 0.026, () => {
          spawnPacket(3, 2, "#E03030", "402", 0.026, () => {
            spawnPacket(2, 0, "#E03030", "RFC 7807", 0.028);
          });
        });
      });
    } else if (action === "non-renewal") {
      spawnPacket(0, 2, "#F5C800", "REASON", 0.026, () => {
        spawnPacket(2, 3, "#04A1FC", "LOG", 0.026, () => {
          spawnPacket(2, 0, "#04A1FC", "IN PROCESS", 0.028);
        });
      });
    } else if (action === "oauth-login") {
      spawnPacket(0, 1, "#04A1FC", "PKCE", 0.024, () => {
        spawnPacket(1, 0, "#00C864", "OIDC OK", 0.024);
      });
    } else if (action === "token-401") {
      spawnPacket(0, 1, "#F59E0B", "EXP JWT", 0.026, () => {
        spawnPacket(1, 2, "#F59E0B", "JWKS ✕", 0.028, () => {
          spawnPacket(2, 0, "#F59E0B", "401 RFC", 0.026);
        });
      });
    } else if (action === "fcm-push") {
      spawnPacket(2, 4, "#A78BFA", "ADMIN", 0.024, () => {
        spawnPacket(4, 0, "#00C864", "FCM PUSH", 0.022);
      });
    } else if (action === "export-pdf") {
      spawnPacket(0, 2, "#04A1FC", "PDF REQ", 0.026, () => {
        spawnPacket(2, 3, "#FBBF24", "QR SIGN", 0.026, () => {
          spawnPacket(3, 2, "#34D399", "STREAM", 0.028, () => {
            spawnPacket(2, 0, "#00C864", "PDF OK", 0.028);
          });
        });
      });
    }
  }

  // =========================================================================
  // FLUTTER NEW_UI MULTI-SCREEN RENDERER INSIDE IPHONE CHASSIS
  // =========================================================================
  function bindHoloCard() {
    const holoPass = viewport?.querySelector<HTMLElement>("[data-holo-pass]");
    if (!holoPass || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    holoPass.addEventListener("pointermove", (e) => {
      const rect = holoPass.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const rx = (0.5 - py) * 14;
      const ry = (px - 0.5) * 14;
      holoPass.style.transform = `perspective(600px) rotateX(${rx.toFixed(1)}deg) rotateY(${ry.toFixed(1)}deg) scale(1.02)`;
      holoPass.style.setProperty("--hx", `${(px * 100).toFixed(1)}%`);
      holoPass.style.setProperty("--hy", `${(py * 100).toFixed(1)}%`);
    });
    holoPass.addEventListener("pointerleave", () => {
      holoPass.style.transform = "";
    });
  }

  function updateBottomNav() {
    if (!navBar) return;
    navBar.classList.toggle("hidden", !isLoggedIn);
    const activeTab =
      route === "balances"
        ? "balances"
        : route === "card"
          ? "card"
          : route === "auth"
            ? "auth"
            : "home";
    navBar.querySelectorAll<HTMLButtonElement>("[data-fnav]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.fnav === activeTab));
    });
  }

  function renderPhone() {
    if (!viewport) return;
    const isEn = getLang() === "en";
    const pol = getPolicy();
    updateBottomNav();

    // 1. LOGIN SCREEN (OAuth 2.0 + PKCE)
    if (!isLoggedIn || route === "login") {
      viewport.innerHTML = `
        <div class="h-full flex flex-col justify-between p-4 bg-gradient-to-b from-[#001F44] via-[#00326F] to-[#00142D] text-white">
          <div class="pt-4 space-y-2 text-center">
            <img src="${withBase("/projects/brands/fortis-logo.png")}" alt="Fortis GO" class="mx-auto h-7 w-auto object-contain" />
            <p class="text-[11px] text-sky-200/80 leading-relaxed">
              ${isEn ? "Sign in to view your policies, upcoming renewals, and payment options." : "Inicia sesión para consultar tus pólizas, próximas renovaciones y métodos de pago."}
            </p>
          </div>

          <div class="space-y-2.5">
            <div class="rounded-xl bg-white/[0.08] border border-white/15 px-3 py-2 space-y-0.5">
              <p class="text-[9px] text-sky-200/70">${isEn ? "Demo insured account" : "Cuenta asegurada demo"}</p>
              <p class="font-mono text-[11px] text-white">demo.asegurado@fortis.test</p>
            </div>
            <div class="rounded-xl bg-white/[0.08] border border-white/15 px-3 py-2 flex items-center justify-between">
              <span class="font-mono text-[11px] text-white/85">••••••••••••</span>
              <span class="text-[9px] text-emerald-300 font-medium">${isEn ? "Demo ready" : "Listo"}</span>
            </div>
            <button type="button" data-fg-login class="w-full py-2.5 rounded-xl bg-[#04A1FC] hover:bg-[#38BDF8] text-[#001F44] font-bold text-[12px] active:scale-95 transition-[transform,background-color] duration-200 cursor-pointer">
              ${isEn ? "Sign in" : "Iniciar sesión"}
            </button>
          </div>

          <p class="text-[9px] text-center text-sky-200/50">
            ${isEn ? "Interactive demo · Fictional data" : "Demo interactiva · Datos ficticios"}
          </p>
        </div>
      `;
      viewport.querySelector("[data-fg-login]")?.addEventListener("click", () => {
        isLoggedIn = true;
        route = "home";
        triggerAction("oauth-login");
        window.setTimeout(() => triggerAction("cache-hit"), 550);
        renderPhone();
      });
      return;
    }

    // 2. HOME SCREEN (Policies + Real 5-State Renewal Traffic Light)
    if (route === "home") {
      const urgentCount = policies.filter((p) => p.traffic === "red" || p.traffic === "yellow").length;
      viewport.innerHTML = `
        <div class="h-full flex flex-col bg-gradient-to-b from-[#001F44] via-[#002B5C] to-[#041021] text-white overflow-y-auto no-scrollbar">
          <div class="px-3.5 pt-2.5 pb-3 space-y-1">
            <div class="flex items-center justify-between">
              <p class="text-[13px] font-bold">${isEn ? "Hello, Carlos (Demo)" : "Hola, Carlos (Demo)"}</p>
              <button type="button" data-fg-fcm class="text-[10px] font-medium text-sky-300 hover:text-white cursor-pointer">
                ${isEn ? "Test Push" : "Probar Push"}
              </button>
            </div>
            <p class="text-[10px] text-sky-200/75 tabular-nums">
              ${policies.length} ${isEn ? "active policies" : "pólizas activas"} · ${urgentCount} ${isEn ? "upcoming renewals" : "por renovar"}
            </p>
          </div>

          <div class="px-3 pb-3 space-y-2">
            ${policies
              .map((p) => {
                const tm = getTrafficMeta(p.traffic, isEn);
                return `
                  <button type="button" data-fg-open-policy="${p.id}" class="w-full text-left rounded-2xl bg-white/[0.09] hover:bg-white/[0.14] border border-white/15 p-3 space-y-2 transition-colors duration-200 cursor-pointer">
                    <div class="flex items-start justify-between gap-2">
                      <div class="min-w-0">
                        <p class="text-[11px] font-bold text-white truncate">${isEn ? p.typeEn : p.typeEs}</p>
                        <p class="text-[10px] text-sky-200/80 truncate">${p.title}</p>
                      </div>
                      <span class="shrink-0 inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[9px] font-semibold ${tm.bg} ${tm.text}">
                        <span class="size-1.5 rounded-full ${tm.dot}"></span>
                        ${tm.label}
                      </span>
                    </div>
                    <div class="flex items-center justify-between text-[10px] text-slate-300 tabular-nums pt-1 border-t border-white/10">
                      <span class="font-mono text-sky-200/80">#${p.number}</span>
                      <span>${p.traffic === "green" ? (isEn ? "Valid 12m" : "Vigente 12m") : `${isEn ? "Exp:" : "Vence:"} ${p.daysLeft}d`}</span>
                    </div>
                  </button>
                `;
              })
              .join("")}
          </div>
        </div>
      `;

      viewport.querySelector("[data-fg-fcm]")?.addEventListener("click", () => triggerAction("fcm-push"));
      viewport.querySelectorAll<HTMLButtonElement>("[data-fg-open-policy]").forEach((btn) => {
        btn.addEventListener("click", () => {
          selectedPolicyId = btn.dataset.fgOpenPolicy || policies[0].id;
          route = "detail";
          triggerAction("cache-miss", { policyNum: getPolicy().number });
          renderPhone();
        });
      });
      return;
    }

    // 3. POLICY DETAIL + COVERAGES + RENEWAL CTA
    if (route === "detail") {
      const tm = getTrafficMeta(pol.traffic, isEn);
      const covs = isEn ? pol.coveragesEn : pol.coveragesEs;
      viewport.innerHTML = `
        <div class="h-full flex flex-col bg-gradient-to-b from-[#001F44] via-[#002B5C] to-[#041021] text-white overflow-y-auto no-scrollbar p-3.5 space-y-3">
          <div class="flex items-center justify-between">
            <button type="button" data-fg-back="home" class="text-[11px] font-semibold text-sky-300 hover:text-white cursor-pointer">
              ← ${isEn ? "Policies" : "Pólizas"}
            </button>
            <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[9px] font-semibold ${tm.bg} ${tm.text}">
              <span class="size-1.5 rounded-full ${tm.dot}"></span>${tm.label}
            </span>
          </div>

          <div class="rounded-2xl bg-white/[0.09] border border-white/15 p-3 space-y-2">
            <div>
              <p class="text-[12px] font-bold text-white">${isEn ? pol.typeEn : pol.typeEs}</p>
              <p class="text-[10px] text-sky-200/80">${pol.title} · ${pol.insurer}</p>
            </div>
            <div class="grid grid-cols-2 gap-2 pt-2 border-t border-white/10 text-[10px] tabular-nums">
              <div>
                <p class="text-slate-400">${isEn ? "Policy #" : "Póliza #"}</p>
                <p class="font-mono font-semibold text-white">${pol.number}</p>
              </div>
              <div>
                <p class="text-slate-400">${isEn ? "Expires" : "Vencimiento"}</p>
                <p class="font-semibold text-white">${pol.endDate}</p>
              </div>
              <div>
                <p class="text-slate-400">${isEn ? "Current premium" : "Prima actual"}</p>
                <p class="font-semibold text-white">${money(pol.currentPremium)}</p>
              </div>
              <div>
                <p class="text-slate-400">${isEn ? "Renewal quote" : "Prima renovación"}</p>
                <p class="font-semibold text-[#7DD3FC]">${money(pol.renewalPremium)}</p>
              </div>
            </div>
          </div>

          <div class="space-y-1.5">
            <p class="text-[10px] font-semibold text-sky-200/80">${isEn ? "Main coverages" : "Coberturas principales"}</p>
            <ul class="space-y-1 text-[10px] text-slate-200">
              ${covs.map((item) => `<li class="flex items-start gap-1.5"><span class="text-[#04A1FC]">•</span><span>${item}</span></li>`).join("")}
            </ul>
          </div>

          <div class="space-y-1.5 pt-1">
            ${
              pol.traffic !== "green"
                ? `<button type="button" data-fg-renew class="w-full py-2.5 rounded-xl bg-[#04A1FC] hover:bg-[#38BDF8] text-[#001F44] font-bold text-[11px] active:scale-95 transition-[transform,background-color] duration-200 cursor-pointer">
                    ${isEn ? "Renew Policy (5% Cash Discount)" : "Renovar Póliza (5% dto. contado)"}
                  </button>`
                : `<div class="rounded-xl bg-[#00C864]/15 border border-[#00C864]/35 px-3 py-2 text-center text-[10px] font-semibold text-emerald-300">
                    ${isEn ? "Policy renewed for next term ✓" : "Póliza renovada para el próximo período ✓"}
                  </div>`
            }
            <div class="grid grid-cols-2 gap-1.5">
              <button type="button" data-fg-go="balances" class="py-2 rounded-xl bg-white/10 hover:bg-white/15 text-[10px] font-semibold text-white cursor-pointer">
                ${isEn ? "Installments" : "Ver cuotas"}
              </button>
              <button type="button" data-fg-go="card" class="py-2 rounded-xl bg-white/10 hover:bg-white/15 text-[10px] font-semibold text-white cursor-pointer">
                ${isEn ? "Digital Card" : "Carnet digital"}
              </button>
            </div>
          </div>
        </div>
      `;

      viewport.querySelector("[data-fg-back]")?.addEventListener("click", () => {
        route = "home";
        renderPhone();
      });
      viewport.querySelector("[data-fg-renew]")?.addEventListener("click", () => {
        route = "renew-options";
        const discounted = money(pol.renewalPremium * (1 - DISCOUNT_RATE));
        triggerAction("renewal-quote", { policyNum: pol.number, amount: discounted });
        renderPhone();
      });
      viewport.querySelectorAll<HTMLButtonElement>("[data-fg-go]").forEach((btn) => {
        btn.addEventListener("click", () => {
          route = (btn.dataset.fgGo as PhoneRoute) || "home";
          renderPhone();
        });
      });
      return;
    }

    // 4. RENEWAL OPTIONS (5% Discount Single Pay vs 10 Installments + AutoPay)
    if (route === "renew-options") {
      const cashPrice = pol.renewalPremium * (1 - DISCOUNT_RATE);
      const cuotaPrice = pol.renewalPremium / TOTAL_INSTALLMENTS;
      viewport.innerHTML = `
        <div class="h-full flex flex-col justify-between bg-gradient-to-b from-[#001F44] via-[#002B5C] to-[#041021] text-white overflow-y-auto no-scrollbar p-3.5 space-y-2.5">
          <div class="space-y-2.5">
            <div class="flex items-center justify-between">
              <button type="button" data-fg-back="detail" class="text-[11px] font-semibold text-sky-300 hover:text-white cursor-pointer">
                ← ${isEn ? "Detail" : "Detalle"}
              </button>
              <span class="font-mono text-[10px] text-sky-200/80">#${pol.number}</span>
            </div>

            <div>
              <p class="text-[13px] font-bold">${isEn ? "Choose Renewal Plan" : "Opciones de Renovación"}</p>
              <p class="text-[10px] text-sky-200/75">${isEn ? "Expires in" : "Vence en"} ${pol.daysLeft} ${isEn ? "days" : "días"} · ${pol.endDate}</p>
            </div>

            <button type="button" data-fg-opt="0" class="w-full text-left rounded-xl p-2.5 border transition-colors duration-200 cursor-pointer ${
              renewalOption === 0 ? "bg-[#04A1FC]/20 border-[#04A1FC]" : "bg-white/[0.06] border-white/15"
            }">
              <div class="flex items-center justify-between text-[11px] font-bold tabular-nums">
                <span>${isEn ? "Single Payment (-5%)" : "Pago único (-5% dto.)"}</span>
                <span class="text-[#6EE7B7]">${money(cashPrice)}</span>
              </div>
              <p class="text-[10px] text-slate-300 mt-0.5 tabular-nums">
                ${isEn ? "Saves" : "Ahorras"} ${money(pol.renewalPremium - cashPrice)} ${isEn ? "vs list price" : "sobre prima base"}
              </p>
            </button>

            <button type="button" data-fg-opt="1" class="w-full text-left rounded-xl p-2.5 border transition-colors duration-200 cursor-pointer ${
              renewalOption === 1 ? "bg-[#04A1FC]/20 border-[#04A1FC]" : "bg-white/[0.06] border-white/15"
            }">
              <div class="flex items-center justify-between text-[11px] font-bold tabular-nums">
                <span>${isEn ? "10 Monthly Installments" : "10 cuotas mensuales"}</span>
                <span class="text-white">${money(cuotaPrice)}/m</span>
              </div>
              <p class="text-[10px] text-slate-300 mt-0.5 tabular-nums">
                ${isEn ? "Total term:" : "Total anual:"} ${money(pol.renewalPremium)}
              </p>
            </button>

            <button type="button" data-fg-autopay class="w-full flex items-center justify-between rounded-xl bg-white/[0.07] border border-white/15 px-3 py-2 cursor-pointer">
              <div class="text-left">
                <p class="text-[10px] font-semibold text-white">${isEn ? "AutoPay Authorization" : "Pago Automático (AutoPay)"}</p>
                <p class="text-[9px] text-slate-300">${pol.autopay ? (isEn ? "Authorized ✓" : "Autorizado ✓") : isEn ? "Optional recurring charge" : "Cargo recurrente opcional"}</p>
              </div>
              <span class="w-8 h-4 rounded-full p-0.5 flex items-center transition-colors ${pol.autopay ? "bg-[#00C864] justify-end" : "bg-white/25 justify-start"}">
                <span class="size-3 rounded-full bg-white"></span>
              </span>
            </button>
          </div>

          <div class="space-y-1.5 pt-1">
            <button type="button" data-fg-checkout class="w-full py-2.5 rounded-xl bg-[#04A1FC] hover:bg-[#38BDF8] text-[#001F44] font-bold text-[11px] cursor-pointer">
              ${isEn ? "Continue to Payment →" : "Continuar al Pago →"}
            </button>
            <button type="button" data-fg-norenew class="w-full py-1.5 text-[10px] text-slate-300 hover:text-white cursor-pointer">
              ${isEn ? "I don't want to renew" : "No deseo renovar esta póliza"}
            </button>
          </div>
        </div>
      `;

      viewport.querySelector("[data-fg-back]")?.addEventListener("click", () => {
        route = "detail";
        renderPhone();
      });
      viewport.querySelectorAll<HTMLButtonElement>("[data-fg-opt]").forEach((btn) => {
        btn.addEventListener("click", () => {
          renewalOption = btn.dataset.fgOpt === "1" ? 1 : 0;
          renderPhone();
        });
      });
      viewport.querySelector("[data-fg-autopay]")?.addEventListener("click", () => {
        pol.autopay = !pol.autopay;
        triggerAction("autopay-toggle", { policyNum: pol.number });
        renderPhone();
      });
      viewport.querySelector("[data-fg-checkout]")?.addEventListener("click", () => {
        route = "checkout";
        renderPhone();
      });
      viewport.querySelector("[data-fg-norenew]")?.addEventListener("click", () => {
        route = "no-renew";
        renderPhone();
      });
      return;
    }

    // 5. CHECKOUT SCREEN (Billcentrix Card & Yappy Mobile Payment + Test Failed State)
    if (route === "checkout") {
      const amountNow = renewalOption === 0 ? pol.renewalPremium * (1 - DISCOUNT_RATE) : pol.renewalPremium / TOTAL_INSTALLMENTS;
      const amountStr = money(amountNow);
      viewport.innerHTML = `
        <div class="h-full flex flex-col justify-between bg-gradient-to-b from-[#001F44] via-[#002B5C] to-[#041021] text-white overflow-y-auto no-scrollbar p-3.5 space-y-2.5">
          <div class="space-y-2.5">
            <div class="flex items-center justify-between">
              <button type="button" data-fg-back="renew-options" class="text-[11px] font-semibold text-sky-300 hover:text-white cursor-pointer">
                ← ${isEn ? "Options" : "Opciones"}
              </button>
              <span class="font-mono text-[10px] text-[#6EE7B7] tabular-nums">${amountStr}</span>
            </div>

            <p class="text-[13px] font-bold">${isEn ? "Payment Method" : "Método de Pago"}</p>

            <div class="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-white/[0.06] border border-white/15">
              <button type="button" data-fg-pm="billcentrix" class="py-1.5 rounded-lg text-[10px] font-bold transition-colors cursor-pointer ${
                paymentMethod === "billcentrix" ? "bg-[#04A1FC] text-[#001F44]" : "text-slate-300"
              }">Billcentrix</button>
              <button type="button" data-fg-pm="yappy" class="py-1.5 rounded-lg text-[10px] font-bold transition-colors cursor-pointer ${
                paymentMethod === "yappy" ? "bg-[#04A1FC] text-[#001F44]" : "text-slate-300"
              }">Yappy</button>
            </div>

            ${
              paymentMethod === "billcentrix"
                ? `
                  <div class="rounded-xl bg-white/[0.08] border border-white/15 p-3 space-y-2 text-[10px]">
                    <div class="flex items-center justify-between">
                      <span class="text-sky-200/80">Visa / Mastercard</span>
                      <span class="font-mono text-emerald-300">TLS 1.3</span>
                    </div>
                    <p class="font-mono text-[12px] tracking-wider text-white">4532 •••• •••• 4242</p>
                    <div class="flex justify-between font-mono text-[9px] text-slate-300">
                      <span>EXP 08/29</span>
                      <span>CVV •••</span>
                    </div>
                  </div>
                `
                : `
                  <div class="rounded-xl bg-[#04A1FC]/15 border border-[#04A1FC]/40 p-3 space-y-1.5 text-[10px]">
                    <p class="font-semibold text-[#7DD3FC]">Yappy · ${isEn ? "Mobile Number" : "Celular vinculado"}</p>
                    <input type="text" data-fg-yappy-input value="${yappyPhone}" class="w-full rounded-lg bg-[#00142D] border border-white/20 px-2.5 py-1.5 font-mono text-[11px] text-white focus:outline-none focus:border-[#04A1FC]" />
                    <p class="text-[9px] text-sky-200/75">${isEn ? "Sends an instant confirmation prompt to Yappy." : "Envía solicitud instantánea de cobro a Yappy."}</p>
                  </div>
                `
            }
          </div>

          <div class="space-y-1.5 pt-1">
            <button type="button" data-fg-pay-ok class="w-full py-2.5 rounded-xl bg-[#00C864] hover:bg-emerald-400 text-[#001F44] font-bold text-[11px] active:scale-95 transition-[transform,background-color] duration-200 cursor-pointer tabular-nums">
              ${isEn ? `Pay ${amountStr} Now` : `Pagar ${amountStr} Ahora`}
            </button>
            <button type="button" data-fg-pay-fail class="w-full py-1.5 rounded-xl bg-[#E03030]/15 hover:bg-[#E03030]/25 text-[#FCA5A5] text-[10px] font-semibold cursor-pointer">
              ${isEn ? "Simulate Declined Card (402)" : "Simular Pago Fallido (402)"}
            </button>
          </div>
        </div>
      `;

      viewport.querySelector("[data-fg-back]")?.addEventListener("click", () => {
        route = "renew-options";
        renderPhone();
      });
      viewport.querySelectorAll<HTMLButtonElement>("[data-fg-pm]").forEach((btn) => {
        btn.addEventListener("click", () => {
          paymentMethod = btn.dataset.fgPm === "yappy" ? "yappy" : "billcentrix";
          renderPhone();
        });
      });
      viewport.querySelector<HTMLInputElement>("[data-fg-yappy-input]")?.addEventListener("input", (e) => {
        yappyPhone = (e.target as HTMLInputElement).value;
      });
      viewport.querySelector("[data-fg-pay-ok]")?.addEventListener("click", () => {
        pol.traffic = "green";
        pol.daysLeft = 365;
        pol.endDate = "12 Dic 2027";
        lastReceipt = {
          ref: `FG-${Math.floor(100000 + Math.random() * 899999)}`,
          amount: amountStr,
          method: paymentMethod === "yappy" ? "Yappy" : "Billcentrix",
        };
        route = "payment-success";
        triggerAction(paymentMethod === "yappy" ? "payment-yappy" : "payment-billcentrix", {
          policyNum: pol.number,
          amount: amountStr,
        });
        renderPhone();
      });
      viewport.querySelector("[data-fg-pay-fail]")?.addEventListener("click", () => {
        route = "payment-failed";
        triggerAction("payment-failed", { policyNum: pol.number, amount: amountStr });
        renderPhone();
      });
      return;
    }

    // 6. PAYMENT SUCCESS RECEIPT
    if (route === "payment-success") {
      viewport.innerHTML = `
        <div class="h-full flex flex-col justify-between bg-gradient-to-b from-[#001F44] via-[#023142] to-[#041021] text-white p-4 text-center">
          <div class="pt-4 space-y-2">
            <div class="mx-auto size-11 rounded-full bg-[#00C864]/20 border border-[#00C864] text-[#00C864] flex items-center justify-center text-lg font-bold">✓</div>
            <p class="text-[14px] font-bold">${isEn ? "Renewal Confirmed" : "Renovación Exitosa"}</p>
            <p class="text-[10px] text-sky-200/80">${isEn ? "Policy status updated to Renewed (Green)." : "Tu póliza pasó automáticamente a Renovada (Verde)."}</p>
          </div>
          <div class="rounded-xl bg-white/[0.08] border border-white/15 p-3 text-left font-mono text-[10px] space-y-1 tabular-nums">
            <div class="flex justify-between"><span class="text-slate-400">Ref</span><span>${lastReceipt.ref}</span></div>
            <div class="flex justify-between"><span class="text-slate-400">${isEn ? "Policy" : "Póliza"}</span><span>#${pol.number}</span></div>
            <div class="flex justify-between"><span class="text-slate-400">${isEn ? "Method" : "Método"}</span><span>${lastReceipt.method}</span></div>
            <div class="flex justify-between text-[#6EE7B7] font-bold"><span>Total</span><span>${lastReceipt.amount}</span></div>
          </div>
          <button type="button" data-fg-done class="w-full py-2.5 rounded-xl bg-[#04A1FC] text-[#001F44] font-bold text-[11px] cursor-pointer">
            ${isEn ? "Back to My Policies" : "Volver a Mis Pólizas"}
          </button>
        </div>
      `;
      viewport.querySelector("[data-fg-done]")?.addEventListener("click", () => {
        route = "home";
        renderPhone();
      });
      return;
    }

    // 7. PAYMENT FAILED SCREEN
    if (route === "payment-failed") {
      viewport.innerHTML = `
        <div class="h-full flex flex-col justify-between bg-gradient-to-b from-[#2B0C16] via-[#1C0B17] to-[#090B12] text-white p-4 text-center">
          <div class="pt-5 space-y-2">
            <div class="mx-auto size-11 rounded-full bg-[#E03030]/20 border border-[#E03030] text-[#FCA5A5] flex items-center justify-center text-lg font-bold">!</div>
            <p class="text-[14px] font-bold">${isEn ? "Payment Declined" : "No se pudo procesar"}</p>
            <p class="text-[10px] text-rose-200/80 leading-relaxed">
              ${isEn ? "Gateway returned 402 (RFC 7807). No charge was applied; try another payment method." : "La pasarela devolvió 402 (RFC 7807). No se realizó cobro; intenta otro método."}
            </p>
          </div>
          <div class="space-y-1.5">
            <button type="button" data-fg-retry class="w-full py-2.5 rounded-xl bg-[#04A1FC] text-[#001F44] font-bold text-[11px] cursor-pointer">
              ${isEn ? "Try Another Method" : "Intentar otro método"}
            </button>
            <button type="button" data-fg-back="home" class="w-full py-1.5 text-[10px] text-slate-300 cursor-pointer">
              ${isEn ? "Back to Policies" : "Volver a Pólizas"}
            </button>
          </div>
        </div>
      `;
      viewport.querySelector("[data-fg-retry]")?.addEventListener("click", () => {
        route = "checkout";
        renderPhone();
      });
      viewport.querySelector("[data-fg-back]")?.addEventListener("click", () => {
        route = "home";
        renderPhone();
      });
      return;
    }

    // 8. NON-RENEWAL REASON SCREEN
    if (route === "no-renew") {
      const reasons = isEn
        ? ["Comparing better rate", "Sold insured asset", "Contact me with an advisor"]
        : ["Comparando otra tarifa", "Vendí el bien asegurado", "Prefiero hablar con un asesor"];
      viewport.innerHTML = `
        <div class="h-full flex flex-col justify-between bg-gradient-to-b from-[#001F44] via-[#002B5C] to-[#041021] text-white p-3.5 space-y-3">
          <div class="space-y-2">
            <button type="button" data-fg-back="renew-options" class="text-[11px] font-semibold text-sky-300 cursor-pointer">← ${isEn ? "Back" : "Volver"}</button>
            <p class="text-[13px] font-bold">${isEn ? "Why not renew?" : "Motivo de no renovación"}</p>
            <div class="space-y-1.5">
              ${reasons
                .map(
                  (r) =>
                    `<button type="button" data-fg-reason="${r}" class="w-full text-left px-3 py-2.5 rounded-xl bg-white/[0.08] hover:bg-white/[0.15] border border-white/15 text-[10px] text-white cursor-pointer">${r}</button>`
                )
                .join("")}
            </div>
          </div>
        </div>
      `;
      viewport.querySelector("[data-fg-back]")?.addEventListener("click", () => {
        route = "renew-options";
        renderPhone();
      });
      viewport.querySelectorAll<HTMLButtonElement>("[data-fg-reason]").forEach((btn) => {
        btn.addEventListener("click", () => {
          pol.traffic = "blue";
          triggerAction("non-renewal", { policyNum: pol.number, reason: btn.dataset.fgReason || "" });
          route = "home";
          renderPhone();
        });
      });
      return;
    }

    // 9. BALANCES & INSTALLMENTS SCREEN
    if (route === "balances") {
      const totalPending = policies.reduce((acc, p) => {
        const rem = Math.max(0, p.installmentsTotal - p.installmentsPaid);
        return acc + (p.currentPremium / p.installmentsTotal) * rem;
      }, 0);
      viewport.innerHTML = `
        <div class="h-full flex flex-col bg-gradient-to-b from-[#001F44] via-[#002B5C] to-[#041021] text-white overflow-y-auto no-scrollbar p-3.5 space-y-2.5">
          <div class="rounded-2xl bg-white/[0.09] border border-white/15 p-3 tabular-nums">
            <p class="text-[10px] text-sky-200/80">${isEn ? "Total pending balance" : "Saldo total pendiente"}</p>
            <p class="text-[18px] font-bold text-white mt-0.5">${money(totalPending)}</p>
          </div>
          <div class="space-y-2">
            ${policies
              .map((p) => {
                const cuota = p.currentPremium / p.installmentsTotal;
                const done = p.installmentsPaid >= p.installmentsTotal;
                return `
                  <div class="rounded-xl bg-white/[0.07] border border-white/12 p-2.5 space-y-1.5 tabular-nums">
                    <div class="flex items-center justify-between text-[10px]">
                      <span class="font-bold truncate">${isEn ? p.typeEn : p.typeEs}</span>
                      <span class="font-mono text-sky-300">${p.installmentsPaid}/${p.installmentsTotal}</span>
                    </div>
                    <div class="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
                      <div class="h-full bg-[#04A1FC]" style="width:${(p.installmentsPaid / p.installmentsTotal) * 100}%"></div>
                    </div>
                    <div class="flex items-center justify-between text-[9px] text-slate-300">
                      <span>${done ? (isEn ? "Paid in full ✓" : "Al día ✓") : `${isEn ? "Next:" : "Próx:"} ${p.nextDueDate}`}</span>
                      ${
                        done
                          ? ""
                          : `<button type="button" data-fg-pay-cuota="${p.id}" class="px-2 py-0.5 rounded-md bg-[#04A1FC] text-[#001F44] font-bold cursor-pointer">${isEn ? "Pay" : "Pagar"} ${money(cuota)}</button>`
                      }
                    </div>
                  </div>
                `;
              })
              .join("")}
          </div>
        </div>
      `;
      viewport.querySelectorAll<HTMLButtonElement>("[data-fg-pay-cuota]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const target = policies.find((p) => p.id === btn.dataset.fgPayCuota);
          if (target && target.installmentsPaid < target.installmentsTotal) {
            target.installmentsPaid += 1;
            const amt = money(target.currentPremium / target.installmentsTotal);
            triggerAction("payment-billcentrix", { policyNum: target.number, amount: amt });
            renderPhone();
          }
        });
      });
      return;
    }

    // 10. DIGITAL CARD SCREEN (Holographic 3D Tilt + QR/PDF)
    if (route === "card") {
      viewport.innerHTML = `
        <div class="h-full flex flex-col justify-between bg-gradient-to-b from-[#001F44] via-[#002B5C] to-[#041021] text-white p-3.5">
          <div class="space-y-3">
            <div class="flex items-center justify-between">
              <p class="text-[12px] font-bold">${isEn ? "Digital ID Card" : "Carnet Digital"}</p>
              <span class="text-[10px] text-[#6EE7B7] font-semibold">${isEn ? "Active" : "Vigente"}</span>
            </div>

            <div data-holo-pass class="holo-pass relative rounded-2xl p-3 bg-gradient-to-br from-[#00326F] via-[#001F44] to-[#061326] border border-sky-400/35 shadow-[0_12px_28px_rgba(4,161,252,0.28)] overflow-hidden transition-transform duration-150 select-none">
              <span class="holo-sheen pointer-events-none" aria-hidden="true"></span>
              <div class="relative z-10 flex items-start justify-between gap-2">
                <div>
                  <p class="text-[9px] text-sky-300/90">${isEn ? "Insured Holder (Demo)" : "Titular Asegurado (Demo)"}</p>
                  <p class="text-[12px] font-bold text-white mt-0.5">Carlos Demo Rivera</p>
                </div>
                <span class="font-mono text-[9px] text-sky-200">PKCE ✓</span>
              </div>
              <div class="relative z-10 mt-2.5 flex items-center justify-between gap-2 bg-white/95 rounded-xl p-2 text-slate-900">
                <svg class="size-12 shrink-0" viewBox="0 0 36 36" fill="currentColor" aria-hidden="true">
                  <path d="M2 2h10v10H2V2zm2 2v6h6V4H4zm2 2h2v2H6V6zm18-4h10v10H24V2zm2 2v6h6V4h-6zm2 2h2v2h-2V6zM2 24h10v10H2V24zm2 2v6h6v-6H4zm2 2h2v2H6v-2zm8-12h4v4h-4v-4zm6-6h2v6h-2v-6zm-4-4h2v4h-2V6zm8 10h6v2h-6v-2zm-10 4h4v4h-4v-4zm6 2h4v2h-4v-2zm6 2h4v6h-4v-2h2v-2h-2v-2zm-8 4h6v4h-2v-2h-4v-2zm10 4h4v2h-4v-2z" />
                </svg>
                <div class="min-w-0 font-mono text-[9px] space-y-0.5">
                  <p class="font-bold text-slate-900">#${pol.number}</p>
                  <p class="text-slate-600 truncate">${isEn ? pol.typeEn : pol.typeEs}</p>
                  <p class="text-emerald-700 font-bold">QR · PDF Ready</p>
                </div>
              </div>
            </div>
          </div>

          <div class="grid grid-cols-2 gap-1.5">
            <button type="button" data-fg-sync class="py-2 rounded-xl bg-[#04A1FC] text-[#001F44] font-bold text-[10px] cursor-pointer">
              ${isEn ? "Sync BFF" : "Sync BFF"}
            </button>
            <button type="button" data-fg-pdf class="py-2 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold text-[10px] cursor-pointer">
              ${isEn ? "Export PDF" : "Exportar PDF"}
            </button>
          </div>
        </div>
      `;
      bindHoloCard();
      viewport.querySelector("[data-fg-sync]")?.addEventListener("click", () => triggerAction("cache-miss", { policyNum: pol.number }));
      viewport.querySelector("[data-fg-pdf]")?.addEventListener("click", () => triggerAction("export-pdf", { policyNum: pol.number }));
      return;
    }

    // 11. AUTH / SECURITY DIAGNOSTICS SCREEN
    viewport.innerHTML = `
      <div class="h-full flex flex-col justify-between bg-gradient-to-b from-[#001F44] via-[#002B5C] to-[#041021] text-white p-3.5">
        <div class="space-y-2">
          <p class="text-[12px] font-bold text-sky-300">Keycloak OIDC & FCM</p>
          <p class="text-[10px] text-slate-300 leading-relaxed">
            ${isEn ? "Test token expiration (401 RFC 7807), Firebase push notifications, or sign out to replay PKCE." : "Prueba expiración de JWT (401 RFC 7807), notificaciones Push FCM o cierra sesión para repetir PKCE."}
          </p>
          <button type="button" data-fg-401 class="w-full py-2 px-3 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 text-amber-200 text-[10px] font-semibold cursor-pointer">
            ${isEn ? "Simulate 401 Token Expired" : "Simular 401 Token Expirado"}
          </button>
          <button type="button" data-fg-push class="w-full py-2 px-3 rounded-xl bg-violet-500/15 hover:bg-violet-500/25 text-violet-200 text-[10px] font-semibold cursor-pointer">
            ${isEn ? "Send Renewal FCM Push" : "Enviar Push FCM Renovación"}
          </button>
          <button type="button" data-fg-logout class="w-full py-2 px-3 rounded-xl bg-white/10 hover:bg-white/15 text-white text-[10px] font-semibold cursor-pointer">
            ${isEn ? "Sign Out (Replay Login)" : "Cerrar Sesión (Probar Login)"}
          </button>
        </div>
        <p class="font-mono text-[9px] text-center text-slate-400">JWKS RSA · Redis TTL · Sentry</p>
      </div>
    `;
    viewport.querySelector("[data-fg-401]")?.addEventListener("click", () => triggerAction("token-401"));
    viewport.querySelector("[data-fg-push]")?.addEventListener("click", () => triggerAction("fcm-push"));
    viewport.querySelector("[data-fg-logout]")?.addEventListener("click", () => {
      isLoggedIn = false;
      route = "login";
      renderPhone();
    });
  }

  // Bind Phone Bottom Navigation Bar
  navBar?.querySelectorAll<HTMLButtonElement>("[data-fnav]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!isLoggedIn) return;
      const target = btn.dataset.fnav as PhoneRoute;
      route = target || "home";
      if (target === "home") triggerAction("cache-hit");
      if (target === "balances") triggerAction("cache-miss", { policyNum: getPolicy().number });
      if (target === "card") triggerAction("export-pdf", { policyNum: getPolicy().number });
      renderPhone();
    });
  });

  // Bind External Scenario Strip Buttons & Layer Cards
  card.querySelectorAll<HTMLButtonElement>("[data-phone-action]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const action = btn.dataset.phoneAction as FortisActionType | undefined;
      if (action) triggerAction(action, { policyNum: getPolicy().number });
    });
  });

  // Initial render of Login screen inside the iPhone
  renderPhone();

  // =========================================================================
  // CANVAS DRAW LOOP
  // =========================================================================
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 320;
  let height = 220;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  function resize() {
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    if (rect.width < 10 || rect.height < 10) return;
    width = rect.width;
    height = rect.height;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
  }

  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  resize();

  function getNodePos(node: CanvasNode) {
    return { x: node.nx * width, y: node.ny * height };
  }

  function quadPoint(x0: number, y0: number, cx: number, cy: number, x1: number, y1: number, t: number) {
    const inv = 1 - t;
    return {
      x: inv * inv * x0 + 2 * inv * t * cx + t * t * x1,
      y: inv * inv * y0 + 2 * inv * t * cy + t * t * y1,
    };
  }

  function getControlPoint(a: { x: number; y: number }, b: { x: number; y: number }) {
    const mx = (a.x + b.x) / 2;
    const my = (a.y + b.y) / 2;
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    return { x: mx - dy * 0.14, y: my + dx * 0.14 };
  }

  canvas.addEventListener("pointermove", (e) => {
    const rect = canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    hoveredNodeId = -1;
    for (const n of nodes) {
      const p = getNodePos(n);
      if (Math.hypot(mx - p.x, my - p.y) < 30) {
        hoveredNodeId = n.id;
        break;
      }
    }
    canvas.style.cursor = hoveredNodeId >= 0 ? "pointer" : "default";
  });

  canvas.addEventListener("pointerleave", () => {
    hoveredNodeId = -1;
    canvas.style.cursor = "default";
  });

  canvas.addEventListener("click", () => {
    if (hoveredNodeId === 0) triggerAction("oauth-login");
    else if (hoveredNodeId === 1) triggerAction("token-401");
    else if (hoveredNodeId === 2) triggerAction("cache-hit");
    else if (hoveredNodeId === 3) triggerAction("payment-billcentrix", { policyNum: getPolicy().number });
    else if (hoveredNodeId === 4) triggerAction("fcm-push");
  });

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let idleTick = 0;

  function draw() {
    if (!ctx) return;
    if (!card.isConnected) {
      ro.disconnect();
      return;
    }

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, width, height);

    ctx.fillStyle = "rgba(148, 163, 184, 0.12)";
    const step = 22;
    for (let x = step; x < width; x += step) {
      for (let y = step; y < height; y += step) {
        ctx.fillRect(x, y, 1, 1);
      }
    }

    for (const [fromIdx, toIdx] of edges) {
      const a = getNodePos(nodes[fromIdx]);
      const b = getNodePos(nodes[toIdx]);
      const cp = getControlPoint(a, b);
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.quadraticCurveTo(cp.x, cp.y, b.x, b.y);
      ctx.strokeStyle = "rgba(148, 163, 184, 0.18)";
      ctx.lineWidth = 1.4;
      ctx.setLineDash([4, 5]);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    for (let i = packets.length - 1; i >= 0; i--) {
      const p = packets[i];
      p.t += reduced ? 0.08 : p.speed;
      const a = getNodePos(nodes[p.from]);
      const b = getNodePos(nodes[p.to]);
      const cp = getControlPoint(a, b);
      const tClamped = Math.min(1, p.t);
      const pos = quadPoint(a.x, a.y, cp.x, cp.y, b.x, b.y, tClamped);

      const tailT = Math.max(0, tClamped - 0.18);
      const tailPos = quadPoint(a.x, a.y, cp.x, cp.y, b.x, b.y, tailT);
      const grad = ctx.createLinearGradient(tailPos.x, tailPos.y, pos.x, pos.y);
      grad.addColorStop(0, "rgba(255,255,255,0)");
      grad.addColorStop(1, p.color);
      ctx.beginPath();
      ctx.moveTo(tailPos.x, tailPos.y);
      ctx.lineTo(pos.x, pos.y);
      ctx.strokeStyle = grad;
      ctx.lineWidth = 3;
      ctx.lineCap = "round";
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(pos.x, pos.y, 4.2, 0, Math.PI * 2);
      ctx.fillStyle = "#ffffff";
      ctx.shadowColor = p.color;
      ctx.shadowBlur = 14;
      ctx.fill();
      ctx.shadowBlur = 0;

      ctx.font = "600 9px ui-monospace, SFMono-Regular, Menlo, monospace";
      const tw = ctx.measureText(p.label).width;
      const pillW = tw + 10;
      const pillX = pos.x - pillW / 2;
      const pillY = pos.y - 22;
      ctx.fillStyle = "rgba(9, 13, 20, 0.9)";
      ctx.strokeStyle = p.color;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(pillX, pillY, pillW, 15, 6);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#F8FAFC";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(p.label, pos.x, pillY + 7.5);

      if (p.t >= 1) {
        nodes[p.to].pulse = 1;
        nodes[p.to].active = 1;
        const cb = p.onArrive;
        packets.splice(i, 1);
        if (cb) cb();
      }
    }

    for (const n of nodes) {
      const pos = getNodePos(n);
      const isHovered = hoveredNodeId === n.id;

      if (n.pulse > 0.01) {
        const radius = 21 + (1 - n.pulse) * 26;
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, radius, 0, Math.PI * 2);
        ctx.strokeStyle = n.color;
        ctx.globalAlpha = n.pulse * 0.55;
        ctx.lineWidth = 1.6;
        ctx.stroke();
        ctx.globalAlpha = 1;
        n.pulse *= 0.93;
      }
      n.active *= 0.96;

      const r = isHovered ? 23 : 20;
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, r, 0, Math.PI * 2);
      ctx.fillStyle = "#0F1624";
      ctx.shadowColor = n.color;
      ctx.shadowBlur = isHovered || n.active > 0.2 ? 18 : 6;
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.lineWidth = isHovered || n.active > 0.25 ? 2 : 1.25;
      ctx.strokeStyle = n.color;
      ctx.stroke();

      ctx.fillStyle = "#FFFFFF";
      ctx.font = "700 10px ui-monospace, SFMono-Regular, Menlo, monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(n.code, pos.x, pos.y);

      ctx.fillStyle = "#E2E8F0";
      ctx.font = "600 10.5px Inter, system-ui, sans-serif";
      ctx.fillText(n.label, pos.x, pos.y + r + 11);

      ctx.fillStyle = "rgba(148, 163, 184, 0.8)";
      ctx.font = "500 9px ui-monospace, SFMono-Regular, Menlo, monospace";
      ctx.fillText(n.sub, pos.x, pos.y + r + 23);
    }

    ctx.restore();

    idleTick++;
    if (!reduced && idleTick % 260 === 0 && packets.length === 0) {
      spawnPacket(0, 2, "#04A1FC", "PING", 0.015, () => {
        spawnPacket(2, 0, "#00C864", "200", 0.016);
      });
    }

    requestAnimationFrame(draw);
  }

  requestAnimationFrame(draw);
}
