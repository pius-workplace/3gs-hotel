import { PageHero, Wipe } from "../components/ui.jsx";
import { usePlan } from "../context/PlanContext.jsx";
import { img } from "../config/site.js";

const PARK = [
  ["playground", "Towers & slides", "A climbing tower with straight and spiral slides."],
  ["carousel", "The carousel", "Horses, a swan and a striped canopy."],
  ["kiddie-ride", "Rides for toddlers", "Smaller rides for the little ones."],
  ["swings-garden", "Swings in the garden", "Swings and a play corner beside the lawn."],
];

export default function Family() {
  const { openPlan } = usePlan();
  return (
    <>
      <PageHero note="Pool & kids' park" title="Bring the whole family." image="playground" alt="The kids' park with slides and a climbing tower"
        lede="A swimming pool, a kids' park in sight of the tables, and a garden for a long Sunday lunch." />

      <section className="sec">
        <div className="wrap split">
          <Wipe className="conf-img"><img src="/assets/img/pool-arch.jpg" alt="Arched wooden doors opening onto the swimming pool" loading="lazy" /></Wipe>
          <div>
            <p className="note">The pool</p>
            <h2 className="d2">Through the arch, into the water.</h2>
            <p className="lede" style={{ marginTop: 18 }}>An outdoor swimming pool for hotel guests and day visitors. Pool times and day-visit charges are confirmed by the hotel.</p>
            <button className="btn btn-ink" type="button" style={{ marginTop: 24 }} onClick={() => openPlan("family", "Swimming pool")}>Plan a pool day</button>
          </div>
        </div>
      </section>

      <section className="sec on-mist">
        <div className="wrap">
          <div className="head">
            <div><p className="note">Kids' park</p><h2 className="d2">Slides, swings and a carousel.</h2></div>
            <div>
              <p className="lede">Parents eat, kids play, and everyone can see each other. Guests call it one of the best things about the place.</p>
              <button className="btn btn-ink" type="button" style={{ marginTop: 18 }} onClick={() => openPlan("family", "Family day out")}>Plan a family day</button>
            </div>
          </div>
          <div className="space-grid four">
            {PARK.map(([f, t, d]) => (
              <article key={f} className="space">
                <Wipe className="space-img"><img src={img(f)} alt={t} loading="lazy" /></Wipe>
                <h3 className="d4">{t}</h3><p>{d}</p>
              </article>
            ))}
          </div>
          <div className="proof" style={{ marginTop: 40, maxWidth: 620 }}><q>Amazing place for family with a kids corner and amazing food.</q><small>Zachary G., Google review</small></div>
        </div>
      </section>
    </>
  );
}
