import styles from './SunTimes.module.css'

function formatTime(unixTime, timezone) {
  return new Intl.DateTimeFormat('uk-UA', {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'UTC',
  }).format(new Date((unixTime + timezone) * 1000))
}

function SunTimes({ sunrise, sunset, timezone }) {
  return (
    <div className={styles.times}>
      <div className={styles.item}>
        <span className={styles.label}>Схід сонця</span>
        <span className={styles.value}>{formatTime(sunrise, timezone)}</span>
      </div>
      <div className={styles.item}>
        <span className={styles.label}>Захід сонця</span>
        <span className={styles.value}>{formatTime(sunset, timezone)}</span>
      </div>
    </div>
  )
}

export default SunTimes
