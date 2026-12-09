import {
  createEntityAdapter,
  createSelector,
  createSlice,
  type EntityState,
  type PayloadAction,
} from '@reduxjs/toolkit'
import type { RootState } from '@/app/store'

export const productCategories = [
  'Електроніка',
  'Одяг',
  'Дім',
  'Спорт',
  'Книги',
] as const

export type ProductCategory = (typeof productCategories)[number]
export type ProductSortBy = 'name' | 'price'
export type ProductSortOrder = 'asc' | 'desc'

export interface Product {
  id: string
  name: string
  category: ProductCategory
  price: number
  inStock: boolean
}

interface ProductsState extends EntityState<Product, string> {
  category: ProductCategory | 'all'
  onlyInStock: boolean
  sortBy: ProductSortBy
  sortOrder: ProductSortOrder
}

const productsAdapter = createEntityAdapter<Product>()

const initialProducts: Product[] = [
  {
    id: 'p1',
    name: 'Ноутбук Pro 14',
    category: 'Електроніка',
    price: 42999,
    inStock: true,
  },
  {
    id: 'p2',
    name: 'Смартфон Nova X',
    category: 'Електроніка',
    price: 21999,
    inStock: true,
  },
  {
    id: 'p3',
    name: 'Навушники AirBeat',
    category: 'Електроніка',
    price: 3499,
    inStock: false,
  },
  {
    id: 'p4',
    name: 'Футболка Basic',
    category: 'Одяг',
    price: 799,
    inStock: true,
  },
  {
    id: 'p5',
    name: 'Джинси Slim',
    category: 'Одяг',
    price: 1899,
    inStock: true,
  },
  {
    id: 'p6',
    name: 'Куртка Softshell',
    category: 'Одяг',
    price: 3299,
    inStock: false,
  },
  {
    id: 'p7',
    name: 'Лампа Sunset',
    category: 'Дім',
    price: 1199,
    inStock: true,
  },
  {
    id: 'p8',
    name: 'Термокружка 500 мл',
    category: 'Дім',
    price: 649,
    inStock: true,
  },
  {
    id: 'p9',
    name: 'Плед Waffle',
    category: 'Дім',
    price: 1599,
    inStock: true,
  },
  {
    id: 'p10',
    name: 'Килимок для йоги',
    category: 'Спорт',
    price: 899,
    inStock: true,
  },
  {
    id: 'p11',
    name: 'Гантелі 2×5 кг',
    category: 'Спорт',
    price: 1799,
    inStock: false,
  },
  {
    id: 'p12',
    name: 'Книга «Чистий код»',
    category: 'Книги',
    price: 850,
    inStock: true,
  },
]

const initialState: ProductsState = productsAdapter.setAll(
  productsAdapter.getInitialState<{
    category: ProductCategory | 'all'
    onlyInStock: boolean
    sortBy: ProductSortBy
    sortOrder: ProductSortOrder
  }>({
    category: 'all',
    onlyInStock: false,
    sortBy: 'name',
    sortOrder: 'asc',
  }),
  initialProducts,
)

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setProductCategory: (
      state,
      action: PayloadAction<ProductCategory | 'all'>,
    ) => {
      state.category = action.payload
    },
    setOnlyInStock: (state, action: PayloadAction<boolean>) => {
      state.onlyInStock = action.payload
    },
    setSortBy: (state, action: PayloadAction<ProductSortBy>) => {
      state.sortBy = action.payload
    },
    setSortOrder: (state, action: PayloadAction<ProductSortOrder>) => {
      state.sortOrder = action.payload
    },
  },
})

export const {
  setProductCategory,
  setOnlyInStock,
  setSortBy,
  setSortOrder,
} = productsSlice.actions

export const productsAdapterSelectors = productsAdapter.getSelectors(
  (state: RootState) => state.products,
)

export const selectAllProducts = productsAdapterSelectors.selectAll
export const selectProductCategory = (state: RootState) =>
  state.products.category
export const selectOnlyInStock = (state: RootState) =>
  state.products.onlyInStock
export const selectSortBy = (state: RootState) => state.products.sortBy
export const selectSortOrder = (state: RootState) => state.products.sortOrder

export const selectFilteredProducts = createSelector(
  [selectAllProducts, selectProductCategory, selectOnlyInStock],
  (products, category, onlyInStock) =>
    products.filter((product) => {
      const matchesCategory =
        category === 'all' || product.category === category
      const matchesStock = !onlyInStock || product.inStock
      return matchesCategory && matchesStock
    }),
)

export const selectSortedProducts = createSelector(
  [selectFilteredProducts, selectSortBy, selectSortOrder],
  (products, sortBy, sortOrder) => {
    const sortedProducts = [...products]
    sortedProducts.sort((a, b) => {
      const result =
        sortBy === 'name'
          ? a.name.localeCompare(b.name, 'uk')
          : a.price - b.price
      return sortOrder === 'asc' ? result : -result
    })
    return sortedProducts
  },
)

export default productsSlice.reducer
