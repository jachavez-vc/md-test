'use client'

import { useEffect } from 'react'

export const FaviconSwitcher = () => {
  useEffect(() => {
    // Asegurar que estamos en el cliente
    if (typeof window === 'undefined') return

    const updateFavicon = (isDark: boolean) => {
      const favicon = document.querySelector('link[rel="icon"]') as HTMLLinkElement
      if (favicon) {
        favicon.href = isDark ? '/icon/favicon_white.ico' : '/icon/favicon.ico'
      }
    }

    // Pequeño delay para asegurar que el favicon esté en el DOM
    const timeoutId = setTimeout(() => {
      // Detecta el tema actual
      const darkMode = window.matchMedia('(prefers-color-scheme: dark)')
      updateFavicon(darkMode.matches)

      // Escucha cambios de tema
      const handler = (e: MediaQueryListEvent) => updateFavicon(e.matches)
      darkMode.addEventListener('change', handler)

      return () => {
        darkMode.removeEventListener('change', handler)
      }
    }, 100)

    return () => {
      clearTimeout(timeoutId)
    }
  }, [])

  return null
}
