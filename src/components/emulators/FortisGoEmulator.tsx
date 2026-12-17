import React, { useEffect, useRef } from "react";
import { initFortisExperience } from "../../scripts/fortisSimulator";
import { usePortfolioLang } from "./usePortfolioLang";

export default function FortisGoEmulator() {
  const lang = usePortfolioLang();
  const isEn = lang === "en";
  const cardRef = useRef<HTMLDivElement | null>(null);
  const langRef = useRef<"es" | "en">(lang);
  langRef.current = lang;

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    el.dataset.fortisCanvasBound = "false";
    initFortisExperience(el, () => langRef.current);
  }, [lang]);

  return (
    <div
      ref={cardRef}
      className="rounded-3xl bg-[#090D14] text-slate-100 border border-white/15 shadow-[0_24px_60px_rgba(0,0,0,0.35)] p-5 sm:p-8 space-y-6 overflow-hidden"
    >
      <div className="grid grid-cols-1 lg:grid-cols-[274px_1fr] gap-6 items-stretch">
        {/* LEFT: TITANIUM IPHONE 15 PRO */}
        <div className="flex flex-col items-center justify-center">
          <div className="iphone-chassis relative w-[264px] rounded-[42px] p-[9px] bg-gradient-to-b from-[#3A3D45] via-[#1C1F26] to-[#2B2E36] shadow-[0_24px_50px_rgba(0,0,0,0.65),inset_0_1px_1px_rgba(255,255,255,0.28)]">
            <span className="hidden sm:block absolute -left-[2.5px] top-20 w-[3px] h-7 rounded-l bg-zinc-500/80" aria-hidden="true" />
            <span className="hidden sm:block absolute -left-[2.5px] top-32 w-[3px] h-11 rounded-l bg-zinc-500/80" aria-hidden="true" />
            <span className="hidden sm:block absolute -right-[2.5px] top-28 w-[3px] h-14 rounded-r bg-zinc-500/80" aria-hidden="true" />

            <div className="relative rounded-[34px] bg-[#0B0F17] overflow-hidden border border-white/10 flex flex-col h-[484px]">
              <div className="relative z-20 px-5 pt-2.5 pb-1.5 flex items-center justify-between text-[11px] font-semibold text-white/90 tabular-nums">
                <span data-ios-clock>09:41</span>
                <div
                  data-island-pill
                  className="dynamic-island absolute left-1/2 -translate-x-1/2 top-2 h-[22px] min-w-[78px] max-w-[168px] px-2.5 rounded-full bg-black border border-white/10 flex items-center justify-center gap-1.5 shadow-md transition-[min-width,border-color,box-shadow] duration-300"
                >
                  <span data-island-dot className="size-1.5 rounded-full bg-emerald-400 shrink-0" />
                  <span data-island-text className="font-mono text-[9px] text-white/95 truncate">
                    Fortis GO
                  </span>
                </div>
                <span className="text-[10px] text-white/75">5G</span>
              </div>

              <div
                data-ios-toast
                className="absolute z-30 top-9 inset-x-2.5 rounded-2xl bg-[#182030]/95 backdrop-blur-xl border border-white/15 px-3 py-2 shadow-xl -translate-y-24 opacity-0 pointer-events-none transition-[transform,opacity] duration-300"
              >
                <div className="flex items-center gap-2">
                  <span className="size-6 rounded-lg bg-[#0171E3] text-white font-bold text-[10px] flex items-center justify-center shrink-0">
                    FG
                  </span>
                  <div className="min-w-0">
                    <p data-ios-toast-title className="text-[11px] font-semibold text-white truncate">
                      Fortis GO
                    </p>
                    <p data-ios-toast-body className="text-[10px] text-slate-300 leading-tight line-clamp-2" />
                  </div>
                </div>
              </div>

              <div data-fortis-phone-viewport className="flex-1 overflow-hidden" />

              <div data-fortis-phone-nav className="hidden px-2 pt-1.5 pb-2 bg-[#041021]/95 border-t border-white/10 space-y-1.5">
                <div className="grid grid-cols-4 gap-1">
                  <button type="button" data-fnav="home" aria-pressed="true" className="phone-tab-btn py-1.5 rounded-xl text-[10px] font-medium cursor-pointer">
                    {isEn ? "Policies" : "Pólizas"}
                  </button>
                  <button type="button" data-fnav="balances" aria-pressed="false" className="phone-tab-btn py-1.5 rounded-xl text-[10px] font-medium cursor-pointer">
                    {isEn ? "Balances" : "Saldos"}
                  </button>
                  <button type="button" data-fnav="card" aria-pressed="false" className="phone-tab-btn py-1.5 rounded-xl text-[10px] font-medium cursor-pointer">
                    {isEn ? "Card" : "Carnet"}
                  </button>
                  <button type="button" data-fnav="auth" aria-pressed="false" className="phone-tab-btn py-1.5 rounded-xl text-[10px] font-medium cursor-pointer">
                    Auth·FCM
                  </button>
                </div>
                <span className="block mx-auto w-24 h-1 rounded-full bg-white/30" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT: LIVE 60FPS CANVAS + DEVTOOLS CONSOLE */}
        <div className="flex flex-col justify-between gap-4 min-w-0">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-[15px] font-semibold text-white">
                  {isEn ? "Live Network Visualizer" : "Monitor de Red en Vivo"}
                </p>
                <p className="text-[13px] text-slate-400">
                  {isEn
                    ? "Sign in on the iPhone, open a policy, and run the full renewal + Billcentrix/Yappy flow."
                    : "Inicia sesión en el iPhone, abre una póliza y ejecuta el flujo completo de renovación y pago Billcentrix/Yappy."}
                </p>
              </div>
              <span
                data-fortis-badge
                className="px-2.5 py-0.5 rounded-full border border-emerald-500/30 bg-emerald-500/15 font-mono text-[11px] font-semibold text-emerald-300"
              >
                200 OK · HIT
              </span>
            </div>

            <div className="relative w-full h-[250px] sm:h-[270px] rounded-2xl bg-[#05070B] border border-white/10 overflow-hidden">
              <canvas data-fortis-canvas className="w-full h-full block" />
            </div>

            <div className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-white/[0.04] border border-white/10">
              <button type="button" data-phone-action="cache-hit" className="px-3 py-1.5 rounded-xl hover:bg-emerald-500/20 text-[12px] font-medium text-emerald-300 cursor-pointer">
                {isEn ? "Fast policy load" : "Cargar pólizas rápido"}
              </button>
              <button type="button" data-phone-action="cache-miss" className="px-3 py-1.5 rounded-xl hover:bg-sky-500/20 text-[12px] font-medium text-sky-300 cursor-pointer">
                {isEn ? "Fetch full policy detail" : "Consultar detalle completo"}
              </button>
              <button type="button" data-phone-action="token-401" className="px-3 py-1.5 rounded-xl hover:bg-amber-500/20 text-[12px] font-medium text-amber-300 cursor-pointer">
                {isEn ? "Test expired session" : "Probar sesión expirada"}
              </button>
              <button type="button" data-phone-action="fcm-push" className="px-3 py-1.5 rounded-xl hover:bg-violet-500/20 text-[12px] font-medium text-violet-300 cursor-pointer">
                {isEn ? "Renewal push alert" : "Alerta de renovación"}
              </button>
            </div>
          </div>

          <div className="pt-4 border-t border-white/10 space-y-2.5 flex-1 flex flex-col justify-between">
            <div className="space-y-2">
              <p data-fortis-summary className="text-[13px] text-slate-200 leading-relaxed">
                {isEn
                  ? "Flutter attaches Bearer JWT via PKCE and routes through AWS ALB, Keycloak JWKS, TypeScript BFF, Redis, and payment gateways."
                  : "Flutter adjunta Bearer JWT vía PKCE y enruta a través de AWS ALB, Keycloak JWKS, BFF TypeScript, Redis y pasarelas de pago."}
              </p>
              <pre
                data-fortis-http
                className="rounded-xl bg-[#05070B] border border-white/10 p-3 font-mono text-[11px] leading-relaxed text-[#7DD3FC] whitespace-pre-wrap break-all m-0"
              >
                {"GET /api/v1/policies?trafficLight=v2 → 200 OK\nX-Cache: HIT (ElastiCache TTL 240s)"}
              </pre>
            </div>
            <div data-fortis-feed className="space-y-1" />
          </div>
        </div>
      </div>
    </div>
  );
}
