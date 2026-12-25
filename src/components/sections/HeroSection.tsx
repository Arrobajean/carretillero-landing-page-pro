import { Link } from "react-router-dom";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { whatsapp } from "@/data/company";

export default function HeroSection() {
  return (
    <section className="relative isolate flex min-h-[calc(100svh-4.5rem)] flex-col justify-end overflow-hidden bg-ink text-white md:justify-center">
      <picture>
        <source media="(max-width: 767px)" srcSet="/images/portada-movil.webp" />
        <img
          src="/images/portada.webp"
          alt="Operario sonriente con casco amarillo, sentado en una carretilla"
          fetchPriority="high"
          className="absolute inset-0 -z-10 size-full object-cover object-[50%_0%] md:object-[50%_20%]"
        />
      </picture>
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink from-35% via-ink/80 via-55% to-transparent to-80% md:bg-gradient-to-r md:from-ink/95 md:from-10% md:via-ink/70 md:via-40% md:to-transparent md:to-65%" />
      <div className="wrap pb-24 pt-64 md:py-24">
        <h1 className="max-w-[11ch] text-balance text-[clamp(2.75rem,6.5vw,5.5rem)] font-bold leading-[1] tracking-[-0.04em]">
          Carretillero en un día, por 50&nbsp;€
        </h1>
        <p className="mt-6 max-w-[38ch] text-lg leading-relaxed text-white/90 md:text-xl">
          Teoría, prácticas con máquina y certificado. En Fuenlabrada, Getafe, Torrejón y Toledo.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link to="/#cursos" className="btn btn-white">
            Ver cursos y precios
          </Link>
          <a href={whatsapp("Hola, quiero información sobre los cursos de carretillero.")} className="btn btn-line">
            <WhatsAppIcon /> Pedir información
          </a>
        </div>
      </div>
    </section>
  );
}
