import { useEffect, useMemo, useState } from 'react'
import { profile } from '../../data/profile'
import { ThemeContext } from '../../hooks/themeContext'

const STORAGE_KEY = 'portfolio-theme'

function applyThemeColors() {
  const root = document.documentElement

  Object.entries(profile.theme.colors.light).forEach(([key, value]) => {
    root.style.setProperty(`--${key}`, value)
  })
}

export default function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    const storedTheme = window.localStorage.getItem(STORAGE_KEY)

    if (storedTheme) {
      return storedTheme
    }

    return window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light'
  })

  useEffect(() => {
    applyThemeColors()
  }, [])

  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('dark', theme === 'dark')
    window.localStorage.setItem(STORAGE_KEY, theme)
  }, [theme])

  const value = useMemo(
    () => ({
      theme,
      toggleTheme: () => {
        setTheme((currentTheme) =>
          currentTheme === 'light' ? 'dark' : 'light',
        )
      },
    }),
    [theme],
  )

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  )
}