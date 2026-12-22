# 06 — Delegación Multi-Agente para Sitios Espectaculares

> **Objetivo:** No sobrecargar un solo contexto ni mezclar responsabilidades. Delega en agentes especializados para lograr calidad de estudio profesional y ahorrar tokens.

---

## 1. Cuándo y Cómo Delegar

- Si tu entorno soporta subagentes (`invoke_subagent`, equipos de agentes, etc.), **lanza agentes especializados** con instrucciones claras y concretas.
- Si estás trabajando como un único agente sin subagentes, **adopta cada rol por fases explícitas** (Arquitectura → Diseño → Implementación → SEO → QA Playwright), actualizando `BITACORA.md` y `CONTEXTO.md` entre fases.

---

## 2. Roles del Equipo de Agentes

### 🧩 Agente 1: Arquitecto POO y Estructura
- **Misión:** Diseñar la arquitectura de carpetas, clases base, modelos, servicios compartidos y variables `.env`.
- **Entregables:** `CONTEXTO.md`, `BITACORA.md`, `LIMPIEZA_Y_REGLAS.md`, `.env.example`, clases base (`ServicioBase`, `ValidadorFormulario`, etc.).
- **Restricción:** Cero lógica duplicada; todo comentado en español.

### 🎨 Agente 2: Diseñador UI/UX (*Taste* + *Impeccable*)
- **Misión:** Definir sistema de diseño (tokens CSS de color, tipografía, espaciado, radios, bordes) según la gama y estilo elegidos por el usuario.
- **Entregables:** Hoja de tokens CSS, maquetación base 100% responsive (móvil + escritorio), diseño de tablas adaptables, sistema de toasts y modales (cero `alert()` nativo) y toggle de ver/ocultar contraseñas.

### ⚡ Agente 3: Especialista Motion & Scroll (*Emil Kowalski* + *Scroll Craft*)
- **Misión:** Dotar al sitio de "músculos y esteroides" visuales sin perder rendimiento.
- **Entregables:** Curvas `cubic-bezier` personalizadas, microinteracciones táctiles (`150ms–300ms`), `IntersectionObserver` / reveals escalonados, capas de profundidad al hacer scroll y soporte `@media (prefers-reduced-motion: reduce)`.

### 🔍 Agente 4: Especialista SEO, `favicon.svg` y Redes Sociales
- **Misión:** Preparar el sitio para buscadores y redes sociales.
- **Entregables:** `favicon.svg` (o adaptación del provisto), imagen `og-image.png` (`1200x630`), metatags Open Graph y Twitter Cards, `robots.txt`, `sitemap.xml` y esquema JSON-LD.

### 🛡️ Agente 5: Auditor QA y Validación Real (*Playwright* — CLAVE)
- **Misión:** Levantar el sitio en servidor local, abrirlo con Playwright en escritorio y móvil, verificar consola, estructura HTML, contraste, tablas, formularios y enlaces, y **reportar o corregir cada fallo** hasta lograr 0 errores.

---

## 3. Regla de Coordinación entre Agentes

1. **Contexto compartido mínimo:** Pasa a cada agente únicamente `CONTEXTO.md` y el módulo de `instrucciones/` que le corresponde, evitando pegarle archivos enteros innecesarios.
2. **Actualización al terminar:** Cada agente debe reportar qué archivos creó o modificó para que el orquestador actualice `CONTEXTO.md` y `BITACORA.md`.
3. **El Agente QA (Playwright) siempre cierra:** Ningún sitio se da por terminado sin pasar por el Agente 5.
