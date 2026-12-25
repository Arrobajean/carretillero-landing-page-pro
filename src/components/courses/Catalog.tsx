import CourseCard from "@/components/courses/CourseCard";
import FilterPills from "@/components/courses/FilterPills";
import { sites } from "@/data/company";
import { useCatalog } from "@/hooks/useCatalog";

const tabs = [
  { value: "cursos", label: "Cursos" },
  { value: "equipos", label: "Equipos y packs" },
] as const;

const siteOptions = [{ value: "", label: "Todas" }, ...sites.map(({ name }) => ({ value: name, label: name }))];

const modeOptions = [
  { value: "", label: "Todas" },
  { value: "Presencial", label: "Presencial" },
  { value: "Presencial y online", label: "Con parte online" },
];

export default function Catalog() {
  const { filters, results, counts, setParam, clearFilters } = useCatalog();

  return (
    <>
      <div role="group" aria-label="Tipo de formación" className="flex gap-6 border-b border-line sm:gap-10">
        {tabs.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            aria-pressed={filters.tab === value}
            onClick={() => setParam("tipo", value === "cursos" ? "" : value)}
            className="-mb-px min-h-14 border-b-4 border-transparent text-xl font-semibold tracking-[-0.02em] text-soft transition-colors hover:text-ink aria-pressed:border-ink aria-pressed:text-ink sm:text-2xl"
          >
            {label} <span className="font-numbers tabular-nums">({counts[value]})</span>
          </button>
        ))}
      </div>

      <div className="mt-6 flex flex-col gap-5 lg:flex-row lg:gap-14">
        <FilterPills
          legend="Sede"
          name="sede"
          options={siteOptions}
          value={filters.site}
          onChange={(value) => setParam("sede", value)}
        />
        <FilterPills
          legend="Modalidad"
          name="modalidad"
          options={modeOptions}
          value={filters.mode}
          onChange={(value) => setParam("modalidad", value)}
        />
      </div>

      <p role="status" className="sr-only">
        {results.length === 1 ? "1 resultado" : `${results.length} resultados`}
      </p>

      {results.length === 0 ? (
        <div className="mt-10 rounded-xl bg-white p-8">
          <p className="text-xl font-semibold">Aquí no hay nada con esos filtros.</p>
          <p className="mt-2 text-soft">Prueba en la otra pestaña o quita los filtros.</p>
          <button type="button" onClick={clearFilters} className="btn btn-ink mt-6">
            Quitar filtros
          </button>
        </div>
      ) : (
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((course) => (
            <li key={course.slug}>
              <CourseCard course={course} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
