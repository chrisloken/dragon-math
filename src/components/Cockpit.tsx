import type { ReactNode } from 'react'
import { PERSPECTIVE_PX, type Hazard } from '../game'
import { HazardSprite } from './HazardSprite'
import { Starfield } from './Starfield'

interface CockpitProps {
  hazards: Hazard[]
  cockpitFx: 'hit' | 'miss' | null
  children?: ReactNode
}

export function Cockpit({ hazards, cockpitFx, children }: CockpitProps) {
  const fxClass = cockpitFx ? ` cockpit--${cockpitFx}` : ''

  return (
    <div className={`cockpit${fxClass}`}>
      <div
        className="space-scene"
        style={{ perspective: `${PERSPECTIVE_PX}px` }}
      >
        <Starfield />
        <div className="depth-field">
          {hazards.map((hazard) => (
            <HazardSprite key={hazard.id} hazard={hazard} />
          ))}
        </div>
      </div>

      <svg className="windshield" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="frame-metal" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2a3348" />
            <stop offset="50%" stopColor="#151b2b" />
            <stop offset="100%" stopColor="#0b0f18" />
          </linearGradient>
        </defs>
        <path
          d="M0 0 H100 V100 H0 Z M8 10 H92 L96 62 V78 H4 V62 Z"
          fill="url(#frame-metal)"
          fillRule="evenodd"
        />
        <path
          d="M8 10 H92 L96 62 H4 Z"
          fill="none"
          stroke="rgba(90, 220, 255, 0.35)"
          strokeWidth="0.6"
        />
        <circle cx="10" cy="14" r="1.1" fill="#6ee7ff" />
        <circle cx="90" cy="14" r="1.1" fill="#6ee7ff" />
        <circle cx="7" cy="60" r="1.1" fill="#6ee7ff" />
        <circle cx="93" cy="60" r="1.1" fill="#6ee7ff" />
      </svg>

      <div className="cannon cannon--left" aria-hidden="true" />
      <div className="cannon cannon--right" aria-hidden="true" />

      {children}
    </div>
  )
}
