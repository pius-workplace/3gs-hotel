import { PageHero } from "../components/ui.jsx";
import { SITE, waLink } from "../config/site.js";

export default function Visit() {
  return (
    <>
      <PageHero note="Find us" title="Easy from Mombasa Road and from Kitengela." image="driveway" alt="The hedge-lined lane into the hotel"
        lede="Close to the Athi River SGR line, 13 km from the Nairobi SGR terminus and 20 km from JKIA." />
      <section className="sec on-night">
        <div className="wrap visit">
          <div className="map-embed">
            <img src="/assets/img/villa-drive.jpg" alt="The villa and courtyard parking" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
            {/* On the live site, a Google Maps embed can replace this photo:
                <iframe src="https://maps.google.com/maps?q=-1.4369375,36.9733125&z=15&output=embed" … /> */}
            <a className="btn btn-ochre" style={{ position: "absolute", zIndex: 2, left: 14, top: 14 }} href={SITE.googleMaps} target="_blank" rel="noopener">Open in Google Maps</a>
          </div>
          <div>
            <h2 className="d3">Getting here</h2>
            <ul className="v-list">
              <li><span>Where</span>{SITE.address}</li>
              <li><span>Plus code</span>{SITE.plusCode}</li>
              <li><span>Call</span><a href={`tel:${SITE.phoneTel}`}>{SITE.phoneDisplay}</a></li>
              <li><span>WhatsApp</span><a href={waLink()} target="_blank" rel="noopener">{SITE.phoneDisplay}</a></li>
              <li><span>Check-out</span>{SITE.checkOut}, front desk open 24 hours</li>
              <li><span>Parking</span>Free, inside the compound</li>
            </ul>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <a className="btn btn-ochre" href={SITE.directions} target="_blank" rel="noopener">Get directions</a>
              <a className="btn btn-ghost" href={waLink("Hi Green Grand Garden, I'm on my way. Please share your location pin.")} target="_blank" rel="noopener">Ask for the location pin</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
