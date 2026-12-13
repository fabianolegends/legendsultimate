import assert from "node:assert/strict";
import test from "node:test";
import { distanceToPolylineM, nearestOnPolyline } from "./geo-polyline";

test("mede até o trecho, não só até os vértices", () => {
  const line: [number, number][] = [[-29.3, -50.9], [-29.3, -50.89]]; // ~970 m
  // Ponto no meio do trecho, deslocado ~20 m ao norte.
  const point: [number, number] = [-29.3 + 20 / 111195, -50.895];
  const distance = distanceToPolylineM(point, line);
  assert.ok(Math.abs(distance - 20) < 0.5, `esperado ~20 m, veio ${distance}`);
  const match = nearestOnPolyline(point, line);
  assert.equal(match.segmentIndex, 0);
  assert.ok(Math.abs(match.t - 0.5) < 0.01);
});

test("fora das pontas, mede até a ponta mais próxima", () => {
  const line: [number, number][] = [[-29.3, -50.9], [-29.3, -50.89]];
  const point: [number, number] = [-29.3, -50.9 - 50 / (111195 * Math.cos((29.3 * Math.PI) / 180))];
  assert.ok(Math.abs(distanceToPolylineM(point, line) - 50) < 0.5);
});
