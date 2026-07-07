'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  ConsentPreferences,
  CookieConsent,
} from '@/lib/types/consent';
import {
  initializeGoogleConsentMode,
  updateGoogleConsent,
  saveConsentToStorage,
  readConsentFromStorage,
  clearConsentFromStorage,
  hasUserGivenConsent,
} from '@/lib/consent';

interface ConsentContextType {
  preferences: ConsentPreferences | null;
  hasConsented: boolean;
  isLoading: boolean;
  acceptAll: () => void;
  rejectAll: () => void;
  updatePreferences: (preferences: ConsentPreferences) => void;
  resetConsent: () => void;
}

const ConsentContext = createContext<ConsentContextType | undefined>(undefined);

export const ConsentProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [preferences, setPreferences] = useState<ConsentPreferences | null>(null);
  const [hasConsented, setHasConsented] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Inicializar consentimiento al montar
  useEffect(() => {
    const initConsent = async () => {
      try {
        // Inicializar Google Consent Mode v2 con valores por defecto (denegado)
        initializeGoogleConsentMode(process.env.NODE_ENV === 'development');

        // Leer consentimiento guardado
        const saved = readConsentFromStorage();

        if (saved) {
          setPreferences(saved);
          setHasConsented(true);
          // Actualizar consentimiento en Google si existe
          updateGoogleConsent(saved, process.env.NODE_ENV === 'development');
        } else {
          // No hay consentimiento previo
          setHasConsented(false);
        }
      } catch (error) {
        console.error('[ConsentProvider] Error durante inicialización:', error);
      } finally {
        setIsLoading(false);
      }
    };

    initConsent();
  }, []);

  const acceptAll = () => {
    const allAccepted: ConsentPreferences = {
      analytics: true,
      marketing: true,
      preferences: true,
      necessary: true,
    };

    setPreferences(allAccepted);
    setHasConsented(true);
    updateGoogleConsent(allAccepted, process.env.NODE_ENV === 'development');
    saveConsentToStorage(allAccepted);

    // Recargar página para aplicar cambios
    window.location.reload();
  };

  const rejectAll = () => {
    const allRejected: ConsentPreferences = {
      analytics: false,
      marketing: false,
      preferences: false,
      necessary: true, // Siempre necesario
    };

    setPreferences(allRejected);
    setHasConsented(true);
    updateGoogleConsent(allRejected, process.env.NODE_ENV === 'development');
    saveConsentToStorage(allRejected);

    // Recargar página para aplicar cambios
    window.location.reload();
  };

  const updatePreferences = (newPreferences: ConsentPreferences) => {
    const updated: ConsentPreferences = {
      ...newPreferences,
      necessary: true, // Siempre true
    };

    setPreferences(updated);
    setHasConsented(true);
    updateGoogleConsent(updated, process.env.NODE_ENV === 'development');
    saveConsentToStorage(updated);

    // Recargar página para aplicar cambios
    window.location.reload();
  };

  const resetConsent = () => {
    setPreferences(null);
    setHasConsented(false);
    clearConsentFromStorage();
    initializeGoogleConsentMode(process.env.NODE_ENV === 'development');
  };

  const value: ConsentContextType = {
    preferences,
    hasConsented,
    isLoading,
    acceptAll,
    rejectAll,
    updatePreferences,
    resetConsent,
  };

  return (
    <ConsentContext.Provider value={value}>
      {children}
    </ConsentContext.Provider>
  );
};

export const useConsent = () => {
  const context = useContext(ConsentContext);
  if (!context) {
    throw new Error('useConsent debe usarse dentro de ConsentProvider');
  }
  return context;
};
