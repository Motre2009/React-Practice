import { Link, Navigate, useParams } from 'react-router-dom'
import { categories, products } from '../../data/products'
import ProductCard from '../../components/ProductCard/ProductCard'
import styles from './CategoryPage.module.css'

function CategoryPage() {
  const { name } = useParams()
  const category = categories.find((item) => item.slug === name)

  if (!category) {
    return <Navigate to="/" replace />
  }

  const items = products.filter((item) => item.category === name)

  return (
    <div>
      <Link to="/" className={styles.back}>
        ← Назад до всіх товарів
      </Link>
      <h1 className={styles.title}>{category.name}</h1>
      <p className={styles.count}>Товарів у категорії: {items.length}</p>
      <div className={styles.grid}>
        {items.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}

export default CategoryPage
