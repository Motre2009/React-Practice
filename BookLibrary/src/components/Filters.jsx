import styles from './Filters.module.css'

export default function Filters({ genres, filters, onChange }) {
    const update = (key) => (e) => onChange({ ...filters, [key]: e.target.value })

    return (
        <div className={styles.filters}>
            <label>
                Жанр:
                <select value={filters.genre} onChange={update('genre')}>
                    <option value="all">Усі</option>
                    {genres.map((g) => (
                        <option key={g} value={g}>
                            {g}
                        </option>
                    ))}
                </select>
            </label>
            <label>
                Сортувати:
                <select value={filters.sortBy} onChange={update('sortBy')}>
                    <option value="title">За назвою</option>
                    <option value="year">За роком</option>
                </select>
            </label>
        </div>
    )
}
