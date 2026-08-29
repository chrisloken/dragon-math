import { RAIN_GEM_COST, RAIN_GOLD_COST } from '../game'

interface RainButtonProps {
  currency: 'gem' | 'gold'
  balance: number
  canCast: boolean
  raining: boolean
  onCast: () => void
  disabled?: boolean
}

export function RainButton({
  currency,
  balance,
  canCast,
  raining,
  onCast,
  disabled,
}: RainButtonProps) {
  const cost = currency === 'gem' ? RAIN_GEM_COST : RAIN_GOLD_COST
  const affordable = balance >= cost
  const isDisabled = disabled || raining || !canCast || !affordable
  const currencyLabel = currency === 'gem' ? 'gems' : 'gold'

  let hint = `Spend ${cost} ${currencyLabel} to rain food on your pets`
  if (!canCast) hint = 'Hatch a pet dragon to use rain'
  else if (!affordable) hint = `Need ${cost} ${currencyLabel}`
  else if (raining) hint = 'Raining…'

  return (
    <div className="rain-button-wrap">
      <button
        type="button"
        className={`rain-button${currency === 'gold' ? ' rain-button--gold' : ''}`}
        onMouseDown={(e) => {
          // Prevent answer input from stealing focus before the click fires.
          e.preventDefault()
        }}
        onClick={onCast}
        disabled={isDisabled}
        title={hint}
        aria-label={hint}
      >
        <span className="rain-button-icon" aria-hidden="true" />
        <span className="rain-button-label">Rain</span>
        <span className="rain-button-cost">
          <span
            className={currency === 'gem' ? 'rain-button-gem' : 'rain-button-gold'}
            aria-hidden="true"
          />
          {cost}
        </span>
      </button>
      {isDisabled && !disabled && !raining && (
        <p className="rain-button-hint">
          {!canCast
            ? 'Need a hatched pet'
            : !affordable
              ? `Need ${cost} ${currencyLabel}`
              : null}
        </p>
      )}
    </div>
  )
}
