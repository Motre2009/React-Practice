import { useEffect, useState } from 'react'
import SearchBar from './components/SearchBar/SearchBar'
import ProductForm from './components/ProductForm/ProductForm'
import ProductList from './components/ProductList/ProductList'
import {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} from './api/products.service'
import styles from './App.module.css'

function App() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('')
  const [editingProduct, setEditingProduct] = useState(null)
  const [showForm, setShowForm] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search)
    }, 400)
    return () => clearTimeout(timer)
  }, [search])

  useEffect(() => {
    let active = true

    getProducts(debouncedSearch)
      .then((data) => {
        if (!active) return
        setProducts(data)
        setError('')
        setLoading(false)
      })
      .catch(() => {
        if (!active) return
        setError('Не вдалося завантажити товари')
        setLoading(false)
      })

    return () => {
      active = false
    }
  }, [debouncedSearch])

  const refreshProducts = async () => {
    setLoading(true)
    try {
      const data = await getProducts(debouncedSearch)
      setProducts(data)
      setError('')
    } catch {
      setError('Не вдалося завантажити товари')
    } finally {
      setLoading(false)
    }
  }

  const handleSearchChange = (value) => {
    setSearch(value)
  }

  const handleAdd = () => {
    setEditingProduct(null)
    setShowForm(true)
  }

  const handleEdit = (product) => {
    setEditingProduct(product)
    setShowForm(true)
  }

  const handleClose = () => {
    setShowForm(false)
    setEditingProduct(null)
  }

  const handleFormSubmit = async (data) => {
    try {
      if (editingProduct) {
        await updateProduct(editingProduct.id, data)
      } else {
        await createProduct(data)
      }
      handleClose()
      await refreshProducts()
    } catch {
      setError('Не вдалося зберегти товар')
    }
  }

  const handleDelete = async (id) => {
    try {
      await deleteProduct(id)
      await refreshProducts()
    } catch {
      setError('Не вдалося видалити товар')
    }
  }

  return (
    <main className={styles.app}>
      <header className={styles.header}>
        <h1 className={styles.title}>Product Manager</h1>
        <button type="button" className={styles.addButton} onClick={handleAdd}>
          Add Product
        </button>
      </header>

      <SearchBar value={search} onChange={handleSearchChange} />

      {showForm && (
        <ProductForm
          product={editingProduct}
          onSubmit={handleFormSubmit}
          onCancel={handleClose}
        />
      )}

      <ProductList
        products={products}
        loading={loading}
        error={error}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </main>
  )
}

export default App
