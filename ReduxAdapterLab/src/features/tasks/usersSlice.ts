import {
  createEntityAdapter,
  createSlice,
  type EntityState,
} from '@reduxjs/toolkit'
import type { RootState } from '@/app/store'

export interface User {
  id: string
  name: string
  avatarUrl: string
}

const usersAdapter = createEntityAdapter<User>()

const initialUsers: User[] = [
  {
    id: 'u1',
    name: 'Олена Коваль',
    avatarUrl: 'https://i.pravatar.cc/80?img=1',
  },
  {
    id: 'u2',
    name: 'Ігор Шевченко',
    avatarUrl: 'https://i.pravatar.cc/80?img=2',
  },
  {
    id: 'u3',
    name: 'Марія Бондар',
    avatarUrl: 'https://i.pravatar.cc/80?img=3',
  },
  {
    id: 'u4',
    name: 'Тарас Мельник',
    avatarUrl: 'https://i.pravatar.cc/80?img=4',
  },
]

const initialState: EntityState<User, string> = usersAdapter.setAll(
  usersAdapter.getInitialState(),
  initialUsers,
)

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {},
})

export const usersAdapterSelectors = usersAdapter.getSelectors(
  (state: RootState) => state.users,
)

export const selectAllUsers = usersAdapterSelectors.selectAll
export const selectUserById = usersAdapterSelectors.selectById

export default usersSlice.reducer
