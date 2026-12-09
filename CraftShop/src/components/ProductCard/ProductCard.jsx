import { Link } from 'react-router-dom'
import { categories } from '../../data/products'
import styles from './ProductCard.module.css'

function ProductCard({ product }) {
  const category = categories.find((item) => item.slug === product.category)

  return (
    <Link
      to={`/product/${product.id}`}
      className={styles.card}
      style={{ borderLeftColor: category.color }}
    >
      <div className={styles.visual} style={{ background: category.color }}>
        <span className={styles.emoji}>{category.emoji}</span>
      </div>
      <div className={styles.body}>
        <span className={styles.category}>{category.name}</span>
        <h3 className={styles.name}>{product.name}</h3>
        <p className={styles.description}>{product.shortDescription}</p>
        <span className={styles.price}>{product.price} грн</span>
      </div>
    </Link>
  )
}

export default ProductCard
