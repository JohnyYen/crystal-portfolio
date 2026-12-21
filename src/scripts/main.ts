/**
 * Crystal Archive interactions, ported from the approved mockup:
 * realm carousel (3D territories, four-phase aether shift, crystal vessel),
 * project dossier modal, chapter reveals, glass sheen and ember canvases.
 */

interface ChapterView {
  index: number;
  chapterLabel: string;
  name: string;
  category: string;
  description: string;
  tech: string[];
  url: string;
  homepage: string;
  stars: number;
  pushedAt: string | null;
  context: string;
  architecture: string;
  outcomes: string;
  tint: string;
}

interface EmberMote {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  alpha: number;
  gold: boolean;
}

interface ShardMote extends EmberMote {
  depth: number;
  angle: number;
  rotSpeed: number;
  phase: number;
  shard: boolean;
}

type RealmPosition = "center" | "left" | "right" | "far-left" | "far-right";

const prefersReducedMotion =
  typeof window.matchMedia === "function" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const DOT_ACTIVE = "carousel-dot h-1.5 w-10 rounded-sm bg-dark-primary transition-all duration-300";
const DOT_IDLE =
  "carousel-dot h-1.5 w-4 rounded-sm bg-dark-outline-variant transition-all duration-300 hover:bg-dark-outline";

// ── Motion budget ─────────────────────────────────────────────────────
// One tier decides how much of the living world runs: narrow screens and
// modest hardware get fewer particles and no pinned archive scene.

type MotionTier = "low" | "high";

function detectMotionTier(): MotionTier {
  if (prefersReducedMotion) return "low";
  const narrow = window.matchMedia("(max-width: 767px)").matches;
  const cores = navigator.hardwareConcurrency ?? 8;
  const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;
  return narrow || cores <= 4 || memory <= 4 ? "low" : "high";
}

const motionTier = detectMotionTier();

// ── One scroll clock for the whole page ───────────────────────────────
// Every scroll-linked effect subscribes here, so the document is read once
// per frame and the sections behave as one continuous camera move.

const scrollState = { y: 0, velocity: 0 };
const scrollSubscribers: Array<() => void> = [];
let scrollTicking = false;
let lastScrollY = 0;

function onScrollFrame(subscriber: () => void): void {
  scrollSubscribers.push(subscriber);
}

function runScrollFrame(): void {
  scrollTicking = false;
  const y = window.scrollY || 0;
  // Smoothed velocity in px/frame: fast travel quickens the easing.
  scrollState.velocity += (y - lastScrollY - scrollState.velocity) * 0.35;
  lastScrollY = y;
  scrollState.y = y;
  for (const subscriber of scrollSubscribers) subscriber();
}

function requestScrollFrame(): void {
  if (scrollTicking) return;
  scrollTicking = true;
  requestAnimationFrame(runScrollFrame);
}

function clamp01(value: number): number {
  return Math.min(1, Math.max(0, value));
}

function pad2(value: number): string {
  return String(value).padStart(2, "0");
}

function replayAnim(element: Element | null, className: string): void {
  if (!(element instanceof HTMLElement)) return;
  element.classList.remove(className);
  void element.offsetWidth;
  element.classList.add(className);
}

function readChapters(): ChapterView[] {
  const node = document.getElementById("realm-data");
  if (!node?.textContent) return [];
  try {
    const parsed: unknown = JSON.parse(node.textContent);
    return Array.isArray(parsed) ? (parsed as ChapterView[]) : [];
  } catch {
    return [];
  }
}

function getRealmPos(index: number, active: number, total: number): RealmPosition {
  let diff = index - active;
  if (diff > total / 2) diff -= total;
  if (diff < -total / 2) diff += total;
  if (diff === 0) return "center";
  if (diff === -1) return "left";
  if (diff === 1) return "right";
  return diff < 0 ? "far-left" : "far-right";
}

