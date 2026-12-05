import { Link } from "react-router";
import { PageHero, Wipe } from "../components/ui.jsx";
import { usePlan } from "../context/PlanContext.jsx";
import { img } from "../config/site.js";

const SPACES = [
  ["sports-bar", "The sports bar", "Wall-mounted screens, red high chairs and a view of every match."],
  ["lounge-fairy", "Under the string lights", "The outdoor lounge, strung with fairy lights after dark."],
  ["neon-tunnel", "The neon walkway", "The glowing entrance into the night side of the hotel."],
  ["vip-corner", "The VIP corner", "Tufted sofas on green turf, for birthdays and quieter groups."],
  ["red-bar-seats", "Bar seating", "Round tables and red seats close to the bar."],
  ["booth-garden", "Garden booths", "Private booths in the garden for small groups."],
];

export default function Lounge() {
  const { openPlan } = usePlan();
  return (
    <>
      <PageHero note="3G Lounge" title="The match is on. The grill is hot." image="lounge-lights" alt="3G Lounge lit up with string lights at night"
        lede="Big screens, cold drinks, nyama choma and a good crowd, every night of the week." />

      <section className="sec">
        <div className="wrap">
          <div className="head">
            <div><p className="note">The spaces</p><h2 className="d2">Pick your corner.</h2></div>
            <div>
              <p className="lede">From match-day crowds to a quiet booth, the lounge has room for both.</p>
              <button className="btn btn-ink" type="button" style={{ marginTop: 18 }} onClick={() => openPlan("lounge")}>Book a table</button>
            </div>
          </div>
          <div className="space-grid">
            {SPACES.map(([f, t, d]) => (
              <article key={f} className="space">
                <Wipe className="space-img"><img src={img(f)} alt={t} loading="lazy" /></Wipe>
                <h3 className="d4">{t}</h3><p>{d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sec on-night">
        <div className="wrap split">
          <div>
            <p className="note">From the archive</p>
            <h2 className="d2">Nyama Fest.</h2>
            <p className="lede" style={{ marginTop: 18 }}>
              An all-you-can-eat BBQ night: beef, pork, chicken and special sausages, with wedges and salads. The last one ran
              at KES 3,000 for adults, 1,500 for children above ten and 1,000 for children under ten.
            </p>
            <p className="f-note" style={{ marginTop: 12 }}>Dates for the next Nyama Fest are announced by the hotel.</p>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 24 }}>
              <button className="btn btn-ochre" type="button" onClick={() => openPlan("lounge")}>Ask about the next one</button>
              <Link className="btn btn-ghost" to="/menu#grill">See the grill menu</Link>
            </div>
          </div>
          <div className="fest">
            <Wipe className="fest-a"><img src={img("choma-feast")} alt="A wooden board of nyama choma" loading="lazy" /></Wipe>
            <Wipe className="fest-b"><img src="/assets/img/nyama-fest-poster.jpg" alt="The 3G Lounge Nyama Fest poster" loading="lazy" /></Wipe>
          </div>
        </div>
      </section>
    </>
  );
}
