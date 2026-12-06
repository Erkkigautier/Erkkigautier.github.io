# Erkkigautier.github.io

Web personal (landing page): perfil, experiencia, estudios, certificaciones, eventos y portafolio de proyectos.

Publicada con GitHub Pages en https://erkkigautier.github.io

## Stack

- **React 19 + TypeScript** con **Vite**
- **ESLint** (TypeScript, React Hooks, accesibilidad con `jsx-a11y`) y **Prettier**
- **Vitest + Testing Library** para tests
- Fuentes auto-hospedadas con `@fontsource` (Inter Tight, JetBrains Mono)
- **GitHub Actions**: lint, formato, tests, build y deploy a GitHub Pages en cada push a `main`

## Uso

Requiere Node 24 (ver `.nvmrc`).

```bash
npm install
npm run dev        # servidor local con recarga en caliente
npm run check      # lint + formato + tipos + tests
npm run build      # build de producción en dist/
npm run preview    # sirve dist/ localmente
```

## Estructura

```
index.html              HTML base, SEO y datos estructurados (JSON-LD)
public/                 favicon, robots.txt, sitemap.xml
src/data/profile.ts     TODO el contenido del sitio (editar aquí)
src/components/         una sección por componente
src/hooks/              useActiveSection (resalta la sección visible en el menú)
src/styles.css          estilos (dirección visual: ver FICHA-TECNICA.md)
.github/workflows/      CI y deploy
```

Para cambiar textos, trabajos, certificaciones, eventos o proyectos, edita solo `src/data/profile.ts`.

## Deploy

Una sola vez: en GitHub, **Settings → Pages → Build and deployment → Source: GitHub Actions**.
Después, cada push a `main` publica el sitio.
