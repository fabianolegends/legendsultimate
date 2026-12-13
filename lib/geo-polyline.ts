// Distância de um ponto até uma linha (polilinha) de coordenadas lat/lng.
// Mede até o trecho reto entre dois pontos consecutivos, e não só até os
// vértices: uma rota guardada com pontos a cada 70–100 m não pode marcar como
// "fora" quem está na estrada, entre dois pontos.

type LatLngLike = { readonly 0: number; readonly 1: number };

const METERS_PER_DEGREE = 111_195; // raio médio da Terra (6371 km) × π / 180

export type PolylineMatch = {
  /** Distância em metros até o trecho mais próximo. */
  distanceM: number;
  /** Índice do ponto inicial do trecho mais próximo. */
  segmentIndex: number;
  /** Posição ao longo do trecho (0 = início, 1 = fim). */
  t: number;
};

export function nearestOnPolyline(point: LatLngLike, line: readonly LatLngLike[]): PolylineMatch {
  if (line.length === 0) return { distanceM: Number.POSITIVE_INFINITY, segmentIndex: 0, t: 0 };
  // Projeção local (equiretangular) centrada no ponto: precisa em escala de quilômetros.
  const k = Math.cos((point[0] * Math.PI) / 180);
  const x = (p: LatLngLike) => (p[1] - point[1]) * k;
  const y = (p: LatLngLike) => p[0] - point[0];

  if (line.length === 1) {
    return { distanceM: Math.hypot(x(line[0]), y(line[0])) * METERS_PER_DEGREE, segmentIndex: 0, t: 0 };
  }

  let best = Number.POSITIVE_INFINITY;
  let segmentIndex = 0;
  let bestT = 0;
  for (let index = 1; index < line.length; index += 1) {
    const ax = x(line[index - 1]);
    const ay = y(line[index - 1]);
    const dx = x(line[index]) - ax;
    const dy = y(line[index]) - ay;
    const lengthSquared = dx * dx + dy * dy;
    let t = lengthSquared ? -(ax * dx + ay * dy) / lengthSquared : 0;
    t = Math.max(0, Math.min(1, t));
    const distanceSquared = (ax + t * dx) ** 2 + (ay + t * dy) ** 2;
    if (distanceSquared < best) {
      best = distanceSquared;
      segmentIndex = index - 1;
      bestT = t;
    }
  }
  return { distanceM: Math.sqrt(best) * METERS_PER_DEGREE, segmentIndex, t: bestT };
}

export function distanceToPolylineM(point: LatLngLike, line: readonly LatLngLike[]) {
  return nearestOnPolyline(point, line).distanceM;
}
