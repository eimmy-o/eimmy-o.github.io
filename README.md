# eimmy-o.github.io

Portafolio personal de **Eimmy Ochoa** con estética **Cozy Fantasy Editorial**: diseño limpio y escaneable para reclutadores de Producto, UX/UI e Ingeniería Full-Stack, con paleta cálida de pergamino, acentos botánicos/dorados, soporte bilingüe (**ES / EN**) y micro-interacciones fluidas.

---

## Stack Tecnológico

- **Vite 6** + **React 19**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Framer Motion** (animaciones 3D, `layoutId`, físicas de resorte y soporte `prefers-reduced-motion`)
- **Lucide React** (iconografía limpia)
- **GitHub Actions → GitHub Pages** (despliegue automático en cada push a `main` mediante `.github/workflows/deploy.yml`)

Consulta [`DESIGN_SPEC.md`](./DESIGN_SPEC.md) para ver la paleta de colores, tipografías y reglas del sistema de diseño.

---

## Cómo correrlo en local

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar servidor de desarrollo
npm run dev

# 3. Generar build de producción
npm run build

# 4. Previsualizar build de producción localmente
npm run preview
```

---

## Assets personales (`public/`)

Coloca tus archivos finales en estas rutas (Vite los sirve directamente desde `/`):

- `public/cv-es.pdf` → descarga de CV en español
- `public/cv-en.pdf` → descarga de CV en inglés
- `public/assets/mini-me-badge.png` → ilustración para el frente del gafete 3D (`LanyardBadge`)
- `public/assets/mini-me-about.png` → retrato/ilustración para la sección Sobre Mí

---

## Cómo agregar un nuevo proyecto

Todos los casos de estudio viven en [`src/data/projects.js`](./src/data/projects.js). Para añadir uno nuevo, agrega un objeto al arreglo `PROJECTS`:

```js
{
  id: 'nombre-proyecto',
  number: '04',
  categories: ['pm', 'ux'], // Opciones válidas: 'pm', 'ux', 'dev'
  accentColor: 'bosque',    // Opciones: 'bosque', 'ciruela', 'salvia'
  tools: ['Figma', 'React', 'Supabase'],
  es: {
    title: 'Nombre del Proyecto',
    date: 'Mes Año – Mes Año',
    role: 'Tu rol principal',
    summary: 'Resumen breve de 1-2 líneas para la tarjeta.',
    problem: 'Contexto del problema que resolviste.',
    process: 'Cómo lo abordaste (investigación, diseño, código o gestión).',
    result: 'Impacto concreto o entregable logrado.',
  },
  en: {
    title: 'Project Name',
    date: 'Month Year – Month Year',
    role: 'Your main role',
    summary: 'Short 1-2 line summary for the card.',
    problem: 'Problem context you solved.',
    process: 'How you approached it (research, design, code, or PM).',
    result: 'Concrete outcome or deliverable achieved.',
  },
}
```

El proyecto aparecerá automáticamente en la cuadrícula de `#work`, funcionará con los filtros animados y abrirá su modal de caso de estudio en ambos idiomas.
