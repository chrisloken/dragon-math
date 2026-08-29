import { useCallback, useEffect, useRef, useState } from 'react'
import {
  BURST_MS,
  COCKPIT_FX_MS,
  FIRST_SPAWN_DELAY_MS,
  LASER_MS,
  MAX_SHIELDS,
  advanceHazards,
  bumpFactCounts,
  equationCount,
  getSectorConfig,
  matchAnswer,
  projectToScreen,
  resetHazardIds,
  spawnHazard,
  type Burst,
  type FactCorrectCounts,
  type Hazard,
  type LaserBolt,
  type Phase,
} from '../game'

const LEFT_CANNON = { x: 22, y: 78 }
const RIGHT_CANNON = { x: 78, y: 78 }

function cannonFor(index: number): { x: number; y: number } {
  return index % 2 === 0 ? LEFT_CANNON : RIGHT_CANNON
}

export function useGame() {
  const [phase, setPhase] = useState<Phase>('start')
  const [sector, setSector] = useState(1)
  const [hazards, setHazards] = useState<Hazard[]>([])
  const [shields, setShields] = useState(MAX_SHIELDS)
  const [score, setScore] = useState(0)
  const [spawnedEquations, setSpawnedEquations] = useState(0)
  const [resolvedEquations, setResolvedEquations] = useState(0)
  const [factCounts, setFactCounts] = useState<FactCorrectCounts>({})
  const [lasers, setLasers] = useState<LaserBolt[]>([])
  const [bursts, setBursts] = useState<Burst[]>([])
  const [cockpitFx, setCockpitFx] = useState<'hit' | 'miss' | null>(null)

  const phaseRef = useRef(phase)
  const hazardsRef = useRef(hazards)
  const spawnedRef = useRef(spawnedEquations)
  const resolvedRef = useRef(resolvedEquations)
  const shieldsRef = useRef(shields)
  const factCountsRef = useRef(factCounts)
  const sectorRef = useRef(sector)
  const endingRef = useRef(false)
  const fxSeq = useRef(0)

  useEffect(() => {
    phaseRef.current = phase
  }, [phase])
  useEffect(() => {
    hazardsRef.current = hazards
  }, [hazards])
  useEffect(() => {
    spawnedRef.current = spawnedEquations
  }, [spawnedEquations])
  useEffect(() => {
    resolvedRef.current = resolvedEquations
  }, [resolvedEquations])
  useEffect(() => {
    shieldsRef.current = shields
  }, [shields])
  useEffect(() => {
    factCountsRef.current = factCounts
  }, [factCounts])
  useEffect(() => {
    sectorRef.current = sector
  }, [sector])

  const playing = phase === 'playing'

  const pushLasers = useCallback((bolts: LaserBolt[]) => {
    if (bolts.length === 0) return
    setLasers((prev) => [...prev, ...bolts])
    window.setTimeout(() => {
      const ids = new Set(bolts.map((b) => b.id))
      setLasers((prev) => prev.filter((b) => !ids.has(b.id)))
    }, LASER_MS)
  }, [])

  const pushBursts = useCallback((next: Burst[]) => {
    if (next.length === 0) return
    setBursts((prev) => [...prev, ...next])
    window.setTimeout(() => {
      const ids = new Set(next.map((b) => b.id))
      setBursts((prev) => prev.filter((b) => !ids.has(b.id)))
    }, BURST_MS)
  }, [])

  const flashCockpit = useCallback((kind: 'hit' | 'miss') => {
    setCockpitFx(kind)
    window.setTimeout(() => {
      setCockpitFx((current) => (current === kind ? null : current))
    }, COCKPIT_FX_MS)
  }, [])

  const tryFinishSector = useCallback((nextHazards: Hazard[], resolved: number) => {
    const config = getSectorConfig(sectorRef.current)
    if (endingRef.current) return
    if (resolved < config.equationQuota) return
    if (equationCount(nextHazards) > 0) return
    endingRef.current = true
    setHazards([])
    hazardsRef.current = []
    setPhase('checkpoint')
    phaseRef.current = 'checkpoint'
  }, [])

  const applyImpacts = useCallback(
    (impacts: Hazard[], nextHazards: Hazard[]) => {
      if (impacts.length === 0) return
      const nextShields = shieldsRef.current - impacts.length
      const resolved = resolvedRef.current + impacts.length
      shieldsRef.current = nextShields
      resolvedRef.current = resolved
      setShields(nextShields)
      setResolvedEquations(resolved)
      flashCockpit('hit')
      pushBursts(
        impacts.map((impact, i) => {
          const screen = projectToScreen(impact.x, impact.y, 0)
          return { id: `impact-${fxSeq.current + i + 1}`, x: screen.x, y: screen.y }
        }),
      )
      fxSeq.current += impacts.length

      if (nextShields <= 0) {
        endingRef.current = true
        setHazards([])
        hazardsRef.current = []
        setPhase('fail')
        phaseRef.current = 'fail'
        return
      }
      tryFinishSector(nextHazards, resolved)
    },
    [flashCockpit, pushBursts, tryFinishSector],
  )

  useEffect(() => {
    if (!playing) return
    let frame = 0
    let last = performance.now()

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      if (phaseRef.current === 'playing') {
        const { hazards: moved, impacts } = advanceHazards(hazardsRef.current, dt)
        hazardsRef.current = moved
        setHazards(moved)
        if (impacts.length > 0) {
          applyImpacts(impacts, moved)
        } else {
          tryFinishSector(moved, resolvedRef.current)
        }
      }
      frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [playing, applyImpacts, tryFinishSector])

  useEffect(() => {
    if (!playing) return
    const spawn = () => {
      if (phaseRef.current !== 'playing' || endingRef.current) return
      const config = getSectorConfig(sectorRef.current)
      const next = spawnHazard(
        config.baseSpeed,
        equationCount(hazardsRef.current),
        config.maxEquations,
        spawnedRef.current,
        config.equationQuota,
        factCountsRef.current,
      )
      if (!next) return
      const list = [...hazardsRef.current, next]
      hazardsRef.current = list
      setHazards(list)
      if (next.kind === 'equation') {
        spawnedRef.current += 1
        setSpawnedEquations(spawnedRef.current)
      }
    }

    const config = getSectorConfig(sectorRef.current)
    let intervalId = 0
    const timeoutId = window.setTimeout(() => {
      spawn()
      intervalId = window.setInterval(spawn, config.spawnIntervalMs)
    }, FIRST_SPAWN_DELAY_MS)
    return () => {
      window.clearTimeout(timeoutId)
      window.clearInterval(intervalId)
    }
  }, [playing, sector])

  const startGame = useCallback(() => {
    resetHazardIds()
    endingRef.current = false
    setSector(1)
    sectorRef.current = 1
    setHazards([])
    hazardsRef.current = []
    setShields(MAX_SHIELDS)
    shieldsRef.current = MAX_SHIELDS
    setScore(0)
    setSpawnedEquations(0)
    spawnedRef.current = 0
    setResolvedEquations(0)
    resolvedRef.current = 0
    setFactCounts({})
    factCountsRef.current = {}
    setLasers([])
    setBursts([])
    setCockpitFx(null)
    setPhase('playing')
    phaseRef.current = 'playing'
  }, [])

  const retrySector = useCallback(() => {
    resetHazardIds()
    endingRef.current = false
    setHazards([])
    hazardsRef.current = []
    setShields(MAX_SHIELDS)
    shieldsRef.current = MAX_SHIELDS
    setSpawnedEquations(0)
    spawnedRef.current = 0
    setResolvedEquations(0)
    resolvedRef.current = 0
    setLasers([])
    setBursts([])
    setCockpitFx(null)
    setPhase('playing')
    phaseRef.current = 'playing'
  }, [])

  const continueSector = useCallback(() => {
    resetHazardIds()
    endingRef.current = false
    const nextSector = sectorRef.current + 1
    setSector(nextSector)
    sectorRef.current = nextSector
    setHazards([])
    hazardsRef.current = []
    setShields(MAX_SHIELDS)
    shieldsRef.current = MAX_SHIELDS
    setSpawnedEquations(0)
    spawnedRef.current = 0
    setResolvedEquations(0)
    resolvedRef.current = 0
    setLasers([])
    setBursts([])
    setCockpitFx(null)
    setPhase('playing')
    phaseRef.current = 'playing'
  }, [])

  const pauseGame = useCallback(() => {
    if (phaseRef.current !== 'playing') return
    setPhase('paused')
    phaseRef.current = 'paused'
  }, [])

  const resumeGame = useCallback(() => {
    if (phaseRef.current !== 'paused') return
    setPhase('playing')
    phaseRef.current = 'playing'
  }, [])

  const submitAnswer = useCallback(
    (value: string) => {
      if (phaseRef.current !== 'playing') return
      const answer = parseInt(value, 10)
      if (!Number.isFinite(answer)) {
        flashCockpit('miss')
        return
      }

      const { remaining, hits } = matchAnswer(hazardsRef.current, answer)
      if (hits.length === 0) {
        fxSeq.current += 1
        const missPoint = {
          x: 50 + (Math.random() * 2 - 1) * 18,
          y: 28 + Math.random() * 16,
        }
        pushLasers([
          {
            id: `laser-${fxSeq.current}`,
            fromX: cannonFor(fxSeq.current).x,
            fromY: cannonFor(fxSeq.current).y,
            toX: missPoint.x,
            toY: missPoint.y,
            kind: 'miss',
          },
        ])
        flashCockpit('miss')
        return
      }

      hazardsRef.current = remaining
      setHazards(remaining)
      const hitIds = new Set(hits.map((h) => h.id))
      window.setTimeout(() => {
        const cleared = hazardsRef.current.filter((h) => !hitIds.has(h.id))
        hazardsRef.current = cleared
        setHazards(cleared)
      }, 480)

      const bolts: LaserBolt[] = []
      const nextBursts: Burst[] = []
      let counts = factCountsRef.current
      for (let i = 0; i < hits.length; i++) {
        const hit = hits[i]!
        const screen = projectToScreen(hit.x, hit.y, hit.z)
        fxSeq.current += 1
        const cannon = cannonFor(i)
        bolts.push({
          id: `laser-${fxSeq.current}`,
          fromX: cannon.x,
          fromY: cannon.y,
          toX: screen.x,
          toY: screen.y,
          kind: 'hit',
        })
        nextBursts.push({ id: `burst-${fxSeq.current}`, x: screen.x, y: screen.y })
        if (hit.factA != null && hit.factB != null) {
          counts = bumpFactCounts(counts, hit.factA, hit.factB)
        }
      }
      factCountsRef.current = counts
      setFactCounts(counts)
      setScore((prev) => prev + hits.length)
      resolvedRef.current += hits.length
      setResolvedEquations(resolvedRef.current)
      pushLasers(bolts)
      pushBursts(nextBursts)
      tryFinishSector(remaining, resolvedRef.current)
    },
    [flashCockpit, pushBursts, pushLasers, tryFinishSector],
  )

  const config = getSectorConfig(sector)

  return {
    phase,
    sector,
    hazards,
    shields,
    score,
    spawnedEquations,
    resolvedEquations,
    quota: config.equationQuota,
    lasers,
    bursts,
    cockpitFx,
    startGame,
    retrySector,
    continueSector,
    pauseGame,
    resumeGame,
    submitAnswer,
  }
}
