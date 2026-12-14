import previewStyles from "./motion-preview.css?inline";

function initPreview() {
  const root = document.documentElement;
  if (!("IntersectionObserver" in window)) return;

  // Keep the study styles in this optional chunk, out of the static page.
  const style = document.createElement("style");
  style.textContent = previewStyles;
  document.head.append(style);

  document.querySelectorAll<HTMLAnchorElement>(".pf-header a[lang]").forEach(link => {
    const url = new URL(link.href);
    url.searchParams.set("movimiento", "1");
    link.href = url.href;
  });

  // Move the type behind a stationary baseline. Keep each line's shaping intact.
  const reveal = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) entry.target.classList.add("is-readable");
      else if (entry.boundingClientRect.top >= innerHeight) entry.target.classList.remove("is-readable");
    }
  });
  document.querySelectorAll("#intro-title > span, main h2[id]").forEach((heading) => {
    const line = document.createElement("span");
    line.className = "motion-line";
    line.append(...heading.childNodes);
    heading.append(line);
    heading.classList.add("motion-mask");
    reveal.observe(heading);
  });

  // The native disclosure still controls focus, state and keyboard navigation.
  const details = document.querySelector<HTMLDetailsElement>("#projects details");
  let wipe: Animation | undefined;
  details?.addEventListener("toggle", () => {
    wipe?.cancel();
    if (root.dataset.motion !== "on") return;
    const panel = document.querySelector("#gallery .radial-composition");
    if (!panel) return;
    const { top, height, width } = panel.getBoundingClientRect();
    const nearEdge = innerHeight - top < Math.min(260, height);
    if (nearEdge) details.closest("#work")?.scrollIntoView({ behavior: "smooth" });
    const center = Math.min(height, nearEdge ? innerHeight * .65 : innerHeight - top) / 2;
    const radius = Math.hypot(width / 2, height - center);
    wipe = panel.animate(
      { clipPath: [0, radius].map(r => `circle(${r}px at 50% ${center}px)`) },
      { duration: 740, delay: nearEdge ? 160 : 0, fill: "backwards", easing: "cubic-bezier(.45,0,.15,1)" }
    );
  });
  document.addEventListener("motionchange", () => wipe?.cancel());
}
initPreview();
