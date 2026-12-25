# 05 — SEO Completo, `favicon.svg` y Miniaturas para Redes Sociales

> **Objetivo:** Que el sitio web sea indexable, profesional al compartirse por WhatsApp/X/LinkedIn/Telegram y tenga identidad visual en cada pestaña del navegador.

---

## 1. `favicon.svg` (o Uso de los Suministrados)

- **Si el usuario suministró un favicon o logo:** úsalo y genera/enlaza las variantes necesarias (`favicon.svg`, `apple-touch-icon.png`).
- **Si NO suministró ninguno:** crea obligatoriamente un **`favicon.svg`** vectorial limpio, nítido y coherente con la paleta y tipografía del proyecto.
  - Incluye soporte para modo claro/oscuro dentro del propio SVG usando `@media (prefers-color-scheme: dark)` si aplica.
  - Enlázalo en el `<head>`:
    ```html
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
    <meta name="theme-color" content="#COLOR_PRINCIPAL" />
    ```

---

## 2. Miniaturas para Redes Sociales (Open Graph y Twitter Cards)

Cuando alguien envíe el link del sitio web por WhatsApp, Telegram, Discord, LinkedIn o X (Twitter), **debe verse una tarjeta rica con imagen real, título y descripción**, nunca un enlace pelado.

- **Imagen OG (`og-image.png` o `og-image.jpg`):**
  - Tamaño estándar: **`1200 × 630 px`** (relación `1.91:1`).
  - Debe mostrar el nombre del sitio/producto, una frase de valor clara y los **colores reales de la paleta elegida** en [`01-descubrimiento-y-marca.md`](./01-descubrimiento-y-marca.md) (puedes generarla directamente con `node scripts/generar-og.mjs --paleta <id-paleta> --titulo "..." --subtitulo "..."` en [`scripts/generar-og.mjs`](../scripts/generar-og.mjs)).
  - Usa **URLs absolutas** cuando estén en producción (`https://tudominio.com/og-image.png`) o configuradas vía variable de entorno (`PUBLIC_SITE_URL`, `NEXT_PUBLIC_SITE_URL` o `VITE_SITE_URL`).

- **Metatags sociales obligatorios en `<head>`:**
  ```html
  <!-- Open Graph (WhatsApp, Facebook, LinkedIn, Discord) -->
  <meta property="og:type" content="website" />
  <meta property="og:url" content="https://tudominio.com/" />
  <meta property="og:title" content="Título atractivo del sitio (máx. 60 caracteres)" />
  <meta property="og:description" content="Descripción clara y persuasiva (140-160 caracteres)." />
  <meta property="og:image" content="https://tudominio.com/og-image.png" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:locale" content="es_ES" />

  <!-- Twitter / X Cards -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Título atractivo del sitio" />
  <meta name="twitter:description" content="Descripción clara y persuasiva." />
  <meta name="twitter:image" content="https://tudominio.com/og-image.png" />
  ```

---

## 3. Configuración Completa de SEO Técnico

Todo proyecto web debe incluir:

1. **HTML Semántico y Jerarquía:**
   - `<html lang="es">` (o el idioma del sitio).
   - Exactamente **un solo `<h1>`** por página, seguido de `<h2>`, `<h3>` en orden lógico sin saltar niveles.
   - Uso correcto de `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`.
   - Atributo `alt` descriptivo en todas las imágenes de contenido (y `alt=""` en las puramente decorativas).
2. **Metadatos básicos y Canonical:**
   - `<title>` único por página.
   - `<meta name="description" content="..." />` única por página.
   - `<link rel="canonical" href="https://tudominio.com/ruta" />`.
   - `<meta name="robots" content="index, follow" />` (o `noindex` en páginas privadas/admin).
3. **Archivos de rastreo:**
   - `robots.txt` en la raíz pública indicando la ubicación del sitemap.
   - `sitemap.xml` (estático o dinámico) listando todas las rutas públicas.
4. **Datos estructurados (JSON-LD Schema.org):**
   - Incluye `<script type="application/ld+json">` acorde al tipo de sitio (`Organization`, `WebSite`, `SoftwareApplication`, `Product` o `Article`) para mejorar la presencia en Google.
