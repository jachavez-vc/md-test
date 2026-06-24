import { useEffect, useState } from 'react'

interface ThemeIconProps {
  lightIcon: React.ReactNode
  darkIcon: React.ReactNode
  className?: string
}

export const ThemeIcon = ({ lightIcon, darkIcon, className = '' }: ThemeIconProps) => {
  const [isDark, setIsDark] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    // Detecta el tema del sistema
    const darkMode = window.matchMedia('(prefers-color-scheme: dark)').matches
    setIsDark(darkMode)

    // Escucha cambios de tema
    const handler = (e: MediaQueryListEvent) => setIsDark(e.matches)
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', handler)

    return () => {
      window.matchMedia('(prefers-color-scheme: dark)').removeEventListener('change', handler)
    }
  }, [])

  if (!mounted) return null

  return <div className={className}>{isDark ? darkIcon : lightIcon}</div>
}
