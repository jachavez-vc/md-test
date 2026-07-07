# Sistema de Consentimiento, RGPD y Analíticas - Virtual Cave

Este documento explica cómo funciona el sistema de consentimiento de cookies y protección de datos implementado en el sitio de Virtual Cave.

## 🎯 Características Implementadas

✅ **Google Consent Mode v2** - Respeta las preferencias de privacidad del usuario  
✅ **Google Tag Manager (GTM)** - Gestión centralizada de etiquetas de seguimiento  
✅ **Google Analytics 4 (GA4)** - Análisis de comportamiento del usuario  
✅ **Cookie Consent Banner** - Banner de consentimiento personalizado  
✅ **RGPD Compliant** - Cumple con regulaciones de privacidad  
✅ **Next.js + Multiidioma** - Funciona con i18n (español/inglés)  

## 📋 Configuración Inicial

### 1. Variables de Entorno

Crear archivo `.env.local` en la raíz del proyecto:

```bash
# Google Tag Manager ID (formato: GTM-XXXXXX)
NEXT_PUBLIC_GTM_ID=GTM-XXXXXXXXXX

# Google Analytics 4 ID (formato: G-XXXXXXXXXX)
NEXT_PUBLIC_GA4_ID=G-XXXXXXXXXX
```

> **Nota:** Las variables deben empezar con `NEXT_PUBLIC_` para estar disponibles en el cliente.

### 2. Estructura de Carpetas

```
src/
├── components/
│   ├── analytics/
│   │   └── GoogleAnalytics.tsx       # Integración GTM/GA4
│   └── consent/
│       ├── ConsentProvider.tsx        # Context provider
│       └── CookieConsentBanner.tsx    # Banner UI
├── hooks/
│   └── useAnalytics.ts               # Hooks para tracking
├── lib/
│   ├── consent.ts                    # Utilidades de consentimiento
│   └── types/
│       └── consent.ts                # Tipos TypeScript
messages/
├── es.json                           # Traducciones español
└── en.json                           # Traducciones inglés
```

## 🔧 Uso en Componentes

### Tracking de Eventos

```typescript
'use client';

import { useAnalytics } from '@/hooks/useAnalytics';

export function ContactButton() {
  const { trackEvent } = useAnalytics();

  const handleClick = () => {
    // Rastrear evento (solo si el usuario aceptó)
    trackEvent('contact_button_clicked', {
      section: 'hero',
      timestamp: new Date().toISOString(),
    });
    // Tu lógica aquí...
  };

  return <button onClick={handleClick}>Contactar</button>;
}
```

### Verificar Estado de Consentimiento

```typescript
'use client';

import { useConsentStatus } from '@/hooks/useAnalytics';

export function CustomComponent() {
  const { analyticsAllowed, marketingAllowed } = useConsentStatus();

  return (
    <div>
      {analyticsAllowed && <p>Analytics habilitado</p>}
      {marketingAllowed && <p>Marketing habilitado</p>}
    </div>
  );
}
```

### Usar Context Directamente

```typescript
'use client';

import { useConsent } from '@/components/consent/ConsentProvider';

export function PreferencesDisplay() {
  const { preferences, hasConsented, acceptAll, rejectAll } = useConsent();

  return (
    <div>
      <p>Consentimiento aceptado: {hasConsented ? 'Sí' : 'No'}</p>
      <button onClick={acceptAll}>Aceptar todo</button>
      <button onClick={rejectAll}>Rechazar todo</button>
    </div>
  );
}
```

## 🔐 Cómo Funciona Google Consent Mode v2

Google Consent Mode v2 es un sistema de Google que permite:

1. **Privacidad por defecto**: Sin consentimiento → todos los tipos de almacenamiento = "denied"
2. **Consentimiento progresivo**: El usuario puede actualizar sus preferencias
3. **Consentimiento temporal**: Google permite seguimiento limitado hasta que haya decisión

### Estados de Consentimiento

```typescript
interface ConsentState {
  analytics_storage: 'granted' | 'denied';      // Google Analytics
  ad_storage: 'granted' | 'denied';             // Google Ads
  ad_user_data: 'granted' | 'denied';           // Datos de usuario para ads
  ad_personalization: 'granted' | 'denied';     // Personalización de ads
  functionality_storage: 'granted' | 'denied';  // Preferencias del usuario
  personalization_storage: 'granted' | 'denied';// Personalización de contenido
  security_storage: 'granted';                  // Seguridad (siempre activo)
}
```

### Mapeo de Preferencias a Consent Mode

```typescript
// Preferencias del usuario
{
  analytics: true,     // → analytics_storage: 'granted'
  marketing: true,     // → ad_storage, ad_user_data: 'granted'
  preferences: true,   // → functionality_storage: 'granted'
  necessary: true      // → security_storage: 'granted' (siempre)
}
```

## 📊 Flujo de Consentimiento

