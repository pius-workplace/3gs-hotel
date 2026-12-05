import { useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router";
import { MENU } from "../data/menu.js";
import { usePlan } from "../context/PlanContext.jsx";
import { PageHero } from "../components/ui.jsx";

const FILTERS = [["all", "Everything"], ["Vegetarian", "Vegetarian"], ["Alcohol-free", "Alcohol-free"], ["Sharing", "For sharing"]];

function Qty({ item }) {
  const { cart, changeQty } = usePlan();
  const q = cart[item.id]?.qty || 0;
  if (!q) return <button className="add" type="button" onClick={() => changeQty(item.id, item.name, 1)} aria-label={`Add ${item.name}`}>Add</button>;
  return (
    <div className="qty">
      <button type="button" onClick={() => changeQty(item.id, item.name, -1)} aria-label={`Remove one ${item.name}`}>−</button>
      <output aria-live="polite">{q}</output>
      <button type="button" onClick={() => changeQty(item.id, item.name, 1)} aria-label={`Add one ${item.name}`}>+</button>
    </div>
  );
}

export default function Menu() {
  const { cart, openPlan, clearCart } = usePlan();
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState("all");
  const { hash } = useLocation();
  const groupOf = (h) => MENU.find((c) => `#${c.id}` === h)?.group;
  const [group, setGroup] = useState(() => groupOf(hash) || "Food");
  useEffect(() => {
    const g = groupOf(hash);
    if (g) { setGroup(g); setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth" }), 120); }
  }, [hash]);
  const count = Object.values(cart).reduce((n, i) => n + i.qty, 0);

  const sections = useMemo(() => {
    const term = q.trim().toLowerCase();
    return MENU.filter((c) => term || c.group === group).map((c) => ({
      ...c,
      items: c.items.filter((i) =>
        (filter === "all" || i.tags?.includes(filter)) &&
        (!term || `${i.name} ${i.desc} ${c.title}`.toLowerCase().includes(term))
      ),
    })).filter((c) => c.items.length);
  }, [q, filter, group]);

  return (
    <>
      <PageHero note="Kitchen & 3G Lounge bar" title="Food and drinks." image="choma-feast" alt="Nyama choma on a wooden board"
        lede="Breakfast to bitings, kienyeji to cocktails. Add what you'd like to a pre-order and it's ready when you arrive." />

      <div className="menu-bar">
        <div className="wrap menu-bar-in">
          <nav className="cat-nav" aria-label="Menu categories">
            {["Food", "Drinks"].map((g) => <button key={g} type="button" className={`grp${group === g ? " on" : ""}`} onClick={() => setGroup(g)}>{g}</button>)}
            {MENU.filter((c) => c.group === group).map((c) => <a key={c.id} href={`#${c.id}`}>{c.title}</a>)}
          </nav>
        </div>
      </div>

      <section className="sec menu-page">
        <div className="wrap menu-layout">
          <aside className="menu-side">
            <label className="search">
              <span className="sr">Search the menu</span>
              <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search dishes, e.g. goat" />
            </label>
            <div className="chips" role="group" aria-label="Filter">
              {FILTERS.map(([k, l]) => <button key={k} className="chip" aria-pressed={filter === k} onClick={() => setFilter(k)}>{l}</button>)}
            </div>
            <div className="proof"><q>Ordered food which came on time as promised and great meals.</q><small>William W., Google review</small></div>
            <p className="f-note" style={{ marginTop: 18 }}>
              Items marked <span className="tag tag-v">Known favourite</span> are named in guest reviews, the hotel's photos or its Nyama Fest poster.
              The rest show a typical menu until the hotel shares theirs. Prices are confirmed with your order.
            </p>
          </aside>

          <div>
            {sections.length === 0 && (
              <div className="empty">
                <p className="d4">Nothing matches “{q}”.</p>
                <p className="f-note">Try another word, or ask the kitchen directly; they often cook dishes that aren't listed.</p>
                <button className="btn btn-line" type="button" onClick={() => { setQ(""); setFilter("all"); }}>Show the whole menu</button>
              </div>
            )}
            {sections.map((c) => (
              <section key={c.id} id={c.id} className="menu-cat" aria-labelledby={`h-${c.id}`}>
                <div className="menu-cat-head">
                  <div className="menu-cat-img">
                    <img src={`/assets/img/${c.image}${c.raw ? "" : "-sm"}.jpg`} alt="" loading="lazy" />
                    
                  </div>
                  <div><h2 className="d3" id={`h-${c.id}`}>{c.title}</h2><p className="f-note">{c.blurb}</p></div>
                </div>
                <ul className="menu-list">
                  {c.items.map((i) => (
                    <li key={i.id}>
                      <div>
                        <h3>{i.name}{i.verified && <span className="tag tag-v">Known favourite</span>}</h3>
                        <p>{i.desc}</p>
                        <p className="meta">
                          {i.tags?.map((t) => <span key={t} className="tag">{t}</span>)}
                          <span className="price">{i.price || "Price on request"}</span>
                        </p>
                      </div>
                      <Qty item={i} />
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </section>

      <div className={`order-bar${count ? " show" : ""}`} aria-live="polite">
        <div className="wrap order-bar-in">
          <span><b>{count}</b> {count === 1 ? "item" : "items"} in your pre-order</span>
          <span style={{ display: "flex", gap: 8 }}>
            <button className="btn btn-line light" type="button" onClick={clearCart}>Clear</button>
            <button className="btn btn-ochre" type="button" onClick={() => openPlan("dining")}>Choose time &amp; send</button>
          </span>
        </div>
      </div>
    </>
  );
}