function initCarousel(chapters: ChapterView[]): void {
  const stageElement = document.getElementById("carousel-track");
  const slides = Array.from(document.querySelectorAll<HTMLElement>(".realm-layer"));
  const total = slides.length;
  if (!stageElement || total === 0) return;
  const stage: HTMLElement = stageElement;

  const dots = Array.from(document.querySelectorAll<HTMLElement>(".carousel-dot"));
  const sigs = Array.from(document.querySelectorAll<HTMLElement>(".territory-sig"));
  const counter = document.getElementById("carousel-counter");
  const prevBtn = document.getElementById("carousel-prev");
  const nextBtn = document.getElementById("carousel-next");
  const hudChapter = document.getElementById("hud-chapter");
  const hudCategory = document.getElementById("hud-category");
  const hudTitle = document.getElementById("hud-title");
  const hudDesc = document.getElementById("hud-desc");
  const hudSignal = document.getElementById("hud-signal");
  const hudDiscover = document.getElementById("hud-discover");
  const shiftWave = document.getElementById("aether-shift-wave");
  const crystalVessel = document.getElementById("realm-crystal-vessel");
  const crystalRing = document.getElementById("crystal-resonance-ring");
  const sanctumCore = document.getElementById("sanctum-aether-core");
  const sanctumOrb = document.getElementById("sanctum-aether-orb");

  let activeIndex = 0;
  let isShifting = false;
  let shiftSurge = false;
  let targetPx = 0;
  let targetPy = 0;
  let curPx = 0;
  let curPy = 0;

  function setCrystalState(state: string): void {
    crystalVessel?.setAttribute("data-crystal-state", state);
  }

  function triggerCrystalResonance(): void {
    if (!crystalVessel || prefersReducedMotion) return;
    setCrystalState("resonance");
    replayAnim(crystalRing, "is-pulsing");
    replayAnim(sanctumCore, "is-surging");
    window.setTimeout(() => {
      if (!isShifting) setCrystalState("active");
    }, 920);
  }

  function updateHud(index: number): void {
    const item = chapters[index];
    if (!item) return;
    if (hudChapter) hudChapter.textContent = `Chapter ${pad2(index + 1)}`;
    if (hudCategory) {
      const year = item.pushedAt ? item.pushedAt.slice(0, 4) : "";
      hudCategory.textContent = year ? `${item.category} · ${year}` : item.category;
    }
    if (hudTitle) hudTitle.textContent = item.name;
    if (hudDesc) hudDesc.textContent = item.description;
    if (hudSignal) {
      hudSignal.textContent = `★ ${item.stars} · updated ${item.pushedAt ? item.pushedAt.slice(0, 10) : "—"}`;
    }
    hudDiscover?.setAttribute("data-open-modal", String(index));
  }

  function applyPositions(index: number): void {
    activeIndex = ((index % total) + total) % total;
    stage.setAttribute("data-territory", `ch${activeIndex + 1}`);
    const activeChapter = chapters[activeIndex];
    if (sanctumOrb && activeChapter) sanctumOrb.style.backgroundColor = activeChapter.tint;
    slides.forEach((slide, i) => {
      const pos = getRealmPos(i, activeIndex, total);
      slide.setAttribute("data-pos", pos);
      slide.setAttribute("aria-hidden", pos === "far-left" || pos === "far-right" ? "true" : "false");
    });
    dots.forEach((dot, i) => {
      const on = i === activeIndex;
      dot.setAttribute("aria-selected", on ? "true" : "false");
      dot.className = on ? DOT_ACTIVE : DOT_IDLE;
    });
    sigs.forEach((sig) => {
      sig.setAttribute("data-active", sig.getAttribute("data-for") === `ch${activeIndex + 1}` ? "true" : "false");
    });
    if (counter) counter.textContent = `${pad2(activeIndex + 1)} / ${pad2(total)}`;
    document.querySelectorAll<HTMLElement>("[data-index-row]").forEach((row) => {
      row.setAttribute("aria-current", row.getAttribute("data-index-row") === String(activeIndex) ? "true" : "false");
    });
    updateHud(activeIndex);
  }

  function aetherShift(nextIndex: number, dirHint?: number): void {
    const target = ((nextIndex % total) + total) % total;
    if (target === activeIndex || isShifting) return;

    if (prefersReducedMotion) {
      applyPositions(target);
      return;
    }

    isShifting = true;
    const dir = dirHint ?? (target > activeIndex ? 1 : -1);
    stage.style.setProperty("--shift-dir", `${dir * -28}px`);
    stage.setAttribute("data-motion-state", "transition");

    // Phase 1: departure
    stage.setAttribute("data-phase", "departure");
    setCrystalState("dormant");
    shiftSurge = true;

    window.setTimeout(() => {
      // Phase 2: spatial transition
      stage.setAttribute("data-phase", "transit");
      replayAnim(shiftWave, "is-sweeping");
      applyPositions(target);

      window.setTimeout(() => {
        // Phase 3: arrival
        stage.setAttribute("data-phase", "arrival");
        setCrystalState("awakening");
        replayAnim(sanctumCore, "is-surging");

        window.setTimeout(() => {
          // Phase 4: chapter reveal
          stage.setAttribute("data-phase", "reveal");
          stage.setAttribute("data-motion-state", "active");
          replayAnim(hudTitle, "ff-title-anim");

          window.setTimeout(() => {
            stage.removeAttribute("data-phase");
            stage.setAttribute("data-motion-state", "idle");
            setCrystalState("active");
            shiftSurge = false;
            isShifting = false;
          }, 340);
        }, 360);
      }, 380);
    }, 280);
  }

  function goTo(index: number): void {
    aetherShift(index, index > activeIndex ? 1 : -1);
  }

  applyPositions(0);

  prevBtn?.addEventListener("click", () => aetherShift(activeIndex - 1, -1));
  nextBtn?.addEventListener("click", () => aetherShift(activeIndex + 1, 1));
  dots.forEach((dot, i) => dot.addEventListener("click", () => goTo(i)));

  // External drivers (the sticky scroll scene) request a chapter by index.
  stage.addEventListener("realm:goto", (event) => {
    const detail = (event as CustomEvent<number>).detail;
    if (typeof detail === "number") aetherShift(detail);
  });

  crystalVessel?.addEventListener("click", (event) => {
    event.stopPropagation();
    triggerCrystalResonance();
  });
  crystalVessel?.addEventListener("pointerenter", () => {
    if (!isShifting) setCrystalState("resonance");
  });
  crystalVessel?.addEventListener("pointerleave", () => {
    if (!isShifting) setCrystalState("active");
  });

  // Dragging a lateral portal into focus; a drag must not also count as a click.
  let dragStartX: number | null = null;
  let wasDragged = false;

  stage.addEventListener("pointerdown", (event) => {
    if (event.target instanceof Element && event.target.closest("button, a")) return;
    dragStartX = event.clientX;
    wasDragged = false;
  });
  stage.addEventListener("pointerup", (event) => {
    if (dragStartX === null) return;
    const dx = event.clientX - dragStartX;
    dragStartX = null;
    if (Math.abs(dx) > 42) {
      wasDragged = true;
      if (dx < 0) aetherShift(activeIndex + 1, 1);
      else aetherShift(activeIndex - 1, -1);
    }
  });
  stage.addEventListener("pointercancel", () => {
    dragStartX = null;
  });

  slides.forEach((slide, i) => {
    slide.addEventListener("click", (event) => {
      if (event.target instanceof Element && event.target.closest("button, a")) return;
      if (wasDragged) {
        wasDragged = false;
        return;
      }
      const pos = slide.getAttribute("data-pos");
      if (pos === "left") aetherShift(i, -1);
      if (pos === "right") aetherShift(i, 1);
    });
  });

  stage.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      aetherShift(activeIndex + 1, 1);
    }
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      aetherShift(activeIndex - 1, -1);
    }
  });

  if (!prefersReducedMotion) {
    stage.addEventListener("pointerenter", () => {
      if (!isShifting) {
        stage.setAttribute("data-motion-state", "hover");
        setCrystalState("active");
      }
    });
    stage.addEventListener("pointermove", (event) => {
      const rect = stage.getBoundingClientRect();
      const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
      targetPx = nx * 13;
      targetPy = ny * 9;
    });
    stage.addEventListener("pointerleave", () => {
      targetPx = 0;
      targetPy = 0;
      if (!isShifting) {
        stage.setAttribute("data-motion-state", "idle");
        setCrystalState("dormant");
      }
    });
  }

  // Living-world loop: idle camera drift, damped pointer parallax, floating shards.
  const canvas = document.getElementById("coverflow-motes-canvas");
  if (!(canvas instanceof HTMLCanvasElement) || prefersReducedMotion) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let cw = (canvas.width = stage.clientWidth || 1120);
  let ch = (canvas.height = stage.clientHeight || 680);
  window.addEventListener("resize", () => {
    cw = canvas.width = stage.clientWidth || 1120;
    ch = canvas.height = stage.clientHeight || 680;
  });

  const shards: ShardMote[] = Array.from({ length: motionTier === "low" ? 12 : 34 }, () => {
    const depth = 0.35 + Math.random() * 0.65;
    return {
      x: Math.random() * cw,
      y: Math.random() * ch,
      depth,
      r: (0.8 + Math.random() * 1.5) * (0.65 + depth * 0.5),
      vy: -(0.12 + Math.random() * 0.26) * depth,
      vx: (Math.random() - 0.5) * 0.16 * depth,
      angle: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.012,
      alpha: 0.16 + Math.random() * 0.42 * depth,
      phase: Math.random() * Math.PI * 2,
      gold: Math.random() > 0.62,
      shard: Math.random() > 0.62,
    };
  });

  const tick = (now: number): void => {
    const t = now || 0;
    curPx += (targetPx - curPx) * 0.07;
    curPy += (targetPy - curPy) * 0.07;
    const camX = Math.sin(t * 0.00038) * 6;
    const camY = Math.cos(t * 0.00029) * 3.5;
    const camScale = 1.022 + Math.sin(t * 0.00024) * 0.007;
    stage.style.setProperty("--px", `${curPx.toFixed(2)}px`);
    stage.style.setProperty("--py", `${curPy.toFixed(2)}px`);
    stage.style.setProperty("--cam-x", `${camX.toFixed(2)}px`);
    stage.style.setProperty("--cam-y", `${camY.toFixed(2)}px`);
    stage.style.setProperty("--cam-scale", camScale.toFixed(4));

    ctx.clearRect(0, 0, cw, ch);
    const speedBoost = shiftSurge ? 3.5 : 1;
    for (const mote of shards) {
      mote.x += mote.vx * speedBoost;
      mote.y += mote.vy * speedBoost;
      mote.angle += mote.rotSpeed * speedBoost;
      if (mote.y < -12) {
        mote.y = ch + 12;
        mote.x = Math.random() * cw;
      }
      if (mote.x < -12) mote.x = cw + 12;
      if (mote.x > cw + 12) mote.x = -12;

      const drawX = mote.x + curPx * mote.depth * 0.85;
      const drawY = mote.y + curPy * mote.depth * 0.65;
      const pulse = 0.78 + Math.sin(t * 0.0018 + mote.phase) * 0.22;
      const alpha = (mote.alpha * pulse).toFixed(3);
      ctx.fillStyle = mote.gold ? `rgba(201,169,97,${alpha})` : `rgba(143,216,236,${alpha})`;

      if (mote.shard) {
        const size = mote.r * 1.7;
        ctx.save();
        ctx.translate(drawX, drawY);
        ctx.rotate(mote.angle);
        ctx.beginPath();
        ctx.moveTo(0, -size);
        ctx.lineTo(size * 0.6, 0);
        ctx.lineTo(0, size);
        ctx.lineTo(-size * 0.6, 0);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      } else {
        ctx.beginPath();
        ctx.arc(drawX, drawY, mote.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

function initModal(chapters: ChapterView[]): void {
  const modalElement = document.getElementById("project-modal");
  if (!modalElement) return;
  const dialog: HTMLElement = modalElement;

  const banner = document.getElementById("modal-banner");
  const plateBadge = document.getElementById("modal-plate-badge");
  const chapterEl = document.getElementById("modal-chapter");
  const categoryEl = document.getElementById("modal-category");
  const titleEl = document.getElementById("modal-title");
  const descEl = document.getElementById("modal-desc");
  const techEl = document.getElementById("modal-tech");
  const fieldEl = document.getElementById("modal-field");
  const updatedEl = document.getElementById("modal-updated");
  const signalEl = document.getElementById("modal-signal");
  const sourceEl = document.getElementById("modal-source");
  const liveRow = dialog.querySelector<HTMLElement>('[data-dossier-field="live"]');
  const liveEl = document.getElementById("modal-live");
  const counterEl = document.getElementById("modal-counter");
  const prevBtn = document.getElementById("modal-prev");
  const nextBtn = document.getElementById("modal-next");
  const linkEl = document.getElementById("modal-case-study");
  const closeBtn = document.getElementById("modal-close");
  const closeTextBtn = document.getElementById("modal-close-btn");

  let lastFocused: HTMLElement | null = null;
  let closeTimer: number | undefined;
  let currentIndex = 0;
  const exitMs = prefersReducedMotion ? 0 : 200;

  const shortUrl = (url: string): string => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

  function openModal(index: number): void {
    const item = chapters[index];
    if (!item) return;
    if (closeTimer !== undefined) {
      window.clearTimeout(closeTimer);
      closeTimer = undefined;
    }
    const wasClosed = dialog.hidden;
    if (wasClosed) {
      lastFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    }
    currentIndex = index;

    if (banner) {
      banner.style.background = `radial-gradient(ellipse 70% 90% at 50% 30%, ${item.tint}, rgba(9, 11, 19, 0.96) 70%)`;
    }
    dialog.style.setProperty("--tint", item.tint);
    if (plateBadge) plateBadge.textContent = `No. ${pad2(index + 1)} / ${pad2(chapters.length)}`;
    if (chapterEl) chapterEl.textContent = `Chapter ${pad2(index + 1)}`;
    if (categoryEl) categoryEl.textContent = item.category;
    if (titleEl) titleEl.textContent = item.name;
    if (descEl) descEl.textContent = item.description;
    if (fieldEl) fieldEl.textContent = item.tech.length > 0 ? item.tech.join(" · ") : item.category;
    if (updatedEl) updatedEl.textContent = item.pushedAt ? item.pushedAt.slice(0, 10) : "—";
    if (signalEl) signalEl.textContent = `★ ${item.stars}`;
    if (sourceEl instanceof HTMLAnchorElement) {
      sourceEl.href = item.url;
      sourceEl.textContent = shortUrl(item.url);
    }
    if (liveRow && liveEl instanceof HTMLAnchorElement) {
      const live = item.homepage.trim();
      liveRow.hidden = !live;
      if (live) {
        liveEl.href = live;
        liveEl.textContent = shortUrl(live);
      }
    }
    if (counterEl) counterEl.textContent = `${pad2(index + 1)} / ${pad2(chapters.length)}`;

    if (techEl) {
      techEl.replaceChildren(
        ...item.tech.map((tech) => {
          const chip = document.createElement("span");
          chip.className =
            "rounded-sm border border-dark-outline-variant bg-dark-surface-container-low/80 px-2.5 py-1 font-label text-label-sm text-dark-on-surface";
          chip.textContent = tech;
          return chip;
        }),
      );
    }
    if (linkEl instanceof HTMLAnchorElement) linkEl.href = item.url;

    if (!wasClosed) {
      // Navigating between projects: replay the title ceremony only.
      replayAnim(titleEl, "ff-title-anim");
      return;
    }

    dialog.hidden = false;
    dialog.classList.remove("is-closing");
    void dialog.offsetWidth;
    dialog.classList.add("is-open");
    closeBtn?.focus();
  }

  function closeModal(): void {
    if (dialog.hidden || dialog.classList.contains("is-closing")) return;
    dialog.classList.remove("is-open");
    dialog.classList.add("is-closing");
    lastFocused?.focus();
    lastFocused = null;
    closeTimer = window.setTimeout(() => {
      dialog.hidden = true;
      dialog.classList.remove("is-closing");
      closeTimer = undefined;
    }, exitMs);
  }

  function step(delta: number): void {
    if (dialog.hidden || chapters.length === 0) return;
    openModal((currentIndex + delta + chapters.length) % chapters.length);
  }

  document.querySelectorAll<HTMLElement>("[data-open-modal]").forEach((button) => {
    button.addEventListener("click", () => openModal(Number(button.getAttribute("data-open-modal"))));
  });
  closeBtn?.addEventListener("click", closeModal);
  closeTextBtn?.addEventListener("click", closeModal);
  prevBtn?.addEventListener("click", () => step(-1));
  nextBtn?.addEventListener("click", () => step(1));
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) closeModal();
  });

  // While the dialog is open, focus cycles inside it.
  dialog.addEventListener("keydown", (event) => {
    if (event.key !== "Tab") return;
    const focusables = Array.from(
      dialog.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'),
    ).filter((element) => element.getClientRects().length > 0);
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (!first || !last) return;
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  window.addEventListener("keydown", (event) => {
    if (dialog.hidden) return;
    if (event.key === "Escape") {
      closeModal();
      return;
    }
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      step(event.key === "ArrowRight" ? 1 : -1);
    }
  });
}

function initHeroParallax(): void {
  if (prefersReducedMotion) return;
  const hero = document.getElementById("hero-section");
  const crystalWrap = document.getElementById("hero-crystal-wrap");
  const astrolabeWrap = document.getElementById("hero-astrolabe-wrap");
  if (!hero || !crystalWrap) return;

  let crystalY = 0;
  let astrolabeY = 0;
  let crystalOpacity = 1;
  let astrolabeOpacity = 1;

  onScrollFrame(() => {
    const y = Math.max(0, scrollState.y);
    const heroHeight = hero.offsetHeight || 760;
    const progress = clamp01(y / heroHeight);
    // Velocity-aware damping: quick scrolls catch up faster, slow ones drift.
    const speed = Math.min(1, Math.abs(scrollState.velocity) / 42);
    const ease = 0.1 + speed * 0.2;

    crystalY += (y * 0.16 - crystalY) * ease;
    astrolabeY += (y * 0.08 - astrolabeY) * ease;
    crystalOpacity += (1 - progress * 0.72 - crystalOpacity) * ease;
    astrolabeOpacity += (1 - progress * 0.8 - astrolabeOpacity) * ease;

    crystalWrap.style.transform = `translate3d(0, ${crystalY.toFixed(1)}px, 0)`;
    crystalWrap.style.opacity = crystalOpacity.toFixed(3);
    if (astrolabeWrap) {
      astrolabeWrap.style.transform = `translate3d(0, ${astrolabeY.toFixed(1)}px, 0)`;
      astrolabeWrap.style.opacity = astrolabeOpacity.toFixed(3);
    }
  });
}

function initHeroMotes(): void {
  const canvas = document.getElementById("hero-motes-canvas");
  const hero = document.getElementById("hero-section");
  if (!(canvas instanceof HTMLCanvasElement) || !hero) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let w = (canvas.width = hero.clientWidth || 1280);
  let h = (canvas.height = hero.clientHeight || 760);
  window.addEventListener("resize", () => {
    w = canvas.width = hero.clientWidth || 1280;
    h = canvas.height = hero.clientHeight || 760;
  });

  const motes: EmberMote[] = Array.from({ length: motionTier === "low" ? 22 : 56 }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    r: 0.9 + Math.random() * 1.8,
    vy: -(0.2 + Math.random() * 0.45),
    vx: (Math.random() - 0.5) * 0.22,
    alpha: 0.22 + Math.random() * 0.6,
    gold: Math.random() > 0.6,
  }));

  const draw = (advance: boolean): void => {
    ctx.clearRect(0, 0, w, h);
    for (const mote of motes) {
      if (advance) {
        mote.x += mote.vx;
        mote.y += mote.vy;
        if (mote.y < -10) {
          mote.y = h + 10;
          mote.x = Math.random() * w;
        }
      }
      ctx.beginPath();
      ctx.arc(mote.x, mote.y, mote.r, 0, Math.PI * 2);
      ctx.fillStyle = mote.gold ? `rgba(201,169,97,${mote.alpha})` : `rgba(143,216,236,${mote.alpha})`;
      ctx.fill();
    }
  };

  draw(false);
  if (prefersReducedMotion) return;

  const tick = (): void => {
    draw(true);
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

// ── Nav as art direction: labels decode into place ───────────────────
const SCRAMBLE_GLYPHS = "◆◇·ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
const scrambleFrames = new WeakMap<HTMLElement, number>();

function scrambleNavLabel(element: HTMLElement | null): void {
  if (!element || prefersReducedMotion) return;
  const finalText = element.dataset.navText ?? element.textContent ?? "";
  element.dataset.navText = finalText;
  const previous = scrambleFrames.get(element);
  if (previous !== undefined) cancelAnimationFrame(previous);

  const characters = Array.from(finalText);
  const started = performance.now();
  const duration = 480;

  const step = (now: number): void => {
    const progress = clamp01((now - started) / duration);
    const settled = Math.floor(progress * characters.length);
    let output = "";
    for (let i = 0; i < characters.length; i++) {
      const character = characters[i];
      if (character === " ") output += " ";
      else if (i < settled) output += character;
      else output += SCRAMBLE_GLYPHS[Math.floor(Math.random() * SCRAMBLE_GLYPHS.length)];
    }
    element.textContent = output;
    if (progress < 1) {
      scrambleFrames.set(element, requestAnimationFrame(step));
    } else {
      element.textContent = finalText;
      scrambleFrames.delete(element);
    }
  };

  scrambleFrames.set(element, requestAnimationFrame(step));
}

function initNavScramble(): void {
  if (prefersReducedMotion) return;
  document.querySelectorAll<HTMLAnchorElement>("header nav a[href^='#']").forEach((link) => {
    const label = link.querySelector<HTMLElement>("[data-nav-label]");
    if (!label) return;
    link.addEventListener("pointerenter", () => scrambleNavLabel(label));
    link.addEventListener("focus", () => scrambleNavLabel(label));
  });
}

function initChapterObserver(): void {
  const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>("header nav a[href^='#']"));
  const sections = ["archive", "about", "contact"]
    .map((id) => document.getElementById(id))
    .filter((element): element is HTMLElement => element !== null);
  if (sections.length === 0 || !("IntersectionObserver" in window)) return;

  const revealed = new Set<string>();
  let activeNavId = "";

  const setActiveNav = (id: string): void => {
    if (id === activeNavId) return;
    activeNavId = id;
    for (const link of navLinks) {
      const on = link.getAttribute("href") === `#${id}`;
      if (on) {
        link.setAttribute("aria-current", "page");
        scrambleNavLabel(link.querySelector<HTMLElement>("[data-nav-label]"));
      } else {
        link.removeAttribute("aria-current");
      }
    }
  };

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const id = entry.target.id;
        setActiveNav(id);
        if (!prefersReducedMotion && !revealed.has(id)) {
          revealed.add(id);
          const section = entry.target as HTMLElement;
          // Velocity-aware mask reveal: fast travel shortens the ceremony.
          const speed = Math.min(1, Math.abs(scrollState.velocity) / 48);
          section.style.setProperty("--title-reveal-dur", `${Math.round(920 - speed * 440)}ms`);
          section.classList.add("is-revealed");
          replayAnim(section.querySelector(".chapter-flare"), "ff-flare-anim");
        }
      }
    },
    { threshold: 0.15, rootMargin: "-64px 0px -25% 0px" },
  );

  sections.forEach((section) => observer.observe(section));
}

