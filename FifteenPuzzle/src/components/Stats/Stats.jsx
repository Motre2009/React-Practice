import { formatStat } from '../../utils/format'
import styles from './Stats.module.css'

function Stats({ stats }) {
  const average = stats.solved > 0 ? Math.round(stats.totalTime / stats.solved) : null
  const items = [
    { label: 'Партій', value: String(stats.games) },
    { label: 'Автозбирань', value: String(stats.autoSolved) },
    { label: 'Найшвидша', value: formatStat(stats.shortest) },
    { label: 'Найдовша', value: formatStat(stats.longest) },
    { label: 'Середній час', value: formatStat(average) },
    { label: 'Перемоги на час', value: String(stats.wins) },
    { label: 'Поразки на час', value: String(stats.losses) },
  ]

  return (
    <section className={styles.card}>
      <h2 className={styles.title}>Статистика</h2>
      <ul className={styles.list}>
        {items.map((item) => (
          <li key={item.label} className={styles.row}>
            <span className={styles.label}>{item.label}</span>
            <span className={styles.value}>{item.value}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Stats
