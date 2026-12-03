/** Page-wide behaviour: nav progress and active zone, reveal-once ornaments, copy email. */
export function initSite() {
  const nav = document.querySelector<HTMLElement>("[data-nav]");
  const progress = document.querySelector<HTMLElement>("[data-progress]");

  const onScroll = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress?.style.setProperty("--p", String(max > 0 ? Math.min(1, window.scrollY / max) : 0));
    nav?.classList.toggle("past", window.scrollY > 320);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const zoneLinks = document.querySelectorAll<HTMLAnchorElement>(".zones a[data-zone]");
  // Press a zone's letter (A–F) to jump to that section.
  document.addEventListener("keydown", (event) => {
    if (event.defaultPrevented || event.repeat || event.ctrlKey || event.metaKey || event.altKey) return;
    const target = event.target as HTMLElement | null;
    if (target?.closest("input, textarea, select, [contenteditable]:not([contenteditable='false'])")) return;
    const key = event.key.toUpperCase();
    const link = Array.from(zoneLinks).find((a) => a.dataset.key === key);
    if (!link || link.getAttribute("aria-current") === "page") return;
    event.preventDefault();
    link.click();
  });

  const reveals = document.querySelectorAll<HTMLElement>("[data-reveal], [data-stamp]");

  if ("IntersectionObserver" in window) {
    const zones = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const zone = (entry.target as HTMLElement).dataset.zone;
          zoneLinks.forEach((link) => link.classList.toggle("on", link.dataset.zone === zone));
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    document.querySelectorAll<HTMLElement>("section[data-zone]").forEach((s) => zones.observe(s));

    const seen = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("seen");
          seen.unobserve(entry.target);
        }
      },
      { threshold: 0.4 },
    );
    reveals.forEach((el) => seen.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("seen"));
  }

  const copy = document.querySelector<HTMLButtonElement>("[data-copy-email]");
  const email = document.querySelector<HTMLAnchorElement>("[data-email]");
  const status = document.querySelector<HTMLElement>("[data-copy-status]");
  if (copy && email) {
    const say = (label: string, message: string) => {
      copy.textContent = label;
      if (status) status.textContent = message;
      window.setTimeout(() => (copy.textContent = "Copy"), 2000);
    };
    const select = () => {
      const range = document.createRange();
      range.selectNodeContents(email);
      const sel = window.getSelection();
      sel?.removeAllRanges();
      sel?.addRange(range);
      say("Selected", "Email address selected. Press Ctrl+C or Cmd+C to copy.");
    };
    copy.addEventListener("click", () => {
      const address = email.textContent?.trim() ?? "";
      if (!navigator.clipboard) return select();
      navigator.clipboard.writeText(address).then(() => say("Copied", "Email address copied."), select);
    });
  }
}
