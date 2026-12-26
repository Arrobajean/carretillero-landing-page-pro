import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/** Lo marcado con `data-in` entra al llegar a la pantalla. Sin movimiento, el CSS lo deja puesto desde el principio. */
export function useArrivals() {
  const { pathname } = useLocation();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach(({ isIntersecting, target }) => {
          if (!isIntersecting) return;
          target.setAttribute("data-in", "si");
          observer.unobserve(target);
        }),
      // Arriba sin límite: si se baja de golpe, lo que queda por encima también entra.
      { rootMargin: "100000px 0px -8% 0px" },
    );
    document.querySelectorAll('[data-in=""]').forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, [pathname]);
}
