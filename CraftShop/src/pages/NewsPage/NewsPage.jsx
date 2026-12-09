import { Link, Navigate, useParams } from 'react-router-dom'
import { news } from '../../data/news'
import styles from './NewsPage.module.css'

function formatDate(value) {
  return new Date(value).toLocaleDateString('uk-UA', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

function NewsPage() {
  const { id } = useParams()
  const item = news.find((entry) => entry.id === Number(id))

  if (!item) {
    return <Navigate to="/" replace />
  }

  return (
    <article className={styles.page}>
      <Link to="/" className={styles.back}>
        ← Назад до новин
      </Link>
      <p className={styles.date}>{formatDate(item.date)}</p>
      <h1 className={styles.title}>{item.title}</h1>
      <p className={styles.summary}>{item.summary}</p>
      <div className={styles.text}>
        {item.text.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
    </article>
  )
}

export default NewsPage
