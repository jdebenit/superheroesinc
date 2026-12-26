# Registro de cambios

Todos los cambios relevantes de la web de **Superhéroes INC.** se documentan en este archivo.

## [2.12.4] — 2026-12-26 — PWA offline, privacidad, tipografía local y nuevo contenido

### Añadido
- **Soporte PWA y modo offline en mesa**: nuevo Service Worker (`public/sw.js`) con precarga de las herramientas clave (Generador, Visor, Terminales Tácticas, Guía Rápida de Reglas y catálogo RPG), página de respaldo offline e iconos `192×192` y `512×512` (normales y `maskable`) en `manifest.webmanifest`.
- **Tipografía autoalojada**: sustitución de Google Fonts por `@fontsource/courier-prime` servido desde el propio dominio, eliminando peticiones externas en todas las páginas.
- **Política de privacidad y créditos ampliados**: detallados alojamiento (GitHub Pages), vídeos de YouTube bajo demanda, caché offline local, cláusula RGPD para el buzón «Euroman Responde», fecha fija de revisión y reconocimiento explícito a los ilustradores en `/politica-privacidad/` y `/contacto/`.
- **Eventos de conversión sin cookies (GoatCounter)**: registro anónimo de clics salientes a Suseya Ediciones (Manual Básico, *Héroe Agenda*, fichas PDF) y exportaciones de fichas/sesiones en PDF y JSON.
- **Nuevo contenido y comunidad**: publicada la aventura interactiva *Bad Boys*, nuevo SHI Replay, ficha completa de *Master Machine*, PJs genéricos, buzón «Euroman Responde» y nuevos artículos/ilustraciones.

### Corregido
- **Aventuras, Actual Plays y limpieza SEO**: mejoradas las alertas de spoilers en aventuras interactivas, corregidos arcos/metadatos en Actual Plays, retiradas props `keywords` residuales en páginas/layouts y ajustes visuales y de CSS.

## [2.12.3] — 2026-12-24 — Auditoría SEO, fechas editoriales, enlaces e IndexNow

- **SEO, sitemap y fechas reales**: `lastmod` real en el sitemap (frontmatter + Git), sincronización de fechas editoriales en Open Graph/JSON-LD, descripciones únicas sin recortes, `<lastBuildDate>` real en RSS y mejoras en `llms.txt`.
- **Enlaces y semántica**: normalización de barras finales `/`, corrección de enlaces rotos, personajes ficticios en JSON-LD (`Wikidata Q95074`), fallback `<noscript>` en el timeline e hidratación diferida (`client:idle`).
- **Automatización y calidad**: integración de **IndexNow** en GitHub Actions (Node 24 / Pages v5), nueva suite de regresión SEO (`tests/seoRegression.test.ts`) y página discreta de cambios (`/cambios/`).
