import styles from './SkyIcon.module.css'

function SkyIcon({ dt, sunrise, sunset }) {
  const isDay = dt >= sunrise && dt < sunset

  if (isDay) {
    return (
      <svg
        className={styles.icon}
        viewBox="0 0 24 24"
        role="img"
        aria-label="Сонце"
      >
        <circle cx="12" cy="12" r="4.5" fill="currentColor" />
        <g stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <line x1="12" y1="1.5" x2="12" y2="4.5" />
          <line x1="12" y1="19.5" x2="12" y2="22.5" />
          <line x1="1.5" y1="12" x2="4.5" y2="12" />
          <line x1="19.5" y1="12" x2="22.5" y2="12" />
          <line x1="4.6" y1="4.6" x2="6.7" y2="6.7" />
          <line x1="17.3" y1="17.3" x2="19.4" y2="19.4" />
          <line x1="19.4" y1="4.6" x2="17.3" y2="6.7" />
          <line x1="6.7" y1="17.3" x2="4.6" y2="19.4" />
        </g>
      </svg>
    )
  }

  return (
    <svg
      className={styles.icon}
      viewBox="0 0 24 24"
      role="img"
      aria-label="Місяць"
    >
      <path
        d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z"
        fill="currentColor"
      />
    </svg>
  )
}

export default SkyIcon
