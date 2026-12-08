import { initGlassOrb } from "./glass-orb";

// Koppelt de glazen bol (WebGL) en de pauzeknop aan de stage op de homepage.
const stage = document.querySelector<HTMLElement>(".studio-coming-soon__stage");
const canvas = stage?.querySelector<HTMLCanvasElement>(".studio-coming-soon__canvas");
const orb = stage?.querySelector<HTMLButtonElement>(".studio-coming-soon__orb");
const float = stage?.querySelector<HTMLElement>(".studio-coming-soon__orb-float");
const shadow = stage?.querySelector<HTMLElement>(".studio-coming-soon__shadow");

if (stage && canvas && orb) {
  orb.addEventListener("click", () => {
    const paused = orb.getAttribute("aria-pressed") !== "true";
    orb.setAttribute("aria-pressed", String(paused));
    orb.setAttribute("aria-label", paused ? "Resume floating orb" : "Pause floating orb");
    if (float) float.dataset.paused = String(paused);
    if (shadow) shadow.dataset.paused = String(paused);
  });
  initGlassOrb(stage, canvas, orb);
}
