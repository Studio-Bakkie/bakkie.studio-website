// Paginaovergang: de glazen bol vliegt naar de dichtstbijzijnde rand en vult het scherm.
// Daarna laadt de volgende pagina en zoomt de inhoud in. Statische meerpaginasite, dus de
// "in"-fase wordt via sessionStorage naar de volgende pagina doorgegeven.

const STORAGE_KEY = "bakkie-page-transition";

type Mode = "orbs" | "fade";

interface OrbPlan {
  left: number;
  top: number;
  size: number;
  dx: number;
  dy: number;
  scale: number;
  pushX: number;
  pushY: number;
}

interface Pending {
  mode: Mode;
  lite: boolean;
  out: number;
  in: number;
  orb: OrbPlan | null;
}

const TIMING = {
  orbs: { out: 760, in: 560 },
  lite: { out: 600, in: 460 },
  fade: { out: 220, in: 260 },
} as const;

interface Rect {
  left: number;
  top: number;
  width: number;
  height: number;
}

function toRect(element: Element | null): Rect | null {
  if (!element) return null;
  const { left, top, width, height } = element.getBoundingClientRect();
  return width > 0 && height > 0 ? { left, top, width, height } : null;
}

function isLowPower() {
  const { deviceMemory } = navigator as Navigator & { deviceMemory?: number };
  return (
    window.innerWidth < 640 ||
    (navigator.hardwareConcurrency ?? 8) <= 4 ||
    (deviceMemory !== undefined && deviceMemory <= 2)
  );
}

// Zet het midden van de bol op de dichtstbijzijnde schermrand en schaalt tot de straal de verste hoek haalt.
function flyToNearestEdge(cx: number, cy: number, radius: number) {
  const width = window.innerWidth;
  const height = window.innerHeight;
  const edges = [
    { distance: cx, x: 0, y: cy },
    { distance: width - cx, x: width, y: cy },
    { distance: cy, x: cx, y: 0 },
    { distance: height - cy, x: cx, y: height },
  ];
  const nearest = edges.reduce((best, edge) => (edge.distance < best.distance ? edge : best));
  const farthestCorner = Math.hypot(Math.max(nearest.x, width - nearest.x), Math.max(nearest.y, height - nearest.y));
  return {
    dx: nearest.x - cx,
    dy: nearest.y - cy,
    scale: Math.max(1, (farthestCorner * 1.05) / Math.max(radius, 1)),
  };
}

// Plant de ene voorste bol. Pagina's zonder voorste bol (404) starten waar de bol op de homepage staat.
function buildOrbPlan(): OrbPlan {
  const width = window.innerWidth;
  const height = window.innerHeight;
  const stage = toRect(document.querySelector(".studio-coming-soon__stage"));
  const front = toRect(document.querySelector(".studio-coming-soon__orb"));
  let cx: number;
  let cy: number;
  let radius: number;
  if (front) {
    cx = front.left + front.width / 2;
    cy = front.top + front.height / 2;
    radius = front.width / 2;
  } else if (stage) {
    cx = stage.left + stage.width * 0.5;
    cy = stage.top + stage.width * 0.45;
    radius = stage.width * 0.28;
  } else {
    cx = width * 0.72;
    cy = height * 0.5;
    radius = Math.min(width, height) * 0.28;
  }
  const awayX = width / 2 - cx;
  const awayY = height / 2 - cy;
  const length = Math.hypot(awayX, awayY) || 1;
  return {
    left: cx - radius,
    top: cy - radius,
    size: radius * 2,
    pushX: awayX / length,
    pushY: awayY / length,
    ...flyToNearestEdge(cx, cy, radius),
  };
}

