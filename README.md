# Superheroes INC. - Website Oficial

Sitio web oficial del juego de rol **Superheroes INC. Tercera Edición** (publicado por Suseya Ediciones), construido con [Astro](https://astro.build), React y TypeScript.

## 🦸 Características

- **Contenido dinámico**: Colecciones de Astro para blog, personajes, fichas RPG, lore, cronología, FAQs y aventuras interactivas
- **Herramientas interactivas de mesa**:
  - **Generador de Fichas (Wizard)** con cálculo automático de Puntos de Creación (PC) y exportación a JSON/PDF
  - **Visor de Fichas** para consultar fichas oficiales o importadas en JSON
  - **SHI Tactic Player Terminal** y **SHI Tactic Master Terminal** para gestión en partida
  - **Aventuras Interactivas** listas para dirigir con escenas, checklists y PJs pregenerados
- **Catálogos filtrables**: Poderes, hechizos, módulos tecnológicos, FAQs y cronología interactiva (Timeline)
- **Búsqueda global integrada**: Índice en tiempo real (`/search-index.json`) con atajo `Ctrl+K` / `/` y página dedicada `/buscar`
- **Diseño temático**: Estética de documentos clasificados con tipografía monoespaciada (`Courier Prime`) y diseño responsive
- **SEO, GEO y sindicación**: Meta tags, JSON-LD (`Schema.astro`), sitemap con `lastmod` real (frontmatter + historial Git), IndexNow post-despliegue, feed RSS (`/rss.xml`) y `/llms.txt`

## 🚀 Estructura del Proyecto

```
/
├── docs/                  # Documentación técnica y arquitectura del Wizard
│   ├── WIZARD_ARCHITECTURE.md
│   └── wizard/
├── public/                # Archivos estáticos (imágenes, PDFs, manifest, favicon)
├── scripts/               # Scripts de validación de contenido y utilidades
├── src/
│   ├── components/        # Componentes Astro y React (wizard, viewer, terminal, timeline, SEO...)
│   ├── content/           # Contenido en Markdown/JSON (Astro Content Collections)
│   │   ├── adventures/    # Aventuras interactivas para Guionistas
│   │   ├── blog/          # Noticias y artículos
│   │   ├── characters/    # Fichas narrativas de personajes
│   │   ├── faq/           # Preguntas frecuentes oficiales
│   │   ├── lore/          # Organizaciones, grupos, localizaciones, eventos, criaturas, entidades, crónicas y actual-plays
│   │   ├── rpg/           # Fichas mecánicas de personajes en JSON
│   │   └── timeline/      # Eventos de la cronología del universo SHI
│   ├── data/              # Catálogos de orígenes, poderes, hechizos y módulos tecnológicos
│   ├── layouts/           # Layouts de página (estándar y pantalla completa)
│   ├── pages/             # Rutas de la aplicación y endpoints (rss.xml, llms.txt, search-index.json)
│   ├── styles/            # Estilos globales y tokens CSS
│   ├── types/             # Tipos TypeScript
│   └── utils/             # Motores de cálculo, adaptadores y utilidades
├── tests/                 # Suite de tests unitarios y de integración (Vitest)
└── package.json
```

## 🛠️ Comandos

| Comando | Acción |
| :------ | :----- |
| `npm install` | Instala las dependencias |
| `npm run dev` | Inicia el servidor de desarrollo en `localhost:4321` |
| `npm run build` | Construye el sitio para producción en `./dist/` |
| `npm run preview` | Previsualiza la build antes de desplegar |
| `npm run check` | Ejecuta verificación de tipos y diagnósticos de Astro (`astro check`) |
| `npm run validate` | Valida integridad de referencias RPG, imágenes y fichas huérfanas |
| `npm test` | Ejecuta la suite de tests con Vitest |
| `npm run test:watch` | Ejecuta Vitest en modo observación |
| `npm run test:coverage` | Ejecuta tests generando reporte de cobertura |

## 📝 Añadir Contenido

### Blog
Crea un archivo `.md` en `src/content/blog/`:

```markdown
---
title: "Título del post"
pubDate: 2025-11-30
description: "Descripción breve"
author: "Autor"
image: "/ruta/imagen.jpg"
tags: ["tag1", "tag2"]
---

Contenido del post...
```

### Personajes
Crea un archivo `.md` en `src/content/characters/`:

```markdown
---
name: "Nombre Real"
alias: "Nombre de Héroe"
description: "Descripción breve"
powers: ["Poder 1", "Poder 2"]
source: "Manual Básico"
---

Biografía del personaje...
```

### Lore
Crea un archivo `.md` en la subcarpeta correspondiente de `src/content/lore/` (`organizaciones`, `localizaciones`, `grupos`, `eventos`, `criaturas`, `entidades`, `cronicas`, `actual-plays`):

```markdown
---
title: "Nombre"
description: "Descripción breve"
category: "organizaciones"
source: "Manual Básico"
---

Descripción detallada...
```

## 🎨 Personalización y Arquitectura

- **Colores y tokens**: Edita las variables CSS en `src/styles/global.css` y `src/styles/tokens.css`
- **Tipografía**: Configurada con `Courier Prime` para el tema de documentos clasificados
- **Arquitectura del Generador de Fichas (Wizard)**: Consulta [docs/WIZARD_ARCHITECTURE.md](./docs/WIZARD_ARCHITECTURE.md)
- **Registro de cambios**: Consulta [CHANGELOG.md](./CHANGELOG.md) (también accesible de forma discreta en `/cambios/` desde la versión del pie de página)
- **IndexNow en CI**: Para activar la notificación automática tras el despliegue en GitHub Pages, configura el secreto `INDEXNOW_KEY` (clave alfanumérica/hexadecimal de 8–128 caracteres) en **GitHub → Settings → Secrets and variables → Actions**

## 📦 Tecnologías

- [Astro](https://astro.build) - Framework web estático
- [React](https://react.dev) - Componentes interactivos (Wizard, Visor, Terminales, Buscador)
- [TypeScript](https://www.typescriptlang.org/) - Tipado estático
- [Vitest](https://vitest.dev/) - Tests unitarios y de integración
- [pdf-lib](https://pdf-lib.js.org/) - Exportación de fichas a PDF

## 📄 Licencia

Este proyecto contiene contenido del juego de rol Superheroes INC., todos los derechos reservados.

## 🤝 Contribuir

Si encuentras algún error o tienes sugerencias, puedes abrir un issue en GitHub o pasarte por el [Discord oficial](https://discord.gg/MWsxGGFyCv).

---

Desarrollado con ❤️ para la comunidad de Superheroes INC.
