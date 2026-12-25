import { Link } from "react-router-dom";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { sites, whatsapp } from "@/data/company";

export default function SitesSection() {
  return (
    <section id="sedes" className="bg-dark text-white">
      <div className="wrap grid gap-10 py-20 md:py-28 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <div>
          <h2 className="title">Cuatro sedes para que no te pille lejos</h2>
          <p className="mt-5 max-w-[42ch] text-lg leading-relaxed text-white/80">
            No todas tienen las mismas máquinas. Mira qué se da en la tuya o pregunta por las próximas fechas.
          </p>
        </div>
        <ul className="border-t border-white/20">
          {sites.map(({ name, address }) => (
            <li
              key={name}
              className="flex flex-col gap-4 border-b border-white/20 py-7 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <h3 className="text-2xl font-semibold leading-tight tracking-[-0.02em]">{name}</h3>
                <p className="mt-1.5 text-white/80">{address}</p>
              </div>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                <Link to={`/cursos?sede=${name}`} className="link">
                  Cursos en {name}
                </Link>
                <a
                  href={whatsapp(`Hola, quiero información sobre los cursos en la sede de ${name}.`)}
                  aria-label={`Pedir información sobre la sede de ${name}`}
                  className="btn btn-white"
                >
                  <WhatsAppIcon /> Pedir información
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
