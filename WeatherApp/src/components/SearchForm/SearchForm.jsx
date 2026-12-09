import { useState } from 'react'
import styles from './SearchForm.module.css'

function SearchForm({ onSearch, loading }) {
  const [city, setCity] = useState('')
  const [country, setCountry] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(event) {
    event.preventDefault()

    const cityValue = city.trim()
    const countryValue = country.trim()

    if (!cityValue) {
      setError('Введіть назву міста')
      return
    }

    if (countryValue && !/^[A-Za-z]{2}$/.test(countryValue)) {
      setError('Код країни має містити рівно 2 літери')
      return
    }

    setError('')
    onSearch(cityValue, countryValue.toUpperCase())
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.row}>
        <label className={styles.field}>
          <span>Місто</span>
          <input
            type="text"
            value={city}
            placeholder="Наприклад, Kyiv"
            onChange={(event) => setCity(event.target.value)}
          />
        </label>

        <label className={styles.field}>
          <span>Код країни (необов&apos;язково)</span>
          <input
            type="text"
            value={country}
            placeholder="UA"
            maxLength={2}
            onChange={(event) => setCountry(event.target.value)}
          />
        </label>
      </div>

      {error && <p className={styles.error}>{error}</p>}

      <button type="submit" className={styles.button} disabled={loading}>
        {loading ? 'Шукаю погоду...' : 'Показати погоду'}
      </button>
    </form>
  )
}

export default SearchForm
