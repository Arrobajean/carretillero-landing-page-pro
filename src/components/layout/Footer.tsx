import { Link } from "react-router-dom";
import { company, sites } from "@/data/company";
import { IS_DEMO } from "@/lib/demo";

export default function Footer() {
  return (
    <footer className="bg-ink text-white/80">
      <div className="wrap grid gap-10 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="text-2xl font-bold tracking-[-0.04em] text-white">{company.name}</p>
          <p className="mt-4 max-w-[34ch] leading-relaxed">
            Cursos de carretilla y maquinaria de almacén, con teoría, prácticas y certificado.
          </p>
        </div>
        <address className="not-italic">
          <p className="font-semibold text-white">Contacto</p>
          <a href={company.phoneHref} className="flex min-h-11 items-center hover:text-white hover:underline">
            {company.phone}
          </a>
          <p>{company.hours}</p>
        </address>
        <div>
          <p className="font-semibold text-white">Sedes</p>
          <ul>
            {sites.map(({ name }) => (
              <li key={name}>
                <Link to={`/cursos?sede=${name}`} className="flex min-h-11 items-center hover:text-white hover:underline">
                  Cursos en {name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="wrap flex flex-col gap-1 pb-24 pt-4 text-sm sm:flex-row sm:justify-between">
          <p>
            {IS_DEMO && "Web de ejemplo, no es la de ninguna empresa. "}
            <Link to="/aviso" className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-white">
              Aviso sobre esta web
            </Link>
          </p>
          <p>
            Web hecha por{" "}
            <a
              href="https://www.404studios.es"
              className="inline-flex min-h-11 items-center text-white underline underline-offset-4"
            >
              404studios
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