```
┌─────────────────────┐
│   Usuario entra     │
│    al sitio         │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│ ¿Consentimiento     │
│ guardado en         │
│ localStorage?       │
└──────────┬──────────┘
     Sí/No
     │
     ├─ Sí ──→ Usar preferencias guardadas
     │         Actualizar Google Consent Mode v2
     │
     └─ No ──→ Mostrar banner
                Valores por defecto: DENIED
                │
                ▼
            ┌──────────────────┐
            │  Usuario decide  │
            └────────┬─────────┘
                     │
        ┌────────────┼────────────┐
        │            │            │
    Aceptar       Rechazar    Personalizar
    todo          todo        
        │            │            │
        ▼            ▼            ▼
      Guardar en localStorage
      Actualizar Google Consent Mode v2
      Recargar página
```

## 🛡️ Privacidad y RGPD

### Almacenamiento de Datos

El consentimiento se guarda en **localStorage** (no cookies):

```javascript
// Formato guardado
{
  "id": "vc-consent",
  "accepted": {
    "analytics": true,
    "marketing": false,
    "preferences": true,
    "necessary": true
  },
  "timestamp": 1234567890,
  "version": 1
}
```

### Tipos de Cookies

1. **Necesarias** - Siempre activas
   - Seguridad y autenticación
   - Funcionamiento del sitio

2. **Analíticas** - Solo con consentimiento
   - Google Analytics 4
   - Comportamiento del usuario

3. **Marketing** - Solo con consentimiento
   - Google Ads
   - Retargeting
   - Publicidad personalizada

4. **Preferencias** - Solo con consentimiento
   - Idioma
   - Preferencias de tema
   - Historial de navegación

### Derecho del Usuario

- ✅ Derecho a saber qué datos se recopilan
- ✅ Derecho a rechazar cookies
- ✅ Derecho a personalizar consentimiento
- ✅ Derecho a cambiar preferencias
- ✅ Derecho a eliminar datos

## 🚀 Deployment

### Variables en Producción

En tu plataforma de deployment (Vercel, etc.):

```
NEXT_PUBLIC_GTM_ID=GTM-XXXXXXXXXX
NEXT_PUBLIC_GA4_ID=G-XXXXXXXXXX
```

### Testing

```bash
# Desarrollo
npm run dev

# Build
npm run build

# Preview
npm run start
```

## 📱 Personalización

### Cambiar Textos del Banner

Los textos están en `messages/es.json` y `messages/en.json`:

```json
"consent": {
  "title": "Gestion de Cookies y Privacidad",
  "description": "Utilizamos cookies para mejorar...",
  // ...
}
```

### Cambiar Estilos

El banner usa Tailwind CSS. Editar en `src/components/consent/CookieConsentBanner.tsx`:

```typescript
// Cambiar colores
<button className="bg-blue-600 hover:bg-blue-700">
  Aceptar todo
</button>
```

### Cambiar Posición del Banner

Actualmente aparece en la parte inferior. Para cambiar:

```typescript
// En CookieConsentBanner.tsx
<div className="fixed bottom-0 left-0 right-0">
  {/* Cambiar "bottom-0" a "top-0" para ponerlo arriba */}
</div>
```

## 🐛 Debug

### Ver estado de consentimiento en consola

```javascript
// En la consola del navegador
localStorage.getItem('vc-consent')

// Debería mostrar:
// {"id":"vc-consent","accepted":{"analytics":true,...},"timestamp":...,"version":1}
```

### Verificar Google Consent Mode

```javascript
// En consola
window.dataLayer

// Debería mostrar eventos de consentimiento:
// [["consent", "default", {...}], ["consent", "update", {...}], ...]
```

### Limpiar consentimiento para test

```javascript
// En consola del navegador
localStorage.removeItem('vc-consent')
// Recargar página para ver banner de nuevo
```

## 📚 Recursos

- [Google Consent Mode v2](https://support.google.com/analytics/answer/11313109)
- [Google Tag Manager](https://tagmanager.google.com)
- [RGPD - Regulación](https://gdpr.eu)
- [Next.js Third Parties](https://nextjs.org/docs/app/building-your-application/optimizing/third-party-libraries)

## 🔄 Actualizar Consentimiento

Cuando cambies los tipos de cookies disponibles:

1. Actualizar tipos en `src/lib/types/consent.ts`
2. Actualizar conversión de preferencias en `src/lib/consent.ts`
3. Actualizar UI en `src/components/consent/CookieConsentBanner.tsx`
4. Actualizar traducciones en `messages/es.json` y `messages/en.json`
5. Incrementar versión en `src/lib/types/consent.ts` (CookieConsent.version)

## ✨ Flujo Recomendado

1. **En homepage**: Mostrar banner de consentimiento
2. **En páginas internas**: Respeta el consentimiento del usuario
3. **En footer**: Enlace a política de privacidad
4. **En tracking**: Siempre verificar `useConsentStatus()` antes de rastrear

---

**Última actualización**: Julio 2026
