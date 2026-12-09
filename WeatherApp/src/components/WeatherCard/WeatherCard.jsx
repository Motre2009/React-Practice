import SkyIcon from '../SkyIcon/SkyIcon.jsx'
import SunTimes from '../SunTimes/SunTimes.jsx'
import styles from './WeatherCard.module.css'

function WeatherCard({ weather }) {
  const { name, sys, main, wind, weather: conditions, dt, timezone } = weather
  const condition = conditions[0]

  return (
    <article className={styles.card}>
      <header className={styles.header}>
        <div>
          <h2 className={styles.city}>
            {name}
            <span className={styles.country}>{sys.country}</span>
          </h2>
          <p className={styles.description}>{condition.description}</p>
        </div>
        <div className={styles.icon}>
          <SkyIcon dt={dt} sunrise={sys.sunrise} sunset={sys.sunset} />
        </div>
      </header>

      <div className={styles.temperature}>
        {Math.round(main.temp)}
        <span>°C</span>
      </div>

      <dl className={styles.details}>
        <div>
          <dt>Відчувається як</dt>
          <dd>{Math.round(main.feels_like)} °C</dd>
        </div>
        <div>
          <dt>Вологість</dt>
          <dd>{main.humidity}%</dd>
        </div>
        <div>
          <dt>Вітер</dt>
          <dd>{wind.speed} м/с</dd>
        </div>
      </dl>

      <SunTimes sunrise={sys.sunrise} sunset={sys.sunset} timezone={timezone} />
    </article>
  )
}

export default WeatherCard
