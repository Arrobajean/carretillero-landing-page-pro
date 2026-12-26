import Button from "@/components/Button";
import CourseShelf from "@/components/courses/CourseShelf";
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

export default function Catalog({ headingLevel }: { headingLevel?: "h2" | "h3" }) {
  const { filters, results, counts, setParam, clearFilters } = useCatalog();

  return (
    <>
      <div role="group" aria-label="Tipo de formación" className="flex flex-wrap gap-x-8 gap-y-2">
        {tabs.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            aria-pressed={filters.tab === value}
            onClick={() => setParam("tipo", value === "cursos" ? "" : value)}
            className="tab"
          >
            {label} <span className="tabular-nums">({counts[value]})</span>
          </button>
        ))}
      </div>

      <div className="mt-8 flex flex-col gap-6 lg:flex-row lg:gap-14">
        <FilterPills legend="Sede" name="sede" options={siteOptions} value={filters.site} onChange={(value) => setParam("sede", value)} />
        <FilterPills legend="Modalidad" name="modalidad" options={modeOptions} value={filters.mode} onChange={(value) => setParam("modalidad", value)} />
      </div>

      <p role="status" className="sr-only">
        {results.length === 1 ? "1 resultado" : `${results.length} resultados`}
      </p>

      <div className="mt-10 md:mt-14">
        {results.length === 0 ? (
          <div className="rounded-xl bg-white p-7 md:p-10">
            <p className="font-load text-2xl leading-tight tracking-[-0.02em] md:text-3xl">Esta balda está vacía.</p>
            <p className="mb-7 mt-3 text-lg text-soft">Prueba en la otra pestaña o quita los filtros.</p>
            <Button onClick={clearFilters}>Quitar filtros</Button>
          </div>
        ) : (
          // Al cambiar el filtro, la estantería se vuelve a cargar.
          <CourseShelf key={Object.values(filters).join()} courses={results} headingLevel={headingLevel} />
        )}
      </div>
    </>
  );
}
