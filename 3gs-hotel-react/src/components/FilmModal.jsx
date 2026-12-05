import { useEffect, useRef } from "react";
import { usePlan } from "../context/PlanContext.jsx";

export default function FilmModal() {
  const { filmOpen, closeFilm } = usePlan();
  const vid = useRef(null);
  const closeBtn = useRef(null);

  useEffect(() => {
    if (filmOpen) { closeBtn.current?.focus(); vid.current?.play().catch(() => {}); }
    else vid.current?.pause();
  }, [filmOpen]);

  return (
    <div className={`modal${filmOpen ? " open" : ""}`} role="dialog" aria-modal="true" aria-label="Green Grand Garden film"
      onClick={(e) => e.target === e.currentTarget && closeFilm()}>
      <button className="x" type="button" ref={closeBtn} aria-label="Close film" onClick={closeFilm}>×</button>
      <video ref={vid} controls playsInline preload="none" poster="/assets/video/hero-poster.jpg">
        <source src="/assets/video/3gs-brand-film.mp4" type="video/mp4" />
      </video>
    </div>
  );
}
