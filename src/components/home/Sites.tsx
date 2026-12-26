import { Link } from "react-router-dom";
import Button from "@/components/Button";
import Icon from "@/components/Icon";
import { sites, whatsapp } from "@/data/company";
import { courses } from "@/data/courses";

/** Dos carteles anchos y dos estrechos, colgados a distinta altura. */
const HANG = ["lg:col-span-7 [--drop:3.5rem]", "lg:col-span-5 [--drop:7rem]", "lg:col-span-5 [--drop:3rem]", "lg:col-span-7 [--drop:5.5rem]"];

export default function Sites() {
  return (
    <section id="sedes" className="wrap py-24 md:py-36">
      <div className="grid gap-6 lg:grid-cols-12">
        <h2 data-in="" className="title lg:col-span-7">Cuatro sedes para que no te pille lejos</h2>
        <p data-in="" className="max-w-[42ch] self-end text-lg leading-relaxed text-soft md:text-xl lg:col-span-5">
          No todas tienen las mismas máquinas. Mira qué se da en la tuya o pregunta por las próximas fechas.
        </p>
      </div>

      <ul className="mt-14 grid gap-x-5 lg:mt-20 lg:grid-cols-12">
        {sites.map(({ name, address }, index) => (
          <li key={name} className={`hang ${HANG[index]}`}>
            <span aria-hidden className="beam" />
            <div data-in="" className="sign">
              <i aria-hidden className="sign-rope left-[12%]" />
              <i aria-hidden className="sign-rope right-[12%]" />
              <h3 className="font-load text-[clamp(2.1rem,4.4vw,3.75rem)] leading-none tracking-[-0.025em]">{name}</h3>
              <p className="mt-4 text-lg text-white/85">{address}</p>
              <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
                <Button
                  href={whatsapp(`Hola, quiero información sobre los cursos en la sede de ${name}.`)}
                  aria-label={`Pedir información sobre la sede de ${name}`}
                  tone="white"
                  icon="whatsapp"
                >
                  Pedir información
                </Button>
                <Link to={`/cursos?sede=${name}`} className="link">
                  {courses.filter((course) => course.kind === "curso" && course.sites.some((site) => site === name)).length} cursos en {name}
                  <Icon name="arrow" />
                </Link>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
