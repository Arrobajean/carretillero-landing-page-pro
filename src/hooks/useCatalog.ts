import { useSearchParams } from "react-router-dom";
import { courses } from "@/data/courses";
import { filterCourses, readFilters } from "@/lib/catalog";

type Param = "tipo" | "sede" | "modalidad";

export function useCatalog() {
  const [params, setParams] = useSearchParams();
  const filters = readFilters(params);

  const update = (change: (next: URLSearchParams) => void) =>
    setParams(
      (current) => {
        const next = new URLSearchParams(current);
        change(next);
        return next;
      },
      { replace: true, preventScrollReset: true },
    );

  return {
    filters,
    results: filterCourses(courses, filters),
    counts: {
      cursos: filterCourses(courses, { ...filters, tab: "cursos" }).length,
      equipos: filterCourses(courses, { ...filters, tab: "equipos" }).length,
    },
    setParam: (name: Param, value: string) => update((next) => (value ? next.set(name, value) : next.delete(name))),
    clearFilters: () =>
      update((next) => {
        next.delete("sede");
        next.delete("modalidad");
      }),
  };
}
