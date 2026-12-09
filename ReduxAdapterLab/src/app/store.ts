import { configureStore } from '@reduxjs/toolkit'
import contactsReducer from '@/features/contacts/contactsSlice'
import productsReducer from '@/features/products/productsSlice'
import cartReducer from '@/features/cart/cartSlice'
import usersReducer from '@/features/tasks/usersSlice'
import tasksReducer from '@/features/tasks/tasksSlice'

export const store = configureStore({
  reducer: {
    contacts: contactsReducer,
    products: productsReducer,
    cart: cartReducer,
    users: usersReducer,
    tasks: tasksReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
