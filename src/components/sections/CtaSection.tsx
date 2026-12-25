import { Phone } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { company, whatsapp } from "@/data/company";

export default function CtaSection() {
  return (
    <section id="contacto" className="relative isolate overflow-hidden bg-ink text-white">
      <img
        src="/images/contacto.webp"
        alt=""
        loading="lazy"
        className="absolute inset-0 -z-10 size-full object-cover object-[70%_40%]"
      />
      <div className="absolute inset-0 -z-10 bg-ink/80 md:bg-transparent md:bg-gradient-to-r md:from-ink md:from-20% md:via-ink/75 md:via-50% md:to-ink/10" />
      <div className="wrap py-24 md:py-36">
        <h2 className="title max-w-[14ch]">¿No sabes qué curso necesitas?</h2>
        <p className="mt-5 max-w-[42ch] text-lg leading-relaxed text-white/90">
          Dinos en qué quieres trabajar o qué máquina vas a llevar. Te contamos qué curso te toca, cuánto cuesta y qué sede
          te queda más cerca.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href={whatsapp("Hola, no sé qué curso necesito. ¿Me ayudáis?")} className="btn btn-white">
            <WhatsAppIcon /> Escribir por WhatsApp
          </a>
          <a href={company.phoneHref} className="btn btn-line">
            <Phone aria-hidden className="size-5" /> {company.phone}
          </a>
        </div>
        <p className="mt-5 text-white/80">{company.hours}.</p>
      </div>
    </section>
  );
}
