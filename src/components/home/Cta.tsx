import Button from "@/components/Button";
import { company, whatsapp } from "@/data/company";

export default function Cta() {
  return (
    <section id="contacto" className="overflow-hidden bg-beam">
      <div className="wrap grid gap-12 py-24 md:py-32 lg:grid-cols-12 lg:items-center lg:gap-10">
        <div data-in="" className="lg:col-span-6">
          <h2 className="title">¿No sabes qué curso necesitas?</h2>
          <p className="mt-6 max-w-[42ch] text-lg leading-relaxed md:text-xl">
            Dinos en qué quieres trabajar o qué máquina vas a llevar. Te contamos qué curso te toca, cuánto cuesta y qué sede
            te queda más cerca.
          </p>
          <div className="mt-9 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap">
            <Button href={whatsapp("Hola, no sé qué curso necesito. ¿Me ayudáis?")} icon="whatsapp">Escribir por WhatsApp</Button>
            <Button href={company.phoneHref} tone="white" icon="phone">{company.phone}</Button>
          </div>
          <p className="mt-5">{company.hours}.</p>
        </div>
        <div data-in="" className="frame bg-white/30 lg:col-span-6">
          <img
            src="/images/portada.webp"
            alt="Operario sonriente con casco amarillo, sentado en una carretilla"
            loading="lazy"
            width={1920}
            height={1280}
            className="aspect-[4/3] w-full object-cover object-[60%_30%]"
          />
        </div>
      </div>
    </section>
  );
}
