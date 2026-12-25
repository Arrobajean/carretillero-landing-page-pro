import assert from "node:assert/strict";
import { test } from "node:test";
import { courses } from "../data/courses.ts";
import { filterCourses, readFilters } from "./catalog.ts";

const slugs = (query: string) => filterCourses(courses, readFilters(new URLSearchParams(query))).map(({ slug }) => slug);

test("cada formación sale en una de las dos pestañas, y solo en una", () => {
  assert.deepEqual([...slugs(""), ...slugs("tipo=equipos")].sort(), courses.map(({ slug }) => slug).sort());
  assert.ok(slugs("tipo=equipos").includes("pack-top-formacion"));
});

test("la sede y la modalidad se suman, también en equipos y packs", () => {
  assert.deepEqual(slugs("sede=Toledo&modalidad=Presencial"), ["curso-basico-carretillero"]);
  assert.deepEqual(slugs("tipo=equipos&sede=Getafe&modalidad=Presencial+y+online"), ["pack-top-formacion"]);
});

test("una sede desconocida no devuelve nada", () => {
  assert.deepEqual(slugs("sede=Lugo"), []);
});
