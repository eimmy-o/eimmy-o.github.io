# Assets del Portafolio (`public/`)

Vite sirve automáticamente todo lo que esté dentro de `public/` desde la raíz `/`.

## Dónde colocar tus archivos finales

1. **Currículums (CV)** — van directamente en la carpeta `public/` para que los enlaces `/cv-es.pdf` y `/cv-en.pdf` funcionen desde el `Navbar`:
   - `public/cv-es.pdf` → accesible en `/cv-es.pdf` (cuando el idioma activo es **ES**)
   - `public/cv-en.pdf` → accesible en `/cv-en.pdf` (cuando el idioma activo es **EN**)

2. **Ilustraciones / Avatares** — van dentro de esta carpeta `public/assets/`:
   - `public/assets/mini-me-badge.png` → accesible en `/assets/mini-me-badge.png` (insignia/avatar compacto en Hero)
   - `public/assets/mini-me-about.png` → accesible en `/assets/mini-me-about.png` (retrato/ilustración para la sección Sobre Mí)

> Nota: Mientras no agregues los archivos reales, la app usa rutas centralizadas en `src/data/content.js` listas para cargarlos en cuanto los subas aquí.
