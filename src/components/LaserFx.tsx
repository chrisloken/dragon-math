import type { CSSProperties } from 'react'
import type { Burst, LaserBolt } from '../game'

interface LaserFxProps {
  lasers: LaserBolt[]
  bursts: Burst[]
}

function beamStyle(bolt: LaserBolt): CSSProperties {
  const dx = bolt.toX - bolt.fromX
  const dy = bolt.toY - bolt.fromY
  const length = Math.hypot(dx, dy)
  const angle = (Math.atan2(dy, dx) * 180) / Math.PI
  return {
    left: `${bolt.fromX}%`,
    top: `${bolt.fromY}%`,
    width: `${length}vw`,
    transform: `rotate(${angle}deg)`,
  }
}

export function LaserFx({ lasers, bursts }: LaserFxProps) {
  return (
    <div className="fx-layer" aria-hidden="true">
      {lasers.map((bolt) => (
        <span
          key={bolt.id}
          className={`laser-beam laser-beam--${bolt.kind}`}
          style={beamStyle(bolt)}
        />
      ))}
      {bursts.map((burst) => (
        <span
          key={burst.id}
          className="laser-burst"
          style={{ left: `${burst.x}%`, top: `${burst.y}%` }}
        />
      ))}
    </div>
  )
}
