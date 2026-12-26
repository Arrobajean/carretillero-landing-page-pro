import Catalog from "@/components/courses/Catalog";
import CourseDay from "@/components/home/CourseDay";
import Cta from "@/components/home/Cta";
import Faq from "@/components/home/Faq";
import Hero from "@/components/home/Hero";
import Sites from "@/components/home/Sites";
import { usePageTitle } from "@/hooks/usePageTitle";

export default function Index() {
  usePageTitle("TuCarretillero · Cursos de carretillero en Madrid y Toledo");

  return (
    <>
      <Hero />
      <section id="cursos" className="wrap py-24 md:py-36">
        <h2 data-in="" className="title max-w-[14ch]">Elige qué quieres aprender a llevar</h2>
        <p data-in="" className="mb-12 mt-6 max-w-[50ch] text-lg leading-relaxed text-soft md:mb-16 md:text-xl">
          El precio que ves es el final. Filtra por sede y por modalidad para quedarte solo con lo que puedes hacer.
        </p>
        <Catalog />
      </section>
      <CourseDay />
      <Sites />
      <Faq />
      <Cta />
    </>
  );
}
