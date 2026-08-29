export type HazardKind = 'equation' | 'flavor'

export type Phase = 'start' | 'playing' | 'paused' | 'checkpoint' | 'fail'

export type FactCorrectCounts = Record<string, number>

export interface Hazard {
  id: string
  kind: HazardKind
  /** Left/right offset from center, in viewport % at the windshield. */
  x: number
  /** Up/down offset from the horizon, in viewport % at the windshield. */
  y: number
  /** Depth: 1 is far, 0 is the windshield. */
  z: number
  /** Depth units per second. */
  speed: number
  /** Visual size multiplier (flavor rocks are smaller). */
  scale: number
  /** Rock color variation, 0–360. */
  hue: number
  factA?: number
  factB?: number
  answer?: number
  /** Set when a laser is in flight; no longer collides. */
  dying?: boolean
}

export interface SectorConfig {
  sector: number
  maxEquations: number
  baseSpeed: number
  spawnIntervalMs: number
  equationQuota: number
}

export interface LaserBolt {
  id: string
  fromX: number
  fromY: number
  toX: number
  toY: number
  kind: 'hit' | 'miss'
}

export interface Burst {
  id: string
  x: number
  y: number
}

export interface AdvanceResult {
  hazards: Hazard[]
  hits: Hazard[]
  impacts: Hazard[]
}
