import React, { useState } from "react";
import { CheckCircle2, FileText, Lock, ShieldCheck, UploadCloud } from "lucide-react";
import { usePortfolioLang } from "./usePortfolioLang";
import EmulatorLoginGate from "./EmulatorLoginGate";
import { withBase } from "../../utils/paths";

export default function BanistmoEmulator() {
  const lang = usePortfolioLang();
  const isEn = lang === "en";

  const [signedIn, setSignedIn] = useState<boolean>(false);
  const [personType, setPersonType] = useState<"PN" | "PJ">("PN");
  const [step, setStep] = useState<number>(0);
  const [kycProfile, setKycProfile] = useState<"conservador" | "moderado" | "dinamico">("moderado");
  const [throttleCount, setThrottleCount] = useState<number>(1);
  const [annexes, setAnnexes] = useState<Record<string, boolean>>({
    Anexo_01_Apertura: true,
    Anexo_02_Tarjetas_Firmas: true,
    Anexo_11_Corresponsalia: true,
    Consentimiento_Legal: true,
  });
  const [signedHash, setSignedHash] = useState<string | null>(null);

  const selectedAnnexes = Object.entries(annexes)
    .filter(([, active]) => active)
    .map(([name]) => name);
  const totalPages = selectedAnnexes.length * 3 + (personType === "PJ" ? 4 : 1);

  const stepLabels = isEn
    ? ["1. Holder & Co-Holder", "2. Investor Profile", "3. Document Validation", "4. PDF Generator"]
    : ["1. Titular y Cotitular", "2. Perfil Inversionista", "3. Carga y Validación", "4. Generador PDF"];

  function toggleAnnex(key: string) {
    setAnnexes((prev) => ({ ...prev, [key]: !prev[key] }));
    setSignedHash(null);
  }

  function testThrottlePing() {
    setThrottleCount((c) => Math.min(21, c + 1));
  }

  function consolidatePdf() {
    setSignedHash(`sha256:9f4c${personType.toLowerCase()}82e1...b74a`);
  }

  if (!signedIn) {
    return (
      <EmulatorLoginGate
        brandName={isEn ? "Banistmo · Digital Onboarding" : "Banistmo · Vinculación Digital"}
        logoSrc={withBase("/projects/brands/banistmo-logo-white.svg")}
        logoDarkBg={true}
        subtitleEs="Accede al flujo de vinculación digital PN/PJ para explorar el formulario paso a paso y la generación automática de documentos PDF."
        subtitleEn="Sign in to the digital PN/PJ onboarding flow to explore the step-by-step form and automated PDF document generation."
        demoUser="cliente.demo@banistmo.test"
        demoRoleEs="Solicitante Demo · Vinculación Digital"
        demoRoleEn="Demo Applicant · Digital Onboarding"
        authBadge="React · NestJS · PostgreSQL · AWS"
        accentHex="#6366F1"
        onLogin={() => setSignedIn(true)}
      />
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[oklch(0.922_0_0)] dark:border-white/10">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex items-center rounded-lg bg-[#090D14] px-2.5 py-1">
            <img src={withBase("/projects/brands/banistmo-logo-white.svg")} alt="Banistmo" className="h-4 w-auto object-contain" />
          </span>
          <span className="font-mono text-[12px] text-neutral-500 dark:text-zinc-400">cliente.demo@banistmo.test</span>
        </div>
        <button type="button" onClick={() => setSignedIn(false)} className="text-[12px] font-medium text-neutral-500 hover:text-black dark:text-zinc-400 dark:hover:text-white cursor-pointer">
          {isEn ? "Sign out" : "Cerrar sesión"}
        </button>
      </div>
    <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-8 items-start">
      {/* LEFT: INTERACTIVE DIGITAL ONBOARDING WIZARD */}
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[oklch(0.922_0_0)] dark:border-white/10">
          <div className="inline-flex max-w-full overflow-x-auto items-center p-0.5 rounded-full bg-black/[0.05] dark:bg-white/[0.07] border border-[oklch(0.922_0_0)] dark:border-white/10">
            <button
              type="button"
              onClick={() => {
                setPersonType("PN");
                setSignedHash(null);
              }}
              className={`shrink-0 px-3.5 py-1.5 rounded-full text-[13px] font-medium cursor-pointer whitespace-nowrap ${
                personType === "PN" ? "bg-[rgb(1,113,227)] text-white" : "text-neutral-600 dark:text-zinc-300"
              }`}
            >
              {isEn ? "Natural Person (PN)" : "Persona Natural (PN)"}
            </button>
            <button
              type="button"
              onClick={() => {
                setPersonType("PJ");
                setSignedHash(null);
              }}
              className={`shrink-0 px-3.5 py-1.5 rounded-full text-[13px] font-medium cursor-pointer whitespace-nowrap ${
                personType === "PJ" ? "bg-[rgb(1,113,227)] text-white" : "text-neutral-600 dark:text-zinc-300"
              }`}
            >
              {isEn ? "Legal Entity (PJ)" : "Persona Jurídica (PJ)"}
            </button>
          </div>

          <span className="font-mono text-[12px] text-neutral-500 dark:text-zinc-400">
            NestJS + TypeORM + pdf-lib
          </span>
        </div>

        {/* 4 Step Selectors */}
        <div className="grid grid-cols-2 gap-2">
          {stepLabels.map((label, idx) => (
            <button
              key={label}
              type="button"
              onClick={() => setStep(idx)}
              className={`px-3.5 py-2.5 rounded-xl border text-left text-[13px] font-semibold transition-colors cursor-pointer ${
                step === idx
                  ? "border-[rgb(1,113,227)] bg-[rgb(1,113,227)]/10 text-[rgb(1,113,227)] dark:text-[#60A5FA]"
                  : "border-[oklch(0.922_0_0)] dark:border-white/10 text-neutral-600 dark:text-zinc-400 hover:border-black/25 dark:hover:border-white/25"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Step Content */}
        <div className="space-y-5 pt-2">
          {step === 0 && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[14px]">
                <div className="rounded-2xl p-4 border border-[oklch(0.922_0_0)] dark:border-white/10">
                  <p className="text-[12px] text-neutral-500 dark:text-zinc-400">
                    {isEn ? "Primary Applicant" : "Titular Principal"}
                  </p>
                  <p className="font-semibold text-black dark:text-white mt-1">
                    {personType === "PN" ? "Andrés Demo Salgado" : "Inversiones Demo S.A."}
                  </p>
                  <p className="font-mono text-[12px] text-neutral-500 dark:text-zinc-400 mt-0.5">
                    {personType === "PN" ? "ID: 8-DEMO-4920" : "RUC: 155-DEMO-2026"}
                  </p>
                </div>
                <div className="rounded-2xl p-4 border border-[oklch(0.922_0_0)] dark:border-white/10">
                  <p className="text-[12px] text-neutral-500 dark:text-zinc-400">
                    {isEn ? "Co-Holders & Beneficiaries" : "Cotitulares y Beneficiarios"}
                  </p>
                  <p className="font-semibold text-black dark:text-white mt-1">
                    {personType === "PN" ? "1 Cotitular · 1 Beneficiario" : "2 Dignatarios · 1 Beneficiario Final"}
                  </p>
                  <p className="text-[12px] text-emerald-600 dark:text-emerald-400 mt-0.5">
                    CotitularModule + NaturalBeneficiary ✓
                  </p>
                </div>
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="space-y-4">
              <p className="text-[14px] font-semibold text-black dark:text-white">
                {isEn ? "Select Investor Risk Profile (SurveysModule)" : "Perfil de Riesgo Inversionista (SurveysModule)"}
              </p>
              <div className="grid grid-cols-3 gap-2">
                {(["conservador", "moderado", "dinamico"] as const).map((prof) => (
                  <button
                    key={prof}
                    type="button"
                    onClick={() => setKycProfile(prof)}
                    className={`py-2.5 px-3 rounded-xl border text-[13px] font-semibold capitalize cursor-pointer ${
                      kycProfile === prof
                        ? "border-[rgb(1,113,227)] bg-[rgb(1,113,227)]/10 text-[rgb(1,113,227)] dark:text-[#60A5FA]"
                        : "border-[oklch(0.922_0_0)] dark:border-white/10 text-neutral-600 dark:text-zinc-300"
                    }`}
                  >
                    {prof}
                  </button>
                ))}
              </div>
              <p className="text-[13px] text-neutral-500 dark:text-zinc-400">
                {isEn ? "Applicant financial profile and origin of funds validated ✓" : "Perfil financiero y datos de vinculación validados ✓"}
              </p>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div className="rounded-2xl p-4 border border-[oklch(0.922_0_0)] dark:border-white/10 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-black dark:text-white">
                    <ShieldCheck className="size-4 text-[rgb(1,113,227)]" />
                    {isEn ? "Backend API Validation (NestJS)" : "Validación de Datos en Backend (NestJS)"}
                  </span>
                  <button
                    type="button"
                    onClick={testThrottlePing}
                    className="px-3 py-1 rounded-full bg-[rgb(1,113,227)] text-white text-[12px] font-semibold cursor-pointer"
                  >
                    {isEn ? "Validate Payload" : "Validar Solicitud"}
                  </button>
                </div>
                <div className="font-mono text-[12px] space-y-1 text-neutral-600 dark:text-zinc-300 tabular-nums">
                  <p>{isEn ? "Schema & required fields check · PostgreSQL ready" : "Verificación de campos requeridos · PostgreSQL listo"}</p>
                  <p>
                    {isEn ? "Checks executed:" : "Validaciones ejecutadas:"}{" "}
                    <strong className="text-emerald-600 dark:text-emerald-400">
                      {throttleCount} (200 OK)
                    </strong>
                  </p>
                </div>
              </div>

              <div className="rounded-2xl p-4 border border-[oklch(0.922_0_0)] dark:border-white/10 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <UploadCloud className="size-5 text-emerald-500 shrink-0" />
                  <div className="text-[13px]">
                    <p className="font-semibold text-black dark:text-white">
                      {isEn ? "Cloud Document Storage (AWS)" : "Almacenamiento Documental (AWS)"}
                    </p>
                    <p className="text-neutral-500 dark:text-zinc-400">
                      {isEn ? "Files attached and ready for automated PDF assembly" : "Soportes adjuntados y listos para ensamblar el expediente PDF"}
                    </p>
                  </div>
                </div>
                <Lock className="size-4 text-emerald-500 shrink-0" />
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-3">
              <p className="text-[14px] font-semibold text-black dark:text-white">
                {isEn ? "Select Regulatory Annexes to Merge (pdf-lib)" : "Selecciona los Anexos Legales a Consolidar (pdf-lib)"}
              </p>
              <div className="space-y-2">
                {Object.keys(annexes).map((key) => (
                  <label
                    key={key}
                    className="flex items-center justify-between gap-3 rounded-xl border border-[oklch(0.922_0_0)] dark:border-white/10 px-3.5 py-2.5 cursor-pointer hover:border-[rgb(1,113,227)]/50 transition-colors"
                  >
                    <span className="flex items-center gap-2.5 text-[13px] font-mono text-black dark:text-zinc-200">
                      <input
                        type="checkbox"
                        checked={annexes[key]}
                        onChange={() => toggleAnnex(key)}
                        className="accent-[rgb(1,113,227)]"
                      />
                      <span>
                        {key}_{personType}.pdf
                      </span>
                    </span>
                    <span className="text-[12px] text-neutral-500 dark:text-zinc-400">3 págs</span>
                  </label>
                ))}
              </div>
            </div>
          )}

          <div className="flex items-center justify-between pt-2">
            {step > 0 ? (
              <button
                type="button"
                onClick={() => setStep((s) => Math.max(0, s - 1))}
                className="px-4 py-2 rounded-full bg-black/[0.06] dark:bg-white/10 text-[13px] font-medium text-black dark:text-white cursor-pointer"
              >
                ← {isEn ? "Previous" : "Anterior"}
              </button>
            ) : (
              <span />
            )}

            {step < 3 ? (
              <button
                type="button"
                onClick={() => setStep((s) => Math.min(3, s + 1))}
                className="px-5 py-2 rounded-full bg-[rgb(1,113,227)] hover:bg-blue-600 text-white text-[13px] font-semibold cursor-pointer"
              >
                {isEn ? "Next Step →" : "Siguiente Paso →"}
              </button>
            ) : (
              <button
                type="button"
                onClick={consolidatePdf}
                className="px-5 py-2 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-[13px] font-semibold cursor-pointer"
              >
                {isEn ? "Consolidate & Sign PDF" : "Consolidar y Firmar PDF"}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* RIGHT: LIVE VISUAL LEGAL PDF DOCUMENT SHEET */}
      <div className="rounded-2xl bg-white dark:bg-zinc-950 border border-[oklch(0.922_0_0)] dark:border-white/15 shadow-[0_20px_50px_rgba(0,0,0,0.08)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.5)] p-6 space-y-5">
        <div className="flex items-center justify-between gap-2 pb-4 border-b border-[oklch(0.922_0_0)] dark:border-white/10">
          <div className="flex items-center gap-2.5">
            <FileText className="size-5 text-[rgb(1,113,227)]" />
            <div>
              <p className="font-mono text-[13px] font-bold text-black dark:text-white">
                consolidated_{personType.toLowerCase()}_demo.pdf
              </p>
              <p className="text-[12px] text-neutral-500 dark:text-zinc-400 tabular-nums">
                {selectedAnnexes.length} anexos · {totalPages} {isEn ? "pages" : "páginas"} · KYC {kycProfile}
              </p>
            </div>
          </div>
          <span className="font-mono text-[11px] font-semibold text-neutral-500 dark:text-zinc-400">PDF/A</span>
        </div>

        {/* Visual Mock Document Contents */}
        <div className="space-y-2.5">
          <p className="text-[12px] font-semibold text-neutral-500 dark:text-zinc-400">
            {isEn ? "Merged Dossier Structure" : "Estructura del Expediente Consolidado"}
          </p>
          <div className="space-y-1.5">
            {selectedAnnexes.map((a, idx) => (
              <div
                key={a}
                className="flex items-center justify-between rounded-lg bg-black/[0.03] dark:bg-white/[0.04] px-3 py-2 font-mono text-[12px] text-black dark:text-zinc-200 tabular-nums"
              >
                <span>
                  {idx + 1}. {a}_{personType}.pdf
                </span>
                <span className="text-emerald-600 dark:text-emerald-400">Merged ✓</span>
              </div>
            ))}
          </div>
        </div>

        {/* Signature Block */}
        <div className="pt-4 border-t border-dashed border-[oklch(0.85_0_0)] dark:border-white/15 space-y-2">
          {signedHash ? (
            <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/35 p-3 space-y-1">
              <p className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-emerald-700 dark:text-emerald-300">
                <CheckCircle2 className="size-4" />
                {isEn ? "Signed & Stored in AWS S3" : "Firmado y Custodiado en AWS S3"}
              </p>
              <p className="font-mono text-[11px] text-neutral-600 dark:text-zinc-400">{signedHash}</p>
            </div>
          ) : (
            <p className="text-[13px] text-neutral-500 dark:text-zinc-400">
              {isEn
                ? "Complete step 4 and click Consolidate & Sign PDF to generate the final SHA-256 checksum."
                : "Completa el paso 4 y pulsa Consolidar y Firmar PDF para generar la firma SHA-256 final."}
            </p>
          )}
        </div>
      </div>
    </div>
    </div>
  );
}
