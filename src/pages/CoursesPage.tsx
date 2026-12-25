import Catalog from "@/components/courses/Catalog";
import { usePageTitle } from "@/hooks/usePageTitle";

export default function CoursesPage() {
  usePageTitle("Cursos, equipos y packs · TuCarretillero");

  return (
    <div className="wrap pb-24 pt-12 md:pb-32 md:pt-16">
      <h1 className="title">Cursos, equipos y packs</h1>
      <p className="mb-8 mt-4 max-w-[56ch] text-lg leading-relaxed text-soft">
        Elige sede y modalidad. Cada curso lleva el precio final, lo que incluye y el certificado que te llevas.
      </p>
      <h2 className="sr-only">Resultados</h2>
      <Catalog />
    </div>
  );
}
