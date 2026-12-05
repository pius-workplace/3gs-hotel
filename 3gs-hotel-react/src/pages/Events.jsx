import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router";
import { PageHero, Wipe } from "../components/ui.jsx";
import { WaIcon } from "../components/Icons.jsx";
import { validate } from "../components/PlanDrawer.jsx";
import { EVENT_TYPES } from "../data/content.js";
import { waLink, makeRef, img } from "../config/site.js";

const STEPS = ["Type of event", "Date and numbers", "Catering and extras", "Your details"];
const EXTRAS = ["Projector & screen", "PA system", "Morning tea", "Afternoon tea", "Rooms for delegates", "Pool access for guests"];
const tomorrow = () => { const d = new Date(Date.now() + 864e5); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };

function Builder() {
  const { state } = useLocation();
  const [step, setStep] = useState(0);
  const [err, setErr] = useState("");
  const [done, setDone] = useState(null);
  const form = useRef(null);
  const panels = useRef([]);
  const [summary, setSummary] = useState("");

  const text = (full) => {
    const d = new FormData(form.current); const ex = d.getAll("extra");
    const lines = [`Event: ${d.get("type")}`, `Date: ${d.get("date") || "—"} from ${d.get("time")}`, `Guests: ${d.get("guests") || "—"}`, `Venue: ${d.get("venue")}`,
      `Catering: ${d.get("food")}, served by ${d.get("serve")}`, `Add-ons: ${ex.length ? ex.join(", ") : "none"}`];
    if (d.get("budget")) lines.push(`Budget: ${d.get("budget")}`);
    if (full) {
      lines.unshift("Hi Green Grand Garden, I would like a quote for a conference / event.", "");
      lines.push(`Name: ${d.get("name")}`, `Phone: ${d.get("phone")}`);
      if (d.get("notes")) lines.push(`Notes: ${d.get("notes")}`);
    }
    return lines.join("\n");
  };

  useEffect(() => { if (step === 3) setSummary(text(false)); setErr(""); }, [step]);

  const next = () => {
    if (!validate(panels.current[step])) { setErr("Fill in the highlighted field to continue."); return; }
    if (step < 3) return setStep(step + 1);
    const ref = makeRef();
    setDone({ ref, url: waLink(`${text(true)}\nRef: ${ref}`) });
  };

  return (
    <div className="wizard" id="builder">
      <div>
        <h2 className="d3">Build your event</h2>
        <p className="f-note" style={{ margin: "10px 0 20px" }}>Four short steps. The hotel replies with a quote; nothing is booked until you confirm.</p>
        <ol className="wz-steps">
          {STEPS.map((s, n) => <li key={s} className={n < step ? "ok" : n === step ? "on" : ""}>{s}</li>)}
        </ol>
      </div>
      <form className="f card" ref={form} noValidate onSubmit={(e) => { e.preventDefault(); next(); }}>
        <div className={`wz-panel${step === 0 ? " on" : ""}`} ref={(el) => (panels.current[0] = el)}>
          <p className="d4">What are you planning?</p>
          <div className="opts">
            {EVENT_TYPES.map((t, n) => (
              <label key={t} className="opt"><input type="radio" name="type" value={t} defaultChecked={state?.ev ? state.ev === t : n === 0} /><span>{t}</span></label>
            ))}
          </div>
        </div>
        <div className={`wz-panel${step === 1 ? " on" : ""}`} ref={(el) => (panels.current[1] = el)}>
          <p className="d4">When, and how many?</p>
          <div className="row">
            <label>Preferred date<input type="date" name="date" min={tomorrow()} required={step === 1} /></label>
            <label>Start time<input type="time" name="time" defaultValue="08:30" /></label>
          </div>
          <label>Number of people<input type="number" name="guests" min="5" max="1000" inputMode="numeric" placeholder="e.g. 40" required={step === 1} /></label>
          <label>Setup<select name="venue"><option>Conference hall, classroom style</option><option>Conference hall, U-shape</option><option>Boardroom</option><option>Garden</option><option>3G Lounge</option><option>Not sure, advise me</option></select></label>
        </div>
        <div className={`wz-panel${step === 2 ? " on" : ""}`} ref={(el) => (panels.current[2] = el)}>
          <p className="d4">Catering and extras</p>
          <label>Catering<select name="food"><option>Full-day package (teas + buffet lunch)</option><option>Half-day package</option><option>Buffet only</option><option>Nyama choma platters</option><option>Drinks and snacks only</option></select></label>
          <p style={{ fontSize: 13, fontWeight: 500, color: "var(--ink-2)" }}>Add-ons</p>
          <div className="opts">{EXTRAS.map((x) => <label key={x} className="opt"><input type="checkbox" name="extra" value={x} /><span>{x}</span></label>)}</div>
          <label>Lunch served at<input type="time" name="serve" defaultValue="13:00" /></label>
          <label>Budget per person (optional)<select name="budget"><option value="">Prefer not to say</option><option>Under KES 1,500</option><option>KES 1,500 – 3,000</option><option>KES 3,000 – 5,000</option><option>Above KES 5,000</option></select></label>
        </div>
        <div className={`wz-panel${step === 3 ? " on" : ""}`} ref={(el) => (panels.current[3] = el)}>
          <p className="d4">Where should we send the quote?</p>
          <label>Your name<input name="name" autoComplete="name" required={step === 3} /></label>
          <label>Phone (WhatsApp)<input name="phone" type="tel" autoComplete="tel" placeholder="07XX XXX XXX" required={step === 3} /></label>
          <label>Anything else<textarea name="notes" placeholder="Theme, dietary needs, timings…" /></label>
          <div className="summary">{done ? `${summary}\n\nReference ${done.ref}. Tap "Open WhatsApp" and press send. The hotel replies with a quote.` : summary}</div>
        </div>
        <p className="err" aria-live="polite">{err}</p>
        <div className="wz-nav">
          {step > 0 && !done && <button className="btn btn-line" type="button" onClick={() => setStep(step - 1)}>Back</button>}
          {done
            ? <a className="btn btn-ochre" href={done.url} target="_blank" rel="noopener" style={{ marginLeft: "auto" }}><WaIcon />Open WhatsApp</a>
            : <button className="btn btn-ink" type="submit" style={{ marginLeft: "auto" }}>{step === 3 ? "Prepare quote request" : "Continue"}</button>}
        </div>
      </form>
    </div>
  );
}

