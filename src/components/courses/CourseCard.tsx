import { Link } from "react-router-dom";
import { BadgeCheck, Clock, MapPin } from "lucide-react";
import { sites } from "@/data/company";
import type { Course } from "@/data/courses";

export default function CourseCard({ course }: { course: Course }) {
  const { slug, title, summary, price, mode, duration, certificates, focus } = course;
  const facts = [
    { icon: Clock, text: `${mode}, ${duration}` },
    { icon: MapPin, text: course.sites.length === sites.length ? "En todas las sedes" : course.sites.join(", ") },
    {
      icon: BadgeCheck,
      text: certificates.length === 1 ? `Certificado: ${certificates[0]}` : `${certificates.length} certificados`,
    },
  ];

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-xl bg-ink text-white has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-ink">
      <div className="overflow-hidden">
        <img
          src={`/images/cursos/${slug}.webp`}
          alt=""
          loading="lazy"
          style={{ objectPosition: focus }}
          className="aspect-[4/3] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-2xl font-semibold leading-tight tracking-[-0.02em]">
          <Link to={`/cursos/${slug}`} className="outline-none after:absolute after:inset-0">
            {title}
          </Link>
        </h3>
        <p className="mt-2 leading-relaxed text-white/80">{summary}</p>
        <ul className="mb-6 mt-5 space-y-2 text-[0.9375rem]">
          {facts.map(({ icon: Icon, text }) => (
            <li key={text} className="flex gap-2.5">
              <Icon aria-hidden className="mt-0.5 size-[1.125rem] shrink-0 text-white/60" />
              {text}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex items-center justify-between">
          <p className="font-numbers text-3xl font-bold tabular-nums">{price}</p>
          <span aria-hidden className="btn bg-white text-ink group-hover:bg-light">
            Ver curso
          </span>
        </div>
      </div>
    </article>
  );
}
