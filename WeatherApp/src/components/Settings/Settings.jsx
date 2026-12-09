import styles from './Settings.module.css'

function Settings({ settings, onChange, onShowFavorite }) {
  return (
    <section className={styles.settings}>
      <h2 className={styles.heading}>Налаштування</h2>

      <div className={styles.fields}>
        <label className={styles.field}>
          <span>Колір тексту</span>
          <input
            type="color"
            value={settings.textColor || '#1f2430'}
            onChange={(event) => onChange({ textColor: event.target.value })}
          />
        </label>

        <label className={styles.field}>
          <span>Колір тла</span>
          <input
            type="color"
            value={settings.bgColor || '#f4f5fb'}
            onChange={(event) => onChange({ bgColor: event.target.value })}
          />
        </label>

        <label className={styles.field}>
          <span>Улюблене місто</span>
          <input
            type="text"
            value={settings.favoriteCity}
            placeholder="Наприклад, Lviv"
            onChange={(event) =>
              onChange({ favoriteCity: event.target.value })
            }
          />
        </label>
      </div>

      <button
        type="button"
        className={styles.favoriteButton}
        onClick={onShowFavorite}
      >
        Улюблене місто
      </button>
    </section>
  )
}

export default Settings
