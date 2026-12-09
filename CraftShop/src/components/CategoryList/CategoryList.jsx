import { Link } from 'react-router-dom'
import { categories } from '../../data/products'
import styles from './CategoryList.module.css'

function CategoryList() {
  return (
    <div className={styles.grid}>
      {categories.map((category) => (
        <Link
          key={category.slug}
          to={`/category/${category.slug}`}
          className={styles.item}
          style={{ borderLeftColor: category.color }}
        >
          <span className={styles.emoji}>{category.emoji}</span>
          <span className={styles.name}>{category.name}</span>
        </Link>
      ))}
    </div>
  )
}

export default CategoryList
