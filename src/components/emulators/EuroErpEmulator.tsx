import React, { useState } from "react";
import { AlertCircle, CheckCircle2, Database, RefreshCw, Server, Zap } from "lucide-react";
import { usePortfolioLang } from "./usePortfolioLang";
import EmulatorLoginGate from "./EmulatorLoginGate";
import { withBase } from "../../utils/paths";

type StoreKey = "norte" | "centro" | "costa";

interface SkuRow {
  sku: string;
  nameEs: string;
  nameEn: string;
  siesaPrice: number;
  posPrice: number;
  siesaStock: number;
  posStock: number;
  synced: boolean;
  errorCode?: string;
}

const INITIAL_DATA: Record<StoreKey, SkuRow[]> = {
  norte: [
    { sku: "SKU-1042", nameEs: "Arroz Premium 5kg", nameEn: "Premium Rice 5kg", siesaPrice: 8.95, posPrice: 8.95, siesaStock: 142, posStock: 142, synced: true },
    { sku: "SKU-2089", nameEs: "Detergente Líquido 3L", nameEn: "Liquid Detergent 3L", siesaPrice: 12.4, posPrice: 11.9, siesaStock: 38, posStock: 41, synced: false, errorCode: "SIESA_PRICE_DRIFT" },
    { sku: "SKU-3310", nameEs: "Aceite Girasol 1L", nameEn: "Sunflower Oil 1L", siesaPrice: 3.65, posPrice: 3.65, siesaStock: 94, posStock: 94, synced: true },
    { sku: "SKU-7740", nameEs: "Café Molido 500g", nameEn: "Ground Coffee 500g", siesaPrice: 6.8, posPrice: 6.8, siesaStock: 64, posStock: 64, synced: true },
  ],
  centro: [
    { sku: "SKU-1042", nameEs: "Arroz Premium 5kg", nameEn: "Premium Rice 5kg", siesaPrice: 8.95, posPrice: 8.95, siesaStock: 86, posStock: 86, synced: true },
    { sku: "SKU-4418", nameEs: "Leche Entera Six-Pack", nameEn: "Whole Milk Six-Pack", siesaPrice: 7.2, posPrice: 7.2, siesaStock: 61, posStock: 61, synced: true },
    { sku: "SKU-5102", nameEs: "Pasta Artesanal 500g", nameEn: "Artisan Pasta 500g", siesaPrice: 2.35, posPrice: 2.35, siesaStock: 120, posStock: 120, synced: true },
  ],
  costa: [
    { sku: "SKU-2089", nameEs: "Detergente Líquido 3L", nameEn: "Liquid Detergent 3L", siesaPrice: 12.4, posPrice: 12.4, siesaStock: 24, posStock: 24, synced: true },
    { sku: "SKU-6620", nameEs: "Agua Mineral x 12", nameEn: "Mineral Water x 12", siesaPrice: 5.5, posPrice: 5.8, siesaStock: 19, posStock: 25, synced: false, errorCode: "ESB_POS_TIMEOUT" },
    { sku: "SKU-3310", nameEs: "Aceite Girasol 1L", nameEn: "Sunflower Oil 1L", siesaPrice: 3.65, posPrice: 3.65, siesaStock: 73, posStock: 73, synced: true },
  ],
};

