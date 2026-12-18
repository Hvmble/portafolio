// Interactive 60fps HiDPI HTML5 Physics Force-Graph Canvas for Stack & AWS.
// Real technology nodes float in 3 subtle orbital clusters with genuine spring-return physics,
// cursor repulsion, drag-and-drop manipulation, and glowing relationship edges between connected tools.

export interface GraphTechNode {
  name: string;
  group: 0 | 1 | 2; // 0: Frontend/Mobile, 1: Backend/Data, 2: AWS/IaC/QA
  proof: string;
  topic: "projects" | "me";
  links: string[];
}

interface SimNode extends GraphTechNode {
  x: number;
  y: number;
  homeX: number;
  homeY: number;
  vx: number;
  vy: number;
  r: number;
  pw: number;
  ph: number;
  color: string;
}

const GROUP_COLORS: Record<0 | 1 | 2, string> = {
  0: "#0171E3", // Frontend & Mobile
  1: "#16A34A", // Backend & Data
  2: "#D97706", // AWS, IaC & QA
};

const LINKS_MAP: Record<string, string[]> = {
  // Frontend & Mobile (correlated with each other + backend & Git)
  Flutter: ["Dart", "TypeScript", "Node.js", "Firebase FCM", "Flutter Tests", "Sentry", "Git"],
  Dart: ["Flutter", "Flutter Tests", "Git"],
  "Next.js": ["React.js", "TypeScript", "JavaScript", "Tailwind CSS", "Laravel", "Python", "PostgreSQL", "Node.js", "Git"],
  "React.js": ["Next.js", "JavaScript", "TypeScript", "Tailwind CSS", "Node.js", "Git"],
  TypeScript: ["Next.js", "React.js", "Node.js", "NestJS", "Express", "Astro", "Flutter", "Jest", "Git"],
  JavaScript: ["React.js", "Next.js", "Laravel", "PHP", "CakePHP", "Node.js", "Git"],
  Astro: ["TypeScript", "Tailwind CSS", "Git"],
  "Tailwind CSS": ["Next.js", "React.js", "Astro", "Git"],

  // Backend & Data (Laravel, PostgreSQL, Next.js, PHP & Git all correlated)
  Laravel: ["PHP", "PostgreSQL", "MySQL", "Next.js", "JavaScript", "Docker", "Git", "AWS"],
  PHP: ["Laravel", "CakePHP", "PostgreSQL", "MySQL", "JavaScript", "Docker", "Git"],
  CakePHP: ["PHP", "MySQL", "Python", "JavaScript", "Docker", "Git"],
  "Node.js": ["TypeScript", "Express", "NestJS", "PostgreSQL", "Redis", "Next.js", "React.js", "Flutter", "Jest", "Docker", "Git", "AWS"],
  NestJS: ["Node.js", "TypeScript", "PostgreSQL", "Docker", "Git", "AWS"],
  Express: ["Node.js", "TypeScript", "PostgreSQL", "Redis", "Keycloak", "Playwright", "Git"],
  Keycloak: ["Flutter", "Express", "PostgreSQL", "Docker"],
  PostgreSQL: ["Laravel", "PHP", "Python", "Node.js", "NestJS", "Next.js", "Express", "Keycloak", "Docker", "AWS", "Git"],
  Redis: ["Python", "Node.js", "Express", "PostgreSQL", "Docker", "AWS"],
  MySQL: ["Laravel", "PHP", "CakePHP", "Node.js", "Python", "Git"],
  Python: ["LangGraph", "LangChain", "Next.js", "TypeScript", "PostgreSQL", "Redis", "CakePHP", "MySQL", "Docker", "Git"],
  LangGraph: ["Python", "LangChain", "Next.js", "PostgreSQL", "Redis", "Docker", "Git"],
  LangChain: ["Python", "LangGraph", "PostgreSQL", "Redis", "Next.js", "Git"],

  // AWS (En curso), DevOps & QA (all correlated with the stack)
  AWS: ["Docker", "PostgreSQL", "Redis", "Node.js", "NestJS", "Laravel", "Next.js", "Git"],
  Docker: ["Laravel", "PHP", "CakePHP", "Node.js", "NestJS", "PostgreSQL", "Redis", "Python", "AWS", "Git"],
  Git: ["Laravel", "PHP", "PostgreSQL", "Next.js", "React.js", "TypeScript", "Node.js", "Flutter", "Docker", "AWS"],
  Jest: ["TypeScript", "Node.js", "Express", "Next.js"],
  Playwright: ["Express", "Next.js", "React.js"],
  "Flutter Tests": ["Flutter", "Dart"],
  Sentry: ["Flutter", "Node.js", "Next.js"],
  "Firebase FCM": ["Flutter", "Node.js"],
};

