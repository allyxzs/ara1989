import { test } from "node:test";
import assert from "node:assert/strict";
import { planClass, demoInput } from "../src/core.ts";
import { graficoSvg } from "../src/grafico.ts";

test("demo class: 18 students, 6 stations, 150 min", () => {
  const r = planClass(demoInput());
  assert.equal(r.students_per_station, 3);
  assert.equal(r.groups, 6);
  assert.equal(r.demo_min, 23);
  assert.equal(r.tasting_min, 15);
  assert.equal(r.hands_on_min, 112);
  assert.equal(r.rotation_min, 37.3);
  assert.equal(r.portions_to_plate, 54);
  assert.equal(r.students_per_instructor, 9);
  assert.deepEqual(r.warnings, ["beginner_pace"]);
});

test("crowded, tight, overloaded warnings", () => {
  const r = planClass({ students: 40, stations: 5, class_min: 90, dishes: 5,
    instructors: 2, skill: "advanced" });
  assert.ok(r.warnings.includes("crowded_stations"));
  assert.ok(r.warnings.includes("tight_rotation"));
  assert.ok(r.warnings.includes("instructor_load"));
  assert.ok(r.warnings.includes("many_dishes"));
});

test("fewer students than stations", () => {
  const r = planClass({ ...demoInput(), students: 4, skill: "intermediate" });
  assert.equal(r.groups, 4);
  assert.deepEqual(r.warnings, []);
});

test("validation", () => {
  assert.throws(() => planClass({ ...demoInput(), skill: "chef" }));
  assert.throws(() => planClass({ ...demoInput(), students: 0 }));
  assert.throws(() => planClass({ ...demoInput(), class_min: 20 }));
  assert.throws(() => planClass({ ...demoInput(), dishes: 1.5 }));
});

test("grafico deterministic", () => {
  assert.equal(graficoSvg(), graficoSvg());
  assert.ok(graficoSvg().includes("<svg"));
});
