import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Check, Phone } from "lucide-react";
import CourseCard from "@/components/courses/CourseCard";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { company, sites, whatsapp } from "@/data/company";
import { type Course, courses, included } from "@/data/courses";
import { usePageTitle } from "@/hooks/usePageTitle";
import NotFound from "@/pages/NotFound";

export default function CourseDetail() {
  const { slug } = useParams();
  const course = courses.find((item) => item.slug === slug);
  return course ? <Detail course={course} /> : <NotFound title="No encontramos ese curso" />;
}

function Detail({ course }: { course: Course }) {
  usePageTitle(`${course.title} · TuCarretillero`);

  const others = courses.filter((item) => item !== course);
  const related = [
    ...others.filter(({ kind }) => kind === course.kind),
    ...others.filter(({ kind }) => kind !== course.kind),
  ].slice(0, 3);

  return (
    <div className="wrap pb-24 pt-6 md:pb-32">
      <nav aria-label="Ruta de la página">
        <Link to="/cursos" className="link">
          <ArrowLeft aria-hidden className="size-5" /> Todos los cursos
        </Link>
      </nav>

      <div className="mt-4 grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
        <div>
          <h1 className="text-balance text-[clamp(2.25rem,4.5vw,3.75rem)] font-semibold leading-[1.05] tracking-[-0.035em]">
            {course.title}
          </h1>
          <p className="mt-5 max-w-[46ch] text-lg leading-relaxed text-soft md:text-xl">{course.summary}</p>
          <p className="mt-6 font-numbers text-6xl font-bold tabular-nums tracking-[-0.03em]">{course.price}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={whatsapp(`Hola, quiero información sobre «${course.title}».`)} className="btn btn-ink max-sm:px-5">
              <WhatsAppIcon /> Pedir información
            </a>
            <a href={company.phoneHref} className="btn btn-line max-sm:px-5">
              <Phone aria-hidden className="size-5" /> Llamar
            </a>
          </div>
          <dl className="mt-9 border-t border-line">
            <Fact label="Modalidad">{course.mode}</Fact>
            <Fact label="Duración">{course.duration}</Fact>
            <Fact label="Sedes">{course.sites.length === sites.length ? "Todas" : course.sites.join(", ")}</Fact>
          </dl>
        </div>
        <img
          src={`/images/cursos/${course.slug}.webp`}
          alt={course.alt}
          style={{ objectPosition: course.focus }}
          className="order-first aspect-[16/10] w-full rounded-xl object-cover lg:order-none lg:aspect-[5/6]"
        />
      </div>

      <div className="mt-20 grid gap-14 lg:grid-cols-2 lg:gap-16">
        <section>
          <h2 className="text-3xl font-semibold tracking-[-0.03em]">Qué vas a aprender</h2>
          {course.description.map((paragraph) => (
            <p key={paragraph} className="mt-5 max-w-[62ch] text-lg leading-relaxed">
              {paragraph}
            </p>
          ))}
          <ul className="mt-8 border-t border-line">
            {course.syllabus.map((item) => (
              <li key={item} className="border-b border-line py-3.5 text-lg font-medium">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="self-start rounded-xl bg-white p-6 sm:p-10">
          <h2 className="text-3xl font-semibold tracking-[-0.03em]">Qué incluye el precio</h2>
          <CheckList items={included} />
          <h3 className="mt-10 text-xl font-semibold">
            {course.certificates.length === 1 ? "El certificado que te llevas" : "Los certificados que te llevas"}
          </h3>
          <CheckList items={course.certificates} />
          <p className="mt-6 leading-relaxed text-soft">
            Para llevar una máquina, la ley pide formación teórica y práctica (Ley 31/1995 y Real Decreto 1215/1997). Aquí
            haces las dos.
          </p>
        </section>
      </div>

      <section className="mt-24">
        <h2 className="title">Otros cursos</h2>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((item) => (
            <li key={item.slug} className="sm:last:hidden lg:last:block">
              <CourseCard course={item} />
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function Fact({ label, children }: { label: string; children: string }) {
  return (
    <div className="flex justify-between gap-6 border-b border-line py-3.5 text-lg">
      <dt className="text-soft">{label}</dt>
      <dd className="text-right font-semibold">{children}</dd>
    </div>
  );
}

function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="mt-5 space-y-3 text-lg">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <Check aria-hidden className="mt-0.5 size-6 shrink-0" />
          {item}
        </li>
      ))}
    </ul>
  );
}
