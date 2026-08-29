interface FailModalProps {
  sector: number
  score: number
  onRetry: () => void
  onRestart: () => void
}

export function FailModal({ sector, score, onRetry, onRestart }: FailModalProps) {
  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="fail-title">
      <div className="modal-card">
        <p className="modal-kicker">Sector {sector}</p>
        <h2 id="fail-title">Shields down</h2>
        <p>A fact rock hit the windshield. Score {score}.</p>
        <div className="modal-actions">
          <button type="button" className="modal-button" onClick={onRetry} autoFocus>
            Retry sector
          </button>
          <button type="button" className="modal-button modal-button--ghost" onClick={onRestart}>
            New flight
          </button>
        </div>
      </div>
    </div>
  )
}
