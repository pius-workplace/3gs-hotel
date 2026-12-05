import { useEffect } from "react";
import { useLocation } from "react-router";

// Scroll animations for every page.
// Cards, text and photos fade and rise in as they enter the screen, one after another.
// Section headings rise in word by word. Turned off automatically for visitors
// who have "reduce motion" switched on in their device settings.
const CARDS = [
  ".xp", ".xp-row", ".teaser", ".tile", ".trio > *", ".space", ".room", ".dn-tile", ".strip a",
  ".facts > div", ".menu-list li", ".menu-cat-head", ".ul-check li", ".proof", ".card", ".walk",
  ".map", ".spot", ".ev-grid figure", ".live figure", ".gal button", ".why-card", ".about-fact",
  ".stay-media figure", ".intro-media", ".conf-img", ".fest > *", ".room-grid > *",
].join(",");
const TEXT = [".note", ".lede", ".d4", ".intro-quote", "cite", ".f-note", ".score", ".rv-top .btn", ".head .btn", ".split .btn"].join(",");
const HEADINGS = "h1.d2, h2.d2, h2.d3, .about-big";

function splitWords(el) {
  if (el.dataset.split || el.closest("[data-nosplit]")) return;
  // Only split headings that contain plain text and <br>, so React-managed children are left alone.
  if ([...el.childNodes].some((n) => n.nodeType === 1 && n.tagName !== "BR")) return;
  el.dataset.split = "1";
  let i = 0;
  const frag = document.createDocumentFragment();
  el.childNodes.forEach((n) => {
    if (n.nodeType === 1) { frag.appendChild(n.cloneNode()); return; }
    n.textContent.split(/(\s+)/).forEach((part) => {
      if (!part) return;
      if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
      const w = document.createElement("span");
      w.className = "w"; w.style.setProperty("--w", i++);
      w.textContent = part; frag.appendChild(w);
    });
  });
  el.replaceChildren(frag);
}

export default function Motion() {
  const { pathname } = useLocation();

  useEffect(() => {
    const root = document.querySelector("main");
    if (!root) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.documentElement.classList.toggle("motion", !reduce);
    if (reduce) return;

    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });

    const prep = (scope) => {
      scope.querySelectorAll(HEADINGS).forEach((h) => {
        if (h.dataset.rv || h.closest(".hero")) return;
        splitWords(h); h.dataset.rv = "head"; h.classList.add("rv-head"); io.observe(h);
      });
      [[CARDS, "rv-card"], [TEXT, "rv-text"]].forEach(([sel, cls]) => {
        scope.querySelectorAll(sel).forEach((el) => {
          if (el.dataset.rv || el.closest(".hero") || el.closest(".drawer") || el.closest(".modal")) return;
          el.dataset.rv = "1"; el.classList.add(cls);
          // stagger siblings: 0, 1, 2… (capped so long lists don't lag)
          const sibs = [...el.parentElement.children].filter((c) => c.matches(sel));
          el.style.setProperty("--d", Math.min(sibs.indexOf(el), 6));
          io.observe(el);
        });
      });
    };

    const t = setTimeout(() => {
      prep(root);
      // Anything set up during the page change but not yet shown gets watched again here.
      root.querySelectorAll("[data-rv]:not(.in)").forEach((el) => io.observe(el));
    }, 30);
    // Content that appears later (menu filters, day/night switch, gallery filters) animates too.
    const mo = new MutationObserver((muts) => muts.forEach((m) => m.addedNodes.forEach((n) => n.nodeType === 1 && prep(n.parentElement || root))));
    mo.observe(root, { childList: true, subtree: true });
    return () => { clearTimeout(t); io.disconnect(); mo.disconnect(); };
  }, [pathname]);

  return null;
}
