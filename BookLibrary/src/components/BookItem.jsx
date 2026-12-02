import styles from './BookItem.module.css'

export default function BookItem({ book, onDelete }) {
    return (
        <li className={styles.item} data-genre={book.genre}>
            <div>
                <strong className={styles.title}>{book.title}</strong>
                <div className={styles.meta}>
                    {book.author} · <span className={styles.year}>{book.year}</span> · {book.genre}
                </div>
            </div>
            <button className={styles.delete} onClick={() => onDelete(book.id)}>
                Видалити
            </button>
        </li>
    )
}
