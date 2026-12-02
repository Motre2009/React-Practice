import BookItem from './BookItem'
import styles from './BookList.module.css'

export default function BookList({ books, onDelete }) {
    if (books.length === 0) return <p className={styles.empty}>Книг не знайдено</p>
    return (
        <ul className={styles.list}>
            {books.map((book) => (
                <BookItem key={book.id} book={book} onDelete={onDelete} />
            ))}
        </ul>
    )
}
