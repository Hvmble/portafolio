// Interactive 3D Draggable Card Deck / Coverflow controller for Projects.
// Supports mouse/touch drag with threshold snap, side-card click, keyboard Left/Right navigation,
// category filtering, and clean problem/solution inspection without nested card cages.

export function initProjectDeck(card: HTMLElement): void {
  if (card.dataset.deckBound === "true") return;
  card.dataset.deckBound = "true";

  const stage = card.querySelector<HTMLElement>("[data-deck-stage]");
  const allSlides = Array.from(card.querySelectorAll<HTMLElement>("[data-deck-slide]"));
  const filterBtns = card.querySelectorAll<HTMLButtonElement>("[data-proj-filter]");
  const prevBtn = card.querySelector<HTMLButtonElement>("[data-deck-prev]");
  const nextBtn = card.querySelector<HTMLButtonElement>("[data-deck-next]");
  const counterEl = card.querySelector<HTMLElement>("[data-deck-counter]");
  const titleEl = card.querySelector<HTMLElement>("[data-deck-title]");
  const descEl = card.querySelector<HTMLElement>("[data-deck-desc]");
  const stackEl = card.querySelector<HTMLElement>("[data-deck-stack]");
  const problemEl = card.querySelector<HTMLElement>("[data-deck-problem]");
  const solutionEl = card.querySelector<HTMLElement>("[data-deck-solution]");
  const liveLink = card.querySelector<HTMLAnchorElement>("[data-deck-live]");
  const matchNote = card.querySelector<HTMLElement>("[data-deck-match]");

  if (!stage || allSlides.length === 0) return;

  let visibleSlides = [...allSlides];
  let activeIdx = 0;
  let dragStartX = 0;
  let dragDeltaX = 0;
  let isDragging = false;

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function updateDetails(slide: HTMLElement) {
    if (titleEl) titleEl.textContent = slide.dataset.pmTitle || "";
    if (descEl) descEl.textContent = slide.dataset.pmDesc || "";
    if (problemEl) problemEl.textContent = slide.dataset.pmProblem || "";
    if (solutionEl) solutionEl.textContent = slide.dataset.pmSolution || "";
    if (stackEl) {
      stackEl.textContent = (slide.dataset.pmStack || "").split("|").filter(Boolean).join(" · ");
    }
    if (liveLink) liveLink.href = slide.dataset.pmLink || "#";
    if (counterEl) {
      counterEl.textContent = `${activeIdx + 1} / ${visibleSlides.length}`;
    }
    if (matchNote) {
      matchNote.classList.toggle("hidden", slide.dataset.isMatch !== "true");
    }
  }

  function layoutSlides(extraOffsetPx = 0) {
    const count = visibleSlides.length;
    if (count === 0) return;
    activeIdx = ((activeIdx % count) + count) % count;

    allSlides.forEach((s) => {
      if (!visibleSlides.includes(s)) {
        s.style.opacity = "0";
        s.style.pointerEvents = "none";
        s.style.transform = "translate3d(0, 0, -240px) scale(0.75)";
        s.setAttribute("aria-hidden", "true");
      }
    });

    const stageW = stage ? stage.getBoundingClientRect().width : 640;
    const isNarrow = stageW < 520;
    const spread = isNarrow ? Math.min(stageW * 0.62, 230) : Math.min(stageW * 0.42, 290);

    visibleSlides.forEach((slide, idx) => {
      let rel = idx - activeIdx;
      // Shortest circular distance for wrap-around feel when >= 3 items
      if (count >= 3) {
        if (rel > count / 2) rel -= count;
        if (rel < -count / 2) rel += count;
      }

      const absRel = Math.abs(rel);
      const isCenter = rel === 0;
      const dragNorm = extraOffsetPx / Math.max(220, spread);
      const shiftedRel = rel + dragNorm;

      const tx = shiftedRel * spread;
      const tz = -Math.min(Math.abs(shiftedRel), 2) * 110;
      const rotY = reduced ? 0 : Math.max(-22, Math.min(22, -shiftedRel * 16));
      const scale = Math.max(0.76, 1 - Math.abs(shiftedRel) * 0.14);
      const opacity = absRel > 1.5 ? 0 : Math.max(0.32, 1 - absRel * 0.48);

      slide.style.zIndex = String(20 - Math.round(absRel * 5));
      slide.style.opacity = String(opacity);
      slide.style.pointerEvents = absRel <= 1 ? "auto" : "none";
      slide.style.transform = `translate3d(${tx.toFixed(1)}px, 0, ${tz.toFixed(1)}px) rotateY(${rotY.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
      slide.dataset.active = String(isCenter);
      slide.setAttribute("aria-hidden", String(!isCenter));
    });

    updateDetails(visibleSlides[activeIdx]);
  }

  function go(delta: number) {
    if (visibleSlides.length <= 1) return;
    activeIdx = (activeIdx + delta + visibleSlides.length) % visibleSlides.length;
    layoutSlides(0);
  }

  // Click side card to bring it smoothly to center
  allSlides.forEach((slide) => {
    slide.addEventListener("click", (e) => {
      if (Math.abs(dragDeltaX) > 10) {
        e.preventDefault();
        return;
      }
      const idx = visibleSlides.indexOf(slide);
      if (idx !== -1 && idx !== activeIdx) {
        e.preventDefault();
        activeIdx = idx;
        layoutSlides(0);
      }
    });
  });

  // Pointer drag with smooth spring snap
  stage.addEventListener("pointerdown", (e) => {
    if ((e.target as HTMLElement).closest("a, button")) return;
    isDragging = true;
    dragStartX = e.clientX;
    dragDeltaX = 0;
    stage.classList.add("is-dragging");
    stage.setPointerCapture(e.pointerId);
  });

  stage.addEventListener("pointermove", (e) => {
    if (!isDragging) return;
    dragDeltaX = e.clientX - dragStartX;
    layoutSlides(dragDeltaX);
  });

  function finishDrag() {
    if (!isDragging) return;
    isDragging = false;
    stage?.classList.remove("is-dragging");
    if (dragDeltaX < -55) {
      go(1);
    } else if (dragDeltaX > 55) {
      go(-1);
    } else {
      layoutSlides(0);
    }
    window.setTimeout(() => {
      dragDeltaX = 0;
    }, 30);
  }

  stage.addEventListener("pointerup", finishDrag);
  stage.addEventListener("pointercancel", finishDrag);

  prevBtn?.addEventListener("click", () => go(-1));
  nextBtn?.addEventListener("click", () => go(1));

  // Keyboard Left / Right when focused inside stage
  card.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      go(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(-1);
    }
  });

  // Connected Segmented Category Filter
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const cat = btn.dataset.projFilter || "all";
      filterBtns.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      visibleSlides =
        cat === "all" ? [...allSlides] : allSlides.filter((s) => s.dataset.projCat === cat);
      activeIdx = 0;
      layoutSlides(0);
    });
  });

  // Expose custom focus event so Chat search correlation can jump straight to a matched project
  card.addEventListener("deck:focus-project", ((e: CustomEvent<{ title: string }>) => {
    const title = e.detail?.title;
    if (!title) return;
    // Reset filter to all
    const allBtn = card.querySelector<HTMLButtonElement>('[data-proj-filter="all"]');
    filterBtns.forEach((b) => b.setAttribute("aria-pressed", String(b === allBtn)));
    visibleSlides = [...allSlides];
    allSlides.forEach((s) => {
      s.dataset.isMatch = String(s.dataset.pmTitle === title);
    });
    const idx = visibleSlides.findIndex((s) => s.dataset.pmTitle === title);
    if (idx !== -1) {
      activeIdx = idx;
      layoutSlides(0);
    }
  }) as EventListener);

  const ro = new ResizeObserver(() => layoutSlides(0));
  ro.observe(stage);
  layoutSlides(0);
}
