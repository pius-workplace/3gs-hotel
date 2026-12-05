import { useEffect, useRef, useState } from "react";
import { GALLERY } from "../data/content.js";
import { PageHero } from "../components/ui.jsx";
import { ArrL, ArrR, Play } from "../components/Icons.jsx";
import { usePlan } from "../context/PlanContext.jsx";
import { img } from "../config/site.js";

const FILTERS = [["all", "All"], ["hotel", "Hotel & rooms"], ["food", "Food & drink"], ["nights", "3G Lounge"], ["family", "Pool & kids"], ["events", "Conferences"]];

export default function Gallery() {
  const { openFilm } = usePlan();
  const [f, setF] = useState("all");
  const [open, setOpen] = useState(null); // index into GALLERY
  const closeBtn = useRef(null);
  const shown = GALLERY.map((g, i) => [g, i]).filter(([g]) => f === "all" || g[1] === f);

  const move = (d) => {
    const ids = shown.map(([, i]) => i);
    setOpen(ids[(ids.indexOf(open) + d + ids.length) % ids.length]);
  };

  useEffect(() => {
    if (open === null) return;
    closeBtn.current?.focus();
    const k = (e) => { if (e.key === "Escape") setOpen(null); if (e.key === "ArrowRight") move(1); if (e.key === "ArrowLeft") move(-1); };
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  });

  return (
    <>
      <PageHero note="Gallery" title="Around the hotel." image="villa-wide" alt="The villa with balconies and palms"
        lede="Real photos of Green Grand Garden from its Google listing. Tap any photo to view it full size." />
      <section className="sec">
        <div className="wrap">
          <div className="g-filters" role="group" aria-label="Filter photos">
            {FILTERS.map(([k, l]) => <button key={k} className="chip" aria-pressed={f === k} onClick={() => setF(k)}>{l}</button>)}
          </div>
          <div className="gal">
            {shown.map(([[file, , cap, full], i]) => (
              <button key={file} type="button" aria-label={`View photo: ${cap}`} onClick={() => setOpen(i)}>
                <img src={full ? `/assets/img/${file}.jpg` : img(file)} alt={cap} loading="lazy" />
              </button>
            ))}
            <button type="button" className="film" onClick={openFilm}>
              <div><Play width="44" height="44" style={{ color: "var(--ochre)" }} /><b>The 40-second film</b><span style={{ fontSize: 14, opacity: 0.75 }}>Made from the hotel's photos</span></div>
            </button>
          </div>
        </div>
      </section>

      {open !== null && (
        <div className="lb open" role="dialog" aria-modal="true" aria-label="Photo viewer" onClick={(e) => e.target === e.currentTarget && setOpen(null)}>
          <button className="c" type="button" ref={closeBtn} aria-label="Close" onClick={() => setOpen(null)}>×</button>
          <button className="p" type="button" aria-label="Previous photo" onClick={() => move(-1)}><ArrL /></button>
          <img src={`/assets/img/${GALLERY[open][0]}.jpg`} alt={GALLERY[open][2]} />
          <button className="n" type="button" aria-label="Next photo" onClick={() => move(1)}><ArrR /></button>
          <p>{GALLERY[open][2]}</p>
        </div>
      )}
    </>
  );
}
