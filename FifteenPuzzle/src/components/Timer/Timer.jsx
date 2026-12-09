import { formatTime } from '../../utils/format'
import styles from './Timer.module.css'

function Timer({ timedMode, elapsed, remaining, timeLimit }) {
  const value = timedMode ? remaining : elapsed

  return (
    <section className={styles.card}>
      <h2 className={styles.title}>
        {timedMode ? 'Залишилось часу' : 'Витрачено часу'}
      </h2>
      <p className={styles.value}>{formatTime(value)}</p>
      {timedMode && <p className={styles.hint}>Ліміт: {formatTime(timeLimit)}</p>}
    </section>
  )
}

export default Timer
