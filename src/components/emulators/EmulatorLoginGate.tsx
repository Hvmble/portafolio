import React from "react";
import { Lock, ShieldCheck, ArrowRight } from "lucide-react";
import { usePortfolioLang } from "./usePortfolioLang";

interface EmulatorLoginGateProps {
  brandName: string;
  logoSrc?: string;
  logoDarkBg?: boolean;
  subtitleEs: string;
  subtitleEn: string;
  demoUser: string;
  demoRoleEs: string;
  demoRoleEn: string;
  authBadge: string;
  accentHex?: string;
  onLogin: () => void;
}

export default function EmulatorLoginGate({
  brandName,
  logoSrc,
  logoDarkBg = false,
  subtitleEs,
  subtitleEn,
  demoUser,
  demoRoleEs,
  demoRoleEn,
  authBadge,
  accentHex = "#0171E3",
  onLogin,
}: EmulatorLoginGateProps) {
  const lang = usePortfolioLang();
  const isEn = lang === "en";

  return (
    <div className="max-w-md mx-auto py-6 sm:py-10">
      <div className="rounded-3xl border border-[oklch(0.922_0_0)] dark:border-white/15 bg-white dark:bg-[#0B0F17] p-6 sm:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.06)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.45)] space-y-6">
        {/* Brand Header */}
        <div className="space-y-3 text-center">
          {logoSrc ? (
            <div
              className={`mx-auto inline-flex items-center justify-center rounded-2xl px-4 py-2.5 ${
                logoDarkBg ? "bg-[#090D14] border border-white/10" : "bg-neutral-50 dark:bg-white/95 border border-black/5"
              }`}
            >
              <img src={logoSrc} alt={brandName} className="h-7 w-auto object-contain" />
            </div>
          ) : (
            <div
              className="mx-auto size-11 rounded-2xl flex items-center justify-center text-white font-bold text-[15px]"
              style={{ backgroundColor: accentHex }}
            >
              {brandName.slice(0, 2).toUpperCase()}
            </div>
          )}

          <div className="space-y-1">
            <h3 className="text-[19px] font-bold tracking-tight text-black dark:text-white">{brandName}</h3>
            <p className="text-[13px] text-neutral-500 dark:text-zinc-400 leading-relaxed">
              {isEn ? subtitleEn : subtitleEs}
            </p>
          </div>
        </div>

        {/* Prefilled Sanitized Demo Credentials */}
        <div className="space-y-3">
          <div className="rounded-xl bg-black/[0.03] dark:bg-white/[0.05] border border-[oklch(0.922_0_0)] dark:border-white/10 px-3.5 py-2.5">
            <p className="text-[11px] text-neutral-500 dark:text-zinc-400">
              {isEn ? "Demo account (prefilled)" : "Usuario demo (precargado)"}
            </p>
            <p className="font-mono text-[13px] font-semibold text-black dark:text-white mt-0.5">{demoUser}</p>
          </div>

          <div className="rounded-xl bg-black/[0.03] dark:bg-white/[0.05] border border-[oklch(0.922_0_0)] dark:border-white/10 px-3.5 py-2.5 flex items-center justify-between gap-2">
            <div>
              <p className="text-[11px] text-neutral-500 dark:text-zinc-400">
                {isEn ? "Access profile" : "Perfil de acceso"}
              </p>
              <p className="text-[13px] font-medium text-black dark:text-white mt-0.5">
                {isEn ? demoRoleEn : demoRoleEs}
              </p>
            </div>
            <Lock className="size-4 text-neutral-400 shrink-0" />
          </div>

          <button
            type="button"
            onClick={onLogin}
            className="w-full py-3 rounded-full bg-[rgb(1,113,227)] hover:bg-blue-600 text-white text-[14px] font-semibold inline-flex items-center justify-center gap-2 active:scale-[0.99] transition-[transform,background-color] duration-200 cursor-pointer"
          >
            <span>{isEn ? "Sign in" : "Iniciar sesión"}</span>
            <ArrowRight className="size-4" />
          </button>
        </div>

        {/* Security Highlight (reflecting real OneSigma controls) */}
        <div className="pt-3 border-t border-[oklch(0.922_0_0)] dark:border-white/10 flex items-center justify-center gap-2 text-[11px] font-mono text-neutral-500 dark:text-zinc-400">
          <ShieldCheck className="size-3.5 text-emerald-500 shrink-0" />
          <span>{authBadge}</span>
        </div>
      </div>
    </div>
  );
}
