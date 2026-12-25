import { usePageTitle } from "@/hooks/usePageTitle";
import { DEMO_CASE_URL } from "@/lib/demo";

const points = [
  [
    "Quién la ha hecho",
    "404studios, como ejemplo de lo que puede tener un centro de formación. No es la web de ninguna empresa, tampoco de las que se llamen igual o parecido.",
  ],
  ["Qué es de muestra", "Los cursos, los precios, los horarios, las sedes y sus direcciones, y el teléfono."],
  [
    "Qué pasa con tus datos",
    "Nada. Los botones de WhatsApp y de teléfono no contactan con nadie. La web no usa cookies ni mide las visitas.",
  ],
];

export default function Notice() {
  usePageTitle("Aviso sobre esta web · TuCarretillero");

  return (
    <div className="wrap pb-24 pt-12 md:pb-32 md:pt-20">
      <h1 className="title">Aviso sobre esta web</h1>
      <p className="mt-5 max-w-[56ch] text-lg leading-relaxed text-soft">
        Es una web de ejemplo. Aquí no se puede reservar ningún curso.
      </p>
      <dl className="mt-12 max-w-[70ch] border-t border-line">
        {points.map(([title, text]) => (
          <div key={title} className="border-b border-line py-6">
            <dt className="text-xl font-semibold">{title}</dt>
            <dd className="mt-2 text-lg leading-relaxed text-soft">{text}</dd>
          </div>
        ))}
      </dl>
      <a href={DEMO_CASE_URL} className="btn btn-ink mt-10">
        Ver qué incluye esta demo
      </a>
    </div>
  );
}
