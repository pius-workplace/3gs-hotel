import { Link } from "react-router";
import { WHY } from "../data/content.js";
import { img } from "../config/site.js";

// "Why choose us" cards, used on Home and About.
export default function WhyChoose({ link = true }) {
  return (
    <section className="sec why" aria-labelledby="why-h">
      <div className="wrap">
        <div className="head">
          <div><p className="note">Why choose us</p><h2 className="d2" id="why-h">Six reasons guests keep coming back.</h2></div>
          <div>
            <p className="lede">Every reason here comes from what guests say in their reviews and what the hotel offers.</p>
            {link && <Link className="btn btn-line" to="/about" style={{ marginTop: 18 }}>About Green Grand Garden</Link>}
          </div>
        </div>
        <div className="why-grid">
          {WHY.map((w, i) => (
            <article key={w.t} className="why-card">
              <div className="why-img"><img src={img(w.img)} alt="" loading="lazy" /></div>
              <div className="why-b">
                <h3>{w.t}</h3>
                <p>{w.d}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
