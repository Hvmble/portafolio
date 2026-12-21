import React, { useState } from "react";
import {
  CheckCircle2,
  ClipboardList,
  Printer,
  RefreshCw,
  ShoppingBasket,
  Star,
  Truck,
  AlertTriangle,
  MapPin,
} from "lucide-react";
import { usePortfolioLang } from "./usePortfolioLang";
import EmulatorLoginGate from "./EmulatorLoginGate";
import { withBase } from "../../utils/paths";

interface PickingItem {
  sku: string;
  nameEs: string;
  nameEn: string;
  aisleEs: string;
  aisleEn: string;
  qty: string;
  price: number;
  noteEs?: string;
  noteEn?: string;
  status: "pending" | "picked" | "sub";
}

interface OrderRecord {
  id: string;
  client: string;
  express: boolean;
  stationEs: string;
  stationEn: string;
  state: "pending" | "invoiced";
  dispatchStep: number;
  items: PickingItem[];
}

const INITIAL_ORDERS: OrderRecord[] = [
  {
    id: "PED-8421",
    client: "Cliente Demo #104",
    express: true,
    stationEs: "Carnes & Fruver",
    stationEn: "Butcher & Produce",
    state: "pending",
    dispatchStep: 0,
    items: [
      {
        sku: "7701201",
        nameEs: "Aguacate Hass x 3 und",
        nameEn: "Hass Avocado x 3 pcs",
        aisleEs: "Pasillo 1 · Fruver",
        aisleEn: "Aisle 1 · Produce",
        qty: "1 malla",
        price: 3.45,
        noteEs: "Nota cliente: Escoger pintones, no muy maduros.",
        noteEn: "Client note: Pick slightly firm, not overripe.",
        status: "picked",
      },
      {
        sku: "7704412",
        nameEs: "Pechuga fresca bandeja 1kg",
        nameEn: "Fresh Chicken Breast 1kg",
        aisleEs: "Estación Carnes",
        aisleEn: "Butcher Counter",
        qty: "1 und",
        price: 6.9,
        noteEs: "Nota cliente: Solicitar corte en filetes delgados.",
        noteEn: "Client note: Ask Butcher station for thin fillets.",
        status: "pending",
      },
      {
        sku: "7708930",
        nameEs: "Leche deslactosada 1L x 6",
        nameEn: "Lactose-free Milk 1L x 6",
        aisleEs: "Pasillo 4 · Lácteos",
        aisleEn: "Aisle 4 · Dairy",
        qty: "1 pack",
        price: 8.2,
        status: "pending",
      },
      {
        sku: "7705521",
        nameEs: "Pan artesanal multicereal",
        nameEn: "Multigrain Artisan Bread",
        aisleEs: "Panadería",
        aisleEn: "Bakery",
        qty: "2 und",
        price: 4.1,
        status: "pending",
      },
    ],
  },
  {
    id: "PED-8419",
    client: "Cliente Demo #098",
    express: false,
    stationEs: "Abarrotes",
    stationEn: "Groceries",
    state: "invoiced",
    dispatchStep: 3,
    items: [
      {
        sku: "7702210",
        nameEs: "Café molido origen 500g",
        nameEn: "Single-Origin Coffee 500g",
        aisleEs: "Pasillo 6 · Despensa",
        aisleEn: "Aisle 6 · Pantry",
        qty: "2 und",
        price: 9.8,
        status: "picked",
      },
      {
        sku: "7703190",
        nameEs: "Aceite oliva extra virgen 500ml",
        nameEn: "Extra Virgin Olive Oil 500ml",
        aisleEs: "Pasillo 6 · Despensa",
        aisleEn: "Aisle 6 · Pantry",
        qty: "1 und",
        price: 11.5,
        status: "picked",
      },
    ],
  },
];

