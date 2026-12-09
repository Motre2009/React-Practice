import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { categories, products } from '../../data/products'
import styles from './ProductPage.module.css'

function ProductPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const product = products.find((item) => item.id === Number(id))

  if (!product) {
    return <Navigate to="/" replace />
  }

  const category = categories.find((item) => item.slug === product.category)

  return (
    <article className={styles.page}>
      <button type="button" className={styles.back} onClick={() => navigate(-1)}>
        ← Назад
      </button>

      <div className={styles.visual} style={{ background: category.color }}>
        <span className={styles.emoji}>{category.emoji}</span>
      </div>

      <span className={styles.category}>{category.name}</span>
      <h1 className={styles.name}>{product.name}</h1>
      <p className={styles.price}>{product.price} грн</p>
      <p className={styles.description}>{product.fullDescription}</p>

      <Link to={`/category/${category.slug}`} className={styles.link}>
        Інші товари категорії «{category.name}»
      </Link>
    </article>
  )
}

export default ProductPage
