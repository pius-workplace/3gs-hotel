import { createContext, useCallback, useContext, useMemo, useState } from "react";

// Shared state: the food pre-order cart, the "Plan your visit" drawer and the film modal.
const PlanContext = createContext(null);

export function PlanProvider({ children }) {
  const [cart, setCart] = useState({}); // { itemId: { name, qty } }
  const [drawer, setDrawer] = useState({ open: false, tab: "room", extra: null });
  const [filmOpen, setFilmOpen] = useState(false);

  const changeQty = useCallback((id, name, delta) => {
    setCart((c) => {
      const q = (c[id]?.qty || 0) + delta;
      const next = { ...c };
      if (q <= 0) delete next[id];
      else next[id] = { name, qty: q };
      return next;
    });
  }, []);

  const value = useMemo(
    () => ({
      cart,
      changeQty,
      clearCart: () => setCart({}),
      drawer,
      openPlan: (tab = "dining", extra = null) => setDrawer({ open: true, tab, extra }),
      setTab: (tab) => setDrawer((d) => ({ ...d, tab, extra: null })),
      closePlan: () => setDrawer((d) => ({ ...d, open: false })),
      filmOpen,
      openFilm: () => setFilmOpen(true),
      closeFilm: () => setFilmOpen(false),
    }),
    [cart, changeQty, drawer, filmOpen]
  );

  return <PlanContext.Provider value={value}>{children}</PlanContext.Provider>;
}

export const usePlan = () => useContext(PlanContext);
