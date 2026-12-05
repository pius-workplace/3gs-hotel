import { useEffect, useRef, useState } from "react";
import { SHOW_PREVIEW_NOTICE } from "../config/site.js";

// ─── THE "WEBSITE CONCEPT" BAR AT THE TOP OF EVERY PAGE ───
// To remove it before presenting: set SHOW_PREVIEW_NOTICE = false
// in src/config/site.js (that also hides the footer credit line).
export default function PreviewRibbon() {
  const [hidden, setHidden] = useState(false);
  const ref = useRef(null);
  const show = SHOW_PREVIEW_NOTICE && !hidden;

  // Keeps the fixed navigation sitting just under the bar.
  useEffect(() => {
    const root = document.documentElement;
    const set = () => root.style.setProperty("--ribbon", show && ref.current ? ref.current.offsetHeight + "px" : "0px");
    set(); addEventListener("resize", set);
    return () => removeEventListener("resize", set);
  }, [show]);

  if (!show) return null;
  return (
    <div className="ribbon" role="note" ref={ref}>
      <p>
        <b>Website concept</b> prepared for Green Grand Garden (3Gs Hotel) by Tavoreli Tech. This is a preview, not the hotel's
        official site. Photos come from the hotel's Google listing.
      </p>
      <button type="button" aria-label="Hide this note" onClick={() => setHidden(true)}>×</button>
    </div>
  );
}
