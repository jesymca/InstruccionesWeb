# LIMPIEZA_Y_REGLAS.md — Higiene de Código, Ciberseguridad y Control de Duplicidad

> **Objetivo:** Evitar crear código nuevo innecesario, mantener el proyecto limpio, endurecido y validado antes de cada entrega.

---

## 1. Reglas de Reutilización (POO)
- [ ] Antes de crear un archivo o clase nueva, revisé `CONTEXTO.md`.
- [ ] Toda lógica repetida en 2 o más lugares fue extraída a una clase base, servicio o componente común.
- [ ] Todos los comentarios y JSDoc/Docstrings están redactados en **español**.

## 2. Checklist de Limpieza de Código
- [ ] Sin importaciones sin usar (`unused imports`).
- [ ] Sin variables, funciones o archivos huérfanos / muertos.
- [ ] Sin `console.log()` de depuración olvidados en producción.
- [ ] Sin `alert()`, `confirm()` o `prompt()` nativos de JavaScript.
- [ ] Variables de entorno sincronizadas entre `.env` y `.env.example` (sin secretos expuestos en el cliente).

## 3. Checklist Visual, SEO y Responsive
- [ ] Paleta elegida explícitamente (no verde ni morado genérico por inercia) aplicada en `tokens.css`, `site.webmanifest`, `favicon.svg` y `og-image.png`.
- [ ] `favicon.svg` y `apple-touch-icon.png` presentes y enlazados.
- [ ] Miniatura `og-image.png` (`1200x630`) y etiquetas Open Graph / Twitter configuradas.
- [ ] Todos los campos `<input type="password">` tienen botón de ojo para ver/ocultar contraseña (`CampoContrasena`).
- [ ] Menú móvil implementado con patrón **Navigation Drawer / Off-Canvas Slide-over** (`ControladorNavigationDrawer`) + **Hamburger Menu** + backdrop + focus-trap.
- [ ] Tablas y menús probados en móvil (`390px`) sin desbordamiento horizontal.
- [ ] Curvas de animación (*Emil Kowalski*) y capas en scroll (*Scroll Craft*) respetan `prefers-reduced-motion`.
- [ ] Rendimiento verificado (`LCP < 2.5s`, `CLS < 0.05`), imágenes en `AVIF`/`WebP` y `site.webmanifest` enlazado.
- [ ] Páginas `404` y `500` diseñadas con la estética del sitio.

## 4. Checklist de Ciberseguridad Defensiva (AppSec) y QA
- [ ] **Cero código ofensivo/CLI de Decepticon** empaquetado en `package.json`, `src/` o bundle web (solo checklist defensivo en staging propio autorizado).
- [ ] Cabeceras HTTP de seguridad configuradas (`CSP`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `HSTS`).
- [ ] Sin XSS (`innerHTML`/`dangerouslySetInnerHTML` sin sanitizar, enlaces `javascript:`), con `rel="noopener noreferrer"` en `target="_blank"`.
- [ ] Validación doble (cliente + servidor) y `npm audit` limpio de vulnerabilidades críticas/altas.
- [ ] Validado en navegador real con **Playwright** (`node scripts/auditar-sitio.mjs`) sin errores de consola ni estructurales.
- [ ] Cambios guardados con `git commit` (en español) y `git push` en la rama correspondiente (`avance`, `main` o `produccion`).