function shortLabel(name: string): string {
  if (name.startsWith("AWS")) return "AWS";
  if (name.startsWith("Keycloak")) return "Keycloak";
  if (name.startsWith("Express")) return "Express";
  return name;
}

export function initStackGraph(
  card: HTMLElement,
  onSelectTech: (name: string, proof: string, topic: "projects" | "me") => void
): void {
  if (card.dataset.graphBound === "true") return;
  card.dataset.graphBound = "true";

  const canvas = card.querySelector<HTMLCanvasElement>("[data-stack-canvas]");
  const techSources = Array.from(card.querySelectorAll<HTMLElement>("[data-tech-pill]"));
  if (!canvas || techSources.length === 0) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const clusterFilterBtns = card.querySelectorAll<HTMLButtonElement>("[data-graph-cluster]");
  let activeCluster: "all" | "0" | "1" | "2" = "all";

  // Build unique clean nodes from the SSR DOM (keeps 100% single source of truth & ES/EN sync)
  const simNodes: SimNode[] = techSources
    .filter((el) => {
      const n = el.dataset.techName || "";
      // Keep the 18 highest-signal interactive nodes on the canvas so it stays airy and legible
      return !/HTML5|Sass|ElastiCache/i.test(n);
    })
    .map((el) => {
      const rawName = el.dataset.techName || "";
      const label = shortLabel(rawName);
      const group = Number(el.dataset.techGroup || "0") as 0 | 1 | 2;
      const proof = el.dataset.techProof || "";
      const topic = (el.dataset.techTopic || "projects") as "projects" | "me";
      const isCore = /Flutter|Next\.js|TypeScript|Node\.js|Laravel|PHP|PostgreSQL|Python|LangGraph|AWS|Git/i.test(label);
      return {
        name: label,
        group,
        proof,
        topic,
        links: LINKS_MAP[label] || [],
        x: 200,
        y: 160,
        homeX: 200,
        homeY: 160,
        vx: 0,
        vy: 0,
        r: isCore ? 28 : 22,
        pw: 64,
        ph: 28,
        color: GROUP_COLORS[group],
      };
    });

  let selectedNode: SimNode = simNodes[0];
  let hoveredNode: SimNode | null = null;
  let draggedNode: SimNode | null = null;
  let pointerX = -999;
  let pointerY = -999;
  let canvasW = 680;
  let canvasH = 310;

  function measurePillSizes() {
    if (!ctx) return;
    const isMobile = canvasW < 520;
    const fontSize = isMobile ? 11 : 12;
    const padX = isMobile ? 18 : 24;
    ctx.font = `600 ${fontSize}px "Inter", system-ui, sans-serif`;
    simNodes.forEach((n) => {
      const tw = ctx.measureText(n.name).width;
      n.pw = Math.max(isMobile ? 48 : 58, tw + padX);
      n.ph = isMobile ? 26 : 28;
    });
  }

  function layoutRowsInBand(list: SimNode[], topY: number, bottomY: number, padX: number, gapX: number, gapY: number) {
    if (list.length === 0) return;
    const usableW = Math.max(120, canvasW - padX * 2);
    const rows: SimNode[][] = [];
    let currentRow: SimNode[] = [];
    let rowW = 0;

    for (const node of list) {
      const needed = currentRow.length === 0 ? node.pw : gapX + node.pw;
      if (currentRow.length > 0 && rowW + needed > usableW) {
        rows.push(currentRow);
        currentRow = [node];
        rowW = node.pw;
      } else {
        currentRow.push(node);
        rowW += needed;
      }
    }
    if (currentRow.length > 0) rows.push(currentRow);

    const rowH = list[0].ph;
    const totalH = rows.length * rowH + Math.max(0, rows.length - 1) * gapY;
    const bandMid = (topY + bottomY) / 2;
    const startY = bandMid - totalH / 2 + rowH / 2;

    rows.forEach((row, rIdx) => {
      const totalRowW = row.reduce((acc, n) => acc + n.pw, 0) + Math.max(0, row.length - 1) * gapX;
      let cursorX = (canvasW - totalRowW) / 2;
      const y = startY + rIdx * (rowH + gapY);
      row.forEach((node) => {
        node.homeX = cursorX + node.pw / 2;
        node.homeY = y;
        node.x = node.homeX;
        node.y = node.homeY;
        cursorX += node.pw + gapX;
      });
    });
  }

  function computeHomes() {
    measurePillSizes();
    const byGroup: Record<0 | 1 | 2, SimNode[]> = { 0: [], 1: [], 2: [] };
    simNodes.forEach((n) => byGroup[n.group].push(n));

    if (canvasW < 520) {
      // Crisp, collision-free horizontal bands on mobile portrait
      const pad = 12;
      const bands: Array<[number, number]> = [
        [24, canvasH * 0.30],
        [canvasH * 0.36, canvasH * 0.69],
        [canvasH * 0.74, canvasH - 12],
      ];
      ([0, 1, 2] as const).forEach((g) => {
        layoutRowsInBand(byGroup[g], bands[g][0], bands[g][1], pad, 8, 9);
      });
      return;
    }

    const centers = [
      { cx: canvasW * 0.19, cy: canvasH * 0.5, rx: canvasW * 0.135, ry: canvasH * 0.33 },
      { cx: canvasW * 0.50, cy: canvasH * 0.5, rx: canvasW * 0.155, ry: canvasH * 0.35 },
      { cx: canvasW * 0.82, cy: canvasH * 0.5, rx: canvasW * 0.135, ry: canvasH * 0.33 },
    ];

    ([0, 1, 2] as const).forEach((g) => {
      const list = byGroup[g];
      const c = centers[g];
      list.forEach((node, idx) => {
        if (idx === 0) {
          node.homeX = c.cx;
          node.homeY = c.cy;
        } else {
          const angle = ((idx - 1) / Math.max(1, list.length - 1)) * Math.PI * 2 - Math.PI / 2;
          const halfW = node.pw / 2 + 8;
          node.homeX = Math.max(halfW, Math.min(canvasW - halfW, c.cx + Math.cos(angle) * c.rx));
          node.homeY = Math.max(30, Math.min(canvasH - 30, c.cy + Math.sin(angle) * c.ry));
        }
        if (node.x === 200 && node.y === 160) {
          node.x = node.homeX;
          node.y = node.homeY;
        }
      });
    });
  }

  function resize() {
    if (!canvas || !ctx) return;
    const rect = canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvasW = rect.width;
    canvasH = rect.height;
    canvas.width = Math.round(canvasW * dpr);
    canvas.height = Math.round(canvasH * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    computeHomes();
  }

  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);

  function selectNode(node: SimNode) {
    selectedNode = node;
    onSelectTech(node.name, node.proof, node.topic);
  }

  function findNodeAt(x: number, y: number): SimNode | null {
    for (let i = simNodes.length - 1; i >= 0; i--) {
      const n = simNodes[i];
      if (activeCluster !== "all" && String(n.group) !== activeCluster) continue;
      if (Math.abs(x - n.x) <= n.pw / 2 + 4 && Math.abs(y - n.y) <= n.ph / 2 + 4) return n;
    }
    return null;
  }

  canvas.addEventListener("pointerdown", (e) => {
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const hit = findNodeAt(x, y);
    if (hit) {
      draggedNode = hit;
      selectNode(hit);
      canvas.setPointerCapture(e.pointerId);
      canvas.style.cursor = "grabbing";
    }
  });

  canvas.addEventListener("pointermove", (e) => {
    const rect = canvas.getBoundingClientRect();
    pointerX = e.clientX - rect.left;
    pointerY = e.clientY - rect.top;
    if (draggedNode) {
      draggedNode.x = Math.max(36, Math.min(canvasW - 36, pointerX));
      draggedNode.y = Math.max(28, Math.min(canvasH - 28, pointerY));
      draggedNode.vx = 0;
      draggedNode.vy = 0;
      return;
    }
    hoveredNode = findNodeAt(pointerX, pointerY);
    canvas.style.cursor = hoveredNode ? "grab" : "default";
  });

  function releaseDrag() {
    draggedNode = null;
    if (canvas) canvas.style.cursor = hoveredNode ? "grab" : "default";
  }

  canvas.addEventListener("pointerup", releaseDrag);
  canvas.addEventListener("pointercancel", releaseDrag);
  canvas.addEventListener("pointerleave", () => {
    pointerX = -999;
    pointerY = -999;
    hoveredNode = null;
    draggedNode = null;
    canvas.style.cursor = "default";
  });

  clusterFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCluster = (btn.dataset.graphCluster || "all") as "all" | "0" | "1" | "2";
      clusterFilterBtns.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      if (activeCluster !== "all") {
        const firstInCluster = simNodes.find((n) => String(n.group) === activeCluster);
        if (firstInCluster) selectNode(firstInCluster);
      }
    });
  });

  // Allow Chat correlation to select any node programmatically
  card.addEventListener("graph:select-tech", ((e: CustomEvent<{ name: string }>) => {
    const raw = e.detail?.name || "";
    const short = shortLabel(raw).toLowerCase();
    const match = simNodes.find(
      (n) => n.name.toLowerCase() === short || raw.toLowerCase().includes(n.name.toLowerCase())
    );
    if (match) {
      activeCluster = "all";
      clusterFilterBtns.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.graphCluster === "all")));
      selectNode(match);
    }
  }) as EventListener);

  const nodeByName = new Map(simNodes.map((n) => [n.name, n]));

  function tick() {
    if (!ctx || !canvas) return;
    const isDark = document.documentElement.classList.contains("dark");
    ctx.clearRect(0, 0, canvasW, canvasH);

    // Physics update (gentle spring-back + pairwise repulsion + cursor ripple)
    if (!reduced) {
      for (let i = 0; i < simNodes.length; i++) {
        const a = simNodes[i];
        if (a === draggedNode) continue;

        // Spring toward home anchor
        a.vx += (a.homeX - a.x) * 0.032;
        a.vy += (a.homeY - a.y) * 0.032;

        // Gentle cursor repulsion
        const cdx = a.x - pointerX;
        const cdy = a.y - pointerY;
        const cdist = Math.hypot(cdx, cdy);
        if (cdist > 1 && cdist < 85 && !draggedNode) {
          const force = ((85 - cdist) / 85) * 0.45;
          a.vx += (cdx / cdist) * force;
          a.vy += (cdy / cdist) * force;
        }

        // Pairwise pill-box collision avoidance (keeps nodes cleanly separated)
        for (let j = i + 1; j < simNodes.length; j++) {
          const b = simNodes[j];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const padX = canvasW < 520 ? 6 : 8;
          const padY = canvasW < 520 ? 6 : 8;
          const overlapX = (a.pw + b.pw) / 2 + padX - Math.abs(dx);
          const overlapY = (a.ph + b.ph) / 2 + padY - Math.abs(dy);
          if (overlapX > 0 && overlapY > 0) {
            const push = 0.28;
            if (overlapX < overlapY) {
              const sx = dx === 0 ? (i % 2 === 0 ? 1 : -1) : Math.sign(dx);
              if (a !== draggedNode) a.vx -= sx * overlapX * push;
              if (b !== draggedNode) b.vx += sx * overlapX * push;
            } else {
              const sy = dy === 0 ? (i % 2 === 0 ? 1 : -1) : Math.sign(dy);
              if (a !== draggedNode) a.vy -= sy * overlapY * push;
              if (b !== draggedNode) b.vy += sy * overlapY * push;
            }
          }
        }

        const halfW = a.pw / 2 + 6;
        const halfH = a.ph / 2 + 6;
        a.vx *= 0.80;
        a.vy *= 0.80;
        a.x = Math.max(halfW, Math.min(canvasW - halfW, a.x + a.vx));
        a.y = Math.max(halfH, Math.min(canvasH - halfH, a.y + a.vy));
      }
    }

    const focus = hoveredNode || selectedNode;

    // Draw relationship edges
    for (const n of simNodes) {
      for (const targetName of n.links) {
        const target = nodeByName.get(targetName);
        if (!target || n.name > target.name) continue;
        const isHighlighted =
          (focus && (focus.name === n.name || focus.name === target.name)) &&
          (activeCluster === "all" || String(n.group) === activeCluster || String(target.group) === activeCluster);

        ctx.beginPath();
        ctx.moveTo(n.x, n.y);
        ctx.lineTo(target.x, target.y);
        if (isHighlighted) {
          ctx.strokeStyle = focus.color;
          ctx.globalAlpha = isDark ? 0.65 : 0.55;
          ctx.lineWidth = 1.8;
        } else {
          ctx.strokeStyle = isDark ? "rgba(255,255,255,0.08)" : "rgba(15,23,42,0.08)";
          ctx.globalAlpha = activeCluster === "all" ? 1 : 0.25;
          ctx.lineWidth = 1;
        }
        ctx.stroke();
      }
    }
    ctx.globalAlpha = 1;

    // Subtle mobile cluster labels for the 3 stacked bands
    if (canvasW < 520) {
      const isEn = document.documentElement.lang === "en";
      const labels = isEn
        ? ["Frontend & Mobile", "Backend & Data", "Cloud (in progress), DevOps & QA"]
        : ["Frontend & Mobile", "Backend & Datos", "Cloud (en curso), DevOps & QA"];
      const bandTops = [16, canvasH * 0.335, canvasH * 0.72];
      ctx.font = '600 10px "Inter", system-ui, sans-serif';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      labels.forEach((lbl, g) => {
        ctx.fillStyle = GROUP_COLORS[g as 0 | 1 | 2];
        ctx.globalAlpha = activeCluster === "all" || activeCluster === String(g) ? 0.85 : 0.25;
        ctx.fillText(lbl.toUpperCase(), canvasW / 2, bandTops[g]);
      });
      ctx.globalAlpha = 1;
    }

    // Draw nodes as sleek typographic pills
    const isMobile = canvasW < 520;
    for (const n of simNodes) {
      const inCluster = activeCluster === "all" || String(n.group) === activeCluster;
      const isSelected = n === selectedNode;
      const isHovered = n === hoveredNode;
      const isNeighbor = focus ? focus.links.includes(n.name) || n.links.includes(focus.name) : false;

      ctx.globalAlpha = !inCluster ? 0.18 : isSelected || isHovered || isNeighbor ? 1 : 0.72;

      const fontSize = isMobile ? 11 : 12;
      ctx.font = `${isSelected ? 700 : 500} ${fontSize}px "Inter", system-ui, sans-serif`;
      const tw = ctx.measureText(n.name).width;
      const pw = Math.max(isMobile ? 48 : 58, tw + (isMobile ? 18 : 24));
      const ph = isSelected ? (isMobile ? 28 : 32) : (isMobile ? 26 : 28);
      n.pw = pw;
      n.ph = ph;

      // Soft halo for focused node
      if (isSelected || isHovered) {
        const grad = ctx.createRadialGradient(n.x, n.y, 4, n.x, n.y, pw * 0.7);
        grad.addColorStop(0, `${n.color}40`);
        grad.addColorStop(1, "transparent");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(n.x, n.y, pw * 0.7, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.beginPath();
      ctx.roundRect(n.x - pw / 2, n.y - ph / 2, pw, ph, ph / 2);
      if (isSelected) {
        ctx.fillStyle = n.color;
        ctx.fill();
        ctx.fillStyle = "#FFFFFF";
      } else {
        ctx.fillStyle = isDark ? "rgba(24, 24, 27, 0.92)" : "rgba(255, 255, 255, 0.92)";
        ctx.fill();
        ctx.strokeStyle = isHovered || isNeighbor ? n.color : isDark ? "rgba(255,255,255,0.14)" : "rgba(15,23,42,0.14)";
        ctx.lineWidth = isHovered || isNeighbor ? 1.5 : 1;
        ctx.stroke();
        ctx.fillStyle = isDark ? "#F4F4F5" : "#18181B";
      }

      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(n.name, n.x, n.y + 0.5);
    }
    ctx.globalAlpha = 1;

    if (document.body.contains(canvas)) {
      requestAnimationFrame(tick);
    } else {
      ro.disconnect();
    }
  }

  selectNode(simNodes[0]);
  requestAnimationFrame(tick);
}
