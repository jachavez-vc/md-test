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
      // Guardar preferencia en localStorage
      localStorage.setItem('theme-preference', isDark ? 'dark' : 'light')
    }

    const getCurrentTheme = (): boolean => {
      // Primero verifica si hay una clase 'dark' en el HTML (usado por Tailwind/next-themes)
      if (document.documentElement.classList.contains('dark')) {
        return true
      }
      
      // Si no hay clase, usa el media query de preferencia del sistema
      return window.matchMedia('(prefers-color-scheme: dark)').matches
    }

    // Pequeño delay para asegurar que el favicon esté en el DOM
    const timeoutId = setTimeout(() => {
      updateFavicon(getCurrentTheme())
    }, 10)

    // Escucha cambios en la clase 'dark' del HTML
    const observer = new MutationObserver(() => {
      updateFavicon(getCurrentTheme())
    })

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class']
    })

    // Escucha cambios de media query del sistema
    const darkMode = window.matchMedia('(prefers-color-scheme: dark)')
    const handler = (e: MediaQueryListEvent) => {
      if (!document.documentElement.classList.contains('dark')) {
        updateFavicon(e.matches)
      }
    }
    darkMode.addEventListener('change', handler)

    // Cleanup function
    return () => {
      clearTimeout(timeoutId)
      observer.disconnect()
      darkMode.removeEventListener('change', handler)
    }
  }, [])

  return null
}
