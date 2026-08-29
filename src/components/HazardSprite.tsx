import type { CSSProperties } from 'react'
import { formatFact, projectToScreen, type Hazard } from '../game'

interface HazardSpriteProps {
  hazard: Hazard
}

export function HazardSprite({ hazard }: HazardSpriteProps) {
  const projected = projectToScreen(hazard.x, hazard.y, hazard.z)
  const size = (hazard.kind === 'equation' ? 210 : 108) * hazard.scale * projected.scale
  const near = hazard.z < 0.28
  const style = {
    left: `${projected.x}%`,
    top: `${projected.y}%`,
    width: size,
    height: size,
    zIndex: Math.round((1 - hazard.z) * 80),
    transform: 'translate(-50%, -50%)',
  } as CSSProperties

  return (
    <div
      className={`hazard hazard--${hazard.kind}${near ? ' is-near' : ''}${hazard.dying ? ' is-dying' : ''}`}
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
