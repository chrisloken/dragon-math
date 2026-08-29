import {
  FACT_FREQUENCY_THRESHOLD,
  FACT_MAX,
  FACT_MIN,
  FACT_REDUCED_WEIGHT,
  factKey,
} from './constants'
import type { FactCorrectCounts } from './types'

export function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

export function computeAnswer(a: number, b: number): number {
  return a * b
}

function pushFact(
  pool: { factA: number; factB: number; weight: number }[],
  a: number,
  b: number,
  correctCounts: FactCorrectCounts,
) {
  const count = correctCounts[factKey(a, b)] ?? 0
  const tableWeight = 1 + (FACT_MAX + 1 - a) * 0.08
  const otherBias = (FACT_MAX + 1 - b) * (FACT_MAX + 1 - b)
  const practiced = count >= FACT_FREQUENCY_THRESHOLD ? FACT_REDUCED_WEIGHT : 1
  const familiarity = 1 / (1 + count)
  pool.push({
    factA: a,
    factB: b,
    weight: tableWeight * otherBias * practiced * familiarity,
  })
}

/**
 * Weighted multiplication pick for tables 1–10.
 * Prefers lower partners and facts the player has missed or seen less often.
 */
export function randomFact(correctCounts: FactCorrectCounts = {}): {
  factA: number
  factB: number
  answer: number
} {
  const pool: { factA: number; factB: number; weight: number }[] = []

  for (let a = FACT_MIN; a <= FACT_MAX; a++) {
    for (let b = FACT_MIN; b <= FACT_MAX; b++) {
      pushFact(pool, a, b, correctCounts)
    }
  }

  const total = pool.reduce((sum, item) => sum + item.weight, 0)
  let roll = Math.random() * total
  for (const item of pool) {
    roll -= item.weight
    if (roll <= 0) {
      return {
        factA: item.factA,
        factB: item.factB,
        answer: computeAnswer(item.factA, item.factB),
      }
    }
  }
  const last = pool[pool.length - 1]!
  return {
    factA: last.factA,
    factB: last.factB,
    answer: computeAnswer(last.factA, last.factB),
  }
}

export function bumpFactCounts(
  counts: FactCorrectCounts,
  a: number,
  b: number,
): FactCorrectCounts {
  const next = { ...counts }
  next[factKey(a, b)] = (next[factKey(a, b)] ?? 0) + 1
  if (a !== b) {
    next[factKey(b, a)] = (next[factKey(b, a)] ?? 0) + 1
  }
  return next
}
