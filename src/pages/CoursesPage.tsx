import Catalog from "@/components/courses/Catalog";
import { usePageTitle } from "@/hooks/usePageTitle";

export default function CoursesPage() {
  usePageTitle("Cursos, equipos y packs · TuCarretillero");

  return (
    <div className="wrap pb-24 pt-32 md:pb-36 md:pt-40">
      <h1 className="title">Cursos, equipos y packs</h1>
      <p className="mb-12 mt-5 max-w-[52ch] text-lg leading-relaxed text-soft md:text-xl">
        Elige sede y modalidad. Cada curso lleva el precio final, lo que incluye y el certificado que te llevas.
      </p>
      <Catalog headingLevel="h2" />
    </div>
  );
}
