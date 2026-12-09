import CategoryList from '../../components/CategoryList/CategoryList'
import ProductCard from '../../components/ProductCard/ProductCard'
import NewsList from '../../components/NewsList/NewsList'
import { products } from '../../data/products'
import styles from './HomePage.module.css'

function HomePage() {
  return (
    <div>
      <section className={styles.hero}>
        <h1 className={styles.heading}>Речі, зроблені руками</h1>
        <p className={styles.lead}>
          Кераміка, дерево, текстиль і шкіра — невеликі партії з увагою до кожної деталі.
        </p>
      </section>

      <section className={styles.section}>
        <h2 className={styles.title}>Категорії</h2>
        <CategoryList />
      </section>

      <section className={styles.section}>
        <h2 className={styles.title}>Усі товари</h2>
        <div className={styles.products}>
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.title}>Новини</h2>
        <NewsList />
      </section>
    </div>
  )
}

export default HomePage
