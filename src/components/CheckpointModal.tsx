interface CheckpointModalProps {
  sector: number
  score: number
  onContinue: () => void
}

export function CheckpointModal({ sector, score, onContinue }: CheckpointModalProps) {
  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="checkpoint-title">
      <div className="modal-card">
        <p className="modal-kicker">Sector {sector} cleared</p>
        <h2 id="checkpoint-title">Checkpoint reached</h2>
        <p>Nice flying. Score {score}. The next sector comes in faster.</p>
        <button type="button" className="modal-button" onClick={onContinue} autoFocus>
          Continue
        </button>
      </div>
    </div>
  )
}
