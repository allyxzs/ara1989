
import { test } from "node:test";
import assert from "node:assert/strict";
import { criarServidor } from "../src/servidor.ts";

test("health, demo and POST /api/class", async () => {
  const server = criarServidor(0);
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address();
  const port = typeof addr === "object" && addr ? addr.port : 0;
  try {
    const health = await (await fetch("http://127.0.0.1:" + port + "/api/health")).json() as
      { ok: boolean; agente: string; porta: number };
    assert.deepEqual(health, { ok: true, agente: "ara1989", porta: port });
    const demo = await (await fetch("http://127.0.0.1:" + port + "/api/demo")).json() as
      { hands_on_min: number };
    assert.equal(demo.hands_on_min, 112);
    const res = await fetch("http://127.0.0.1:" + port + "/api/class", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ students: 12, stations: 4, class_min: 120, dishes: 2,
        instructors: 1, skill: "intermediate" }),
    });
    const body = await res.json() as { students_per_station: number };
    assert.equal(body.students_per_station, 3);
  } finally {
    server.close();
  }
});
