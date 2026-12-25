# 06 — Delegación Multi-Agente para Sitios Espectaculares

> **Objetivo:** No sobrecargar un solo contexto ni mezclar responsabilidades. Delega en agentes especializados para lograr calidad de estudio profesional y ahorrar tokens.

---

## 1. Cuándo y Cómo Delegar

- Si tu entorno soporta subagentes (`invoke_subagent`, equipos de agentes, etc.), **lanza agentes especializados** con instrucciones claras y concretas.
- Si estás trabajando como un único agente sin subagentes, **adopta cada rol por fases explícitas** (Arquitectura → Diseño → Motion → SEO → Ciberseguridad → QA Playwright), actualizando `BITACORA.md` y `CONTEXTO.md` entre fases.

---

## 2. Roles del Equipo de Agentes

### 🧩 Agente 1: Arquitecto POO y Estructura
- **Misión:** Diseñar la arquitectura de carpetas, clases base, modelos, servicios compartidos y variables `.env`.
- **Entregables:** `CONTEXTO.md`, `BITACORA.md`, `LIMPIEZA_Y_REGLAS.md`, `.env.example`, clases base (`ServicioBase`, `ValidadorFormulario`, etc.).
- **Restricción:** Cero lógica duplicada; todo comentado en español.

### 🎨 Agente 2: Diseñador UI/UX (*Taste* + *Impeccable*)
- **Misión:** Definir sistema de diseño (tokens CSS de color elegidos de la gama curada, tipografía, espaciado, radios, bordes) según la gama y estilo elegidos por el usuario — evitando verde o morado genéricos por defecto.
- **Entregables:** Hoja de tokens CSS (`tokens.css`), maquetación base 100% responsive (móvil + escritorio), **Navigation Drawer / Off-Canvas Slide-over** con botón hamburguesa, diseño de tablas adaptables, sistema de toasts y modales (cero `alert()` nativo) y **botón de ojo obligatorio en toda contraseña** (`CampoContrasena`).

### ⚡ Agente 3: Especialista Motion & Scroll (*Emil Kowalski* + *Scroll Craft*)
- **Misión:** Dotar al sitio de "músculos y esteroides" visuales sin perder rendimiento.
- **Entregables:** Curvas `cubic-bezier` personalizadas, microinteracciones táctiles (`150ms–300ms`), apertura suave del Navigation Drawer y modales, `IntersectionObserver` / reveals escalonados, capas de profundidad al hacer scroll y soporte `@media (prefers-reduced-motion: reduce)`.

### 🔍 Agente 4: Especialista SEO, `favicon.svg` y Redes Sociales
- **Misión:** Preparar el sitio para buscadores y redes sociales con la misma paleta cromática elegida.
- **Entregables:** `favicon.svg` (o adaptación del provisto), `apple-touch-icon.png`, imagen `og-image.png` (`1200x630`), `site.webmanifest`, metatags Open Graph y Twitter Cards, `robots.txt`, `sitemap.xml` y esquema JSON-LD.

### 🔐 Agente 5: Especialista en Ciberseguridad (AppSec Defensivo)
- **Misión:** Aplicar el checklist completo de [`10-ciberseguridad-y-auditoria.md`](./10-ciberseguridad-y-auditoria.md) inspirado en el ciclo defensivo de verificación y parcheo (referencia: `https://github.com/jesymca/Decepticon` en entornos propios autorizados).
- **Entregables:** Cabeceras HTTP (`CSP`, `HSTS`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`), validación cliente+servidor, cookies seguras, cero secretos expuestos, `npm audit` limpio.
- **Restricción absoluta:** **PROHIBIDO** importar, instalar o empaquetar código ofensivo/CLI de Decepticon en el código fuente o bundle web.

### 🛡️ Agente 6: Auditor QA y Validación Real (*Playwright* — CLAVE)
- **Misión:** Levantar el sitio en servidor local/staging, abrirlo con Playwright en escritorio y móvil, verificar consola, estructura HTML, contraste, tablas, Navigation Drawer, **clic real en el ojo de toda contraseña**, higiene pasiva de seguridad y enlaces, y **corregir cada fallo** hasta lograr 0 errores.

---

## 3. Regla de Coordinación entre Agentes

1. **Contexto compartido mínimo:** Pasa a cada agente únicamente `CONTEXTO.md` y el módulo de `instrucciones/` que le corresponde, evitando pegarle archivos enteros innecesarios.
2. **Actualización al terminar:** Cada agente debe reportar qué archivos creó o modificó para que el orquestador actualice `CONTEXTO.md` y `BITACORA.md`.
3. **Ciberseguridad + Playwright cierran:** Ningún sitio se da por terminado sin pasar por el Agente 5 (AppSec) y el Agente 6 (Playwright).
