/**
 * Utilidades para Google Consent Mode v2
 * https://support.google.com/analytics/answer/11313109
 */

import { ConsentState, ConsentPreferences, CookieConsent } from './types/consent';

declare global {
  interface Window {
    gtag?: Function;
    dataLayer?: Array<Record<string, any>>;
  }
}

/**
 * Inicializa Google Consent Mode v2 con valores por defecto (denegado)
 */
export function initializeGoogleConsentMode(debug: boolean = false) {
  if (typeof window === 'undefined') return;

  // Establecer consentimiento por defecto (denegado para privacidad por defecto)
  const defaultConsent: ConsentState = {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    functionality_storage: 'denied',
    personalization_storage: 'denied',
    security_storage: 'granted', // Siempre necesario
  };

  window.dataLayer = window.dataLayer || [];

  // Llamar gtag('consent', 'default', ...) para establecer valores por defecto
  if (window.gtag) {
    window.gtag('consent', 'default', defaultConsent);
    if (debug) {
      console.log('[Consent Mode] Consentimiento por defecto inicializado:', defaultConsent);
    }
  }
}

/**
 * Convierte preferencias de usuario a estado de consentimiento de Google
 */
export function preferencesToConsentState(preferences: ConsentPreferences): ConsentState {
  return {
    analytics_storage: preferences.analytics ? 'granted' : 'denied',
    ad_storage: preferences.marketing ? 'granted' : 'denied',
    ad_user_data: preferences.marketing ? 'granted' : 'denied',
    ad_personalization: preferences.marketing ? 'granted' : 'denied',
    functionality_storage: preferences.preferences ? 'granted' : 'denied',
    personalization_storage: preferences.preferences ? 'granted' : 'denied',
    security_storage: 'granted', // Siempre necesario
  };
}

/**
 * Actualiza el consentimiento en Google Consent Mode v2
 */
export function updateGoogleConsent(preferences: ConsentPreferences, debug: boolean = false) {
  if (typeof window === 'undefined') return;

  const consentState = preferencesToConsentState(preferences);

  window.dataLayer = window.dataLayer || [];

  if (window.gtag) {
    window.gtag('consent', 'update', consentState);
    if (debug) {
      console.log('[Consent Mode] Consentimiento actualizado:', consentState);
    }
  }
}

/**
 * Guarda consentimiento en localStorage
 */
export function saveConsentToStorage(preferences: ConsentPreferences) {
  if (typeof window === 'undefined') return;

  const consent: CookieConsent = {
    id: 'vc-consent',
    accepted: preferences,
    timestamp: Date.now(),
    version: 1,
  };

  try {
    localStorage.setItem('vc-consent', JSON.stringify(consent));
  } catch (error) {
    console.error('[Consent] Error al guardar consentimiento:', error);
  }
}

/**
 * Lee consentimiento del localStorage
 */
export function readConsentFromStorage(): ConsentPreferences | null {
  if (typeof window === 'undefined') return null;

  try {
    const stored = localStorage.getItem('vc-consent');
    if (stored) {
      const consent: CookieConsent = JSON.parse(stored);
      return consent.accepted;
    }
  } catch (error) {
    console.error('[Consent] Error al leer consentimiento:', error);
  }

  return null;
}

/**
 * Limpia el consentimiento del localStorage
 */
export function clearConsentFromStorage() {
  if (typeof window === 'undefined') return;

  try {
    localStorage.removeItem('vc-consent');
  } catch (error) {
    console.error('[Consent] Error al limpiar consentimiento:', error);
  }
}

/**
 * Verifica si el usuario ya ha dado consentimiento
 */
export function hasUserGivenConsent(): boolean {
  return readConsentFromStorage() !== null;
}
