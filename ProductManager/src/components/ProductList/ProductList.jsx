import styles from './ProductList.module.css'

function ProductList({ products, loading, error, onEdit, onDelete }) {
  return (
    <section className={styles.section}>
      <h2 className={styles.title}>Товари</h2>

      {loading && <p className={styles.info}>Завантаження...</p>}
      {error && <p className={styles.error}>{error}</p>}

      {!loading && !error && products.length === 0 && (
        <p className={styles.info}>Товарів не знайдено.</p>
      )}

      <div className={styles.grid}>
        {products.map((product) => (
          <article key={product.id} className={styles.card}>
            <h3 className={styles.name}>{product.name}</h3>
            <p className={styles.price}>{product.price} $</p>
            <p className={styles.category}>{product.category}</p>
            {product.description && (
              <p className={styles.description}>{product.description}</p>
            )}
            <p className={product.inStock ? styles.inStock : styles.outOfStock}>
              {product.inStock ? 'В наявності' : 'Немає в наявності'}
            </p>
            <div className={styles.actions}>
              <button
                type="button"
                className={styles.edit}
                onClick={() => onEdit(product)}
              >
                Edit
              </button>
              <button
                type="button"
                className={styles.delete}
                onClick={() => onDelete(product.id)}
              >
                Delete
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default ProductList
