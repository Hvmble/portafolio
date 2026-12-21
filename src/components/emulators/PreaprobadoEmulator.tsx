import React, { useState } from "react";
import { Building, CheckCircle2, Calculator, Database } from "lucide-react";
import { usePortfolioLang } from "./usePortfolioLang";
import EmulatorLoginGate from "./EmulatorLoginGate";

export default function PreaprobadoEmulator() {
  const lang = usePortfolioLang();
  const isEn = lang === "en";

  const [signedIn, setSignedIn] = useState<boolean>(false);
  const [income, setIncome] = useState<number>(4800);
  const [propertyValue, setPropertyValue] = useState<number>(180000);
  const [years, setYears] = useState<number>(15);
  const [country, setCountry] = useState<string>("Estados Unidos");
  const [savedPayload, setSavedPayload] = useState<string | null>(null);

  // Realistic mortgage affordability model matching Hvmble/preaprobado (quota, credit, viability, bank)
  const requestedCredit = Math.round(propertyValue * 0.75);
  const annualRate = 0.089;
  const monthlyRate = annualRate / 12;
  const n = years * 12;
  const monthlyQuota = (requestedCredit * (monthlyRate * Math.pow(1 + monthlyRate, n))) / (Math.pow(1 + monthlyRate, n) - 1);
  const ratio = monthlyQuota / Math.max(1, income);
  const viabilityPct = Math.max(25, Math.min(98, Math.round((1 - Math.max(0, ratio - 0.15) * 1.8) * 100)));
  const isViable = ratio <= 0.35;
  const bankName =
    country === "España" ? "Bancolombia Exterior EU" : country === "Estados Unidos" ? "Davivienda Internacional" : "Banco de Bogotá Exterior";

  function simulatePersist() {
    setSavedPayload(
      JSON.stringify(
        {
          endpoint: "POST /api/clients",
          orm: "Sequelize -> MySQL2",
          status: 201,
          record: {
            country,
            monthlyIncomeUsd: income,
            creditAmountUsd: requestedCredit,
            estimatedQuotaUsd: Number(monthlyQuota.toFixed(2)),
            viabilityScore: `${viabilityPct}%`,
            suggestedBank: bankName,
          },
        },
        null,
        2
      )
    );
  }

  if (!signedIn) {
    return (
      <EmulatorLoginGate
        brandName={isEn ? "Preaprobado Mortgage Engine" : "Preaprobado Hipotecario"}
        subtitleEs="Accede al simulador en tiempo real que ayudó a reducir el tiempo de respuesta comercial de 1 semana a 1 día."
        subtitleEn="Sign in to the real-time mortgage calculator that helped cut commercial response times from 1 week to 1 day."
        demoUser="solicitante.demo@colraices.test"
        demoRoleEs="Simulador de Viabilidad · React + Express/MySQL"
        demoRoleEn="Viability Simulator · React + Express/MySQL"
        authBadge="React 18 · Express · Sequelize · MySQL"
        accentHex="#00C864"
        onLogin={() => setSignedIn(true)}
      />
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[oklch(0.922_0_0)] dark:border-white/10">
        <span className="font-mono text-[12px] text-neutral-500 dark:text-zinc-400">solicitante.demo@colraices.test</span>
        <button type="button" onClick={() => setSignedIn(false)} className="text-[12px] font-medium text-neutral-500 hover:text-black dark:text-zinc-400 dark:hover:text-white cursor-pointer">
          {isEn ? "Sign out" : "Cerrar sesión"}
        </button>
      </div>
    <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-8 items-start">
      {/* LEFT: INTERACTIVE MORTGAGE INPUTS */}
      <div className="space-y-5">
        <div className="flex items-center gap-2 text-[15px] font-semibold text-black dark:text-white">
          <Calculator className="size-4 text-[rgb(1,113,227)]" />
          <span>{isEn ? "Mortgage Affordability Inputs" : "Parámetros de Simulación Hipotecaria"}</span>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-[14px] tabular-nums">
            <span className="text-neutral-500 dark:text-zinc-400">{isEn ? "Monthly Income (USD)" : "Ingresos Mensuales (USD)"}</span>
            <strong className="text-black dark:text-white">${income.toLocaleString()}</strong>
          </div>
          <input
            type="range"
            min={1500}
            max={15000}
            step={250}
            value={income}
            onChange={(e) => {
              setIncome(Number(e.target.value));
              setSavedPayload(null);
            }}
            className="w-full accent-[rgb(1,113,227)] cursor-pointer"
          />
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-[14px] tabular-nums">
            <span className="text-neutral-500 dark:text-zinc-400">{isEn ? "Property Value (USD)" : "Valor del Inmueble (USD)"}</span>
            <strong className="text-black dark:text-white">${propertyValue.toLocaleString()}</strong>
          </div>
          <input
            type="range"
            min={60000}
            max={450000}
            step={10000}
            value={propertyValue}
            onChange={(e) => {
              setPropertyValue(Number(e.target.value));
              setSavedPayload(null);
            }}
            className="w-full accent-[rgb(1,113,227)] cursor-pointer"
          />
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-[14px] tabular-nums">
            <span className="text-neutral-500 dark:text-zinc-400">{isEn ? "Loan Term" : "Plazo del Crédito"}</span>
            <strong className="text-black dark:text-white">
              {years} {isEn ? "years" : "años"}
            </strong>
          </div>
          <input
            type="range"
            min={5}
            max={20}
            step={1}
            value={years}
            onChange={(e) => {
              setYears(Number(e.target.value));
              setSavedPayload(null);
            }}
            className="w-full accent-[rgb(1,113,227)] cursor-pointer"
          />
        </div>

        <div className="space-y-2">
          <p className="text-[13px] text-neutral-500 dark:text-zinc-400">{isEn ? "Country of Residence" : "País de Residencia"}</p>
          <div className="flex flex-wrap gap-1.5">
            {["Estados Unidos", "España", "Canadá", "Chile"].map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => {
                  setCountry(c);
                  setSavedPayload(null);
                }}
                className={`px-3 py-1.5 rounded-full text-[12px] font-semibold cursor-pointer ${
                  country === c
                    ? "bg-[rgb(1,113,227)] text-white"
                    : "bg-black/[0.05] dark:bg-white/[0.08] text-neutral-700 dark:text-zinc-300"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={simulatePersist}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[rgb(1,113,227)] hover:bg-blue-600 text-white text-[14px] font-semibold transition-colors cursor-pointer"
        >
          <Database className="size-4" />
          <span>{isEn ? "Persist Pre-Approval (POST /api/clients)" : "Guardar Preaprobado (POST /api/clients)"}</span>
        </button>
      </div>

      {/* RIGHT: LIVE VIABILITY RESULT + MYSQL PAYLOAD */}
      <div className="space-y-4">
        <div className="rounded-2xl bg-[#090D14] text-white border border-white/15 p-6 space-y-5 tabular-nums">
          <div className="flex items-center justify-between gap-2">
            <span
              className={`px-3 py-1 rounded-full text-[12px] font-mono font-bold ${
                isViable ? "bg-emerald-500/20 text-emerald-300" : "bg-amber-500/20 text-amber-300"
              }`}
            >
              {isViable ? `VIABLE · ${viabilityPct}%` : `${isEn ? "ADJUST TERM" : "AJUSTAR PLAZO"} · ${viabilityPct}%`}
            </span>
            <Building className="size-5 text-sky-400" />
          </div>

          <div>
            <p className="text-[12px] text-slate-400">{isEn ? "Estimated Credit (75% LTV)" : "Cupo Preaprobado Estimado (75% LTV)"}</p>
            <p className="text-[32px] font-bold tracking-tight text-white mt-0.5">${requestedCredit.toLocaleString()}</p>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10 text-[13px]">
            <div>
              <p className="text-slate-400">{isEn ? "Monthly Quota" : "Cuota Mensual"}</p>
              <p className="font-mono text-[16px] font-bold text-white mt-0.5">${monthlyQuota.toFixed(2)}</p>
            </div>
            <div>
              <p className="text-slate-400">{isEn ? "Suggested Bank" : "Banco Aliado"}</p>
              <p className="text-[14px] font-semibold text-sky-300 mt-0.5">{bankName}</p>
            </div>
          </div>
        </div>

        {savedPayload && (
          <div className="rounded-2xl bg-[#090D14] border border-emerald-500/35 p-4 space-y-2">
            <p className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-emerald-400">
              <CheckCircle2 className="size-4" />
              {isEn ? "Saved via Express + Sequelize + MySQL" : "Persistido en Express + Sequelize + MySQL"}
            </p>
            <pre className="font-mono text-[11px] leading-relaxed text-sky-200 whitespace-pre-wrap break-all m-0">
              {savedPayload}
            </pre>
          </div>
        )}
      </div>
    </div>
    </div>
  );
}
