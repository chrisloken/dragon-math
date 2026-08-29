import type { CSSProperties } from 'react'
import { DEPTH_PX, HORIZON_Y, formatFact, type Hazard } from '../game'

interface HazardSpriteProps {
  hazard: Hazard
}

export function HazardSprite({ hazard }: HazardSpriteProps) {
  const size = (hazard.kind === 'equation' ? 168 : 92) * hazard.scale
  const style = {
    left: `calc(50% + ${hazard.x}%)`,
    top: `calc(${HORIZON_Y}% + ${hazard.y}%)`,
    width: size,
    height: size,
    '--rock-hue': `${hazard.hue}`,
    transform: `translate(-50%, -50%) translateZ(${(-hazard.z * DEPTH_PX).toFixed(1)}px)`,
  } as CSSProperties

  return (
    <div
      className={`hazard hazard--${hazard.kind}`}
      style={style}
      aria-hidden={hazard.kind === 'flavor'}
    >
      <svg className="hazard-rock" viewBox="0 0 120 120" aria-hidden="true">
        <defs>
          <radialGradient id={`rock-${hazard.id}`} cx="35%" cy="30%" r="75%">
            <stop offset="0%" stopColor={`hsl(${hazard.hue} 38% 58%)`} />
            <stop offset="55%" stopColor={`hsl(${hazard.hue} 32% 36%)`} />
            <stop offset="100%" stopColor={`hsl(${hazard.hue} 28% 16%)`} />
          </radialGradient>
        </defs>
        <polygon
          points="22,38 38,16 68,10 96,24 110,52 98,86 70,108 36,102 12,74 14,50"
          fill={`url(#rock-${hazard.id})`}
        />
        <ellipse cx="46" cy="44" rx="10" ry="7" fill="rgba(0,0,0,0.22)" />
        <ellipse cx="74" cy="62" rx="8" ry="6" fill="rgba(0,0,0,0.18)" />
        <ellipse cx="52" cy="78" rx="7" ry="5" fill="rgba(0,0,0,0.16)" />
      </svg>
      {hazard.kind === 'equation' && hazard.factA != null && hazard.factB != null && (
        <div className="hazard-fact">
          <span className="hazard-fact-text">{formatFact(hazard.factA, hazard.factB)}</span>
        </div>
      )}
    </div>
  )
}
