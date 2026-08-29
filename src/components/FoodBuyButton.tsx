import { FOOD_GOLD_AMOUNT, FOOD_GOLD_COST } from '../game'

interface FoodBuyButtonProps {
  gold: number
  canBuy: boolean
  onBuy: () => void
  disabled?: boolean
}

export function FoodBuyButton({ gold, canBuy, onBuy, disabled }: FoodBuyButtonProps) {
  const affordable = gold >= FOOD_GOLD_COST
  const isDisabled = disabled || !canBuy || !affordable

  let hint = `Spend ${FOOD_GOLD_COST} gold for ${FOOD_GOLD_AMOUNT} food`
  if (!canBuy) hint = 'Hatch a pet dragon to buy food'
  else if (!affordable) hint = `Need ${FOOD_GOLD_COST} gold`

  return (
    <div className="rain-button-wrap">
      <button
        type="button"
        className="rain-button food-buy-button"
        onMouseDown={(e) => {
          e.preventDefault()
        }}
        onClick={onBuy}
        disabled={isDisabled}
        title={hint}
        aria-label={hint}
      >
        <span className="food-buy-icon" aria-hidden="true" />
        <span className="rain-button-label">Food</span>
        <span className="rain-button-cost">
          <span className="rain-button-gold" aria-hidden="true" />
          {FOOD_GOLD_COST}
        </span>
      </button>
      {isDisabled && !disabled && (
        <p className="rain-button-hint">
          {!canBuy ? 'Need a hatched pet' : !affordable ? `Need ${FOOD_GOLD_COST} gold` : null}
        </p>
      )}
    </div>
  )
}
