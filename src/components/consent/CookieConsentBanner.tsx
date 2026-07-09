'use client';

import React, { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { useConsent } from './ConsentProvider';
import { ConsentPreferences } from '@/lib/types/consent';

export const CookieConsentBanner: React.FC = () => {
  const t = useTranslations('consent');
  const { hasConsented, preferences, acceptAll, rejectAll, updatePreferences } = useConsent();
  const [showBanner, setShowBanner] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [tempPreferences, setTempPreferences] = useState<ConsentPreferences>({
    analytics: false,
    marketing: false,
    preferences: false,
    necessary: true,
  });

  // Mostrar banner solo si no ha consentido
  useEffect(() => {
    if (!hasConsented) {
      const timer = setTimeout(() => {
        setShowBanner(true);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [hasConsented]);

  const handleAcceptAll = () => {
    acceptAll();
    setShowBanner(false);
  };

  const handleRejectAll = () => {
    rejectAll();
    setShowBanner(false);
  };

  const handleTogglePreference = (key: keyof Omit<ConsentPreferences, 'necessary'>) => {
    setTempPreferences(prev => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleSavePreferences = () => {
    updatePreferences(tempPreferences);
    setShowBanner(false);
    setShowDetails(false);
  };

  if (!showBanner) {
    return null;
  }

  return (
    <>
      {/* Banner principal */}
      <div
        className={`fixed bottom-0 left-0 right-0 z-50 p-4 sm:p-6 transition-all duration-300 ${
          showDetails ? 'hidden' : 'block'
        }`}
        role="region"
        aria-label="Cookie consent"
      >
        <div className="max-w-5xl mx-auto bg-white rounded-lg shadow-lg border border-gray-200">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-4 sm:p-6">
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900 mb-2">
                {t('title')}
              </h3>
              <p className="text-sm text-gray-600">
                {t('description')}
              </p>
              <a
                href="/privacy-policy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-vc-magenta-primary hover:text-vc-magenta-deep mt-2 inline-block"
              >
                {t('privacyPolicy')}
              </a>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              <button
                onClick={() => setShowDetails(true)}
                className="px-4 py-2 text-sm font-medium text-white bg-vc-magenta-primary hover:bg-vc-magenta-deep rounded-lg transition-colors"
                aria-label="Manage cookie preferences"
              >
                {t('customize')}
              </button>
              <button
                onClick={handleRejectAll}
                className="px-4 py-2 text-sm font-medium text-white bg-vc-magenta-primary hover:bg-vc-magenta-deep rounded-lg transition-colors"
              >
                {t('rejectAll')}
              </button>
              <button
                onClick={handleAcceptAll}
                className="px-4 py-2 text-sm font-medium text-white bg-vc-magenta-primary hover:bg-vc-magenta-deep rounded-lg transition-colors"
              >
                {t('acceptAll')}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Panel de preferencias */}
      {showDetails && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="sticky top-0 bg-white border-b border-gray-200 p-4 sm:p-6 flex justify-between items-center">
              <h2 className="text-xl font-semibold text-gray-900">
                {t('manageConsent')}
              </h2>
              <button
                onClick={() => setShowDetails(false)}
                className="text-gray-500 hover:text-gray-700"
                aria-label="Close"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Content */}
            <div className="p-4 sm:p-6 space-y-6">
              {/* Cookies necesarias */}
              <div className="border border-gray-200 rounded-lg p-4">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                      {t('necessary.title')}
                      <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded">
                        {t('alwaysActive')}
                      </span>
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">
                      {t('necessary.description')}
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={true}
                    disabled
                    className="w-5 h-5 mt-1"
                  />
                </div>
              </div>

              {/* Analytics */}
              <div className="border border-gray-200 rounded-lg p-4">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">
                      {t('analytics.title')}
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">
                      {t('analytics.description')}
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={tempPreferences.analytics}
                    onChange={() => handleTogglePreference('analytics')}
                    className="w-5 h-5 mt-1 accent-vc-magenta-primary"
                  />
                </div>
              </div>

              {/* Marketing */}
              <div className="border border-gray-200 rounded-lg p-4">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">
                      {t('marketing.title')}
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">
                      {t('marketing.description')}
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={tempPreferences.marketing}
                    onChange={() => handleTogglePreference('marketing')}
                    className="w-5 h-5 mt-1 accent-vc-magenta-primary"
                  />
                </div>
              </div>

              {/* Preferences */}
              <div className="border border-gray-200 rounded-lg p-4">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">
                      {t('preferences.title')}
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">
                      {t('preferences.description')}
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={tempPreferences.preferences}
                    onChange={() => handleTogglePreference('preferences')}
                    className="w-5 h-5 mt-1 accent-vc-magenta-primary"
                  />
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="sticky bottom-0 bg-gray-50 border-t border-gray-200 p-4 sm:p-6 flex gap-3 justify-end">
              <button
                onClick={() => setShowDetails(false)}
                className="px-4 py-2 text-sm font-medium text-white bg-vc-magenta-primary border border-gray-300 hover:bg-vc-magenta-deep rounded-lg transition-colors"
              >
                {t('cancel')}
              </button>
              <button
                onClick={handleSavePreferences}
                className="px-4 py-2 text-sm font-medium text-white bg-vc-magenta-primary hover:bg-vc-magenta-deep rounded-lg transition-colors"
              >
                {t('savePreferences')}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