function initActDividers(): void {
  const dividers = Array.from(document.querySelectorAll<HTMLElement>(".act-divider"));
  if (dividers.length === 0) return;

  onScrollFrame(() => {
    const viewport = window.innerHeight || 800;
    for (const divider of dividers) {
      const rect = divider.getBoundingClientRect();
      if (rect.bottom < -viewport * 0.2 || rect.top > viewport * 1.2) continue;
      // The lines draw as the divider crosses the camera, not on a threshold.
      const progress = clamp01((viewport * 0.86 - rect.top) / (viewport * 0.54));
      divider.style.setProperty("--divider-progress", progress.toFixed(3));
    }
  });
}

function initGlassSheen(): void {
  if (prefersReducedMotion) return;
  document.querySelectorAll<HTMLElement>(".glass-sheen").forEach((panel) => {
    panel.addEventListener("mousemove", (event) => {
      const rect = panel.getBoundingClientRect();
      panel.style.setProperty("--mx", `${event.clientX - rect.left}px`);
      panel.style.setProperty("--my", `${event.clientY - rect.top}px`);
    });
  });
}

// ── Living world: per-section color script + shared ambient motes ─────

interface WorldMood {
  r: number;
  g: number;
  b: number;
}

const WORLD_MOODS: Record<string, WorldMood> = {
  hero: { r: 143, g: 216, b: 236 }, // crystal cyan
  archive: { r: 201, g: 169, b: 97 }, // antique gold
  about: { r: 232, g: 229, b: 238 }, // ivory
  contact: { r: 216, g: 160, b: 143 }, // rose-gold
};