export default function EuroMovilEmulator() {
  const lang = usePortfolioLang();
  const isEn = lang === "en";
  const [signedIn, setSignedIn] = useState<boolean>(false);
  const [orders, setOrders] = useState<OrderRecord[]>(INITIAL_ORDERS);
  const [selectedId, setSelectedId] = useState<string>(INITIAL_ORDERS[0].id);
  const [printerLog, setPrinterLog] = useState<string[]>([
    "euro-movil · Handheld Shopper #07 online",
    "euro-asignacion · Express queue synced (1 pending)",
  ]);

  const activeOrder = orders.find((o) => o.id === selectedId) || orders[0];
  const verifiedCount = activeOrder.items.filter((i) => i.status !== "pending").length;
  const orderTotal = activeOrder.items.reduce((sum, i) => sum + i.price, 0);

  const dispatchStages = isEn
    ? [
        { label: "Aisle Picking", sub: "euro-movil" },
        { label: "Butcher & Stock", sub: "carnes.html / bodega.php" },
        { label: "Loading Bay", sub: "cargue.html" },
        { label: "GPS Delivery", sub: "gps.html + sms.php" },
      ]
    : [
        { label: "Alistamiento", sub: "euro-movil" },
        { label: "Carnes / Bodega", sub: "carnes.html / bodega.php" },
        { label: "Cargue", sub: "cargue.html" },
        { label: "Ruta GPS", sub: "gps.html + sms.php" },
      ];

  function updateItemStatus(sku: string, next: "picked" | "sub") {
    setOrders((prev) =>
      prev.map((o) => {
        if (o.id !== activeOrder.id) return o;
        return {
          ...o,
          items: o.items.map((it) =>
            it.sku === sku ? { ...it, status: it.status === next ? "pending" : next } : it
          ),
        };
      })
    );
    setPrinterLog((prev) => [
      `${activeOrder.id} · SKU ${sku} -> ${next === "picked" ? "PICKED" : "SUBSTITUTED"}`,
      ...prev.slice(0, 4),
    ]);
  }

  function invoiceOrder() {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === activeOrder.id
          ? {
              ...o,
              state: "invoiced",
              dispatchStep: 2,
              items: o.items.map((it) => (it.status === "pending" ? { ...it, status: "picked" } : it)),
            }
          : o
      )
    );
    setPrinterLog((prev) => [
      `POST facturado.php -> ${activeOrder.id} invoiced ($${orderTotal.toFixed(2)}) · Ticket sent to lista_impresora.php`,
      ...prev.slice(0, 4),
    ]);
  }

  function advanceDispatch() {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === activeOrder.id ? { ...o, dispatchStep: Math.min(3, o.dispatchStep + 1) } : o
      )
    );
    setPrinterLog((prev) => [
      `euro-asignacion -> ${activeOrder.id} dispatched to GPS & SMS notified`,
      ...prev.slice(0, 4),
    ]);
  }

  function resetDemo() {
    setOrders(INITIAL_ORDERS);
    setSelectedId(INITIAL_ORDERS[0].id);
    setPrinterLog(["Demo reset -> Express order PED-8421 ready for Shopper picking"]);
  }

  if (!signedIn) {
    return (
      <EmulatorLoginGate
        brandName={isEn ? "Eurosupermercados Mobile" : "Eurosupermercados Móvil"}
        logoSrc={withBase("/projects/brands/euro-logo.png")}
        subtitleEs="Accede como Shopper en terminal handheld para alistar pedidos del cliente, notas y despacho."
        subtitleEn="Sign in as an in-store handheld Shopper to pick customer orders, notes, and dispatch."
        demoUser="shopper07@euro.demo"
        demoRoleEs="Shopper Handheld · Estación Carnes & Fruver"
        demoRoleEn="Handheld Shopper · Butcher & Produce Station"
        authBadge="Laravel · PHP · JavaScript · Docker"
        accentHex="#B91C1C"
        onLogin={() => setSignedIn(true)}
      />
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[oklch(0.922_0_0)] dark:border-white/10">
        <div className="flex items-center gap-2.5">
          <img src={withBase("/projects/brands/euro-logo.png")} alt="Eurosupermercados" className="h-5 w-auto object-contain dark:bg-white/95 dark:px-1.5 dark:py-0.5 dark:rounded" />
          <span className="font-mono text-[12px] text-neutral-500 dark:text-zinc-400">shopper07@euro.demo</span>
        </div>
        <button type="button" onClick={() => setSignedIn(false)} className="text-[12px] font-medium text-neutral-500 hover:text-black dark:text-zinc-400 dark:hover:text-white cursor-pointer">
          {isEn ? "Sign out" : "Cerrar sesión"}
        </button>
      </div>
    <div className="grid grid-cols-1 lg:grid-cols-[360px_1fr] gap-8 items-start">
      {/* LEFT: REALISTIC SHOPPER HANDHELD TERMINAL (euro-movil) */}
      <div className="mx-auto w-full max-w-[360px] rounded-[34px] p-2.5 bg-zinc-900 border border-zinc-700/80 shadow-[0_24px_60px_rgba(0,0,0,0.35)]">
        <div className="rounded-[26px] bg-white dark:bg-zinc-950 overflow-hidden border border-black/10 dark:border-white/10">
          {/* Handheld App Header */}
          <div className="px-4 py-3 bg-[#B91C1C] text-white flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBasket className="size-4" />
              <div>
                <p className="text-[13px] font-bold leading-tight">Euro Móvil · Shopper</p>
                <p className="text-[11px] text-rose-100/90 font-mono">lista_pedidos.php</p>
              </div>
            </div>
            <button
              type="button"
              onClick={resetDemo}
              title={isEn ? "Reset demo" : "Reiniciar demo"}
              className="p-1.5 rounded-lg bg-white/15 hover:bg-white/25 transition-colors cursor-pointer"
            >
              <RefreshCw className="size-3.5" />
            </button>
          </div>

          {/* Order Queue Switcher (Red Pending Express vs Green Invoiced) */}
          <div className="p-3 bg-neutral-50 dark:bg-zinc-900/80 border-b border-black/10 dark:border-white/10 grid grid-cols-2 gap-2">
            {orders.map((o) => {
              const isSelected = o.id === activeOrder.id;
              const isPend = o.state === "pending";
              return (
                <button
                  key={o.id}
                  type="button"
                  onClick={() => setSelectedId(o.id)}
                  className={`text-left rounded-xl p-2.5 border transition-[border-color,background-color] duration-200 cursor-pointer ${
                    isSelected
                      ? isPend
                        ? "border-rose-500 bg-rose-50 dark:bg-rose-500/15"
                        : "border-emerald-500 bg-emerald-50 dark:bg-emerald-500/15"
                      : "border-black/10 dark:border-white/10 bg-white dark:bg-zinc-900"
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-mono text-[12px] font-bold text-black dark:text-white">{o.id}</span>
                    {o.express && <Star className="size-3.5 text-rose-500 fill-rose-500" />}
                  </div>
                  <p
                    className={`text-[11px] font-semibold mt-0.5 ${
                      isPend ? "text-rose-600 dark:text-rose-400" : "text-emerald-600 dark:text-emerald-400"
                    }`}
                  >
                    {isPend ? (isEn ? "Pending Express" : "Pendiente Express") : isEn ? "Invoiced ✓" : "Facturado ✓"}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Picking Checklist */}
          <div className="p-3.5 space-y-2.5 max-h-[380px] overflow-y-auto">
            <div className="flex items-center justify-between text-[12px] text-neutral-500 dark:text-zinc-400 tabular-nums">
              <span>{activeOrder.client}</span>
              <span>
                {verifiedCount}/{activeOrder.items.length} {isEn ? "picked" : "listos"}
              </span>
            </div>

            {activeOrder.items.map((item) => (
              <div
                key={item.sku}
                className="rounded-xl border border-black/10 dark:border-white/10 p-2.5 space-y-2 bg-white dark:bg-zinc-900/70"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p
                      className={`text-[13px] font-semibold leading-snug ${
                        item.status === "picked"
                          ? "line-through text-neutral-400 dark:text-zinc-500"
                          : "text-black dark:text-white"
                      }`}
                    >
                      {isEn ? item.nameEn : item.nameEs}
                    </p>
                    <p className="text-[11px] text-neutral-500 dark:text-zinc-400 tabular-nums">
                      {isEn ? item.aisleEn : item.aisleEs} · {item.qty} · ${item.price.toFixed(2)}
                    </p>
                  </div>
                </div>

                {/* Real .nota-resaltada yellow client note */}
                {item.noteEs && (
                  <div className="flex items-start gap-1.5 rounded-lg bg-amber-300/40 dark:bg-amber-400/15 border-l-2 border-amber-500 px-2 py-1 text-[11px] text-amber-950 dark:text-amber-200">
                    <AlertTriangle className="size-3.5 shrink-0 mt-0.5" />
                    <span>{isEn ? item.noteEn : item.noteEs}</span>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    onClick={() => updateItemStatus(item.sku, "picked")}
                    className={`py-1.5 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer ${
                      item.status === "picked"
                        ? "bg-emerald-600 text-white"
                        : "bg-black/[0.05] dark:bg-white/[0.08] text-neutral-700 dark:text-zinc-200 hover:bg-emerald-600/15"
                    }`}
                  >
                    {isEn ? "Picked ✓" : "Recolectado ✓"}
                  </button>
                  <button
                    type="button"
                    onClick={() => updateItemStatus(item.sku, "sub")}
                    className={`py-1.5 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer ${
                      item.status === "sub"
                        ? "bg-amber-500 text-black"
                        : "bg-black/[0.05] dark:bg-white/[0.08] text-neutral-700 dark:text-zinc-200 hover:bg-amber-500/20"
                    }`}
                  >
                    {isEn ? "Substitute" : "Sustituir"}
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Action Bar inside Handheld */}
          <div className="p-3 bg-neutral-50 dark:bg-zinc-900 border-t border-black/10 dark:border-white/10">
            {activeOrder.state === "pending" ? (
              <button
                type="button"
                onClick={invoiceOrder}
                className="w-full py-2.5 rounded-xl bg-[rgb(1,113,227)] hover:bg-blue-600 text-white text-[13px] font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer tabular-nums"
              >
                <Printer className="size-4" />
                <span>
                  {isEn ? `Invoice & Print ($${orderTotal.toFixed(2)})` : `Facturar e Imprimir ($${orderTotal.toFixed(2)})`}
                </span>
              </button>
            ) : (
              <div className="flex items-center justify-between text-[12px] text-emerald-600 dark:text-emerald-400 font-semibold px-1">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="size-4" />
                  {isEn ? "Sent to Printer Queue" : "Enviado a Impresora"}
                </span>
                <span className="font-mono">${orderTotal.toFixed(2)}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* RIGHT: DISPATCH & STATION BOARD (euro-asignacion) */}
      <div className="space-y-6">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-[22px] font-bold tracking-tight text-black dark:text-white flex items-center gap-2">
              <Truck className="size-5 text-[rgb(1,113,227)] dark:text-[#60A5FA]" />
              <span>{isEn ? "Live Dispatch Board (euro-asignacion)" : "Tablero de Asignación y Despacho (euro-asignacion)"}</span>
            </h3>
            {activeOrder.state === "invoiced" && activeOrder.dispatchStep < 3 && (
              <button
                type="button"
                onClick={advanceDispatch}
                className="px-4 py-2 rounded-full bg-[rgb(1,113,227)] hover:bg-blue-600 text-white text-[13px] font-semibold transition-colors cursor-pointer"
              >
                {isEn ? "Dispatch to GPS Route →" : "Enviar a Ruta GPS →"}
              </button>
            )}
          </div>
          <p className="text-[15px] text-[oklch(0.373_0.034_259.733)] dark:text-zinc-400">
            {isEn
              ? "Every action on the Shopper handheld updates the warehouse loading bay, thermal printer queue, and customer GPS status."
              : "Cada acción en la terminal del Shopper actualiza en tiempo real la estación de Carnes/Bodega, cola de impresión y despacho GPS."}
          </p>
        </div>

        {/* 4-Stage Pipeline */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {dispatchStages.map((stage, idx) => {
            const done = idx <= activeOrder.dispatchStep;
            const current = idx === activeOrder.dispatchStep;
            return (
              <div
                key={stage.label}
                className={`rounded-2xl p-4 border transition-colors ${
                  done
                    ? "border-emerald-500/40 bg-emerald-500/[0.07] dark:bg-emerald-500/10"
                    : "border-[oklch(0.922_0_0)] dark:border-white/10"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[15px] font-semibold text-black dark:text-white">
                    {idx + 1}. {stage.label}
                  </span>
                  <span
                    className={`font-mono text-[12px] font-semibold ${
                      done ? "text-emerald-600 dark:text-emerald-400" : "text-neutral-400 dark:text-zinc-500"
                    }`}
                  >
                    {current ? (isEn ? "ACTIVE" : "EN CURSO") : done ? "OK ✓" : "WAIT"}
                  </span>
                </div>
                <p className="font-mono text-[12px] text-neutral-500 dark:text-zinc-400 mt-1">{stage.sub}</p>
              </div>
            );
          })}
        </div>

        {/* Thermal Ticket & Real-Time Event Feed */}
        <div className="pt-5 border-t border-[oklch(0.922_0_0)] dark:border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="space-y-2">
            <p className="text-[13px] font-semibold text-black dark:text-white flex items-center gap-1.5">
              <ClipboardList className="size-4 text-[rgb(1,113,227)]" />
              <span>{isEn ? "Order Summary" : "Resumen del Pedido"}</span>
            </p>
            <div className="font-mono text-[12px] space-y-1 text-neutral-600 dark:text-zinc-300 tabular-nums">
              <p>ID: {activeOrder.id} {activeOrder.express ? "· EXPRESS ★" : ""}</p>
              <p>{isEn ? "Station" : "Estación"}: {isEn ? activeOrder.stationEn : activeOrder.stationEs}</p>
              <p>{isEn ? "Total Bill" : "Total Factura"}: ${orderTotal.toFixed(2)}</p>
              <p className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                <MapPin className="size-3.5" />
                {activeOrder.dispatchStep === 3
                  ? isEn
                    ? "Driver en route · SMS delivered"
                    : "Domiciliario en ruta · SMS enviado"
                  : isEn
                    ? "In-store fulfillment active"
                    : "Alistamiento en tienda activo"}
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-[13px] font-semibold text-black dark:text-white">
              {isEn ? "Live Station Events" : "Bitácora de Estaciones"}
            </p>
            <div className="space-y-1.5 font-mono text-[11px] text-neutral-600 dark:text-zinc-400">
              {printerLog.map((line, i) => (
                <p key={i} className="truncate">
                  › {line}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
    </div>
  );
}
