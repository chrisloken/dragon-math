import { FLAVOR_SPAWN_CHANCE } from './constants'
import { randomFact, randomInt } from './facts'
import type { AdvanceResult, FactCorrectCounts, Hazard } from './types'

let nextId = 1

function uid(): string {
  nextId += 1
  return `h-${nextId}`
}

export function resetHazardIds(): void {
  nextId = 1
}

function jitter(value: number, amount: number): number {
  return value * (1 - amount + Math.random() * amount * 2)
}

export function createEquationHazard(
  speed: number,
  correctCounts: FactCorrectCounts,
): Hazard {
  const fact = randomFact(correctCounts)
  return {
    id: uid(),
    kind: 'equation',
    x: (Math.random() * 2 - 1) * 18,
    y: (Math.random() * 2 - 1) * 11,
    z: 1,
    speed: jitter(speed, 0.12),
    scale: 1,
    hue: randomInt(18, 42),
    factA: fact.factA,
    factB: fact.factB,
    answer: fact.answer,
  }
}

export function createFlavorHazard(speed: number): Hazard {
  const side = Math.random() < 0.5 ? -1 : 1
  return {
    id: uid(),
    kind: 'flavor',
    x: side * (26 + Math.random() * 16),
    y: (Math.random() * 2 - 1) * 16,
    z: 1,
    speed: jitter(speed * 1.15, 0.15),
    scale: 0.55 + Math.random() * 0.25,
    hue: randomInt(200, 260),
  }
}

export function spawnHazard(
  speed: number,
  equationOnScreen: number,
  maxEquations: number,
  spawnedEquations: number,
  quota: number,
  correctCounts: FactCorrectCounts,
): Hazard | null {
  const canSpawnEquation =
    spawnedEquations < quota && equationOnScreen < maxEquations

  if (canSpawnEquation && Math.random() > FLAVOR_SPAWN_CHANCE) {
    return createEquationHazard(speed, correctCounts)
  }
  if (canSpawnEquation && equationOnScreen === 0) {
    return createEquationHazard(speed, correctCounts)
  }
  if (spawnedEquations < quota || equationOnScreen > 0) {
    return createFlavorHazard(speed)
  }
  return null
}

export function advanceHazards(hazards: Hazard[], dt: number): AdvanceResult {
  const next: Hazard[] = []
  const impacts: Hazard[] = []

  for (const hazard of hazards) {
    if (hazard.dying) {
      next.push(hazard)
      continue
    }
    const z = hazard.z - hazard.speed * dt
    if (z > 0) {
      next.push({ ...hazard, z })
      continue
    }
    if (hazard.kind === 'equation') {
      impacts.push({ ...hazard, z: 0 })
    }
  }

  return { hazards: next, hits: [], impacts }
}

export function matchAnswer(
  hazards: Hazard[],
  answer: number,
): { remaining: Hazard[]; hits: Hazard[] } {
  const hits = hazards.filter(
    (h) => h.kind === 'equation' && !h.dying && h.answer === answer,
  )
  if (hits.length === 0) {
    return { remaining: hazards, hits: [] }
  }
  const ids = new Set(hits.map((h) => h.id))
  return {
    remaining: hazards.map((h) => (ids.has(h.id) ? { ...h, dying: true } : h)),
    hits,
  }
}

export function equationCount(hazards: Hazard[]): number {
  return hazards.filter((h) => h.kind === 'equation' && !h.dying).length
}
