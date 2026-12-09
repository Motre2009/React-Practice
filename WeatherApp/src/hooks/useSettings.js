import { useEffect, useState } from 'react'

const STORAGE_KEY = 'weather-settings'

const DEFAULT_SETTINGS = {
  textColor: '',
  bgColor: '',
  favoriteCity: '',
}

function loadSettings() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)

    if (!saved) {
      return DEFAULT_SETTINGS
    }

    const parsed = JSON.parse(saved)
    return { ...DEFAULT_SETTINGS, ...parsed }
  } catch {
    return DEFAULT_SETTINGS
  }
}

export function useSettings() {
  const [settings, setSettings] = useState(loadSettings)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings))
    } catch {
      return
    }
  }, [settings])

  function updateSettings(changes) {
    setSettings((current) => ({ ...current, ...changes }))
  }

  return { settings, updateSettings }
}
