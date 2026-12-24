# Registro de cambios

Todos los cambios relevantes de la web de **Superhéroes INC.** se documentan en este archivo.

## [2026-12-24] — Auditoría SEO, fechas editoriales, enlaces e IndexNow

### Corregido
- **Sitemap (`lastmod` real)**: eliminada la fecha fija de build (`new Date()`) en `@astrojs/sitemap`. Ahora cada URL usa su fecha real de modificación (frontmatter `updatedDate` o último commit Git en `src/`) y omite `<lastmod>` si no existe una fecha real conocida.
- **Unificación de fechas editoriales**: sincronización de `article:published_time`, `article:modified_time`, JSON-LD (`datePublished`, `dateModified`, `VideoObject.uploadDate`) y `<time datetime>` en blog, lore, personajes y aventuras, preservando siempre la fecha original de publicación (`pubDate` / `datePlayed`).
- **Descripciones SEO completas**: eliminado el recorte automático con puntos suspensivos (`…`) en `BaseHead.astro`, manteniendo alineados `<meta name="description">`, Open Graph, Twitter Cards y JSON-LD.
- **Enlaces internos normalizados**: todos los enlaces internos de directorio (navegación, pie, breadcrumbs, JSON-LD, buscador, RSS, Markdown y páginas) incluyen barra final `/` para evitar redirecciones `301` innecesarias en GitHub Pages.

### Añadido
- **IndexNow en GitHub Actions**: integración post-despliegue en `.github/workflows/deploy.yml` (`scripts/indexnow-submit.mjs`) que notifica únicamente URLs añadidas, modificadas, renombradas o eliminadas (requiere el secreto `INDEXNOW_KEY` en el repositorio).
- **Historial Git completo en CI**: configurado `fetch-depth: 0` en el checkout de despliegue para disponer de fechas reales de modificación.
- **Pruebas de regresión SEO**: nueva suite `tests/seoRegression.test.ts` para validar normalización de URLs, fechas editoriales, sitemap, metadatos, IndexNow y salida HTML generada.
- **Página discreta de cambios (`/cambios/`)**: enlazada desde la versión en el pie de página y marcada como `noindex`.
