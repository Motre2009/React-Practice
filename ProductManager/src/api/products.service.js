import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:3001',
})

export const getProducts = async (name = '') => {
  const params = name ? { name_like: name } : {}
  const { data } = await api.get('/products', { params })
  return data
}

export const createProduct = async (product) => {
  const { data } = await api.post('/products', product)
  return data
}

export const updateProduct = async (id, product) => {
  const { data } = await api.put(`/products/${id}`, product)
  return data
}

export const deleteProduct = async (id) => {
  await api.delete(`/products/${id}`)
}