function buildOverlay(phase: "out" | "in", pending: Pending) {
  const overlay = document.createElement("div");
  overlay.className = "studio-transition";
  overlay.setAttribute("aria-hidden", "true");
  overlay.dataset.phase = phase;
  overlay.dataset.mode = pending.mode;
  const wash = document.createElement("div");
  wash.className = "studio-transition__wash";
  overlay.append(wash);
  if (pending.orb) {
    const orb = document.createElement("span");
    orb.className = "studio-transition__orb";
    orb.dataset.lite = String(pending.lite);
    orb.style.left = `${pending.orb.left}px`;
    orb.style.top = `${pending.orb.top}px`;
    orb.style.width = `${pending.orb.size}px`;
    orb.style.height = `${pending.orb.size}px`;
    orb.style.setProperty("--dx", `${pending.orb.dx}px`);
    orb.style.setProperty("--dy", `${pending.orb.dy}px`);
    orb.style.setProperty("--scale", String(pending.orb.scale));
    overlay.append(orb);
  }
  return overlay;
}

const root = document.documentElement;
let busy = false;
let overlay: HTMLElement | null = null;
let timer = 0;
let target: string | null = null;

function clearRoot() {
  delete root.dataset.pageTransition;
  delete root.dataset.pageTransitionMode;
  for (const name of ["--page-transition-out", "--page-transition-in", "--page-transition-push-x", "--page-transition-push-y"]) {
    root.style.removeProperty(name);
  }
}

function reveal() {
  document.getElementById("main-content")?.focus({ preventScroll: true });
  const status = document.getElementById("transition-status");
  if (status) status.textContent = document.title;
}

function cleanup() {
  window.clearTimeout(timer);
  overlay?.remove();
  overlay = null;
  clearRoot();
  busy = false;
  target = null;
}

function go(to: string) {
  window.clearTimeout(timer);
  window.location.assign(to);
}

function start(to: string) {
  if (busy) {
    if (target) go(target);
    return;
  }
  busy = true;
  target = to;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const lite = isLowPower();
  const mode: Mode = reduced ? "fade" : "orbs";
  const timing = reduced ? TIMING.fade : lite ? TIMING.lite : TIMING.orbs;
  const pending: Pending = { mode, lite, out: timing.out, in: timing.in, orb: mode === "orbs" ? buildOrbPlan() : null };

  root.dataset.pageTransition = "out";
  root.dataset.pageTransitionMode = mode;
  root.style.setProperty("--page-transition-out", `${timing.out}ms`);
  root.style.setProperty("--page-transition-in", `${timing.in}ms`);
  if (pending.orb) {
    root.style.setProperty("--page-transition-push-x", `${pending.orb.pushX * 36}px`);
    root.style.setProperty("--page-transition-push-y", `${pending.orb.pushY * 36}px`);
  }
  overlay = buildOverlay("out", pending);
  overlay.addEventListener("pointerdown", () => target && go(target));
  document.body.append(overlay);

  timer = window.setTimeout(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(pending));
    } catch {
      // Zonder sessionStorage laden we gewoon de volgende pagina, zonder "in"-fase.
    }
    window.location.assign(to);
  }, timing.out);
}

// "in"-fase: de vorige pagina gaf de overgang door.
function resume() {
  let pending: Pending | null = null;
  try {
    pending = JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? "null");
    sessionStorage.removeItem(STORAGE_KEY);
  } catch {
    pending = null;
  }
  if (!pending) return;
  busy = true;
  root.dataset.pageTransition = "in";
  root.dataset.pageTransitionMode = pending.mode;
  root.style.setProperty("--page-transition-in", `${pending.in}ms`);
  overlay = buildOverlay("in", pending);
  document.body.append(overlay);
  reveal();
  timer = window.setTimeout(cleanup, pending.in);
}

document.addEventListener("click", (event) => {
  if (event.defaultPrevented || event.button !== 0) return;
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const link = (event.target as Element | null)?.closest<HTMLAnchorElement>("a[data-transition]");
  if (!link || (link.target && link.target !== "_self")) return;
  const url = new URL(link.href, window.location.href);
  if (url.origin !== window.location.origin || url.pathname === window.location.pathname) return;
  event.preventDefault();
  start(url.pathname + url.search + url.hash);
});

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && busy && target) go(target);
});

// Terug-knop uit de bfcache: de pagina kan nog in de "out"-stand staan.
window.addEventListener("pageshow", (event) => {
  if (event.persisted) cleanup();
});

resume();