export default function EuroErpEmulator() {
  const lang = usePortfolioLang();
  const isEn = lang === "en";
  const [signedIn, setSignedIn] = useState<boolean>(false);
  const [store, setStore] = useState<StoreKey>("norte");
  const [data, setData] = useState<Record<StoreKey, SkuRow[]>>(INITIAL_DATA);
  const [syncing, setSyncing] = useState(false);
  const [selectedSku, setSelectedSku] = useState<string>("SKU-2089");
  const [events, setEvents] = useState<string[]>([
    "[MonitoreoSiesaController] Batch #482 checked · 1 price drift detected in Sucursal Norte",
    "[vtex_sync/scheduler.py] Next SIESA delta sync ready",
  ]);

  const rows = data[store];
  const syncedCount = rows.filter((r) => r.synced).length;
  const healthPct = Math.round((syncedCount / rows.length) * 100);
  const inspected = rows.find((r) => r.sku === selectedSku) || rows[0];

  function simulateDrift() {
    setData((prev) => {
      const list = [...prev[store]];
      const target = { ...list[0] };
      target.posPrice = Number((target.siesaPrice - 0.55).toFixed(2));
      target.posStock = target.siesaStock + 6;
      target.synced = false;
      target.errorCode = "SIESA_PRICE_DRIFT";
      list[0] = target;
      return { ...prev, [store]: list };
    });
    setSelectedSku(rows[0].sku);
    setEvents((prev) => [
      `[ALERT] ${rows[0].sku} price/stock drift on ${store.toUpperCase()} (SIESA != ESB_POS_PTY)`,
      ...prev.slice(0, 4),
    ]);
  }

  function runPythonRetry() {
    setSyncing(true);
    window.setTimeout(() => {
      setData((prev) => ({
        ...prev,
        [store]: prev[store].map((r) => ({
          ...r,
          posPrice: r.siesaPrice,
          posStock: r.siesaStock,
          synced: true,
          errorCode: undefined,
        })),
      }));
      setEvents((prev) => [
        `[vtex_sync/main.py] Reconciled ${rows.length}/${rows.length} SKUs -> ESB_POS_PTY HTTP 200 OK`,
        ...prev.slice(0, 4),
      ]);
      setSyncing(false);
    }, 450);
  }

  if (!signedIn) {
    return (
      <EmulatorLoginGate
        brandName="Eurosupermercados ERP · SIESA"
        logoSrc={withBase("/projects/brands/euro-logo.png")}
        subtitleEs="Inicia sesión en la consola operativa CakePHP para monitorear sincronizaciones SIESA y cajas POS."
        subtitleEn="Sign in to the CakePHP operations console to monitor SIESA ERP syncs and branch POS terminals."
        demoUser="ops.siesa@euro.demo"
        demoRoleEs="Operaciones · Monitoreo ERP e Inventarios"
        demoRoleEn="Operations · ERP & Inventory Sync"
        authBadge="CakePHP · Python · SQL · APIs REST"
        accentHex="#F59E0B"
        onLogin={() => setSignedIn(true)}
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[oklch(0.922_0_0)] dark:border-white/10">
        <div className="flex items-center gap-2.5">
          <img src={withBase("/projects/brands/euro-logo.png")} alt="Eurosupermercados" className="h-5 w-auto object-contain dark:bg-white/95 dark:px-1.5 dark:py-0.5 dark:rounded" />
          <span className="font-mono text-[12px] text-neutral-500 dark:text-zinc-400">ops.siesa@euro.demo</span>
        </div>
        <button type="button" onClick={() => setSignedIn(false)} className="text-[12px] font-medium text-neutral-500 hover:text-black dark:text-zinc-400 dark:hover:text-white cursor-pointer">
          {isEn ? "Sign out" : "Cerrar sesión"}
        </button>
      </div>
      {/* Top Toolbar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-[oklch(0.922_0_0)] dark:border-white/10">
        <div className="inline-flex max-w-full overflow-x-auto items-center p-0.5 rounded-full bg-black/[0.05] dark:bg-white/[0.07] border border-[oklch(0.922_0_0)] dark:border-white/10 self-start">
          {(["norte", "centro", "costa"] as StoreKey[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setStore(key)}
              className={`shrink-0 px-3.5 py-1.5 rounded-full text-[13px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                store === key
                  ? "bg-[rgb(1,113,227)] text-white"
                  : "text-neutral-600 dark:text-zinc-300 hover:text-black dark:hover:text-white"
              }`}
            >
              {key === "norte" ? "Sucursal Norte" : key === "centro" ? "Sucursal Centro" : "Sucursal Costa"}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={simulateDrift}
            className="px-3.5 py-2 rounded-full bg-rose-500/12 hover:bg-rose-500/20 text-rose-700 dark:text-rose-300 text-[13px] font-semibold transition-colors cursor-pointer"
          >
            {isEn ? "Simulate SIESA Drift" : "Simular Fallo SIESA"}
          </button>
          <button
            type="button"
            onClick={runPythonRetry}
            disabled={syncing}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[rgb(1,113,227)] hover:bg-blue-600 text-white text-[13px] font-semibold transition-colors cursor-pointer disabled:opacity-60"
          >
            <RefreshCw className={`size-3.5 ${syncing ? "animate-spin" : ""}`} />
            <span>{syncing ? (isEn ? "Syncing..." : "Sincronizando...") : isEn ? "Run Python Sync Worker" : "Ejecutar Worker Python"}</span>
          </button>
        </div>
      </div>

      {/* Live Metrics Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 tabular-nums">
        <div className="rounded-2xl p-4 border border-[oklch(0.922_0_0)] dark:border-white/10 flex items-center justify-between">
          <div>
            <p className="text-[13px] text-neutral-500 dark:text-zinc-400">{isEn ? "Branch Sync Health" : "Salud de Sincronización"}</p>
            <p className={`text-[26px] font-bold mt-0.5 ${healthPct === 100 ? "text-emerald-600 dark:text-emerald-400" : "text-amber-600 dark:text-amber-400"}`}>
              {healthPct}%
            </p>
          </div>
          <Database className="size-6 text-neutral-400 dark:text-zinc-500" />
        </div>
        <div className="rounded-2xl p-4 border border-[oklch(0.922_0_0)] dark:border-white/10 flex items-center justify-between">
          <div>
            <p className="text-[13px] text-neutral-500 dark:text-zinc-400">{isEn ? "Aligned SKUs" : "SKUs Consistentes"}</p>
            <p className="text-[26px] font-bold text-black dark:text-white mt-0.5">
              {syncedCount} / {rows.length}
            </p>
          </div>
          <Server className="size-6 text-neutral-400 dark:text-zinc-500" />
        </div>
        <div className="rounded-2xl p-4 border border-[oklch(0.922_0_0)] dark:border-white/10 flex items-center justify-between">
          <div>
            <p className="text-[13px] text-neutral-500 dark:text-zinc-400">ESB_POS_PTY Gateway</p>
            <p className="text-[26px] font-bold text-black dark:text-white mt-0.5">42 ms</p>
          </div>
          <Zap className="size-6 text-neutral-400 dark:text-zinc-500" />
        </div>
      </div>

      {/* Main Split: SKU Monitoring Grid + Live JSON Payload Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-6 items-start">
        <div className="divide-y divide-[oklch(0.922_0_0)] dark:divide-white/10 border-y border-[oklch(0.922_0_0)] dark:border-white/10">
          {rows.map((row) => {
            const active = row.sku === inspected.sku;
            return (
              <button
                key={row.sku}
                type="button"
                onClick={() => setSelectedSku(row.sku)}
                className={`w-full text-left py-3.5 px-3 grid grid-cols-2 sm:grid-cols-[1.4fr_100px_100px_130px] gap-2 items-center transition-colors cursor-pointer tabular-nums ${
                  active ? "bg-[rgb(1,113,227)]/[0.06] dark:bg-[#0171E3]/15" : "hover:bg-black/[0.02] dark:hover:bg-white/[0.03]"
                }`}
              >
                <div>
                  <p className="text-[15px] font-semibold text-black dark:text-white">
                    {isEn ? row.nameEn : row.nameEs}
                  </p>
                  <p className="font-mono text-[12px] text-neutral-500 dark:text-zinc-400">
                    {row.sku} · Stock SIESA: {row.siesaStock} / POS: {row.posStock}
                  </p>
                </div>
                <div>
                  <span className="block text-[11px] text-neutral-500 dark:text-zinc-400">SIESA ERP</span>
                  <span className="font-mono text-[14px] font-semibold text-black dark:text-white">
                    ${row.siesaPrice.toFixed(2)}
                  </span>
                </div>
                <div>
                  <span className="block text-[11px] text-neutral-500 dark:text-zinc-400">POS Tienda</span>
                  <span
                    className={`font-mono text-[14px] font-semibold ${
                      row.synced ? "text-black dark:text-white" : "text-rose-600 dark:text-rose-400"
                    }`}
                  >
                    ${row.posPrice.toFixed(2)}
                  </span>
                </div>
                <div className="sm:text-right">
                  {row.synced ? (
                    <span className="inline-flex items-center gap-1 font-mono text-[12px] font-semibold text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 className="size-3.5" /> SYNCED
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 font-mono text-[12px] font-semibold text-rose-600 dark:text-rose-400">
                      <AlertCircle className="size-3.5" /> {row.errorCode}
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Right: CakePHP / Python Worker Inspector */}
        <div className="space-y-4">
          <div className="rounded-2xl bg-[#090D14] text-slate-200 p-4 border border-white/10 space-y-2">
            <p className="font-mono text-[11px] text-sky-400">
              GET /esb-pos-pty/v1/stores/{store}/skus/{inspected.sku}
            </p>
            <pre className="font-mono text-[11px] leading-relaxed text-slate-300 whitespace-pre-wrap break-all m-0">
{JSON.stringify(
  {
    controller: "MonitoreoSiesaController",
    branch: store,
    sku: inspected.sku,
    siesa: { price: inspected.siesaPrice, stock: inspected.siesaStock },
    pos: { price: inspected.posPrice, stock: inspected.posStock },
    status: inspected.synced ? "ALIGNED" : inspected.errorCode,
  },
  null,
  2
)}
            </pre>
          </div>

          <div className="space-y-1.5 font-mono text-[11px] text-neutral-600 dark:text-zinc-400">
            {events.map((ev, idx) => (
              <p key={idx} className="truncate">
                {ev}
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
