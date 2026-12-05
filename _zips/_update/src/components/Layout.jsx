import { useEffect } from "react";
import { Outlet, useLocation } from "react-router";
import { PlanProvider } from "../context/PlanContext.jsx";
import PreviewRibbon from "./PreviewRibbon.jsx";
import Nav from "./Nav.jsx";
import Footer from "./Footer.jsx";
import WhatsAppFab from "./WhatsAppFab.jsx";
import PlanDrawer from "./PlanDrawer.jsx";
import FilmModal from "./FilmModal.jsx";
import Motion from "./Motion.jsx";

// Scrolls to the top on every new page, or to #section when the link has one.
function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) { window.scrollTo(0, 0); return; }
    const t = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
    return () => clearTimeout(t);
  }, [pathname, hash]);
  return null;
}

// Wraps every page: preview bar, navigation, page content, footer and the shared overlays.
export default function Layout() {
  return (
    <PlanProvider>
      <ScrollManager />
      <Motion />
      <PreviewRibbon />
      <Nav />
      <main id="top"><Outlet /></main>
      <Footer />
      <WhatsAppFab />
      <PlanDrawer />
      <FilmModal />
    </PlanProvider>
  );
}
