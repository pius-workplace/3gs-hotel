import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { usePlan } from "../context/PlanContext.jsx";
import { Wipe } from "../components/ui.jsx";
import { Play, Pause } from "../components/Icons.jsx";
import { GALLERY, ROOMS } from "../data/content.js";
import { SITE, img } from "../config/site.js";
import Reviews from "../components/Reviews.jsx";
import Walk from "../components/Walk.jsx";
import WhyChoose from "../components/WhyChoose.jsx";

const MODES = {
  day: {
    label: "By day",
    title: "Lawns, a pool and a park for the kids.",
    text: "Swim, eat in the garden, let the children loose on the slides and carousel, or run a meeting in one of the halls.",
    tiles: [["pool-arch", "The pool", "/family"], ["playground", "Kids' park", "/family"], ["garden-palms", "The garden", "/gallery"], ["conference-buffet", "Conferences", "/events"]],
  },
  night: {
    label: "By night",
    title: "The string lights come on at 3G Lounge.",
    text: "Big screens for the match, cold drinks, nyama choma off the grill and a crowd that knows each other.",
    tiles: [["lounge-fairy", "3G Lounge", "/lounge"], ["sports-bar", "Match nights", "/lounge"], ["neon-tunnel", "The neon walk", "/lounge"], ["choma-board", "Nyama choma", "/menu#grill"]],
  },
};

