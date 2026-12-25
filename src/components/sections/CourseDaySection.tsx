const steps = [
  { time: "9:00", title: "Teoría", text: "Normas de seguridad, partes de la máquina y cómo se lee la placa de carga." },
  { time: "11:30", title: "Primeras maniobras", text: "Arrancas, giras y frenas sin carga, con el instructor a tu lado." },
  { time: "15:00", title: "Con carga", text: "Coges el palé, lo mueves por el pasillo y lo dejas en la estantería." },
  { time: "17:00", title: "Examen", text: "Un test y un circuito. Si apruebas, te llevas el certificado ese mismo día." },
];

export default function CourseDaySection() {
  return (
    <section className="bg-white">
      <div className="wrap grid items-center gap-12 py-20 md:py-28 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
        <img
          src="/images/dia-del-curso.webp"
          alt="Alumna conduciendo una carretilla en una nave"
          loading="lazy"
          className="aspect-[4/3] w-full rounded-xl object-cover object-[25%_50%] lg:aspect-[4/5]"
        />
        <div>
          <h2 className="title">Así es el día del curso básico</h2>
          <ol className="mt-10 border-t border-line">
            {steps.map(({ time, title, text }) => (
              <li key={time} className="grid grid-cols-[5rem_1fr] gap-4 border-b border-line py-6 sm:grid-cols-[6.5rem_1fr]">
                <span className="font-numbers text-2xl font-bold tabular-nums leading-tight sm:text-3xl">{time}</span>
                <div>
                  <h3 className="text-xl font-semibold leading-tight">{title}</h3>
                  <p className="mt-1.5 max-w-[46ch] leading-relaxed text-soft">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
