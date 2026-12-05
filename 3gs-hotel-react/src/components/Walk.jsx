import { useEffect, useRef, useState } from "react";
import { WALK } from "../data/content.js";
import { ArrL, ArrR, Play, Pause } from "./Icons.jsx";

// Eight-stop walk from the gate to the lounge, using the hotel's own photos.
export default function Walk() {
  const reduce = typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(!reduce);
  const [visible, setVisible] = useState(false);
  const box = useRef(null);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.4 });
    io.observe(box.current);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!playing || !visible) return;
    const t = setTimeout(() => setI((n) => (n + 1) % WALK.length), 5000);
    return () => clearTimeout(t);
  }, [i, playing, visible]);

  const go = (n) => { setPlaying(false); setI((n + WALK.length) % WALK.length); };
  const [, title, text] = WALK[i];

  return (
    <div className={`walk${playing && visible ? "" : " paused"}`} ref={box}>
      <div className="walk-top">
        <div><p className="note">Walk through, in eight stops</p><h2 className="d3">From the gate to the lounge.</h2></div>
        <div className="rail-ctl" style={{ display: "flex" }}>
          <button type="button" onClick={() => go(i - 1)} aria-label="Previous stop"><ArrL /></button>
          <button type="button" onClick={() => setPlaying((p) => !p)} aria-label={playing ? "Pause walk" : "Play walk"}>{playing ? <Pause width="18" height="18" /> : <Play width="18" height="18" />}</button>
          <button type="button" onClick={() => go(i + 1)} aria-label="Next stop"><ArrR /></button>
        </div>
      </div>
      <div className="walk-stage">
        {WALK.map(([f, t], n) => <img key={f} src={`/assets/img/${f}.jpg`} alt={t} className={n === i ? "on" : ""} loading="lazy" />)}
        <div className="walk-txt"><p className="n">Stop {i + 1} of {WALK.length}</p><h3>{title}</h3><p>{text}</p></div>
      </div>
      <div className="steps" role="group" aria-label="Walk stops">
        {WALK.map(([, t], n) => (
          <button key={n === i ? `on-${i}` : n} type="button" aria-label={`Stop ${n + 1}: ${t}`} onClick={() => go(n)}
            className={n < i ? "done" : n === i ? "on" : ""} />
        ))}
      </div>
    </div>
  );
}
