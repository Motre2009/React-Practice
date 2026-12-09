import { Link } from 'react-router-dom'
import { news } from '../../data/news'
import styles from './NewsList.module.css'

function formatDate(value) {
  return new Date(value).toLocaleDateString('uk-UA', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

function NewsList() {
  return (
    <div className={styles.list}>
      {news.map((item) => (
        <Link key={item.id} to={`/news/${item.id}`} className={styles.card}>
          <span className={styles.date}>{formatDate(item.date)}</span>
          <h3 className={styles.title}>{item.title}</h3>
          <p className={styles.summary}>{item.summary}</p>
        </Link>
      ))}
    </div>
  )
}

export default NewsList
