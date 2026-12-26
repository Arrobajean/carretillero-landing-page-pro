import { useEffect, useState, type CSSProperties } from "react";

const still = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Altura de la horquilla, de 0 a 100. Sube sola al abrir la página; después manda quien mueve la palanca. */
export function useLift() {
  const [height, setHeight] = useState(() => (still() ? 100 : 0));
  const [byHand, setByHand] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setHeight(100), 900);
    return () => clearTimeout(timer);
  }, []);

  return {
    height,
    move: (value: number) => {
      setByHand(true);
      setHeight(value);
    },
    /** Arriba del todo, la carretilla avanza y deja el palé en la balda. */
    rig: { "data-placed": height > 97, "data-by-hand": byHand, style: { "--up": height / 100 } as CSSProperties },
  };
}
