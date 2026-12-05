import { useState } from "react";
import { PageHero, Wipe } from "../components/ui.jsx";
import { WaIcon } from "../components/Icons.jsx";
import { validate } from "../components/PlanDrawer.jsx";
import { usePlan } from "../context/PlanContext.jsx";
import { ROOMS } from "../data/content.js";
import { SITE, waLink, makeRef, img } from "../config/site.js";

const tomorrow = () => { const d = new Date(Date.now() + 864e5); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };

export default function Rooms() {
  const { openPlan } = usePlan();
  const [link, setLink] = useState(null);
  const [err, setErr] = useState("");

  const submit = (e) => {
    e.preventDefault();
    const f = e.currentTarget;
    if (!validate(f)) { setErr("Choose your dates and add your name to continue."); return; }
    const d = Object.fromEntries(new FormData(f));
    if (d.out <= d.in) { setErr("Check-out must be after check-in."); return; }
    setErr("");
    setLink(waLink(`Hi Green Grand Garden, I'd like to book a room.\n\nRoom: ${d.type}\nCheck-in: ${d.in}\nCheck-out: ${d.out}\nGuests: ${d.guests}\n\nName: ${d.name}\nRef: ${makeRef()}`));
  };

  return (
    <>
      <PageHero note="Rooms" title="Clean, quiet and ready when you are." image="room-deluxe" alt="A deluxe double room"
        lede="Private bathrooms, flat-screen TVs and garden views, a short drive from the SGR terminus and the airport." />
      <section className="sec">
        <div className="wrap">
          <div className="room-grid">
            {ROOMS.map((r) => (
              <article key={r.id} className="room">
                <Wipe className="room-img"><img src={img(r.img)} alt={r.alt} loading="lazy" /></Wipe>
                <h2 className="d4">{r.name}</h2>
                <ul className="ul-check">{r.points.map((p) => <li key={p}>{p}</li>)}</ul>
                <p className="price">Rate confirmed by the hotel</p>
                <button className="btn btn-line" type="button" onClick={() => openPlan("room", r.name)}>Request this room</button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sec on-mist">
        <div className="wrap stay">
          <div>
            <p className="note">Good to know</p>
            <h2 className="d3">Before you arrive</h2>
            <ul className="ul-check" style={{ marginTop: 18 }}>
              <li>Front desk open 24 hours</li>
              <li>Check-out at {SITE.checkOut}</li>
              <li>Free parking inside the compound</li>
              <li>Wi-Fi in all areas</li>
              <li>Breakfast: buffet, à la carte or continental</li>
              <li>Room service from the kitchen</li>
              <li>Family rooms available</li>
            </ul>
            <p className="f-note">Room types, photos and nightly rates are confirmed by the hotel before launch.</p>
          </div>
          <div className="card stay-card">
            <h2 className="d3">Check availability</h2>
            {link ? (
              <div className="sent show" style={{ padding: "10px 0" }}>
                <div className="ic">✓</div>
                <h3>Your request is ready</h3>
                <p className="f-note" style={{ margin: "8px 0 16px" }}>Tap below and press send in WhatsApp. The hotel replies with availability and the rate.</p>
                <a className="btn btn-ochre" href={link} target="_blank" rel="noopener"><WaIcon />Open WhatsApp</a>
                <p style={{ marginTop: 10 }}><button className="btn btn-line" type="button" onClick={() => setLink(null)}>Change dates</button></p>
              </div>
            ) : (
              <form className="f" noValidate onSubmit={submit} style={{ marginTop: 14 }}>
                <div className="row">
                  <label>Check-in<input type="date" name="in" min={tomorrow()} required /></label>
                  <label>Check-out<input type="date" name="out" min={tomorrow()} required /></label>
                </div>
                <div className="row">
                  <label>Guests<select name="guests" defaultValue="2"><option>1</option><option>2</option><option>3</option><option>4</option><option>5+</option></select></label>
                  <label>Room<select name="type"><option>Any available</option>{ROOMS.map((r) => <option key={r.id}>{r.name}</option>)}</select></label>
                </div>
                <label>Your name<input name="name" autoComplete="name" required /></label>
                <p className="err" aria-live="polite">{err}</p>
                <button className="btn btn-ink" type="submit">Check availability</button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
