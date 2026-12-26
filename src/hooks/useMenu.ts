import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

/** Menú a pantalla completa del móvil: se cierra al cambiar de página y con Escape. */
export function useMenu() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return { open, setOpen };
}
