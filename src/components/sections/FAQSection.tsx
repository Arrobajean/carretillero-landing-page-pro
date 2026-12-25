import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "¿Necesito experiencia?",
    answer: "No. El curso básico empieza desde cero. Solo tienes que ser mayor de edad.",
  },
  {
    question: "¿El certificado es oficial?",
    answer:
      "En España no hay un carnet oficial de carretillero. Lo que la ley exige es que quien lleva una carretilla tenga formación teórica y práctica, y eso es lo que acredita el certificado. Se basa en la Ley 31/1995 de prevención de riesgos laborales y en el Real Decreto 1215/1997.",
  },
  {
    question: "¿Se puede hacer online?",
    answer:
      "La parte de máquina, no: hay que conducirla. El curso de manipulador de alimentos sí se hace en casa, también cuando va dentro de un pack.",
  },
  {
    question: "¿Qué entra en el precio?",
    answer: "La clase teórica con su manual, las prácticas, el equipo de protección, el examen y el certificado.",
  },
  {
    question: "¿Qué llevo el día del curso?",
    answer: "Tu DNI y ropa cómoda. Si tienes calzado de seguridad, tráelo. Si no, te lo dejamos.",
  },
  {
    question: "¿Cómo reservo?",
    answer: "Escríbenos con el curso y la sede que quieres. Te decimos las próximas fechas y te guardamos la plaza.",
  },
];

export default function FAQSection() {
  return (
    <section id="preguntas" className="wrap grid gap-10 py-20 md:py-28 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
      <h2 className="title">Lo que nos preguntan antes de venir</h2>
      <div className="border-t border-line">
        {faqs.map(({ question, answer }) => (
          <details key={question} className="group border-b border-line">
            <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-4 text-xl font-semibold leading-snug [&::-webkit-details-marker]:hidden">
              {question}
              <ChevronDown aria-hidden className="size-6 shrink-0 transition-transform group-open:rotate-180" />
            </summary>
            <p className="max-w-[65ch] pb-6 text-lg leading-relaxed text-soft">{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
