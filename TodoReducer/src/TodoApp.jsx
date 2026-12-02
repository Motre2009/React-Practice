import styles from './TodoApp.module.css'
import { useReducer } from 'react'

const initialState = {
    todos: [],
    inputValue: '',
    editingId: null,
}

function reducer(state, action) {
    switch (action.type) {
        case 'SET_INPUT':
            return { ...state, inputValue: action.payload }

        case 'ADD_TODO': {
            const text = state.inputValue.trim()
            if (!text) return state
            return {
                ...state,
                todos: [...state.todos, { id: action.payload, text, completed: false }],
                inputValue: '',
            }
        }

        case 'DELETE_TODO':
            return { ...state, todos: state.todos.filter((t) => t.id !== action.payload) }

        case 'TOGGLE_TODO':
            return {
                ...state,
                todos: state.todos.map((t) => (t.id === action.payload ? { ...t, completed: !t.completed } : t)),
            }

        case 'CLEAR_COMPLETED':
            return { ...state, todos: state.todos.filter((t) => !t.completed) }

        case 'START_EDIT':
            return { ...state, editingId: action.payload }

        case 'EDIT_TODO': {
            const { id, text } = action.payload
            return {
                ...state,
                editingId: null,
                todos: state.todos.map((t) => (t.id === id && text.trim() ? { ...t, text: text.trim() } : t)),
            }
        }

        default:
            return state
    }
}

function TodoApp() {
    const [state, dispatch] = useReducer(reducer, initialState)
    const { todos, inputValue, editingId } = state

    const left = todos.filter((t) => !t.completed).length

    return (
        <div className={styles.app}>
            <h1 className={styles.title}>Список завдань</h1>

            <div className={styles.addRow}>
                <input
                    className={styles.input}
                    type="text"
                    placeholder="Що потрібно зробити?"
                    value={inputValue}
                    onChange={(e) => dispatch({ type: 'SET_INPUT', payload: e.target.value })}
                    onKeyDown={(e) => e.key === 'Enter' && dispatch({ type: 'ADD_TODO', payload: Date.now() })}
                />
                <button className={styles.primary} onClick={() => dispatch({ type: 'ADD_TODO', payload: Date.now() })}>
                    Додати
                </button>
            </div>

            <div className={styles.toolbar}>
                <span>
                    Залишилось: {left} з {todos.length}
                </span>
                <button className={styles.ghost} onClick={() => dispatch({ type: 'CLEAR_COMPLETED' })}>
                    Очистити виконані
                </button>
            </div>

            {todos.length === 0 ? (
                <p className={styles.empty}>Завдань поки немає</p>
            ) : (
                <ul className={styles.list}>
                    {todos.map((todo) => (
                        <li key={todo.id} className={`${styles.item} ${todo.completed ? styles.done : ''}`}>
                            {editingId === todo.id ? (
                                <input
                                    className={styles.editInput}
                                    autoFocus
                                    defaultValue={todo.text}
                                    onBlur={(e) =>
                                        dispatch({
                                            type: 'EDIT_TODO',
                                            payload: { id: todo.id, text: e.target.value },
                                        })
                                    }
                                    onKeyDown={(e) => e.key === 'Enter' && e.target.blur()}
                                />
                            ) : (
                                <span className={styles.text}>{todo.text}</span>
                            )}

                            <button
                                className={styles.ghost}
                                onClick={() => dispatch({ type: 'TOGGLE_TODO', payload: todo.id })}
                            >
                                {todo.completed ? 'Скасувати' : 'Виконати'}
                            </button>
                            <button
                                className={styles.ghost}
                                onClick={() => dispatch({ type: 'START_EDIT', payload: todo.id })}
                            >
                                Редагувати
                            </button>
                            <button
                                className={`${styles.ghost} ${styles.delete}`}
                                onClick={() => dispatch({ type: 'DELETE_TODO', payload: todo.id })}
                            >
                                Видалити
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    )
}

export default TodoApp
