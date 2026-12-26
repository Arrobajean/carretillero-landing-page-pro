import { Link, useParams } from "react-router-dom";
import Button from "@/components/Button";
import Icon from "@/components/Icon";
import Pallet from "@/components/Pallet";
import CourseShelf from "@/components/courses/CourseShelf";
import LoadPlate from "@/components/courses/LoadPlate";
import { company, whatsapp } from "@/data/company";
import { type Course, courses, included } from "@/data/courses";
import { usePageTitle } from "@/hooks/usePageTitle";
import NotFound from "@/pages/NotFound";

export default function CourseDetail() {
  const { slug } = useParams();
  const course = courses.find((item) => item.slug === slug);
  return course ? <Detail key={slug} course={course} /> : <NotFound title="No encontramos ese curso" />;
}

function Detail({ course }: { course: Course }) {
  usePageTitle(`${course.title} · TuCarretillero`);

  const others = courses.filter((item) => item !== course);
  const related = [
    ...others.filter(({ kind }) => kind === course.kind),
    ...others.filter(({ kind }) => kind !== course.kind),
  ].slice(0, 2);

  return (
    <div className="wrap pb-24 pt-24 md:pb-36 md:pt-32">
      <Link to="/cursos" className="link">
        <Icon name="back" /> Todos los cursos
      </Link>

      <div className="mt-4 grid gap-7 md:mt-5 md:gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
        <div className="lg:col-span-7 lg:pb-4">
          <h1 className="title">{course.title}</h1>
          <p className="mt-4 max-w-[42ch] md:mt-6 text-lg leading-relaxed text-soft md:text-xl">{course.summary}</p>
          <div className="mt-8 flex flex-wrap items-end gap-x-10 gap-y-7 md:mt-12">
            <p className="set-down font-load text-[clamp(5rem,11vw,9.5rem)] leading-[0.8] tracking-[-0.04em]">
              {course.price}
              <Pallet />
            </p>
            <div className="flex flex-wrap gap-2.5">
              <Button href={whatsapp(`Hola, quiero información sobre «${course.title}».`)} icon="whatsapp">Pedir información</Button>
              <Button href={company.phoneHref} tone="white" icon="phone" className="btn-round-sm">Llamar</Button>
            </div>
          </div>
        </div>
        <div className="frame order-first bg-white/60 lg:order-none lg:col-span-5">
          <img
            src={`/images/cursos/${course.slug}.webp`}
            alt={course.alt}
            style={{ objectPosition: course.focus }}
            className="aspect-[2/1] w-full object-cover md:aspect-[16/11] lg:aspect-[5/6]"
          />
        </div>
      </div>

      <div className="mt-14 md:mt-20">
        <LoadPlate course={course} />
      </div>

      <div className="mt-24 grid gap-16 md:mt-32 lg:grid-cols-12 lg:gap-10">
        <section className="lg:col-span-6">
          <h2 className="subtitle">Qué vas a aprender</h2>
          {course.description.map((paragraph) => (
            <p key={paragraph} className="mt-5 max-w-[56ch] text-lg leading-relaxed text-soft">{paragraph}</p>
          ))}
        </section>
        <ul className="space-y-1.5 lg:col-span-5 lg:col-start-8">
          {course.syllabus.map((item) => (
            <li key={item} data-in="" className="rounded-lg bg-white px-6 py-4 text-lg font-semibold leading-snug">{item}</li>
          ))}
          <li aria-hidden className="text-[7rem]"><Pallet /></li>
        </ul>
      </div>

      <section className="mt-24 rounded-2xl bg-rack p-7 text-white md:mt-32 md:p-14 lg:grid lg:grid-cols-12 lg:gap-10">
        <h2 className="subtitle lg:col-span-5">Todo esto va en el precio</h2>
        <div className="mt-8 lg:col-span-6 lg:col-start-7 lg:mt-0">
          <ul className="space-y-4 text-lg md:text-xl">
            {included.map((item) => (
              <li key={item} className="flex gap-4">
                <Icon name="check" className="mt-0.5 size-6 shrink-0 text-beam-light" />
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-[56ch] leading-relaxed text-white/85">
            Para llevar una máquina, la ley pide formación teórica y práctica (Ley 31/1995 y Real Decreto 1215/1997). Aquí
            haces las dos.
          </p>
        </div>
      </section>

      <section className="mt-24 md:mt-32">
        <h2 className="subtitle mb-10">Otros cursos</h2>
        <CourseShelf courses={related} />
      </section>
    </div>
  );
}
