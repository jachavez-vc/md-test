'use client';

import { useCallback, useEffect } from 'react';
import { useConsent } from '@/components/consent/ConsentProvider';

/**
 * Hook para rastrear eventos con Google Analytics
 * Respeta las preferencias de consentimiento del usuario
 * 
 * Ejemplo:
 * const { trackEvent } = useAnalytics();
 * trackEvent('button_click', { button_name: 'contact' });
 */
export function useAnalytics() {
  const { preferences } = useConsent();

  const trackEvent = useCallback(
    (eventName: string, eventData?: Record<string, any>) => {
      if (typeof window === 'undefined') return;

      // Solo rastrear si el usuario ha aceptado analíticas
      if (!preferences?.analytics) {
        console.debug('[Analytics] Evento no rastreado (consentimiento no otorgado):', eventName);
        return;
      }

      if (window.gtag) {
        window.gtag('event', eventName, eventData || {});
        console.debug('[Analytics] Evento rastreado:', eventName, eventData);
      }
    },
    [preferences?.analytics],
  );

  const trackPageView = useCallback(
    (title: string, path: string) => {
      if (!preferences?.analytics) {
        console.debug('[Analytics] Vista de página no rastreada:', title);
        return;
      }

      if (window.gtag) {
        window.gtag('event', 'page_view', {
          page_title: title,
          page_path: path,
        });
      }
    },
    [preferences?.analytics],
  );

  const trackConversion = useCallback(
    (value?: number, currency?: string) => {
      if (!preferences?.marketing) {
        console.debug('[Analytics] Conversión no rastreada (marketing no consentido)');
        return;
      }

      if (window.gtag) {
        window.gtag('event', 'purchase', {
          value: value || 0,
          currency: currency || 'USD',
        });
        console.debug('[Analytics] Conversión rastreada:', value, currency);
      }
    },
    [preferences?.marketing],
  );

  return {
    trackEvent,
    trackPageView,
    trackConversion,
    isTrackingEnabled: preferences?.analytics || false,
  };
}

/**
 * Hook para usar variables de consentimiento en componentes
 * Simplifica el acceso a las preferencias de consentimiento
 * 
 * Ejemplo:
 * const { analyticsAllowed, marketingAllowed } = useConsentStatus();
 */
export function useConsentStatus() {
  const { preferences } = useConsent();

  return {
    analyticsAllowed: preferences?.analytics ?? false,
    marketingAllowed: preferences?.marketing ?? false,
    preferencesAllowed: preferences?.preferences ?? false,
    hasConsented: preferences !== null,
  };
}
