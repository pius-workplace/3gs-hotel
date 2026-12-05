import { Link } from "react-router";
import { PageHero, Wipe } from "../components/ui.jsx";
import WhyChoose from "../components/WhyChoose.jsx";
import { usePlan } from "../context/PlanContext.jsx";
import { SITE, img } from "../config/site.js";

const FACTS = [
  ["24h", "front desk, every day of the year"],
  [SITE.googleReviews, "guest reviews on Google"],
  ["4", "kinds of room, from standard to canopy"],
  ["1", "pool, one kids' park, one lounge"],
];

export default function About() {
  const { openPlan } = usePlan();
  return (
    <>
      <PageHero note="About us" title="Green Grand Garden, 3Gs to the regulars." image="villa-wide" alt="The villa with its balconies and palms"
        lede="A garden hotel in Athi River with rooms, a pool, a kids' park, conference halls and the 3G Lounge, all behind one gate." />

      <section className="sec">
        <div className="wrap split">
          <div>
            <p className="note">Our story</p>
            <h2 className="d2">A hidden gem, freshly renovated.</h2>
            <p className="lede" style={{ marginTop: 18 }}>
              Green Grand Garden sits in a walled garden off Mombasa Road, reachable from both the highway and the
              Kitengela–Namanga road. Travellers stay the night before the SGR, families come for the pool and the kids'
              park, companies book the halls, and on match nights the 3G Lounge fills up.
            </p>
            <p className="lede" style={{ marginTop: 14 }}>
              Under new management and after a full renovation, the place regulars knew has been refreshed: cleaner rooms,
              a brighter lounge and the same kienyeji chicken people drive in for.
            </p>
            <div className="proof"><q>With the renovation they have made the place looks like a totally different and beautiful place.</q><small>Eugene A., Google review</small></div>
          </div>
          <div className="about-mosaic">
            <Wipe className="am-a"><img src={img("villa-front")} alt="The front of the villa" loading="lazy" /></Wipe>
            <Wipe className="am-b"><img src={img("reception")} alt="The reception desk" loading="lazy" /></Wipe>
            <Wipe className="am-c"><img src={img("lounge-fairy")} alt="The lounge under string lights" loading="lazy" /></Wipe>
          </div>
        </div>
      </section>

      <section className="sec on-night">
        <div className="wrap">
          <div className="about-facts">
            {FACTS.map(([n, l]) => <div key={l} className="about-fact"><b>{n}</b><span>{l}</span></div>)}
          </div>
        </div>
      </section>

      <WhyChoose link={false} />

      <section className="sec on-mist cta-band">
        <div className="wrap split">
          <div><p className="note">Come and see</p><h2 className="d2">Stay, eat, swim or meet.</h2></div>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignSelf: "end" }}>
            <button className="btn btn-ink" type="button" onClick={() => openPlan("room")}>Book a room</button>
            <Link className="btn btn-line" to="/menu">See the menu</Link>
            <Link className="btn btn-line" to="/visit">Directions</Link>
          </div>
        </div>
      </section>
    </>
  );
}
