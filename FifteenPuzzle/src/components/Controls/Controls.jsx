import { useState } from 'react'
import styles from './Controls.module.css'

function Controls({ onNewGame, onStartTimed, onAutoSolve, autoDisabled }) {
  const [seconds, setSeconds] = useState('60')
  const [error, setError] = useState('')

  const handleStartTimed = () => {
    const value = Number(seconds)
    if (!Number.isInteger(value) || value <= 0) {
      setError('Введіть ціле число секунд, більше 0.')
      return
    }
    setError('')
    onStartTimed(value)
  }

  return (
    <section className={styles.card}>
      <h2 className={styles.title}>Керування</h2>
      <button type="button" className={styles.primary} onClick={onNewGame}>
        Нова гра
      </button>
      <div className={styles.timed}>
        <label className={styles.label} htmlFor="seconds">
          Секунди на гру
        </label>
        <input
          id="seconds"
          className={styles.input}
          type="number"
          min="1"
          step="1"
          value={seconds}
          onChange={(event) => setSeconds(event.target.value)}
        />
        <button type="button" className={styles.secondary} onClick={handleStartTimed}>
          Гра на час
        </button>
      </div>
      {error && <p className={styles.error}>{error}</p>}
      <button
        type="button"
        className={styles.secondary}
        onClick={onAutoSolve}
        disabled={autoDisabled}
      >
        Автозбирання
      </button>
    </section>
  )
}

export default Controls
