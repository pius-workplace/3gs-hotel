import { useEffect, useState } from "react";
import { useLocation } from "react-router";
import { WaIcon } from "./Icons.jsx";
import { waLink } from "../config/site.js";

// The floating WhatsApp button changes its prompt to match the page you're on.
const CONTEXT = {
  "/": ["Ask us anything", "Hi Green Grand Garden, I have a question."],
  "/rooms": ["Ask about rooms", "Hi Green Grand Garden, could you share your room rates and availability?"],
  "/menu": ["Ask about the menu", "Hi Green Grand Garden, could you share today's menu and prices?"],
  "/lounge": ["Book a table for the match", "Hi 3G Lounge, I'd like to book a table for the match."],
  "/family": ["Ask about the pool", "Hi Green Grand Garden, what are the pool and kids' park charges?"],
  "/events": ["Ask about conferences", "Hi Green Grand Garden, I'd like a conference quote."],
  "/gallery": ["Ask us anything", "Hi Green Grand Garden, I have a question."],
  "/about": ["Ask us anything", "Hi Green Grand Garden, I have a question."],
  "/visit": ["Get the location pin", "Hi Green Grand Garden, please share your location pin."],
};

export default function WhatsAppFab() {
  const { pathname } = useLocation();
  const [show, setShow] = useState(false);
  const [hint, msg] = CONTEXT[pathname] || CONTEXT["/"];

  useEffect(() => {
    const on = () => setShow(scrollY > innerHeight * 0.5);
    on(); addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, [pathname]);

  return (
    <a className={`wa${show ? "" : " off"}`} href={waLink(msg)} target="_blank" rel="noopener" aria-label="Chat with Green Grand Garden on WhatsApp">
      <WaIcon />
      <span>Chat with us<small>{hint}</small></span>
    </a>
  );
}
