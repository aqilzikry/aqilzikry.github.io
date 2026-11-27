/**
 * Sticky drawing sheet in the experience section.
 * The active revision follows whichever article sits in the middle of the viewport.
 * Frames swap with CSS; the "My scope" outline is tweened between revisions here.
 */
type Box = { x: number; y: number; w: number; h: number };

/** Inline drawings (phones) scroll sideways; open each one centred on my scope. */
function centreMinis() {
  document.querySelectorAll<HTMLElement>(".mini .scroll").forEach((wrap) => {
    if (wrap.scrollWidth <= wrap.clientWidth) return;
    const svg = wrap.querySelector<SVGSVGElement>("svg.dw");
    const scopes: Record<string, Box> = JSON.parse(svg?.dataset.scopes ?? "{}");
    const box = Object.values(scopes)[0];
    if (!box) return;
    const centre = ((box.x + box.w / 2) / 200) * wrap.scrollWidth;
    wrap.scrollLeft = Math.max(0, centre - wrap.clientWidth / 2);
  });
}

export function initSheet() {
  centreMinis();
  const sheet = document.querySelector<HTMLElement>("[data-sheet]");
  if (!sheet) return;
  const svg = sheet.querySelector<SVGSVGElement>("svg.dw");
  if (!svg) return;

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const scopes: Record<string, Box> = JSON.parse(svg.dataset.scopes ?? "{}");
  const frames = svg.querySelectorAll<SVGGElement>(".frame");
  const strips = sheet.querySelectorAll<HTMLElement>("[data-strip]");
  const tabs = sheet.querySelectorAll<HTMLButtonElement>("[data-go]");
  const articles = document.querySelectorAll<HTMLElement>(".rev[data-rev]");
  const box = svg.querySelector<SVGRectElement>(".scope .box")!;
  const tag = svg.querySelector<SVGRectElement>(".scope .tag")!;
  const tagText = svg.querySelector<SVGTextElement>(".scope text")!;

  let active = 1;
  let current: Box = scopes["1"];
  let raf = 0;

  const place = (b: Box) => {
    box.setAttribute("x", String(b.x));
    box.setAttribute("y", String(b.y));
    box.setAttribute("width", String(b.w));
    box.setAttribute("height", String(b.h));
    tag.setAttribute("x", String(b.x));
    tag.setAttribute("y", String(b.y - 3.6));
    tagText.setAttribute("x", String(b.x + 1.4));
    tagText.setAttribute("y", String(b.y - 1.05));
  };

  const tweenScope = (target: Box) => {
    cancelAnimationFrame(raf);
    if (reduce) {
      current = target;
      place(current);
      return;
    }
    const from = current;
    const start = performance.now();
    const duration = 850;
    const step = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
      current = {
        x: from.x + (target.x - from.x) * e,
        y: from.y + (target.y - from.y) * e,
        w: from.w + (target.w - from.w) * e,
        h: from.h + (target.h - from.h) * e,
      };
      place(current);
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
  };

  const activate = (rev: number) => {
    if (rev === active) return;
    active = rev;
    frames.forEach((f) => f.classList.toggle("on", Number(f.dataset.rev) === rev));
    strips.forEach((s) => s.classList.toggle("on", Number(s.dataset.strip) === rev));
    tabs.forEach((t) => t.classList.toggle("on", Number(t.dataset.go) === rev));
    articles.forEach((a) => a.classList.toggle("active", Number(a.dataset.rev) === rev));
    const target = scopes[String(rev)];
    if (target) tweenScope(target);
  };

  articles.forEach((a) => a.classList.toggle("active", a.dataset.rev === "1"));

  tabs.forEach((t) =>
    t.addEventListener("click", () => {
      document.getElementById(`rev-${t.dataset.go}`)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    }),
  );

  if (!("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) if (entry.isIntersecting) activate(Number((entry.target as HTMLElement).dataset.rev));
    },
    { rootMargin: "-40% 0px -55% 0px" },
  );
  articles.forEach((a) => io.observe(a));
}
