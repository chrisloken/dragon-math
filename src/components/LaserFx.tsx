import type { Burst, LaserBolt } from '../game'

interface LaserFxProps {
  lasers: LaserBolt[]
  bursts: Burst[]
}

export function LaserFx({ lasers, bursts }: LaserFxProps) {
  return (
    <div className="fx-layer" aria-hidden="true">
      <svg className="laser-svg" viewBox="0 0 100 100" preserveAspectRatio="none">
        {lasers.map((bolt) => (
          <g key={bolt.id}>
            <line
              x1={bolt.fromX}
              y1={bolt.fromY}
              x2={bolt.toX}
              y2={bolt.toY}
              className={`laser-line laser-line--${bolt.kind} laser-line--glow`}
            />
            <line
              x1={bolt.fromX}
              y1={bolt.fromY}
              x2={bolt.toX}
              y2={bolt.toY}
              className={`laser-line laser-line--${bolt.kind}`}
            />
          </g>
        ))}
      </svg>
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
