import type { SectorConfig } from './types'

export const FACT_MIN = 1
export const FACT_MAX = 10

/** After this many correct answers, a fact is presented less often. */
export const FACT_FREQUENCY_THRESHOLD = 2
/** Relative weight for well-practiced facts (vs 1 for others). */
export const FACT_REDUCED_WEIGHT = 0.25

export const EQUATION_QUOTA = 20
export const BASE_MAX_EQUATIONS = 2
export const BASE_SPEED = 0.068
export const BASE_SPAWN_INTERVAL_MS = 2600
export const SPEED_GROWTH = 1.07
export const SPAWN_INTERVAL_SHRINK = 0.95
export const MIN_SPAWN_INTERVAL_MS = 1100
export const CONCURRENT_PER_SECTOR = 1
export const FIRST_SPAWN_DELAY_MS = 900

export const FLAVOR_SPAWN_CHANCE = 0.25
export const MAX_SHIELDS = 3

/** CSS perspective used to project 3D hazards onto the windshield. */
export const PERSPECTIVE_PX = 900
/** translateZ range: z=1 → this many pixels away. */
export const DEPTH_PX = 1600
/** Horizon line as a percentage of the viewport height. */
export const HORIZON_Y = 40

export const LASER_MS = 700
export const BURST_MS = 520
export const COCKPIT_FX_MS = 420

export function factKey(a: number, b: number): string {
  return `${a}×${b}`
}

export function formatFact(a: number, b: number): string {
  return `${a} × ${b}`
}

export function getSectorConfig(sector: number): SectorConfig {
  const s = Math.max(1, sector)
  return {
    sector: s,
    maxEquations: BASE_MAX_EQUATIONS + (s - 1) * CONCURRENT_PER_SECTOR,
    baseSpeed: BASE_SPEED * Math.pow(SPEED_GROWTH, s - 1),
    spawnIntervalMs: Math.max(
      MIN_SPAWN_INTERVAL_MS,
      Math.round(BASE_SPAWN_INTERVAL_MS * Math.pow(SPAWN_INTERVAL_SHRINK, s - 1)),
    ),
    equationQuota: EQUATION_QUOTA,
  }
}

/** Project a hazard's world offset onto screen percentages. */
export function projectToScreen(
  x: number,
  y: number,
  z: number,
): { x: number; y: number; scale: number } {
  const depth = Math.max(0, z) * DEPTH_PX
  const scale = PERSPECTIVE_PX / (PERSPECTIVE_PX + depth)
  return {
    x: 50 + x * scale,
    y: HORIZON_Y + y * scale,
    scale,
  }
}
