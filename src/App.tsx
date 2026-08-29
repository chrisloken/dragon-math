import { AnswerInput } from './components/AnswerInput'
import { CheckpointModal } from './components/CheckpointModal'
import { Cockpit } from './components/Cockpit'
import { FailModal } from './components/FailModal'
import { LaserFx } from './components/LaserFx'
import { PauseOverlay } from './components/PauseOverlay'
import { StartScreen } from './components/StartScreen'
import { useGame } from './hooks/useGame'
import './styles/theme.css'
import './styles/game.css'

function App() {
  const {
    phase,
    sector,
    hazards,
    shields,
    score,
    resolvedEquations,
    quota,
    lasers,
    bursts,
    cockpitFx,
    startGame,
    retrySector,
    continueSector,
    pauseGame,
    resumeGame,
    submitAnswer,
  } = useGame()

  const inputDisabled = phase !== 'playing'
  const canPause = phase === 'playing'

  return (
    <Cockpit hazards={hazards} cockpitFx={cockpitFx}>
      <LaserFx lasers={lasers} bursts={bursts} />

      {phase !== 'start' && (
        <>
          <header className="hud-top">
            <h1 className="brand">Star Math</h1>
            <div className="hud-top-right">
              {canPause && (
                <button type="button" className="pause-button" onClick={pauseGame}>
                  Pause
                </button>
              )}
              <p className="sector-badge">Sector {sector}</p>
            </div>
          </header>

          <div className="dashboard">
            <div className="dash-panel dash-panel--left">
              <p className="dash-label">Shields</p>
              <div className="shield-row" aria-label={`${Math.max(0, shields)} shields`}>
                {Array.from({ length: 3 }, (_, i) => (
                  <span
                    key={i}
                    className={`shield-pip${i < shields ? ' is-on' : ''}`}
                  />
                ))}
              </div>
            </div>

            <div className="dash-panel dash-panel--center">
              <AnswerInput onSubmit={submitAnswer} disabled={inputDisabled} />
            </div>

            <div className="dash-panel dash-panel--right">
              <p className="dash-label">Score</p>
              <p className="dash-value">{score}</p>
            </div>

            <div className="checkpoint-track">
              <p className="dash-label">
                Checkpoint {Math.min(resolvedEquations, quota)} / {quota}
              </p>
              <div
                className="checkpoint-bar"
                role="progressbar"
                aria-valuemin={0}
                aria-valuemax={quota}
                aria-valuenow={Math.min(resolvedEquations, quota)}
              >
                <span
                  className="checkpoint-fill"
                  style={{ width: `${Math.min(100, (resolvedEquations / quota) * 100)}%` }}
                />
              </div>
            </div>
          </div>
        </>
      )}

      {phase === 'start' && <StartScreen onStart={startGame} />}
      {phase === 'paused' && <PauseOverlay onResume={resumeGame} />}
      {phase === 'checkpoint' && (
        <CheckpointModal sector={sector} score={score} onContinue={continueSector} />
      )}
      {phase === 'fail' && (
        <FailModal
          sector={sector}
          score={score}
          onRetry={retrySector}
          onRestart={startGame}
        />
      )}
    </Cockpit>
  )
}

export default App
