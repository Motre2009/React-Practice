import {
  createEntityAdapter,
  createSelector,
  createSlice,
  type EntityState,
  type PayloadAction,
} from '@reduxjs/toolkit'
import type { RootState } from '@/app/store'
import { selectAllUsers, type User } from './usersSlice'

export type TaskPriority = 'Високий' | 'Середній' | 'Низький'

export interface Task {
  id: string
  title: string
  priority: TaskPriority
  completed: boolean
  userId: string
  dueDate: string
}

export type TaskWithUser = Omit<Task, 'userId'> & {
  user: User | undefined
}

const tasksAdapter = createEntityAdapter<Task>()

const initialTasks: Task[] = [
  {
    id: 't1',
    title: 'Підготувати макети головної',
    priority: 'Високий',
    completed: false,
    userId: 'u3',
    dueDate: '12.12.2026',
  },
  {
    id: 't2',
    title: 'Перевірити мобільну версію',
    priority: 'Середній',
    completed: false,
    userId: 'u4',
    dueDate: '13.12.2026',
  },
  {
    id: 't3',
    title: 'Оновити API профілю',
    priority: 'Високий',
    completed: false,
    userId: 'u2',
    dueDate: '15.12.2026',
  },
  {
    id: 't4',
    title: 'Провести щотижневу зустріч',
    priority: 'Низький',
    completed: true,
    userId: 'u1',
    dueDate: '10.12.2026',
  },
  {
    id: 't5',
    title: 'Додати тести кошика',
    priority: 'Середній',
    completed: false,
    userId: 'u2',
    dueDate: '16.12.2026',
  },
  {
    id: 't6',
    title: 'Переглянути відгуки',
    priority: 'Низький',
    completed: true,
    userId: 'u3',
    dueDate: '11.12.2026',
  },
]

const initialState: EntityState<Task, string> = tasksAdapter.setAll(
  tasksAdapter.getInitialState(),
  initialTasks,
)

const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    assignTask: (
      state,
      action: PayloadAction<{ id: string; userId: string }>,
    ) => {
      tasksAdapter.updateOne(state, {
        id: action.payload.id,
        changes: { userId: action.payload.userId },
      })
    },
    toggleTaskCompleted: (state, action: PayloadAction<string>) => {
      const task = state.entities[action.payload]
      if (task) {
        tasksAdapter.updateOne(state, {
          id: task.id,
          changes: { completed: !task.completed },
        })
      }
    },
  },
})

export const { assignTask, toggleTaskCompleted } = tasksSlice.actions

export const tasksAdapterSelectors = tasksAdapter.getSelectors(
  (state: RootState) => state.tasks,
)

export const selectAllTasks = tasksAdapterSelectors.selectAll
export const selectTaskById = tasksAdapterSelectors.selectById

export const selectTasksWithUsers = createSelector(
  [selectAllTasks, selectAllUsers],
  (tasks, users) => {
    const usersById = new Map(users.map((user) => [user.id, user]))
    return tasks.map(({ userId, ...task }) => ({
      ...task,
      user: usersById.get(userId),
    }))
  },
)

export default tasksSlice.reducer
