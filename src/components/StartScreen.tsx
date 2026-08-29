interface StartScreenProps {
  onStart: () => void
}

export function StartScreen({ onStart }: StartScreenProps) {
  return (
    <div className="modal-backdrop start-screen" role="dialog" aria-modal="true" aria-labelledby="start-title">
      <div className="modal-card start-card">
        <p className="start-kicker">Cockpit training</p>
        <h1 id="start-title" className="start-title">
          Star Math
        </h1>
        <p className="start-byline">Made by Miles and Chris Loken</p>
        <p className="start-copy">
          Fly toward the checkpoint. Incoming rocks show times-table facts. Type the
          answer and press Enter — the ship aims and fires.
        </p>
        <ul className="start-tips">
          <li>One answer can blast every rock that equals that number.</li>
          <li>Rocks without facts drift past. They cannot hurt you.</li>
          <li>If a fact rock hits the glass, you lose a shield.</li>
        </ul>
        <button type="button" className="modal-button" onClick={onStart} autoFocus>
          Launch
        </button>
      </div>
    </div>
  )
}
