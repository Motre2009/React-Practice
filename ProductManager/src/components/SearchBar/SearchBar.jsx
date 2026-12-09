import styles from './SearchBar.module.css'

function SearchBar({ value, onChange }) {
  return (
    <section className={styles.section}>
      <input
        type="search"
        className={styles.input}
        aria-label="Пошук товарів за назвою"
        placeholder="Пошук за назвою..."
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </section>
  )
}

export default SearchBar
