import Pallet from "@/components/Pallet";
import { courseDay } from "@/data/home";
import { useActiveStep } from "@/hooks/useActiveStep";

/** Cada parte del día suma una caja al palé. La última es el certificado. */
export default function CourseDay() {
  const { list, active } = useActiveStep<HTMLOListElement>();

  return (
    <section className="bg-rack text-white">
      <div className="wrap pb-24 pt-24 md:pb-32 md:pt-32">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <div data-in="" className="lg:col-span-5">
            <h2 className="title">Entras a las nueve y sales con el certificado</h2>
            <p className="mt-6 max-w-[40ch] text-lg leading-relaxed text-white/85 md:text-xl">
              Así es el día del curso básico. Nadie espera que sepas arrancar la máquina.
            </p>
          </div>
          <div data-in="" className="frame bg-white/10 lg:col-span-7">
            <img
              src="/images/dia-del-curso.webp"
              alt="Alumna conduciendo una carretilla en una nave"
              loading="lazy"
              width={1600}
              height={1066}
              className="aspect-[4/3] w-full object-cover object-[25%_50%] md:aspect-[2/1]"
            />
          </div>
        </div>

        <div className="mt-10 lg:mt-24 lg:grid lg:grid-cols-12 lg:gap-10">
          <div className="stack-panel lg:col-span-5">
            <div aria-hidden className="stack">
              {courseDay.map(({ box }, index) => (
                <span key={box} data-on={index <= active} className="box">{box}</span>
              ))}
              <Pallet />
            </div>
          </div>
          <ol ref={list} className="lg:col-span-6 lg:col-start-7">
            {courseDay.map(({ time, title, text }, index) => (
              <li key={time} data-on={index === active} className="step">
                <p className="font-load text-6xl leading-none tracking-[-0.03em] md:text-8xl">{time}</p>
                <h3 className="mt-5 text-2xl font-semibold leading-tight md:text-3xl">{title}</h3>
                <p className="mt-3 max-w-[40ch] text-lg leading-relaxed text-white/85 md:text-xl">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
