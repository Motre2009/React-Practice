interface ApiResponse<T> {
  status: string
  data: T
  timestamp: Date
}

interface User {
  id: number
  name: string
}

interface Product {
  id: number
  title: string
  price: number
}

const userResponse: ApiResponse<User> = {
  status: 'success',
  data: { id: 1, name: 'Ірина' },
  timestamp: new Date('2026-01-15T10:00:00Z'),
}

const productsResponse: ApiResponse<Product[]> = {
  status: 'success',
  data: [
    { id: 1, title: 'Ноутбук', price: 35000 },
    { id: 2, title: 'Мишка', price: 800 },
  ],
  timestamp: new Date('2026-01-15T10:05:00Z'),
}

console.log(userResponse)
console.log(productsResponse)
