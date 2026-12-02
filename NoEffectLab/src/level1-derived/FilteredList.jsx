import { useState } from 'react'
import styles from './FilteredList.module.css'

export default function FilteredList() {
    const [items] = useState(['Apple', 'Banana', 'Orange'])
    const [query, setQuery] = useState('')

    const filtered = items.filter((item) => item.toLowerCase().includes(query.toLowerCase()))

    return (
        <div className={styles.card}>
            <h3>1.2 Фільтрація списку</h3>
            <input placeholder="Пошук..." value={query} onChange={(e) => setQuery(e.target.value)} />
            <ul className={styles.list}>
                {filtered.map((item) => (
                    <li key={item} className={styles.item}>
                        {item}
                    </li>
                ))}
            </ul>
            {filtered.length === 0 && <p className={styles.empty}>Нічого не знайдено</p>}
        </div>
    )
}
