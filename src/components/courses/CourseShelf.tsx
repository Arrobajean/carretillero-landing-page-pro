import { Link } from "react-router-dom";
import Icon from "@/components/Icon";
import { type Course, courseSites } from "@/data/courses";

/** Anchos por fila: la balda no reparte igual, así no quedan tres cajas idénticas. */
const WIDTHS: Record<number, string[]> = {
  1: ["lg:col-span-12"],
  2: ["lg:col-span-7", "lg:col-span-5"],
  3: ["lg:col-span-4 xl:col-span-5", "lg:col-span-4", "lg:col-span-4 xl:col-span-3"],
};

/** Reparte en filas de dos o tres, sin dejar ninguna formación sola abajo. */
const rows = (total: number): string[] => {
  if (total <= 3) return WIDTHS[total] ?? [];
  return total === 4 ? [...WIDTHS[2], ...WIDTHS[2].slice().reverse()] : [...WIDTHS[2], ...rows(total - 2)];
};

/** Estantería: cada formación es una carga y el larguero lleva su nombre y su precio. */
export default function CourseShelf({ courses, headingLevel: Heading = "h3" }: { courses: Course[]; headingLevel?: "h2" | "h3" }) {
  const widths = rows(courses.length);

  return (
    <ul className="rack">
      {courses.map((course, index) => (
        <li key={course.slug} style={{ animationDelay: `${index * 70}ms` }} className={`bay group ${widths[index]}`}>
          <div className="bay-load">
            <img src={`/images/cursos/${course.slug}.webp`} alt="" loading="lazy" style={{ objectPosition: course.focus }} />
          </div>
          <div className="bay-beam">
            <Heading className="font-load text-[1.3rem] leading-[1.08] tracking-[-0.02em] md:text-2xl">
              <Link to={`/cursos/${course.slug}`} className="outline-none after:absolute after:inset-0">{course.title}</Link>
            </Heading>
            <p className="whitespace-nowrap font-load text-3xl leading-none tracking-[-0.03em] md:text-4xl">{course.price}</p>
          </div>
          <div className="bay-label">
            <p className="leading-snug">{course.summary}</p>
            <p className="mt-2 text-[0.9375rem] leading-snug text-soft">
              {course.mode}, {course.duration}. {courseSites(course)}.{" "}
              {course.certificates.length === 1 ? "Un certificado." : `${course.certificates.length} certificados.`}
            </p>
            <span aria-hidden className="mt-3 inline-flex items-center gap-2 font-semibold">
              Ver curso
              <Icon name="arrow" className="size-5 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1.5" />
            </span>
          </div>
        </li>
      ))}
    </ul>
  );
}
