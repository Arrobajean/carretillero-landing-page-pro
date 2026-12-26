import Icon from "@/components/Icon";
import { faqs } from "@/data/home";

export default function Faq() {
  return (
    <section id="preguntas" className="wrap scroll-mt-32 grid gap-12 pb-24 md:pb-36 lg:grid-cols-12 lg:gap-10">
      <h2 data-in="" className="title lg:sticky lg:top-32 lg:col-span-5 lg:self-start">Lo que nos preguntan</h2>
      <div className="space-y-2 lg:col-span-7">
        {faqs.map(({ question, answer }) => (
          <details key={question} data-in="" className="group rounded-xl bg-white">
            <summary className="flex min-h-[4.75rem] cursor-pointer list-none items-center justify-between gap-5 rounded-xl py-4 pl-6 pr-4 text-lg font-semibold leading-snug [&::-webkit-details-marker]:hidden md:pl-8 md:text-xl">
              {question}
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-beam transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-open:rotate-45">
                <Icon name="plus" />
              </span>
            </summary>
            <p className="max-w-[60ch] px-6 pb-7 text-lg leading-relaxed text-soft md:px-8">{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
