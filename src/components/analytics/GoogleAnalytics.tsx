import { GoogleTagManager } from '@next/third-parties/google';
import Script from 'next/script';

interface GoogleAnalyticsProps {
  gtmId?: string;
  ga4Id?: string;
}

/**
 * Componente para integrar Google Tag Manager y Google Analytics 4
 * 
 * Enviroment variables requeridas:
 * - NEXT_PUBLIC_GTM_ID: ID de Google Tag Manager (formato: GTM-XXXXXX)
 * - NEXT_PUBLIC_GA4_ID: ID de Google Analytics 4 (formato: G-XXXXXXXXXX)
 */
export function GoogleAnalytics({ gtmId, ga4Id }: GoogleAnalyticsProps) {
  const GTM_ID = gtmId || process.env.NEXT_PUBLIC_GTM_ID;
  const GA4_ID = ga4Id || process.env.NEXT_PUBLIC_GA4_ID;

  if (!GTM_ID && !GA4_ID) {
    console.warn('[GoogleAnalytics] No GTM_ID o GA4_ID configurados');
    return null;
  }

  return (
    <>
      {/* Google Tag Manager */}
      {GTM_ID && (
        <GoogleTagManager gtmId={GTM_ID} />
      )}

      {/* Google Analytics 4 - Script alternativo si no se usa GTM */}
      {GA4_ID && !GTM_ID && (
        <>
          {/* Global site tag (gtag.js) - Google Analytics */}
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`}
            strategy="lazyOnload"
            async
          />
          <Script
            id="ga-script"
            strategy="lazyOnload"
            dangerouslySetInnerHTML={{
              __html: `
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${GA4_ID}', {
                  'allow_google_signals': false,
                  'allow_ad_personalization_signals': false
                });
              `,
            }}
          />
        </>
      )}

      {/* Google Analytics 4 - Configuración adicional cuando se usa con GTM */}
      {GA4_ID && GTM_ID && (
        <Script
          id="ga4-config"
          strategy="lazyOnload"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('config', '${GA4_ID}', {
                'allow_google_signals': false,
                'allow_ad_personalization_signals': false
              });
            `,
          }}
        />
      )}
    </>
  );
}