export default function Events() {
  return (
    <>
      <PageHero note="Conferences & events" title="Halls, buffets and tea breaks, sorted." image="conference-buffet" alt="A conference hall with a buffet table"
        lede="Trainings, board meetings, chamas and parties. Agree the setup, numbers and catering before the day, in one message." />
      <section className="sec">
        <div className="wrap">
          <div className="ev-grid">
            <Wipe as="figure" className="ev-a"><img src="/assets/img/conference-room.jpg" alt="A conference in session with a U-shaped table" loading="lazy" /><figcaption>U-shape for workshops and trainings</figcaption></Wipe>
            <Wipe as="figure" className="ev-b"><img src="/assets/img/buffet-line.jpg" alt="A buffet line with chafing dishes" loading="lazy" /><figcaption>Buffet lunches and tea breaks</figcaption></Wipe>
          </div>
          <div className="proof" style={{ marginTop: 36, maxWidth: 620 }}><q>Good place for conferences and business meetings.</q><small>Geoffrey M., Google review</small></div>
          <Builder />
          <div className="head" style={{ marginTop: "clamp(64px,8vw,110px)", marginBottom: 0 }}>
            <div><p className="note">Parties too</p><h2 className="d3">Birthdays, chamas and family days.</h2></div>
            <p className="lede">Use the garden, the lounge or a hall, with food from the kitchen and the kids' park next door.</p>
          </div>
          <div className="live">
            <Wipe as="figure"><img src={img("garden-palms")} alt="The hotel garden" loading="lazy" /><figcaption>The garden</figcaption></Wipe>
            <Wipe as="figure"><img src={img("vip-corner")} alt="The VIP corner in the lounge" loading="lazy" /><figcaption>The VIP corner</figcaption></Wipe>
            <Wipe as="figure"><img src={img("choma-feast")} alt="Nyama choma for a group" loading="lazy" /><figcaption>Choma for the table</figcaption></Wipe>
          </div>
        </div>
      </section>
    </>
  );
}
