/**
 * Tipos para gestión de consentimiento y Google Consent Mode v2
 */

export interface ConsentState {
  analytics_storage?: 'granted' | 'denied';
  ad_storage?: 'granted' | 'denied';
  ad_user_data?: 'granted' | 'denied';
  ad_personalization?: 'granted' | 'denied';
  functionality_storage?: 'granted' | 'denied';
  personalization_storage?: 'granted' | 'denied';
  security_storage?: 'granted' | 'denied';
}

export interface ConsentPreferences {
  analytics: boolean;
  marketing: boolean;
  preferences: boolean;
  necessary: boolean; // Siempre true
}

export interface CookieConsent {
  id: string;
  accepted: ConsentPreferences;
  timestamp: number;
  version: number; // Para futuras actualizaciones
}

export interface GoogleConsentModeConfig {
  debug?: boolean;
  defaults?: ConsentState;
}
