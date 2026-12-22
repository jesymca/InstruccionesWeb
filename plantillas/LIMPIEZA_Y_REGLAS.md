# LIMPIEZA_Y_REGLAS.md — Higiene de Código y Control de Duplicidad

> **Objetivo:** Evitar crear código nuevo innecesario, mantener el proyecto limpio y asegurar la calidad antes de cada entrega.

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
- [ ] `favicon.svg` presente y enlazado.
- [ ] Miniatura `og-image.png` (`1200x630`) y etiquetas Open Graph / Twitter configuradas.
- [ ] Todos los campos de contraseña tienen icono de ver/ocultar contraseña.
- [ ] Tablas y menús probados en móvil (`390px`) sin desbordamiento horizontal.
- [ ] Curvas de animación (*Emil Kowalski*) y capas en scroll (*Scroll Craft*) respetan `prefers-reduced-motion`.
- [ ] Rendimiento verificado (`LCP < 2.5s`, `CLS < 0.05`), imágenes en `AVIF`/`WebP` y `site.webmanifest` enlazado.
- [ ] Páginas `404` y `500` diseñadas con la estética del sitio y cabeceras de seguridad configuradas.
- [ ] Validado en navegador real con **Playwright** (0 errores de consola y 0 errores estructurales).
- [ ] Cambios guardados con `git commit` (en español) y `git push` en la rama correspondiente (`avance`, `main` o `produccion`).
