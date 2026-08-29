import type { ReactNode } from 'react'
import type { Hazard } from '../game'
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
      <div className="space-scene">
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
            <stop offset="55%" stopColor="#121826" />
            <stop offset="100%" stopColor="#080c14" />
          </linearGradient>
        </defs>
        <path
          d="M0 0 H100 V100 H0 Z M9 7 L91 7 L97 68 L3 68 Z"
          fill="url(#frame-metal)"
          fillRule="evenodd"
        />
        <path
          d="M9 7 L91 7 L97 68 L3 68 Z"
          fill="none"
          stroke="rgba(110, 231, 255, 0.45)"
          strokeWidth="0.7"
        />
        <circle cx="10" cy="10" r="1.2" fill="#6ee7ff" />
        <circle cx="90" cy="10" r="1.2" fill="#6ee7ff" />
        <circle cx="5" cy="66" r="1.2" fill="#6ee7ff" />
        <circle cx="95" cy="66" r="1.2" fill="#6ee7ff" />
      </svg>

      <div className="cannon cannon--left" aria-hidden="true">
        <span className="cannon-barrel" />
      </div>
      <div className="cannon cannon--right" aria-hidden="true">
        <span className="cannon-barrel" />
      </div>

      {children}
    </div>
  )
}
