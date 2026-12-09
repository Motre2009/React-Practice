const API_URL = 'https://api.openweathermap.org/data/2.5/weather'

export async function getWeather(city, country) {
  const apiKey = import.meta.env.VITE_WEATHER_KEY
  const query = country ? `${city},${country}` : city
  const url = `${API_URL}?q=${encodeURIComponent(query)}&appid=${apiKey}&units=metric&lang=ua`

  let response

  try {
    response = await fetch(url)
  } catch {
    throw new Error("Немає з'єднання")
  }

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error('Місто не знайдено')
    }

    if (response.status === 401) {
      throw new Error('Ключ API недійсний або ще не активований')
    }

    throw new Error('Не вдалося отримати погоду')
  }

  return response.json()
}
