# Blog de cursada

Blog académico para documentar el proceso de aprendizaje en Desarrollo de Software,
POO y Estructuras de Datos. Construido con Astro + TypeScript + Tailwind, sin temas
predefinidos.

## Stack

- [Astro](https://astro.build) — sitio estático, cero JS por defecto
- TypeScript estricto
- Tailwind CSS v4
- Contenido en Markdown con content collections tipadas

## Escribir un post nuevo

Crear un archivo `.md` en `src/content/posts/` con este frontmatter:

```yaml
---
title: "Título del post"
description: "Resumen corto para la card y el meta description"
materia: poo | estructuras | actual
fecha: 2026-08-11
status: "completado" | "en desarrollo" | "pausado"
repo: "https://github.com/..." # opcional
---
```

Si cursás una materia nueva, agregala en `src/content.config.ts` dentro de
`MATERIAS` y `MATERIA_INFO` (ahí también se define el color).

## Desarrollo local

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # genera ./dist
npm run preview   # sirve el build local
```

## Deploy

Cada push a `main` dispara el workflow de `.github/workflows/deploy.yml`, que
buildea y publica en GitHub Pages automáticamente.

### Configurar GitHub Pages (una sola vez)

1. En el repo de GitHub: **Settings → Pages → Source → GitHub Actions**.
2. Si vas a usar dominio propio: **Settings → Pages → Custom domain**, poner tu
   dominio ahí (esto genera el archivo `CNAME` solo). Configurar en tu proveedor
   de DNS un registro `CNAME` apuntando a `tu-usuario.github.io`.
3. Actualizar `site` en `astro.config.mjs` con la URL final.

## Estructura

```
src/
  content/posts/     → cada TP es un .md acá
  content.config.ts  → schema tipado + materias disponibles
  components/        → PostBlock.astro (la pieza tipo lego del timeline)
  layouts/           → Layout.astro (layout base)
  pages/
    index.astro           → home con el timeline
    posts/[id]/index.astro → página de cada post
