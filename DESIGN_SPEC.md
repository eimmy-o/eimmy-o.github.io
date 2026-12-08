# Design Spec — eimmy-o.github.io

Guía de referencia del sistema de diseño **Cozy Fantasy Editorial** para el portafolio personal. Su objetivo es equilibrar **claridad escaneable para reclutadores de Producto/UX** con una atmósfera editorial cálida, orgánica y cuidada.

---

## 1. Paleta de Colores

Definida en `src/index.css` mediante `@theme` de Tailwind CSS v4 (disponible como utilidades `bg-*`, `text-*`, `border-*` y como variables CSS `--color-*`):

| Token | Hex | Variable CSS | Uso principal |
| :--- | :--- | :--- | :--- |
| `pergamino` | `#F3EBDD` | `--color-pergamino` | Fondo principal del lienzo |
| `pergamino-light` | `#FAF6EE` | `--color-pergamino-light` | Tarjetas, contenedores y superficies elevadas |
| `salvia` | `#A9BC94` | `--color-salvia` | Acento botánico suave, badges, estados sutiles |
| `bosque` | `#2F4A2C` | `--color-bosque` | Texto principal, encabezados, acento primario y CTAs |
| `tinta` | `#243023` | `--color-tinta` | Párrafos largos y lectura de alto contraste |
| `ciruela` | `#6E2A4C` | `--color-ciruela` | Acento editorial profundo, énfasis en itálicas o etiquetas clave |
| `lavanda` | `#B9A3D6` | `--color-lavanda` | Detalle fantasía sutil, chips secundarios |
| `dorado` | `#B8914A` | `--color-dorado` | Resaltados cálidos, metadatos destacados, bordes de foco (`:focus-visible`) |

### Textura de Papel
- Aplicada globalmente en `body::before` mediante un filtro SVG `feTurbulence` inline con `opacity: 0.035` y `pointer-events: none`.
- Aporta calidez táctil de papel pergamino sin cargar imágenes externas ni comprometer el contraste o el rendimiento.

---

## 2. Tipografía

Cargada desde Google Fonts en `index.html` y mapeada en Tailwind (`font-display`, `font-sans`, `font-mono`):

- **Display / Títulos (`font-display`)**: `Fraunces` — pesos `400`, `600`, `700` e `italic`.
  - Uso: Hero, títulos de sección, nombres de casos de estudio, citas editoriales.
  - Combina bien el peso `600`/`700` en `bosque` con palabras clave en `italic font-normal text-ciruela`.
- **Cuerpo / UI (`font-sans`)**: `Poppins` — pesos `300`, `400`, `500`, `600`.
  - Uso: Navegación, botones, descripciones, párrafos largos (en color `tinta`, `leading-relaxed`).
- **Detalles técnicos / Fechas (`font-mono`)**: `JetBrains Mono` — pesos `400`, `500`.
  - Uso: Fechas, roles, métricas rápidas, tags de herramientas, numeración de proyectos (`01`, `02`, etc.).

---

## 3. Reglas de Diseño e Ingeniería

### Mobile-First y Layout
- Diseñar siempre primero para móvil (`< 640px`), escalando progresivamente con `sm:`, `md:`, `lg:`.
- Priorizar escaneabilidad para reclutadores: jerarquía clara, espacios en blanco generosos, tarjetas limpias (`bg-pergamino-light`, bordes sutiles `border-bosque/12`) y lectura cómoda (`max-w-prose` para bloques de texto).
- Evitar saturación visual: el toque *Cozy Fantasy* vive en la paleta, las cursivas de Fraunces, la textura sutil y los detalles botánicos/dorados — nunca a costa de la legibilidad.

### Animaciones (Framer Motion)
- Micro-interacciones fluidas, orgánicas y sutiles: desplazamientos cortos (`y: 10–16px`), duraciones contenidas (`0.35s–0.5s`) y curvas suaves (`ease: [0.22, 1, 0.36, 1]`).
- Usar `staggerChildren` moderado (`0.05–0.08s`) para entradas de listas o grids.
- Para reveals en scroll, usar `viewport={{ once: true, amount: 0.2 }}` para evitar repeticiones molestas.
- Respetar siempre `prefers-reduced-motion` (configurado en CSS y recomendable usar `useReducedMotion` o `<MotionConfig reducedMotion="user">` en animaciones complejas).

### Accesibilidad (a11y)
- Contraste mínimo WCAG AA entre textos (`bosque`/`tinta`) y superficies (`pergamino`/`pergamino-light`).
- HTML semántico (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`) y encabezados en orden jerárquico (`h1` → `h2` → `h3`).
- Navegación completa por teclado con foco visible claro (`outline: 2px solid var(--color-dorado)`).
- Iconos decorativos de `lucide-react` siempre con `aria-hidden="true"`; botones solo-icono con `aria-label`.

---

## 4. Stack y Despliegue

- **Framework**: Vite + React
- **Estilos**: Tailwind CSS v4 (`@tailwindcss/vite`)
- **Animaciones**: Framer Motion
- **Iconografía**: Lucide React
- **Despliegue**: GitHub Actions (`.github/workflows/deploy.yml`) → GitHub Pages automático en cada push a `main`, con `base: '/'` en `vite.config.js`.
