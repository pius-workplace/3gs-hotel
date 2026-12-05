import { useState } from "react";
import { REVIEWS } from "../data/content.js";
import { SITE } from "../config/site.js";

// Real excerpts from public Google reviews, scrolling on their own.
// Hover or tab into them to pause; the button stops them completely.
export default function Reviews() {
  const [paused, setPaused] = useState(false);
  const card = ([q, who], k, hidden) => (
    <article key={k} className="rv" aria-hidden={hidden || undefined}><q>{q}</q><footer><b>{who}</b><span>Google review</span></footer></article>
  );
  return (
    <section className="sec on-mist" aria-labelledby="rv-h">
      <div className="wrap">
        <div className="rv-top">
          <div><p className="note">In guests' own words</p><h2 className="d2" id="rv-h">“A hidden gem.”</h2></div>
          <div className="score">
            <b>{SITE.googleRating}</b>
            <div><div className="stars" aria-hidden="true">★★★★☆</div><a className="link" href={SITE.googleMaps} target="_blank" rel="noopener">{SITE.googleReviews} reviews on Google</a></div>
          </div>
        </div>
      </div>
      <div className={`rv-marquee${paused ? " paused" : ""}`} aria-label="Guest reviews">
        <div className="rv-track" style={{ "--dur": `${REVIEWS.length * 8}s` }}>
          {REVIEWS.map((r, i) => card(r, i))}
          {REVIEWS.map((r, i) => card(r, `d${i}`, true))}
        </div>
      </div>
      <div className="wrap rv-ctl">
        <button type="button" onClick={() => setPaused((p) => !p)}>{paused ? "Play reviews" : "Pause reviews"}</button>
      </div>
    </section>
  );
}
