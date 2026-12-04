// Page behaviour: header hairline, mobile menu (dialog with focus trap), active anchor, services accordion, mobile call bar.
// Without scripts every block stays visible and every link works.

const header = document.querySelector<HTMLElement>("[data-header]");

// Header hairline once the page scrolls.
if (header) {
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

// Mobile menu.
const menu = document.querySelector<HTMLElement>("[data-menu]");
const openBtn = document.querySelector<HTMLButtonElement>("[data-menu-open]");
const closeBtn = document.querySelector<HTMLButtonElement>("[data-menu-close]");
if (menu && openBtn && closeBtn) {
  const focusables = () =>
    Array.from(menu.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"));
  const close = (restore = true) => {
    menu.hidden = true;
    openBtn.setAttribute("aria-expanded", "false");
    document.documentElement.style.overflow = "";
    if (restore) openBtn.focus();
  };
  const open = () => {
    menu.hidden = false;
    openBtn.setAttribute("aria-expanded", "true");
    document.documentElement.style.overflow = "hidden";
    closeBtn.focus();
  };
  openBtn.addEventListener("click", open);
  closeBtn.addEventListener("click", () => close());
  menu.querySelectorAll<HTMLAnchorElement>("a[href]").forEach((a) =>
    a.addEventListener("click", () => close(false)),
  );
  menu.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { close(); return; }
    if (e.key !== "Tab") return;
    const list = focusables();
    const first = list[0];
    const last = list[list.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  window.matchMedia("(min-width: 75rem)").addEventListener("change", (m) => { if (m.matches && !menu.hidden) close(false); });
}

// Active anchor in the nav.
const links = Array.from(document.querySelectorAll<HTMLAnchorElement>("[data-nav]"));
if (links.length && "IntersectionObserver" in window) {
  const byId = new Map(links.map((l) => [l.getAttribute("href")!.slice(1), l]));
  const spy = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        const link = byId.get(e.target.id);
        if (!link || !e.isIntersecting) continue;
        links.forEach((l) => l.removeAttribute("aria-current"));
        link.setAttribute("aria-current", "true");
      }
    },
    { rootMargin: "-45% 0px -50% 0px" },
  );
  byId.forEach((_, id) => { const s = document.getElementById(id); if (s) spy.observe(s); });
  const hero = document.getElementById("hero");
  if (hero) {
    new IntersectionObserver(([e]) => {
      if (e.isIntersecting) links.forEach((l) => l.removeAttribute("aria-current"));
    }, { rootMargin: "-45% 0px -50% 0px" }).observe(hero);
  }
}

// Services accordion: all rows are open in the HTML; scripting keeps only the first one open.
const buttons = Array.from(document.querySelectorAll<HTMLButtonElement>("[data-svc]"));
buttons.forEach((btn, i) => {
  const panel = document.getElementById(btn.getAttribute("aria-controls") || "");
  if (!panel) return;
  const set = (on: boolean) => { btn.setAttribute("aria-expanded", String(on)); panel.hidden = !on; };
  set(i === 0);
  btn.addEventListener("click", () => set(btn.getAttribute("aria-expanded") !== "true"));
});

// Mobile call bar: shown once the hero call buttons leave the screen.
const bar = document.querySelector<HTMLElement>("[data-callbar]");
const heroCta = document.querySelector<HTMLElement>("[data-hero-cta]");
if (bar && heroCta && "IntersectionObserver" in window) {
  const show = (on: boolean) => {
    bar.classList.toggle("is-shown", on);
    if (on) bar.removeAttribute("inert"); else bar.setAttribute("inert", "");
  };
  show(false);
  new IntersectionObserver(([e]) => show(!e.isIntersecting && e.boundingClientRect.top < 0)).observe(heroCta);
}
