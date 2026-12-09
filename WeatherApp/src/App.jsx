import { useState } from 'react'
import { getWeather } from './api/weather.js'
import SearchForm from './components/SearchForm/SearchForm.jsx'
import Settings from './components/Settings/Settings.jsx'
import WeatherCard from './components/WeatherCard/WeatherCard.jsx'
import { useSettings } from './hooks/useSettings.js'
import styles from './App.module.css'

function App() {
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const { settings, updateSettings } = useSettings()

  async function loadWeather(city, country) {
    setLoading(true)
    setError('')

    try {
      const data = await getWeather(city, country)
      setWeather(data)
    } catch (requestError) {
      setWeather(null)
      setError(requestError.message)
    } finally {
      setLoading(false)
    }
  }

  function handleShowFavorite() {
    const favoriteCity = settings.favoriteCity.trim()

    if (!favoriteCity) {
      setError('Спочатку вкажіть улюблене місто в налаштуваннях')
      return
    }

    loadWeather(favoriteCity, '')
  }

  const themeStyle = {}

  if (settings.textColor) {
    themeStyle['--text'] = settings.textColor
    themeStyle['--heading'] = settings.textColor
  }

  if (settings.bgColor) {
    themeStyle['--bg'] = settings.bgColor
  }

  return (
    <div className={styles.app} style={themeStyle}>
      <header className={styles.header}>
        <h1>Погода</h1>
        <p>Поточна погода у будь-якому місті світу</p>
      </header>

      <SearchForm onSearch={loadWeather} loading={loading} />

      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}

      {loading && !weather && <p className={styles.status}>Завантаження...</p>}

      {weather && <WeatherCard weather={weather} />}

      <Settings
        settings={settings}
        onChange={updateSettings}
        onShowFavorite={handleShowFavorite}
      />
    </div>
  )
}

export default App