export default function Home() {
  const { openPlan, openFilm } = usePlan();
  const vid = useRef(null);
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState(false);
  const [mode, setMode] = useState("day");
  const m = MODES[mode];

  useEffect(() => {
    const t = requestAnimationFrame(() => setReady(true));
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { vid.current?.pause(); setPaused(true); }
    return () => cancelAnimationFrame(t);
  }, []);
  const toggle = () => { const v = vid.current; if (!v) return; v.paused ? v.play() : v.pause(); setPaused(v.paused); };

  return (
    <div className={ready ? "ready" : ""}>
      {/* HERO */}
      <section className="hero" aria-label="Welcome">
        <img className="poster" src="/assets/video/hero-poster.jpg" alt="" aria-hidden="true" />
        <video ref={vid} autoPlay muted loop playsInline preload="auto" poster="/assets/video/hero-poster.jpg"
          aria-label="Slow film of Green Grand Garden: the villa, the driveway, the pool, the kids' park and the lounge at night">
          <source src="/assets/video/hero.mp4" type="video/mp4" />
        </video>
        <div className="hero-cap">
          <span>Filmed from the hotel's own photos</span>
          <button type="button" onClick={toggle} aria-label={paused ? "Play background video" : "Pause background video"}>
            {paused ? <Play width="16" height="16" /> : <Pause width="16" height="16" />}
          </button>
        </div>
        <div className="hero-in">
          <p className="hero-place fade-in">{SITE.place}</p>
          <h1 className="d1"><span className="ln"><span>A garden hotel,</span></span><span className="ln"><span>close to everything.</span></span></h1>
          <div className="hero-row">
            <div className="fade-in">
              <p className="hero-sub">Rooms, a pool, a kids' park, conference halls and the 3G Lounge, in a walled garden between Mombasa Road and the Namanga road.</p>
              <div className="hero-act">
                <button className="btn btn-ochre" type="button" onClick={() => openPlan("room")}>Book a room</button>
                <button className="btn btn-ghost" type="button" onClick={openFilm}><Play />Watch the 40-second film</button>
              </div>
            </div>
            <ul className="hero-facts fade-in" aria-label="At a glance">
              <li><b>24h</b><span>front desk</span></li>
              <li><b>13 km</b><span>to the SGR terminus</span></li>
              <li><b>20 km</b><span>to JKIA</span></li>
            </ul>
          </div>
        </div>
      </section>

      {/* DAY / NIGHT */}
      <section className={`sec daynight ${mode}`} aria-labelledby="dn-h">
        <div className="wrap">
          <div className="dn-top">
            <div className="dn-switch" role="tablist" aria-label="Day or night">
              {Object.entries(MODES).map(([k, v]) => (
                <button key={k} role="tab" aria-selected={mode === k} onClick={() => setMode(k)}>{v.label}</button>
              ))}
            </div>
            <h2 className="d2" id="dn-h" data-nosplit key={mode}>{m.title}</h2>
            <p className="lede">{m.text}</p>
          </div>
          <div className="dn-grid" key={mode}>
            {m.tiles.map(([f, t, to]) => (
              <Link key={f} to={to} className="dn-tile">
                <img src={img(f)} alt={t} loading="lazy" /><span>{t}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <WhyChoose />

      {/* ROOMS */}
      <section className="sec on-mist" aria-labelledby="rooms-h">
        <div className="wrap split">
          <div>
            <p className="note">Rooms</p>
            <h2 className="d2" id="rooms-h">Sleep before the SGR, or after the party.</h2>
            <p className="lede" style={{ marginTop: 18 }}>Clean, quiet rooms with private bathrooms, some with balconies over the garden. Guests keep mentioning the cleanliness since the new management.</p>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 26 }}>
              <Link className="btn btn-ink" to="/rooms">See the rooms</Link>
              <button className="btn btn-line" type="button" onClick={() => openPlan("room")}>Check availability</button>
            </div>
          </div>
          <div className="teaser-grid">
            {ROOMS.map((r) => (
              <Link key={r.id} to="/rooms" className="teaser"><Wipe><img src={img(r.img)} alt={r.alt} loading="lazy" /></Wipe><span>{r.name}</span></Link>
            ))}
          </div>
        </div>
      </section>

      {/* FOOD */}
      <section className="sec" aria-labelledby="food-h">
        <div className="wrap split">
          <div className="teaser-grid">
            {[["kuku-plate", "Kienyeji & home kitchen", "/menu#kitchen"], ["choma-board", "Grill & nyama choma", "/menu#grill"], ["choma-wedges", "Choma with wedges", "/menu#sides"], ["guinness", "Beers & the bar", "/menu#beer"]].map(([f, t, to]) => (
              <Link key={f} to={to} className="teaser"><Wipe><img src={img(f)} alt={t} loading="lazy" /></Wipe><span>{t}</span></Link>
            ))}
          </div>
          <div>
            <p className="note">Kitchen & bar</p>
            <h2 className="d2" id="food-h">Kienyeji on point. Chapatis worth taking home.</h2>
            <p className="lede" style={{ marginTop: 18 }}>Browse the full food and drinks menu, add what you'd like, and have it ready when you arrive.</p>
            <div className="proof"><q>The chapatis are dope. I had to carry them home.</q><small>Nicky M., Google review</small></div>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 26 }}>
              <Link className="btn btn-ink" to="/menu">See the full menu</Link>
              <button className="btn btn-line" type="button" onClick={() => openPlan("dining")}>Pre-order food</button>
            </div>
          </div>
        </div>
      </section>

      {/* CONFERENCES */}
      <section className="sec on-night" aria-labelledby="conf-h">
        <div className="wrap split">
          <div>
            <p className="note">Conferences & events</p>
            <h2 className="d2" id="conf-h">Halls, buffets and tea breaks, sorted.</h2>
            <p className="lede" style={{ marginTop: 18 }}>Trainings, board meetings, chamas and parties, with the hall setup and catering agreed before the day.</p>
            <Link className="btn btn-ochre" to="/events#builder" style={{ marginTop: 26 }}>Get a conference quote</Link>
          </div>
          <Wipe className="conf-img"><img src="/assets/img/conference-buffet.jpg" alt="A conference hall with a buffet table dressed in purple" loading="lazy" /></Wipe>
        </div>
        {/* WALK */}
        <div className="wrap"><Walk /></div>
      </section>

      <Reviews />

      {/* GALLERY STRIP */}
      <section className="sec" aria-labelledby="g-h">
        <div className="wrap">
          <div className="rv-top"><div><p className="note">Gallery</p><h2 className="d2" id="g-h">Around the hotel.</h2></div><Link className="btn btn-line" to="/gallery">Open the gallery</Link></div>
          <div className="strip">
            {GALLERY.slice(0, 6).map(([f, , cap, full]) => <Link key={f} to="/gallery"><img src={full ? `/assets/img/${f}.jpg` : img(f)} alt={cap} loading="lazy" /></Link>)}
          </div>
        </div>
      </section>

      {/* VISIT */}
      <section className="sec on-mist cta-band">
        <div className="wrap split">
          <div><p className="note">Find us</p><h2 className="d2">Easy from Mombasa Road and from Kitengela.</h2><p className="lede" style={{ marginTop: 16 }}>{SITE.address}. Ample parking inside.</p></div>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignSelf: "end" }}>
            <a className="btn btn-ink" href={SITE.directions} target="_blank" rel="noopener">Get directions</a>
            <Link className="btn btn-line" to="/visit">Contact & directions</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
