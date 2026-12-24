# Registro de cambios

Todos los cambios relevantes de la web de **Superhéroes INC.** se documentan en este archivo.

## [2.12.3] — 2026-12-24 — Auditoría SEO, fechas editoriales, enlaces e IndexNow

### Corregido
- **Sitemap (`lastmod` real)**: eliminada la fecha fija de build (`new Date()`) en `@astrojs/sitemap`. Ahora cada URL usa su fecha real de modificación (frontmatter `updatedDate` o último commit Git en `src/`) y omite `<lastmod>` si no existe una fecha real conocida.
- **Unificación de fechas editoriales**: sincronización de `article:published_time`, `article:modified_time`, JSON-LD (`datePublished`, `dateModified`, `VideoObject.uploadDate`) y `<time datetime>` en blog, lore, personajes y aventuras, preservando siempre la fecha original de publicación (`pubDate` / `datePlayed`).
- **Descripciones SEO completas y únicas**: eliminado el recorte automático con puntos suspensivos (`…`) en `BaseHead.astro`, retiradas metaetiquetas obsoletas (`keywords`, `language`, `revisit-after`), eliminados `changefreq`/`priority` constantes del sitemap y diferenciadas las descripciones de los 4 personajes del Escuadrón Blitzkrieg.
- **RSS y `llms.txt`**: añadido `<lastBuildDate>` real al feed RSS, cambiada la expresión «Contenido indexado» por «Contenido publicado» y corregidas las concordancias singular/plural en `llms.txt`.
- **Enlaces internos normalizados y sin enlaces rotos**: todos los enlaces internos de directorio incluyen barra final `/` para evitar redirecciones `301` en GitHub Pages, se corrigieron 6 enlaces rotos en fichas/lore y se evitó generar enlaces `404` en `loreResolver.ts` para grupos sin entrada de lore creada todavía.

### Añadido
- **IndexNow en GitHub Actions**: integración post-despliegue en `.github/workflows/deploy.yml` (`scripts/indexnow-submit.mjs`) que notifica únicamente URLs añadidas, modificadas, renombradas o eliminadas (requiere el secreto `INDEXNOW_KEY` en el repositorio).
- **Historial Git completo en CI**: configurado `fetch-depth: 0` en el checkout de despliegue para disponer de fechas reales de modificación.
- **Pruebas de regresión SEO**: nueva suite `tests/seoRegression.test.ts` para validar normalización de URLs, fechas editoriales, sitemap, metadatos, títulos/descripciones únicos, JSON-LD parseable, atributos `alt` en imágenes, enlaces rotos, IndexNow y salida HTML generada.
- **Semántica, rendimiento y CI**: diferenciados los personajes ficticios en JSON-LD (`additionalType` Wikidata Q95074 + vínculo a `#game`), añadido fallback `<noscript>` en `/lore/timeline/`, hidratación diferida (`client:idle`) en listas SSR, parcheo seguro de `semver` y actualización de GitHub Actions Pages a `v5` (Node 24).
- **Página discreta de cambios (`/cambios/`)**: enlazada desde la versión en el pie de página y marcada como `noindex`.
