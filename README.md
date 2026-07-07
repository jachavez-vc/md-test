# Virtual Cave - Web Application

Sitio web corporativo para Virtual Cave, construido con [Next.js](https://nextjs.org), TypeScript y Tailwind CSS.

## 🚀 Características

- **Next.js 14+** - Framework React moderno con App Router
- **Multiidioma** - Soporte para ES/EN con i18n integrado
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utilidades de diseño responsivo
- **CMS Headless** - Integración con Sanity (cms-headless.md)
- **Markdown Viewer** - Soporte para visualizar contenido en Markdown
- **Monorepo** - Estructura con pnpm workspaces

## 📁 Estructura del Proyecto

```
src/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── [locale]/
│       ├── page.tsx (Landing)
│       ├── blog/ - Blog y artículos
│       ├── all-cases/ - Casos de éxito
│       ├── ideas/ - Sección de ideas
│       ├── insights/ - Insights
│       ├── careers/ - Carreras
│       ├── contact-us/ - Contacto
│       └── ... más rutas
├── components/
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── LocaleSwitcher.tsx
│   ├── FaviconSwitcher.tsx
│   └── markdown-viewer/
├── i18n/
│   ├── request.ts
│   └── routing.ts
└── lib/
    └── metadata.ts

public/
├── blog/
├── img/
└── icon/

messages/
├── en.json - Traducciones inglés
└── es.json - Traducciones español
```

## 🛠️ Instalación y Desarrollo

### Requisitos
- Node.js 18+
- pnpm

### Setup

```bash
# Instalar dependencias
pnpm install

# Ejecutar servidor de desarrollo
pnpm dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

### Scripts disponibles

```bash
pnpm dev      # Servidor de desarrollo
pnpm build    # Build para producción
pnpm start    # Iniciar servidor de producción
pnpm lint     # Ejecutar ESLint
```

## 🌐 Internacionalización

El proyecto usa Next.js i18n con soporte para:
- **Español** (es) - idioma por defecto
- **Inglés** (en)

Las rutas se estructuran con el locale: `/{locale}/page`

Las traducciones se encuentran en `messages/{locale}.json`

## 📚 Documentación

- [Estrategia Web](./anotaciones/1.%20Estrategia%20web%20Virtual%20Cave.md)
- [Mapa Web](./anotaciones/2.%20Explicación%20mapa%20web%20VC.md)
- [Arquitectura](./anotaciones/3.%20BluePrint%20arquitectura%20y%20sitemap.md)
- [Libro de Estilo](./anotaciones/4.%20Libro%20de%20estilo%20y%20narrativa%20(copy).md)
- [CMS Headless](./anotaciones/cms-headless.md)

## 🎨 Personalización

- **Tailwind**: Configuración en `tailwind.config.ts`
- **ESLint**: Configuración en `eslint.config.mjs`
- **PostCSS**: Configuración en `postcss.config.mjs`

## 📦 Deployment

Para más información sobre deploy en Vercel, consulta la [documentación oficial](https://nextjs.org/docs/app/building-your-application/deploying).