function initWorldStage(): void {
  const stage = document.getElementById("world-stage");
  if (!stage) return;

  const tones = Array.from(stage.querySelectorAll<HTMLElement>("[data-world-tone]"));
  const mood: WorldMood = { ...WORLD_MOODS.hero };
  const target: WorldMood = { ...WORLD_MOODS.hero };

  const sectionToWorld: Record<string, string> = {
    "hero-section": "hero",
    archive: "archive",
    about: "about",
    contact: "contact",
  };

  const worlds: Array<{ element: HTMLElement; world: string }> = [];
  for (const [id, world] of Object.entries(sectionToWorld)) {
    const element = document.getElementById(id);
    if (element) worlds.push({ element, world });
  }

  // Inline opacities replace the class-based fade so the color script can be
  // cross-faded continuously by scroll progress instead of section snapshots.
  stage.classList.add("is-continuous");
  onScrollFrame(() => {
    if (worlds.length === 0) return;
    const viewport = window.innerHeight || 800;
    const center = viewport / 2;
    const weights = new Map<string, number>();
    let sum = 0;

    for (const { element, world } of worlds) {
      const rect = element.getBoundingClientRect();
      // Distance from the viewport center to the section's slab: zero while
      // the section owns the middle of the screen, fading out past its edges.
      const distance = rect.top > center ? rect.top - center : center > rect.bottom ? center - rect.bottom : 0;
      const weight = clamp01(1 - distance / (viewport * 0.62));
      if (weight <= 0.001) continue;
      weights.set(world, (weights.get(world) ?? 0) + weight);
      sum += weight;
    }

    if (sum <= 0.001) return;

    target.r = 0;
    target.g = 0;
    target.b = 0;
    let dominantWorld = "";
    let dominantWeight = 0;
    for (const [world, weight] of weights) {
      const normalized = weight / sum;
      const sectionMood = WORLD_MOODS[world] ?? WORLD_MOODS.hero;
      target.r += sectionMood.r * normalized;
      target.g += sectionMood.g * normalized;
      target.b += sectionMood.b * normalized;
      if (normalized > dominantWeight) {
        dominantWeight = normalized;
        dominantWorld = world;
      }
    }

    for (const tone of tones) {
      const id = tone.getAttribute("data-world-tone") ?? "";
      const weight = (weights.get(id) ?? 0) / sum;
      tone.style.opacity = weight.toFixed(3);
      tone.classList.toggle("is-active", id === dominantWorld);
    }
  });

  const canvas = document.getElementById("world-motes");
  if (!(canvas instanceof HTMLCanvasElement)) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const resize = (): void => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  };
  resize();
  window.addEventListener("resize", resize);

  const count = motionTier === "low" ? 10 : window.innerWidth < 640 ? 16 : 30;
  const motes = Array.from({ length: count }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: 0.6 + Math.random() * 1.6,
    vy: -(0.08 + Math.random() * 0.2),
    vx: (Math.random() - 0.5) * 0.08,
    alpha: 0.12 + Math.random() * 0.3,
    phase: Math.random() * Math.PI * 2,
  }));

  const render = (advance: boolean, time: number): void => {
    mood.r += (target.r - mood.r) * 0.02;
    mood.g += (target.g - mood.g) * 0.02;
    mood.b += (target.b - mood.b) * 0.02;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const mote of motes) {
      if (advance) {
        mote.x += mote.vx;
        mote.y += mote.vy;
        if (mote.y < -8) {
          mote.y = canvas.height + 8;
          mote.x = Math.random() * canvas.width;
        }
        if (mote.x < -8) mote.x = canvas.width + 8;
        if (mote.x > canvas.width + 8) mote.x = -8;
      }
      const pulse = 0.75 + Math.sin(time * 0.0012 + mote.phase) * 0.25;
      ctx.beginPath();
      ctx.arc(mote.x, mote.y, mote.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${Math.round(mood.r)}, ${Math.round(mood.g)}, ${Math.round(mood.b)}, ${(
        mote.alpha * pulse
      ).toFixed(3)})`;
      ctx.fill();
    }
  };

  render(false, 0);
  if (prefersReducedMotion) return;

  const tick = (now: number): void => {
    if (!document.hidden) render(true, now);
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

// ── Sticky archive scene: scrolling shifts the realms ─────────────────

function initArchiveScene(): void {
  if (prefersReducedMotion || motionTier !== "high") return;
  const scene = document.getElementById("archive-scene");
  const inner = document.getElementById("archive-scene-inner");
  const stage = document.getElementById("carousel-track");
  const hint = document.getElementById("carousel-hint");
  const total = document.querySelectorAll(".realm-layer").length;
  if (!scene || !inner || !stage || total < 2) return;

  const media = window.matchMedia("(min-width: 768px) and (min-height: 700px)");
  let enabled = false;
  let travel = 0;
  let pauseUntil = 0;

  const readActive = (): number => {
    const territory = stage.getAttribute("data-territory") ?? "";
    const parsed = Number.parseInt(territory.replace(/\D/g, ""), 10);
    return Number.isNaN(parsed) ? 0 : Math.max(0, Math.min(total - 1, parsed - 1));
  };

  // The pinned travel distance only changes on resize or when the scene
  // toggles, so it is measured once instead of on every scroll frame.
  const measure = (): void => {
    travel = scene.offsetHeight - inner.offsetHeight;
  };

  onScrollFrame(() => {
    if (!enabled || performance.now() < pauseUntil || travel <= 0) return;
    const progress = clamp01(-scene.getBoundingClientRect().top / travel);
    const index = Math.min(total - 1, Math.round(progress * (total - 1)));
    if (index !== readActive()) {
      stage.dispatchEvent(new CustomEvent<number>("realm:goto", { detail: index }));
    }
  });

  const sync = (): void => {
    enabled = media.matches;
    scene.classList.toggle("is-scroll-scene", enabled);
    measure();
    if (hint) {
      hint.textContent = enabled
        ? "Scroll to shift realms, or click a portal"
        : "Click side portals, drag, swipe, or use arrows";
    }
  };

  media.addEventListener("change", sync);
  window.addEventListener("resize", measure);
  // A manual interaction wins over the scroll mapping for a moment.
  inner.addEventListener("pointerdown", () => {
    pauseUntil = performance.now() + 2400;
  });
  inner.addEventListener("keydown", () => {
    pauseUntil = performance.now() + 2400;
  });
  sync();
}

// ── Chapter index: the ledger below the realm, synced both ways ───────

function initChapterIndex(): void {
  const stage = document.getElementById("carousel-track");
  if (!stage) return;
  document.querySelectorAll<HTMLAnchorElement>("[data-index-goto]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      const index = Number(link.getAttribute("data-index-goto"));
      stage.dispatchEvent(new CustomEvent<number>("realm:goto", { detail: index }));
      const rect = stage.getBoundingClientRect();
      if (rect.top < 64 || rect.bottom > window.innerHeight) {
        stage.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "center" });
      }
    });
  });
}

// ── HUD behavior: navigation conceals on descent, returns on ascent ───

function initNavHud(): void {
  if (prefersReducedMotion) return;
  const header = document.getElementById("site-header");
  if (!header) return;

  let lastY = window.scrollY;

  onScrollFrame(() => {
    const y = scrollState.y;
    const delta = y - lastY;
    if (Math.abs(delta) < 8) return;
    if (delta > 0 && y > 160) header.classList.add("is-concealed");
    else header.classList.remove("is-concealed");
    lastY = y;
  });
}

// ── Opening-title ceremony: dismiss, skip, and clean up ──────────────

function initOpeningTitle(): void {
  const overlay = document.getElementById("opening-title");
  const root = document.documentElement;
  if (!(overlay instanceof HTMLElement) || !root.classList.contains("opening-armed")) return;

  if (prefersReducedMotion) {
    root.classList.remove("opening-armed");
    overlay.remove();
    return;
  }

  let dismissed = false;

  const finish = (): void => {
    if (dismissed) return;
    dismissed = true;
    window.removeEventListener("pointerdown", skip, true);
    window.removeEventListener("keydown", skip, true);
    root.classList.remove("opening-armed");
    overlay.remove();
  };

  const skip = (): void => {
    if (dismissed) return;
    const current = Number.parseFloat(window.getComputedStyle(overlay).opacity);
    overlay.style.opacity = Number.isFinite(current) ? String(current) : "1";
    overlay.classList.add("is-skipping");
    const fade = overlay.animate([{ opacity: overlay.style.opacity }, { opacity: 0 }], {
      duration: 240,
      easing: "ease-out",
      fill: "forwards",
    });
    fade.addEventListener("finish", finish);
    // Safety net: a skipped ceremony can never outlive its gesture.
    window.setTimeout(finish, 420);
  };

  // Never blocks input: the overlay is pointer-events:none, so any gesture
  // anywhere on the page simply fast-forwards the ceremony.
  window.addEventListener("pointerdown", skip, true);
  window.addEventListener("keydown", skip, true);
  overlay.addEventListener("animationend", (event) => {
    if (event.target === overlay) finish();
  });
  // If the CSS timeline is interrupted, still release the overlay.
  window.setTimeout(finish, 2600);
}

// ── Shared clock wiring ──────────────────────────────────────────────

function initScrollClock(): void {
  window.addEventListener("scroll", requestScrollFrame, { passive: true });
  window.addEventListener("resize", requestScrollFrame);
  requestScrollFrame();
}

const chapters = readChapters();
document.documentElement.dataset.motionTier = motionTier;
try {
  document.documentElement.classList.add("motion-ready");
  initOpeningTitle();
  initCarousel(chapters);
  initChapterIndex();
  initModal(chapters);
  initHeroParallax();
  initHeroMotes();
  initChapterObserver();
  initActDividers();
  initGlassSheen();
  initWorldStage();
  initArchiveScene();
  initNavHud();
  initNavScramble();
  initScrollClock();
} catch (error) {
  // Without the motion layer the page must stay readable, never hidden.
  document.documentElement.classList.remove("motion-ready");
  throw error;
}
