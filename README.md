# KasaAndes

Demo inmobiliaria editorial para **KasaAndes**, constructora e inmobiliaria con base en Lima. El sitio presenta proyectos residenciales y de inversión, modalidades de compra, información de la empresa y canales de contacto.

## Stack

- React 19 + TypeScript estricto
- Vite
- Tailwind CSS v4
- React Router
- React Helmet Async
- Lucide React
- Motion

## Scripts

```bash
npm install
npm run dev
npm run build
npm run typecheck
npm run lint
npm run preview
```

## Estructura

```
src/
  components/   Componentes comunes, de layout, proyectos y contacto
  data/         Data mock tipada de KasaAndes
  layouts/      Layout principal con Outlet y footer
  pages/        Vistas del sitio
  router/       Rutas centralizadas y AppRouter
  types/        Tipos de dominio
  utils/        Formateadores de precio y área
```

Las rutas se centralizan en `src/router/routes.ts` y la data mock vive en `src/data/inmobiliariaData.ts`.
