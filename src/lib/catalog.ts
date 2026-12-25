import type { Course } from "../data/courses";

interface CatalogFilters {
  tab: "cursos" | "equipos";
  /** Vacío: todas. */
  site: string;
  mode: string;
}

/** La dirección guarda los filtros, así que se puede enlazar una sede: /cursos?sede=Getafe */
export const readFilters = (params: URLSearchParams): CatalogFilters => ({
  tab: params.get("tipo") === "equipos" ? "equipos" : "cursos",
  site: params.get("sede") ?? "",
  mode: params.get("modalidad") ?? "",
});

/** «Cursos» lleva los cursos; «Equipos y packs», el resto. */
export const filterCourses = (courses: Course[], { tab, site, mode }: CatalogFilters) =>
  courses.filter(
    (course) =>
      (course.kind === "curso") === (tab === "cursos") &&
      (!site || course.sites.some((name) => name === site)) &&
      (!mode || course.mode === mode),
  );
