import { Link, useLocation } from "react-router-dom";
import Button from "@/components/Button";
import Logo from "@/components/layout/Logo";
import { company } from "@/data/company";
import { useMenu } from "@/hooks/useMenu";

const links = [
  { label: "Cursos", to: "/cursos" },
  { label: "Sedes", to: "/#sedes" },
  { label: "Preguntas", to: "/#preguntas" },
  { label: "Contacto", to: "/#contacto" },
];

export default function Navigation() {
  const { open, setOpen } = useMenu();
  const { pathname } = useLocation();

  return (
    <header>
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:font-semibold focus:text-white"
      >
        Saltar al contenido
      </a>

      <div className="bar" data-open={open}>
        <Link to="/" aria-label="TuCarretillero, inicio" onClick={() => setOpen(false)} className="flex min-h-11 items-center">
          <Logo />
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-7 lg:flex">
          {links.slice(0, 3).map(({ label, to }) => (
            <Link key={to} to={to} aria-current={pathname === to ? "page" : undefined} className="nav-link">
              {label}
            </Link>
          ))}
          <Button to="/#contacto" className="btn-small">Pedir información</Button>
        </nav>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="menu-movil"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          className="burger lg:hidden"
        >
          <span />
          <span />
        </button>
      </div>

      <nav id="menu-movil" aria-label="Menú" data-open={open} className="menu lg:hidden">
        <ul>
          {links.map(({ label, to }, index) => (
            <li key={to} style={{ transitionDelay: open ? `${140 + index * 70}ms` : "0ms" }}>
              <Link to={to} onClick={() => setOpen(false)}>{label}</Link>
              <span aria-hidden className="beam" />
            </li>
          ))}
        </ul>
        <a href={company.phoneHref} className="link text-lg">{company.phone}</a>
      </nav>
    </header>
  );
}
