import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { Mark, PhoneIcon } from "./Icons.jsx";
import { SITE, waLink } from "../config/site.js";
import { usePlan } from "../context/PlanContext.jsx";

export const NAV = [
  ["/rooms", "Rooms"],
  ["/menu", "Menu"],
  ["/lounge", "3G Lounge"],
  ["/family", "Pool & kids"],
  ["/events", "Conferences"],
  ["/gallery", "Gallery"],
  ["/about", "About"],
  ["/visit", "Visit"],
];

export default function Nav() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const { openPlan } = usePlan();
  const { pathname } = useLocation();

  useEffect(() => {
    const on = () => setSolid(scrollY > innerHeight * 0.45);
    on(); addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, [pathname]);

  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; }, [open]);

  return (
    <>
      <header className={`nav${solid ? " solid" : ""}`}>
        <div className="wrap">
          <Link className="brand" to="/" aria-label="Green Grand Garden, home">
            <Mark />
            <span className="brand-t">Green Grand Garden<small>3Gs Hotel, Athi River</small></span>
          </Link>
          <nav aria-label="Main">
            <ul className="nav-links">
              {NAV.map(([to, label]) => (
                <li key={to}><NavLink to={to} className={({ isActive }) => (isActive ? "on" : "")}>{label}</NavLink></li>
              ))}
            </ul>
          </nav>
          <div className="nav-cta">
            <a className="nav-phone" href={`tel:${SITE.phoneTel}`} aria-label={`Call ${SITE.phoneDisplay}`}><PhoneIcon /><span className="num"><span className="num-label">Call </span>{SITE.phoneDisplay}</span></a>
            <button className="btn btn-ochre" type="button" onClick={() => openPlan("room")}>Book a room</button>
            <button className="burger" type="button" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)}><span /></button>
          </div>
        </div>
      </header>

      <div className={`menu${open ? " open" : ""}`} aria-hidden={!open}>
        <button className="x" type="button" aria-label="Close menu" onClick={() => setOpen(false)}>×</button>
        <ul>
          <li><Link to="/">Home</Link></li>
          {NAV.map(([to, label]) => <li key={to}><Link to={to}>{label}</Link></li>)}
        </ul>
        <div className="menu-foot">
          <a className="btn btn-ochre" href={waLink()} target="_blank" rel="noopener">WhatsApp {SITE.phoneDisplay}</a>
          <span>{SITE.address}</span>
        </div>
      </div>
    </>
  );
}
