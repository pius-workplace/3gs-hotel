import { Link } from "react-router";
import { SITE, SHOW_PREVIEW_NOTICE, PREVIEW_UNTIL, waLink } from "../config/site.js";
import { usePlan } from "../context/PlanContext.jsx";

export default function Footer() {
  const { openPlan } = usePlan();
  return (
    <footer className="foot">
      <div className="wrap">
        <p className="foot-big">Green Grand<br />Garden<span>.</span></p>
        <div className="foot-grid">
          <div>
            <p style={{ maxWidth: "34ch", fontSize: 15.5 }}>
              A garden hotel off Mombasa Road in Athi River, with rooms, a pool, a kids' park, conference halls and the 3G Lounge.
            </p>
            <p style={{ marginTop: 14, fontSize: 14 }}>Front desk open 24 hours · Check-out {SITE.checkOut}</p>
          </div>
          <div><h4>Stay & eat</h4><ul>
            <li><Link to="/rooms">Rooms</Link></li><li><Link to="/menu">Food & drinks menu</Link></li><li><Link to="/about">About us</Link></li>
            <li><Link to="/family">Pool & kids' park</Link></li><li><Link to="/gallery">Gallery</Link></li>
          </ul></div>
          <div><h4>Plan</h4><ul>
            <li><button className="link" style={{ border: 0, padding: 0 }} onClick={() => openPlan("room")}>Book a room</button></li>
            <li><Link to="/events#builder">Get a conference quote</Link></li>
            <li><Link to="/lounge">Book a match-day table</Link></li>
            <li><Link to="/menu">Pre-order food</Link></li>
          </ul></div>
          <div><h4>Talk to us</h4><ul>
            <li><a href={`tel:${SITE.phoneTel}`}>{SITE.phoneDisplay}</a></li>
            <li><a href={waLink("Hi Green Grand Garden, I have a question.")} target="_blank" rel="noopener">WhatsApp us</a></li>
            <li>{SITE.address}</li>
            <li><a href={SITE.directions} target="_blank" rel="noopener">Directions</a></li>
          </ul></div>
        </div>
        <div className="foot-bot">
          <span>© {new Date().getFullYear()} Green Grand Garden (3Gs Hotel), Athi River</span>
          {/* PREVIEW CREDIT: hidden when SHOW_PREVIEW_NOTICE is false (src/config/site.js) */}
          {SHOW_PREVIEW_NOTICE && <span className="credit">Website concept by Tavoreli Tech · Preview available until {PREVIEW_UNTIL}</span>}
        </div>
      </div>
    </footer>
  );
}
