// Tactile micro-interactions aligned with Apple / Linear / Stripe UI physics:
// - Cursor-reactive Spotlight Borders (--mx, --my)
// - Subtle 3D Magnetic Tilt + Specular Glare for project cards (respects prefers-reduced-motion & touch)
// - Sliding Spring Indicator for the floating section micro-dock
// - Live Colombia (America/Bogota) vs Visitor Timezone clock

const REDUCED_MOTION =
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const COARSE_POINTER =
  typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches;

/**
 * Attaches a cursor-tracking spotlight (--mx, --my) to cards with [data-spotlight].
 */
export function bindSpotlight(scope: ParentNode): void {
  if (COARSE_POINTER) return;
  scope.querySelectorAll<HTMLElement>("[data-spotlight]").forEach((el) => {
    if (el.dataset.spotlightBound === "true") return;
    el.dataset.spotlightBound = "true";

    el.addEventListener("pointermove", (e) => {
      const rect = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      el.style.setProperty("--my", `${e.clientY - rect.top}px`);
    });

    el.addEventListener("pointerleave", () => {
      el.style.setProperty("--mx", `-200px`);
      el.style.setProperty("--my", `-200px`);
    });
  });
}

/**
 * Attaches a subtle Apple/Stripe 3D magnetic tilt + specular glare to [data-tilt-card].
 */
export function bindMagneticTilt(scope: ParentNode, maxDeg = 4.2): void {
  if (REDUCED_MOTION || COARSE_POINTER) return;

  scope.querySelectorAll<HTMLElement>("[data-tilt-card]").forEach((card) => {
    if (card.dataset.tiltBound === "true") return;
    card.dataset.tiltBound = "true";

    let rafId: number | null = null;

    card.addEventListener("pointermove", (e) => {
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const rx = (0.5 - py) * maxDeg * 2;
      const ry = (px - 0.5) * maxDeg * 2;

      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-2px)`;
        card.style.setProperty("--gx", `${(px * 100).toFixed(1)}%`);
        card.style.setProperty("--gy", `${(py * 100).toFixed(1)}%`);
      });
    });

    card.addEventListener("pointerleave", () => {
      if (rafId) cancelAnimationFrame(rafId);
      card.style.transform = "";
      card.style.setProperty("--gx", `50%`);
      card.style.setProperty("--gy", `0%`);
    });
  });
}

/**
 * Moves a sliding spring pill indicator under the active dock button.
 */
export function moveDockIndicator(
  dock: HTMLElement | null,
  indicator: HTMLElement | null,
  activeBtn: HTMLElement | null
): void {
  if (!dock || !indicator || !activeBtn) return;
  const dockRect = dock.getBoundingClientRect();
  const btnRect = activeBtn.getBoundingClientRect();
  const left = btnRect.left - dockRect.left + dock.scrollLeft;
  indicator.style.width = `${btnRect.width}px`;
  indicator.style.transform = `translateX(${left}px)`;
  indicator.style.opacity = "1";
}

/**
 * Formats live time in America/Bogota (COT) and visitor local timezone.
 */
export function formatLiveTimes(lang: "es" | "en"): { mauricioTime: string; visitorTime: string; tzShort: string } {
  const now = new Date();
  const locale = lang === "en" ? "en-US" : "es-CO";

  let mauricioTime = "";
  try {
    mauricioTime = new Intl.DateTimeFormat(locale, {
      timeZone: "America/Bogota",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    }).format(now);
  } catch {
    mauricioTime = now.toLocaleTimeString(locale, { hour: "2-digit", minute: "2-digit" });
  }

  const visitorTime = new Intl.DateTimeFormat(locale, {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).format(now);

  let tzShort = "Local";
  try {
    const parts = new Intl.DateTimeFormat(locale, { timeZoneName: "short" }).formatToParts(now);
    tzShort = parts.find((p) => p.type === "timeZoneName")?.value || "Local";
  } catch {}

  return { mauricioTime, visitorTime, tzShort };
}

/**
 * Triggers a clean tactile ripple wave on a clicked Hero quick-card.
 */
export function triggerCardPulse(btn: HTMLElement, accentHex: string): void {
  if (REDUCED_MOTION) return;
  const ripple = document.createElement("span");
  ripple.style.position = "absolute";
  ripple.style.inset = "0";
  ripple.style.borderRadius = "inherit";
  ripple.style.pointerEvents = "none";
  ripple.style.background = `radial-gradient(circle at center, ${accentHex}38 0%, transparent 72%)`;
  ripple.style.animation = "cardPulseOut 0.42s cubic-bezier(0.22, 1, 0.36, 1) forwards";
  btn.appendChild(ripple);
  window.setTimeout(() => ripple.remove(), 450);
}
