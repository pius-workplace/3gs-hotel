import { useEffect, useRef } from "react";
import { Link } from "react-router";
import { usePlan } from "../context/PlanContext.jsx";
import { waLink } from "../config/site.js";

// Image that wipes in once when scrolled into view (the site's one reveal effect).
export function Wipe({ as: Tag = "div", className = "", children, ...rest }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { el.classList.add("in"); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add("in"); io.disconnect(); } }, { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <Tag ref={ref} className={`wipe ${className}`} {...rest}>{children}</Tag>;
}

// Header used at the top of every inner page.
export function PageHero({ note, title, lede, image, alt = "" }) {
  return (
    <section className="page-hero">
      <img src={`/assets/img/${image}.jpg`} alt={alt} />
      <div className="wrap page-hero-in">
        {note && <p className="note">{note}</p>}
        <h1 className="d2">{title}</h1>
        {lede && <p className="lede">{lede}</p>}
      </div>
    </section>
  );
}

// One button component for every call to action:
// { to } = page link, { wa } = WhatsApp message, { plan } = opens Plan drawer.
export function Cta({ cta, className = "ask" }) {
  const { openPlan } = usePlan();
  if (cta.wa) return <a className={className} href={waLink(cta.wa)} target="_blank" rel="noopener">{cta.label}</a>;
  if (cta.to) return <Link className={className} to={cta.to} state={cta.ev ? { ev: cta.ev } : undefined}>{cta.label}</Link>;
  return <button type="button" className={className} onClick={() => openPlan(cta.plan, cta.act)}>{cta.label}</button>;
}

export const Stars = ({ n }) => <span className="stars" aria-label={`${n} stars`}>{"★".repeat(n)}{"☆".repeat(5 - n)}</span>;
