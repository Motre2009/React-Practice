import { useState } from 'react'
import BookForm from './components/BookForm'
import Filters from './components/Filters'
import BookList from './components/BookList'
import styles from './App.module.css'

const GENRES = ['Фантастика', 'Детектив', 'Роман', 'Наукова']

const INITIAL_BOOKS = [
    { id: '1', title: 'Дюна', author: 'Френк Герберт', year: 1965, genre: 'Фантастика' },
    { id: '2', title: 'Тіні забутих предків', author: 'Михайло Коцюбинський', year: 1911, genre: 'Роман' },
]

export default function App() {
    const [books, setBooks] = useState(INITIAL_BOOKS)
    const [filters, setFilters] = useState({ genre: 'all', sortBy: 'title' })

    const addBook = (book) => setBooks((prev) => [...prev, book])
    const deleteBook = (id) => setBooks((prev) => prev.filter((b) => b.id !== id))

    const visibleBooks = books
        .filter((b) => filters.genre === 'all' || b.genre === filters.genre)
        .sort((a, b) => (filters.sortBy === 'year' ? a.year - b.year : a.title.localeCompare(b.title, 'uk')))

    return (
        <div className={styles.app}>
            <h1>Бібліотека книг</h1>
            <BookForm genres={GENRES} onAdd={addBook} />
            <Filters genres={GENRES} filters={filters} onChange={setFilters} />
            <BookList books={visibleBooks} onDelete={deleteBook} />
        </div>
    )
}
