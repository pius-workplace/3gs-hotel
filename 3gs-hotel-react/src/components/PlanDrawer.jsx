import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router";
import { usePlan } from "../context/PlanContext.jsx";
import { waLink, makeRef } from "../config/site.js";
import { WaIcon } from "./Icons.jsx";

const tomorrow = () => { const d = new Date(Date.now() + 864e5); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };

const TABS = [["room", "Room"], ["dining", "Food pre-order"], ["lounge", "Lounge table"], ["family", "Pool & kids"], ["event", "Conference / event"]];
const ACTIVITIES = ["Swimming pool", "Kids' park", "Pool and kids' park", "Family day out"];

// Checks required fields, marks the first bad one. Returns true when the form is valid.
export function validate(form) {
  let ok = true;
  form.querySelectorAll("[required]").forEach((f) => {
    const bad = !f.value.trim() || (f.type === "tel" && f.value.replace(/\D/g, "").length < 9) || (f.type === "number" && +f.value < +f.min);
    f.setAttribute("aria-invalid", bad);
    if (bad && ok) { ok = false; f.focus(); }
  });
  return ok;
}

export default function PlanDrawer() {
  const { drawer, setTab, closePlan, cart } = usePlan();
  const { open, tab, extra } = drawer;
  const [sent, setSent] = useState(null); // { ref, url }
  const [err, setErr] = useState("");
  const closeRef = useRef(null);
  const nav = useNavigate();
  const items = Object.values(cart);
  const min = tomorrow();

  useEffect(() => { setSent(null); setErr(""); }, [tab, open]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (open) setTimeout(() => closeRef.current?.focus(), 60);
    const esc = (e) => e.key === "Escape" && closePlan();
    if (open) addEventListener("keydown", esc);
    return () => removeEventListener("keydown", esc);
  }, [open]);

  const submit = (e) => {
    e.preventDefault();
    if (tab === "event") { closePlan(); nav("/events#builder"); return; }
    if (!validate(e.currentTarget)) { setErr("Fill in the highlighted field to continue."); return; }
    const d = Object.fromEntries(new FormData(e.currentTarget));
    let m = "";
    if (tab === "dining") {
      const list = items.map((i) => `- ${i.name} × ${i.qty}`).join("\n");
      m = `Hi Green Grand Garden, I'd like to pre-order food.\n\nArriving: ${d.date} at ${d.time}\nPeople: ${d.people}\nSeating: ${d.seat}\n${list ? "\nOrder:\n" + list + "\n" : ""}${d.notes ? "\nNotes: " + d.notes + "\n" : ""}\nName: ${d.name}`;
    }
    if (tab === "room") {
      if (d.out <= d.in) { setErr("Check-out must be after check-in."); return; }
      m = `Hi Green Grand Garden, I'd like to book a room.\n\nRoom: ${d.type}\nCheck-in: ${d.in}\nCheck-out: ${d.out}\nGuests: ${d.guests}\nRooms: ${d.rooms}\n\nName: ${d.name}`;
    }
    if (tab === "lounge") m = `Hi 3G Lounge, I'd like to book a table.\n\nDate: ${d.date} from ${d.time}\nPeople: ${d.people}\nOccasion: ${d.occ}\n\nName: ${d.name}`;
    if (tab === "family") m = `Hi Green Grand Garden, we'd like to visit.\n\nFor: ${d.act}\nDate: ${d.date} at ${d.time}\nAdults: ${d.adults}\nChildren: ${d.kids}\n\nName: ${d.name}`;
    const ref = makeRef();
    setErr("");
    setSent({ ref, url: waLink(`${m}\nRef: ${ref}`) });
  };

  return (
    <>
      <div className={`scrim${open ? " open" : ""}`} onClick={closePlan} />
      <aside className={`drawer${open ? " open" : ""}`} role="dialog" aria-modal="true" aria-labelledby="dr-h" aria-hidden={!open}>
        <div className="dr-head"><h2 id="dr-h">Plan your visit</h2><button type="button" ref={closeRef} aria-label="Close" onClick={closePlan}>×</button></div>
        <div className="dr-body">
          <div className="dr-tabs" role="group" aria-label="What would you like to plan?">
            {TABS.map(([k, l]) => <button key={k} className="chip" aria-pressed={tab === k} onClick={() => setTab(k)}>{l}</button>)}
          </div>

          {sent ? (
            <div className="sent show" aria-live="polite">
              <div className="ic">✓</div>
              <h3>Your request is ready</h3>
              <p className="f-note" style={{ margin: "10px auto 18px", maxWidth: "36ch" }}>
                Tap below to open WhatsApp, then press send. The team replies to confirm. Your reference is <b>{sent.ref}</b>.
              </p>
              <a className="btn btn-ochre" href={sent.url} target="_blank" rel="noopener"><WaIcon />Open WhatsApp</a>
              <p style={{ marginTop: 12 }}><button className="btn btn-line" type="button" onClick={() => setSent(null)}>Edit request</button></p>
            </div>
          ) : (
            <form className="f" noValidate onSubmit={submit} key={tab + (extra || "")}>
              {tab === "dining" && <>
                <label>Arrival date<input type="date" name="date" min={min} required /></label>
                <div className="row">
                  <label>Arrival time<input type="time" name="time" defaultValue="13:00" required /></label>
                  <label>People<input type="number" name="people" min="1" defaultValue="4" required /></label>
                </div>
                <label>Seating<select name="seat"><option>Garden</option><option>Restaurant</option><option>3G Lounge</option><option>No preference</option></select></label>
                <div className="summary">{items.length ? items.map((i) => `${i.name} × ${i.qty}`).join("\n") : "No dishes added yet. Pick them from the full menu, or describe what you'd like below."}</div>
                <label>Anything else<textarea name="notes" placeholder="e.g. 1kg beef choma, kienyeji chicken, 6 chapatis, ready by 1pm" /></label>
                <label>Your name<input name="name" autoComplete="name" required /></label>
              </>}
              {tab === "room" && <>
                <div className="row">
                  <label>Check-in<input type="date" name="in" min={min} required /></label>
                  <label>Check-out<input type="date" name="out" min={min} required /></label>
                </div>
                <div className="row">
                  <label>Guests<input type="number" name="guests" min="1" defaultValue="2" required /></label>
                  <label>Rooms<input type="number" name="rooms" min="1" defaultValue="1" required /></label>
                </div>
                <label>Room type<select name="type" defaultValue={extra || "Any available"}><option>Any available</option><option>Deluxe double</option><option>Canopy room</option><option>Garden room</option><option>Standard room</option></select></label>
                <label>Your name<input name="name" autoComplete="name" required /></label>
              </>}
              {tab === "lounge" && <>
                <div className="row">
                  <label>Date<input type="date" name="date" min={min} required /></label>
                  <label>From<input type="time" name="time" defaultValue="18:00" required /></label>
                </div>
                <label>People<input type="number" name="people" min="1" defaultValue="6" required /></label>
                <label>Occasion<select name="occ"><option>Watching a match</option><option>Nyama choma night</option><option>Birthday</option><option>Just drinks</option></select></label>
                <label>Your name<input name="name" autoComplete="name" required /></label>
              </>}
              {tab === "family" && <>
                <label>Visiting for<select name="act" defaultValue={extra || ACTIVITIES[0]}>{ACTIVITIES.map((a) => <option key={a}>{a}</option>)}</select></label>
                <div className="row">
                  <label>Date<input type="date" name="date" min={min} required /></label>
                  <label>Time<input type="time" name="time" defaultValue="11:00" required /></label>
                </div>
                <div className="row">
                  <label>Adults<input type="number" name="adults" min="1" defaultValue="2" required /></label>
                  <label>Children<input type="number" name="kids" min="0" defaultValue="2" required /></label>
                </div>
                <label>Your name<input name="name" autoComplete="name" required /></label>
              </>}
              {tab === "event" && <p className="f-note">Conferences and events have their own four-step builder, so the hotel gets your date, numbers, hall setup and catering in one message.</p>}
              <p className="err" aria-live="polite">{err}</p>
              <button className="btn btn-ink" type="submit">{tab === "event" ? "Go to the event builder" : "Prepare WhatsApp request"}</button>
              <p className="f-note">Writes your request out as a WhatsApp message. The hotel confirms availability and price; nothing is booked until they reply.</p>
            </form>
          )}
        </div>
      </aside>
    </>
  );
}
