# AGENTS.md — Arquitectura y Diseño Frontend (Demo Inmobiliaria Editorial)

## Stack Técnico Obligatorio
- **Framework:** React 19 + TypeScript estricto (`strict: true`, prohibido usar `any`).
- **Estilos:** Tailwind CSS v4 (`@import "tailwindcss";` en `src/index.css`).
- **Routing:** `react-router-dom` con rutas centralizadas en `src/router/routes.ts`.
- **SEO / Head:** `react-helmet-async` (`<HelmetProvider>` en `main.tsx` y `<Helmet>` por página).
- **Iconos y Animación:** `lucide-react` y `motion/react` (animaciones sutiles `whileInView` con `viewport={{ once: true, amount: "some" }}`, sin scroll-jacking pesado).

## Patrón de Entrada y Enrutamiento
1. `src/main.tsx` debe envolver `<App />` exactamente con:
   `<React.StrictMode><HelmetProvider><BrowserRouter><App /></BrowserRouter></HelmetProvider></React.StrictMode>`
2. `src/router/routes.ts` exporta `export const ROUTES = { HOME: '/', PROYECTOS: '/proyectos', MODALIDADES: '/modalidades', NOSOTROS: '/nosotros', CONTACTO: '/contacto' } as const;`
3. `src/App.tsx` renderiza `<ScrollToTop />`, `<Navbar />` global y `<AppRouter />` usando `<Route element={<LayoutPrincipal />}>`.

## Dirección Visual (Inspiración Editorial Japonesa)
- **Paleta:**
  - Fondo principal: Crema cálido `#F7F5F0` (`bg-[#F7F5F0]`) y tarjetas blancas `#FFFFFF`.
  - Texto principal: Carbón `#1E1E1E` y secundario `#5C5B57`.
  - Acentos editoriales: Verde salvia `#7C9A6D`, Terracota/Naranja `#E86F3A`, Azul pizarra `#5B8FB9`, Mostaza `#D9A441`.
- **Tipografía y Jerarquía:**
  - Titulares Hero extra grandes (`text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight`) destacando palabras clave con los colores de acento.
  - Subtítulos con etiqueta inglesa superior en versalitas (`WORKS`, `REASON`, `CONCEPT`) + título descriptivo en español.
  - Botones tipo píldora (`rounded-full`) con ícono circular interno que se desplaza en hover.
- **Reglas de UI:**
  - Mega-menús del Navbar se abren con clic y se cierran al hacer clic fuera o cambiar de ruta.
  - Componentes modulares y cortos (<180 líneas por archivo); toda la data mock vive tipada en `src/data/`.
  - Diseño 100% responsive (mobile-first) y contenido realista en español (precios referenciales en USD / S/ en Lima).