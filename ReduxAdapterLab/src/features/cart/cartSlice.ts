import {
  createEntityAdapter,
  createSelector,
  createSlice,
  type EntityState,
  type PayloadAction,
} from '@reduxjs/toolkit'
import type { RootState } from '@/app/store'

export interface CartItem {
  id: string
  name: string
  price: number
  quantity: number
}

type CartProduct = Pick<CartItem, 'id' | 'name' | 'price'>

type CartState = EntityState<CartItem, string>

const cartAdapter = createEntityAdapter<CartItem>()

const initialState: CartState = cartAdapter.getInitialState()

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<CartProduct>) => {
      const existingItem = state.entities[action.payload.id]
      if (existingItem) {
        cartAdapter.updateOne(state, {
          id: existingItem.id,
          changes: { quantity: existingItem.quantity + 1 },
        })
      } else {
        cartAdapter.addOne(state, { ...action.payload, quantity: 1 })
      }
    },
    incrementQuantity: (state, action: PayloadAction<string>) => {
      const item = state.entities[action.payload]
      if (item) {
        cartAdapter.updateOne(state, {
          id: item.id,
          changes: { quantity: item.quantity + 1 },
        })
      }
    },
    decrementQuantity: (state, action: PayloadAction<string>) => {
      const item = state.entities[action.payload]
      if (item && item.quantity > 1) {
        cartAdapter.updateOne(state, {
          id: item.id,
          changes: { quantity: item.quantity - 1 },
        })
      }
    },
    removeFromCart: (state, action: PayloadAction<string>) => {
      cartAdapter.removeOne(state, action.payload)
    },
    clearCart: (state) => {
      cartAdapter.removeAll(state)
    },
  },
})

export const {
  addToCart,
  incrementQuantity,
  decrementQuantity,
  removeFromCart,
  clearCart,
} = cartSlice.actions

export const cartAdapterSelectors = cartAdapter.getSelectors(
  (state: RootState) => state.cart,
)

export const selectCartItems = cartAdapterSelectors.selectAll

export const selectCartTotal = createSelector([selectCartItems], (items) => {
  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  )
  const count = items.reduce((sum, item) => sum + item.quantity, 0)
  console.log('Сума кошика перерахована:', { total, count })
  return { total, count }
})

export default cartSlice.reducer
