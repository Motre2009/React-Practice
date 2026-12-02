import { useState } from 'react'
import styles from './BookForm.module.css'

function validate({ title, author, year, genre }) {
    const errors = {}
    const currentYear = new Date().getFullYear()

    if (title.trim().length < 2) errors.title = 'Назва: мінімум 2 символи'
    if (!author.trim()) errors.author = 'Вкажіть автора'

    const y = Number(year)

    if (!Number.isInteger(y) || y < 1000 || y > currentYear) errors.year = `Рік від 1000 до ${currentYear}`
    if (!genre) errors.genre = 'Оберіть жанр'
    return errors
}

export default function BookForm({ genres, onAdd }) {
    const [errors, setErrors] = useState({})

    function handleSubmit(e) {
        e.preventDefault()

        const form = e.currentTarget
        const data = Object.fromEntries(new FormData(form))
        const errs = validate(data)

        setErrors(errs)
        if (Object.keys(errs).length > 0) return

        onAdd({
            id: crypto.randomUUID(),
            title: data.title.trim(),
            author: data.author.trim(),
            year: Number(data.year),
            genre: data.genre,
        })
        form.reset()
    }

    return (
        <form className={styles.form} onSubmit={handleSubmit} noValidate>
            <div className={styles.field}>
                <input name="title" placeholder="Назва" />
                {errors.title && <span className={styles.error}>{errors.title}</span>}
            </div>
            <div className={styles.field}>
                <input name="author" placeholder="Автор" />
                {errors.author && <span className={styles.error}>{errors.author}</span>}
            </div>
            <div className={styles.field}>
                <input name="year" type="number" placeholder="Рік" />
                {errors.year && <span className={styles.error}>{errors.year}</span>}
            </div>
            <div className={styles.field}>
                <select name="genre" defaultValue="">
                    <option value="" disabled>
                        Жанр
                    </option>
                    {genres.map((g) => (
                        <option key={g} value={g}>
                            {g}
                        </option>
                    ))}
                </select>
                {errors.genre && <span className={styles.error}>{errors.genre}</span>}
            </div>
            <button className={styles.submit} type="submit">
                Додати
            </button>
        </form>
    )
}
