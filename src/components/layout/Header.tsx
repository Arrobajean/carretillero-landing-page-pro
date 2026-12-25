import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { company } from "@/data/company";

const links = [
  { label: "Cursos", to: "/cursos" },
  { label: "Sedes", to: "/#sedes" },
  { label: "Preguntas", to: "/#preguntas" },
];

export default function Header() {
  const { key } = useLocation();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [key]);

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

  return (
    <header className="sticky top-0 z-50 bg-white shadow-[0_1px_12px_rgba(27,27,27,0.12)]">
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-10 focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
      >
        Saltar al contenido
      </a>
      <div className="wrap flex h-[4.5rem] items-center justify-between">
        <Link to="/" className="flex min-h-11 items-center text-2xl font-bold tracking-[-0.04em]">
          {company.name}
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-8 md:flex">
          {links.map(({ label, to }) => (
            <Link key={to} to={to} className="flex min-h-11 items-center font-medium underline-offset-8 hover:underline">
              {label}
            </Link>
          ))}
          <Link to="/#contacto" className="btn btn-ink">
            Pedir información
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="menu-movil"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          className="-mr-3 grid size-12 place-items-center md:hidden"
        >
          {open ? <X aria-hidden /> : <Menu aria-hidden />}
        </button>
      </div>

      <nav
        id="menu-movil"
        aria-label="Principal"
        hidden={!open}
        className="absolute inset-x-0 top-full h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-line bg-white md:hidden"
      >
        <ul className="wrap pt-2">
          {links.map(({ label, to }) => (
            <li key={to} className="border-b border-line">
              <Link to={to} className="block py-5 text-2xl font-semibold tracking-[-0.02em]">
                {label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="wrap pt-8">
          <Link to="/#contacto" className="btn btn-ink w-full">
            Pedir información
          </Link>
        </div>
      </nav>
    </header>
  );
}
