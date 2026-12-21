import React, { useState } from "react";
import { Building2, CheckCircle2, FileCheck2, Landmark, UserCheck, AlertTriangle } from "lucide-react";
import { usePortfolioLang } from "./usePortfolioLang";
import EmulatorLoginGate from "./EmulatorLoginGate";

type PortalRole = "employee" | "rrhh" | "backoffice";
type LoanStatus = "draft" | "new-pending" | "rrhh-approved" | "rrhh-observed" | "disbursed";

export default function MarcaBlancaEmulator() {
  const lang = usePortfolioLang();
  const isEn = lang === "en";

  const [signedIn, setSignedIn] = useState<boolean>(false);
  const [role, setRole] = useState<PortalRole>("employee");
  const [amount, setAmount] = useState<number>(3500);
  const [periods, setPeriods] = useState<number>(12);
  const [freq, setFreq] = useState<"biweekly" | "monthly">("biweekly");
  const [status, setStatus] = useState<LoanStatus>("draft");
  const [note, setNote] = useState<string>("");

  const ratePerPeriod = freq === "biweekly" ? 0.009 : 0.017;
  const totalInterest = amount * ratePerPeriod * periods;
  const totalPayable = amount + totalInterest;
  const installment = totalPayable / periods;
  const debtRatio = Number(((installment / (freq === "biweekly" ? 1150 : 2300)) * 100).toFixed(1));

  const previewRows = Array.from({ length: Math.min(4, periods) }, (_, idx) => {
    const num = idx + 1;
    const principal = amount / periods;
    const interest = totalInterest / periods;
    const remaining = Math.max(0, amount - principal * num);
    return { num, principal, interest, quota: installment, remaining };
  });

  const pipelineSteps: Array<{ key: LoanStatus; labelEs: string; labelEn: string }> = [
    { key: "draft", labelEs: "1. Simulación", labelEn: "1. Simulation" },
    { key: "new-pending", labelEs: "2. Bandeja RRHH", labelEn: "2. HR Queue" },
    { key: "rrhh-approved", labelEs: "3. Aprobado RRHH", labelEn: "3. HR Approved" },
    { key: "disbursed", labelEs: "4. Desembolsado", labelEn: "4. Disbursed" },
  ];

  const activeIdx =
    status === "draft" ? 0 : status === "new-pending" || status === "rrhh-observed" ? 1 : status === "rrhh-approved" ? 2 : 3;

  if (!signedIn) {
    return (
      <EmulatorLoginGate
        brandName={isEn ? "White-Label · Corporate Lending" : "Marca Blanca · Crédito Corporativo"}
        subtitleEs="Accede al portal configurable derivado de la arquitectura base de Transágil para recorrer los 3 roles (Colaborador, RRHH y Backoffice)."
        subtitleEn="Sign in to the configurable white-label portal adapted from Transágil's base architecture to step through all 3 roles (Employee, Company HR, Backoffice)."
        demoUser="laura.demo@entidad.test"
        demoRoleEs="Multi-Rol Demo · Colaborador / RRHH / Backoffice"
        demoRoleEn="Multi-Role Demo · Employee / HR / Backoffice"
        authBadge="React · Next.js · TypeScript · PostgreSQL"
        accentHex="#8B5CF6"
        onLogin={() => setSignedIn(true)}
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[oklch(0.922_0_0)] dark:border-white/10">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#8B5CF6]/15 text-[#7C3AED] dark:text-[#C4B5FD] px-2.5 py-1 text-[12px] font-bold">
            Marca Blanca
          </span>
          <span className="font-mono text-[12px] text-neutral-500 dark:text-zinc-400">laura.demo@entidad.test</span>
        </div>
        <button type="button" onClick={() => setSignedIn(false)} className="text-[12px] font-medium text-neutral-500 hover:text-black dark:text-zinc-400 dark:hover:text-white cursor-pointer">
          {isEn ? "Sign out" : "Cerrar sesión"}
        </button>
      </div>
      {/* Portal Switcher + Live State Pipeline */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-5 border-b border-[oklch(0.922_0_0)] dark:border-white/10">
        <div className="w-full sm:w-auto grid grid-cols-1 sm:inline-flex items-center gap-1 sm:gap-0 p-1 sm:p-0.5 rounded-2xl sm:rounded-full bg-black/[0.05] dark:bg-white/[0.07] border border-[oklch(0.922_0_0)] dark:border-white/10">
          <button
            type="button"
            onClick={() => setRole("employee")}
            className={`inline-flex items-center justify-center gap-1.5 px-3.5 py-2 sm:py-1.5 rounded-xl sm:rounded-full text-[13px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
              role === "employee" ? "bg-[rgb(1,113,227)] text-white" : "text-neutral-600 dark:text-zinc-300"
            }`}
          >
            <UserCheck className="size-3.5 shrink-0" />
            <span>{isEn ? "1. Employee Portal" : "1. Portal Colaborador"}</span>
          </button>
          <button
            type="button"
            onClick={() => setRole("rrhh")}
            className={`inline-flex items-center justify-center gap-1.5 px-3.5 py-2 sm:py-1.5 rounded-xl sm:rounded-full text-[13px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
              role === "rrhh" ? "bg-[rgb(1,113,227)] text-white" : "text-neutral-600 dark:text-zinc-300"
            }`}
          >
            <Building2 className="size-3.5 shrink-0" />
            <span>{isEn ? "2. Company HR" : "2. Empresa RRHH"}</span>
          </button>
          <button
            type="button"
            onClick={() => setRole("backoffice")}
            className={`inline-flex items-center justify-center gap-1.5 px-3.5 py-2 sm:py-1.5 rounded-xl sm:rounded-full text-[13px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
              role === "backoffice" ? "bg-[rgb(1,113,227)] text-white" : "text-neutral-600 dark:text-zinc-300"
            }`}
          >
            <Landmark className="size-3.5 shrink-0" />
            <span>3. Backoffice</span>
          </button>
        </div>

        <span className="font-mono text-[12px] text-neutral-500 dark:text-zinc-400">
          SOL-2026-318 · Laura Demo Méndez
        </span>
      </div>

      {/* State Machine Progress Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {pipelineSteps.map((st, idx) => {
          const reached = idx <= activeIdx;
          return (
            <div
              key={st.key}
              className={`px-3 py-2 rounded-xl border text-[12px] font-semibold text-center ${
                reached
                  ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                  : "border-[oklch(0.922_0_0)] dark:border-white/10 text-neutral-500 dark:text-zinc-400"
              }`}
            >
              {isEn ? st.labelEn : st.labelEs}
            </div>
          );
        })}
      </div>

      {/* ROLE 1: EMPLOYEE SIMULATOR + AMORTIZATION TABLE */}
      {role === "employee" && (
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-8 items-start">
          <div className="space-y-5">
            <div className="space-y-2">
              <div className="flex justify-between text-[14px] tabular-nums">
                <span className="text-neutral-500 dark:text-zinc-400">{isEn ? "Requested Credit Amount" : "Monto de Crédito Solicitado"}</span>
                <strong className="text-black dark:text-white">${amount.toLocaleString()}</strong>
              </div>
              <input
                type="range"
                min={500}
                max={10000}
                step={250}
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                className="w-full accent-[rgb(1,113,227)] cursor-pointer"
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-[14px] tabular-nums">
                <span className="text-neutral-500 dark:text-zinc-400">{isEn ? "Installments" : "Número de Cuotas"}</span>
                <strong className="text-black dark:text-white">
                  {periods} {freq === "biweekly" ? (isEn ? "biweekly" : "quincenales") : isEn ? "monthly" : "mensuales"}
                </strong>
              </div>
              <input
                type="range"
                min={6}
                max={24}
                step={2}
                value={periods}
                onChange={(e) => setPeriods(Number(e.target.value))}
                className="w-full accent-[rgb(1,113,227)] cursor-pointer"
              />
            </div>

            <div className="inline-flex max-w-full overflow-x-auto items-center p-0.5 rounded-full bg-black/[0.05] dark:bg-white/[0.07]">
              <button
                type="button"
                onClick={() => setFreq("biweekly")}
                className={`shrink-0 px-3.5 py-1.5 rounded-full text-[13px] font-medium cursor-pointer whitespace-nowrap ${
                  freq === "biweekly" ? "bg-[rgb(1,113,227)] text-white" : "text-neutral-600 dark:text-zinc-300"
                }`}
              >
                {isEn ? "Biweekly Payroll" : "Planilla Quincenal"}
              </button>
              <button
                type="button"
                onClick={() => setFreq("monthly")}
                className={`shrink-0 px-3.5 py-1.5 rounded-full text-[13px] font-medium cursor-pointer whitespace-nowrap ${
                  freq === "monthly" ? "bg-[rgb(1,113,227)] text-white" : "text-neutral-600 dark:text-zinc-300"
                }`}
              >
                {isEn ? "Monthly Payroll" : "Planilla Mensual"}
              </button>
            </div>

            <div className="pt-4 border-t border-[oklch(0.922_0_0)] dark:border-white/10 flex flex-wrap items-center justify-between gap-4 tabular-nums">
              <div>
                <p className="text-[13px] text-neutral-500 dark:text-zinc-400">{isEn ? "Estimated Payroll Deduction" : "Cuota por Nómina"}</p>
                <p className="text-[30px] font-bold tracking-tight text-black dark:text-white">${installment.toFixed(2)}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setStatus("new-pending");
                  setNote("");
                  setRole("rrhh");
                }}
                className="px-5 py-2.5 rounded-full bg-[rgb(1,113,227)] hover:bg-blue-600 text-white text-[14px] font-semibold transition-colors cursor-pointer"
              >
                {isEn ? "Submit to Company HR →" : "Enviar Solicitud a RRHH →"}
              </button>
            </div>
          </div>

          {/* Right: Live Amortization Schedule Preview */}
          <div className="space-y-3 lg:pl-6 lg:border-l border-[oklch(0.922_0_0)] dark:border-white/10">
            <p className="text-[14px] font-semibold text-black dark:text-white">
              {isEn ? "Amortization Preview (Node/Express Schedule Engine)" : "Tabla de Amortización (Motor de Cuotas)"}
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-[13px] tabular-nums">
                <thead>
                  <tr className="border-b border-[oklch(0.922_0_0)] dark:border-white/10 text-neutral-500 dark:text-zinc-400">
                    <th className="py-2 font-medium">#</th>
                    <th className="py-2 font-medium">{isEn ? "Principal" : "Capital"}</th>
                    <th className="py-2 font-medium">{isEn ? "Interest" : "Interés"}</th>
                    <th className="py-2 font-medium">{isEn ? "Quota" : "Cuota"}</th>
                    <th className="py-2 font-medium text-right">{isEn ? "Balance" : "Saldo"}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[oklch(0.922_0_0)] dark:divide-white/10">
                  {previewRows.map((r) => (
                    <tr key={r.num} className="text-black dark:text-zinc-200">
                      <td className="py-2 font-mono">{r.num}</td>
                      <td className="py-2 font-mono">${r.principal.toFixed(2)}</td>
                      <td className="py-2 font-mono">${r.interest.toFixed(2)}</td>
                      <td className="py-2 font-mono font-semibold">${r.quota.toFixed(2)}</td>
                      <td className="py-2 font-mono text-right">${r.remaining.toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-[12px] text-neutral-500 dark:text-zinc-400 tabular-nums">
              {isEn ? "Total repayable:" : "Total a pagar:"} <strong>${totalPayable.toFixed(2)}</strong> ·{" "}
              {isEn ? "Payroll impact:" : "Impacto salarial:"} <strong>{debtRatio}%</strong>
            </p>
          </div>
        </div>
      )}

      {/* ROLE 2: COMPANY HR TRAY (RequestTrayCompany) */}
      {role === "rrhh" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 tabular-nums">
            <div className="rounded-2xl p-4 border border-[oklch(0.922_0_0)] dark:border-white/10">
              <p className="text-[12px] text-neutral-500 dark:text-zinc-400">RequestTrayCompany</p>
              <p className="text-[16px] font-bold text-black dark:text-white mt-1">Laura Demo Méndez</p>
              <p className="text-[13px] text-neutral-500 dark:text-zinc-400">Ingeniería · Antigüedad 2.4 años</p>
            </div>
            <div className="rounded-2xl p-4 border border-[oklch(0.922_0_0)] dark:border-white/10">
              <p className="text-[12px] text-neutral-500 dark:text-zinc-400">{isEn ? "Loan & Payroll Deduction" : "Monto y Cuota Planilla"}</p>
              <p className="text-[16px] font-bold text-black dark:text-white mt-1">${amount.toLocaleString()}</p>
              <p className="text-[13px] text-neutral-500 dark:text-zinc-400">
                ${installment.toFixed(2)} × {periods}
              </p>
            </div>
            <div className="rounded-2xl p-4 border border-[oklch(0.922_0_0)] dark:border-white/10">
              <p className="text-[12px] text-neutral-500 dark:text-zinc-400">{isEn ? "Payroll Debt Ratio" : "Capacidad de Endeudamiento"}</p>
              <p className={`text-[16px] font-bold mt-1 ${debtRatio <= 30 ? "text-emerald-600 dark:text-emerald-400" : "text-amber-600"}`}>
                {debtRatio}% · {debtRatio <= 30 ? (isEn ? "Eligible ✓" : "Apto ✓") : isEn ? "Review" : "Revisar"}
              </p>
              <p className="text-[13px] text-neutral-500 dark:text-zinc-400">Límite corporativo: 30%</p>
            </div>
          </div>

          {status === "rrhh-observed" && note && (
            <div className="rounded-xl bg-amber-500/15 border border-amber-500/35 px-4 py-3 text-[13px] text-amber-800 dark:text-amber-200 flex items-center gap-2">
              <AlertTriangle className="size-4 shrink-0" />
              <span>{note}</span>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                setStatus("rrhh-approved");
                setRole("backoffice");
              }}
              className="px-5 py-2.5 rounded-full bg-[rgb(1,113,227)] hover:bg-blue-600 text-white text-[14px] font-semibold transition-colors cursor-pointer"
            >
              {isEn ? "Approve & Route to Backoffice →" : "Aprobar en RRHH y Enviar a Backoffice →"}
            </button>
            <button
              type="button"
              onClick={() => {
                setStatus("rrhh-observed");
                setNote(
                  isEn
                    ? "Observed by HR: Please attach updated payroll certificate before final approval."
                    : "Observación RRHH: Adjuntar colilla actualizada antes de aprobación final."
                );
              }}
              className="px-4 py-2.5 rounded-full bg-amber-500/15 hover:bg-amber-500/25 text-amber-800 dark:text-amber-300 text-[13px] font-semibold cursor-pointer"
            >
              {isEn ? "Observe Application" : "Observar Solicitud"}
            </button>
          </div>
        </div>
      )}

      {/* ROLE 3: NEXT.JS BACKOFFICE DISBURSEMENT */}
      {role === "backoffice" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 tabular-nums">
            <div className="rounded-2xl p-4 border border-[oklch(0.922_0_0)] dark:border-white/10">
              <p className="text-[12px] text-neutral-500 dark:text-zinc-400">Backoffice State</p>
              <p className="font-mono text-[14px] font-bold text-[rgb(1,113,227)] dark:text-[#60A5FA] mt-1">
                {status === "disbursed" ? "disburse-benefits ✓" : status === "rrhh-approved" ? "pending-disburse" : status}
              </p>
            </div>
            <div className="rounded-2xl p-4 border border-[oklch(0.922_0_0)] dark:border-white/10">
              <p className="text-[12px] text-neutral-500 dark:text-zinc-400">{isEn ? "Digital Contract & Notary" : "Contrato Digital y Notaría"}</p>
              <p className="text-[15px] font-semibold text-emerald-600 dark:text-emerald-400 mt-1 inline-flex items-center gap-1.5">
                <FileCheck2 className="size-4" /> @react-pdf/renderer OK
              </p>
            </div>
            <div className="rounded-2xl p-4 border border-[oklch(0.922_0_0)] dark:border-white/10">
              <p className="text-[12px] text-neutral-500 dark:text-zinc-400">{isEn ? "Disbursement Transfer" : "Monto a Desembolsar"}</p>
              <p className="text-[20px] font-bold text-black dark:text-white mt-0.5">${amount.toLocaleString()}.00</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {status !== "disbursed" ? (
              <button
                type="button"
                onClick={() => setStatus("disbursed")}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-[14px] font-semibold transition-colors cursor-pointer"
              >
                <CheckCircle2 className="size-4" />
                <span>{isEn ? "Execute Disbursement (disburse-benefits)" : "Ejecutar Desembolso (disburse-benefits)"}</span>
              </button>
            ) : (
              <div className="flex flex-wrap items-center gap-4">
                <span className="inline-flex items-center gap-2 text-[14px] font-semibold text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 className="size-5" />
                  {isEn ? "Disbursement completed & voucher archived." : "Desembolso ejecutado y comprobante archivado."}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setStatus("draft");
                    setRole("employee");
                  }}
                  className="px-4 py-2 rounded-full bg-black/[0.06] dark:bg-white/10 text-[13px] font-medium text-black dark:text-white cursor-pointer"
                >
                  {isEn ? "Start New Simulation" : "Nueva Simulación"}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
