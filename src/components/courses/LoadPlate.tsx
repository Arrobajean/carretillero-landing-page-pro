import { type Course, courseSites } from "@/data/courses";

/** Los datos del curso en una placa de carga, la chapa que lleva remachada toda carretilla. */
export default function LoadPlate({ course }: { course: Course }) {
  const facts = [
    ["Duración", course.duration],
    ["Modalidad", course.mode],
    ["Sedes", courseSites(course).replace("En todas las sedes", "Todas").replace(/^En /, "")],
    [course.certificates.length === 1 ? "Certificado" : "Certificados", course.certificates.join(", ")],
  ];

  return (
    <dl className="plate">
      {facts.map(([label, value]) => (
        <div key={label} className="plate-cell">
          <dt className="text-[0.9375rem] text-ink/75">{label}</dt>
          <dd className="mt-1 text-lg font-semibold leading-snug md:text-xl">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
