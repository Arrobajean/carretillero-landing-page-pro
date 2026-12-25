import Catalog from "@/components/courses/Catalog";

export default function CoursesSection() {
  return (
    <section id="cursos" className="wrap py-20 md:py-28">
      <h2 className="title max-w-[20ch]">Elige qué quieres aprender a llevar</h2>
      <p className="mb-8 mt-5 max-w-[56ch] text-lg leading-relaxed text-soft">
        El precio que ves es el final. Filtra por sede y por modalidad para quedarte solo con lo que puedes hacer.
      </p>
      <Catalog />
    </section>
  );
}
