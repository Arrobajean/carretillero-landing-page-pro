import { Link } from "react-router-dom";
import Logo from "@/components/layout/Logo";
import { company, sites } from "@/data/company";
import { IS_DEMO } from "@/lib/demo";

export default function Footer() {
  return (
    <footer className="bg-ink text-white/80">
      <div className="wrap grid gap-12 py-20 md:grid-cols-[1.5fr_1fr_1fr] md:py-24">
        <div>
          <p className="text-white"><Logo /></p>
          <p className="mt-5 max-w-[34ch] text-lg leading-relaxed">
            Cursos de carretilla y maquinaria de almacén, con teoría, prácticas y certificado.
          </p>
        </div>
        <address className="not-italic">
          <a href={company.phoneHref} className="flex min-h-11 items-center font-load text-2xl text-white">{company.phone}</a>
          <p className="mt-1">{company.hours}</p>
        </address>
        <ul>
          {sites.map(({ name }) => (
            <li key={name}>
              <Link to={`/cursos?sede=${name}`} className="flex min-h-11 items-center underline-offset-4 hover:text-white hover:underline">
                Cursos en {name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div className="wrap flex flex-col gap-1 pb-24 text-sm sm:flex-row sm:justify-between">
        <p>
          {IS_DEMO && "Web de ejemplo, no es la de ninguna empresa. "}
          <Link to="/aviso" className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-white">
            Aviso sobre esta web
          </Link>
        </p>
        <p>
          Web hecha por{" "}
          <a href="https://www.404studios.es" className="inline-flex min-h-11 items-center text-white underline underline-offset-4">
            404studios
          </a>
        </p>
      </div>
    </footer>
  );
}
