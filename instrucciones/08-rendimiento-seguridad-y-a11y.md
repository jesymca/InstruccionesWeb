# 08 — Rendimiento, Seguridad, Accesibilidad (a11y) y Resiliencia

> **Objetivo:** Que los sitios web no solo se vean espectaculares, sino que carguen rápido, sean seguros en producción, accesibles para todas las personas y resilientes ante fallos de red.

---

## 1. Rendimiento y Core Web Vitals

### Métricas objetivo (validadas antes de entregar)
- **LCP (Largest Contentful Paint):** `< 2.5s`
- **CLS (Cumulative Layout Shift):** `< 0.05` (cero saltos visuales al cargar)
- **INP (Interaction to Next Paint):** `< 200ms`

### Reglas técnicas obligatorias
1. **Imágenes optimizadas:**
   - Usa formatos modernos **`AVIF` o `WebP`**.
   - Define siempre `width` y `height` (o `aspect-ratio`) para reservar el espacio antes de que cargue la imagen.
   - Aplica `loading="lazy"` y `decoding="async"` en todas las imágenes por debajo del pliegue.
   - En la imagen principal del **Hero** (above the fold), usa `loading="eager"` y `fetchpriority="high"`.
2. **Fuentes sin parpadeo (FOUT/FOIT):**
   - Usa `font-display: swap`.
   - Carga únicamente los pesos que realmente usas (ej. `400`, `500`, `600`, `700`) y prefiere fuentes locales/self-hosted.
3. **Carga diferida (*Code Splitting*):**
   - Gráficas, mapas, editores ricos o modales pesados deben importarse de forma dinámica (`lazy`) para no bloquear la carga inicial.

---

## 2. Seguridad y Privacidad (Resumen — Ver Módulo 10 Completo)

> Para la auditoría de ciberseguridad completa (checklist OWASP Top 10 y metodología defensiva referenciada en Decepticon para staging autorizado), consulta obligatoriamente [`10-ciberseguridad-y-auditoria.md`](./10-ciberseguridad-y-auditoria.md).

1. **Cabeceras de seguridad HTTP:** Configura en tu servidor/hosting (`next.config`, `vercel.json`, `nginx` o middleware):
   - `X-Content-Type-Options: nosniff`
   - `Referrer-Policy: strict-origin-when-cross-origin`
   - `X-Frame-Options: DENY` (o `Content-Security-Policy: frame-ancestors 'none'`)
   - `Content-Security-Policy (CSP)` acorde a tus dominios permitidos.
2. **Validación doble (Cliente + Servidor):**
   - Todo formulario valida en el cliente (feedback inmediato) **y** en el servidor mediante esquemas estrictos (ej. Zod, Valibot, Pydantic).
   - Aplica *rate limiting* y protección anti-spam (*honeypot* o Turnstile) en endpoints públicos (login, registro, contacto).
3. **Cero exposición de secretos ni herramientas ofensivas:**
   - Revisa que ninguna clave privada (`SECRET`, `KEY`, `DATABASE_URL`) ni herramientas ofensivas/CLI externas aparezcan en el bundle del navegador.

---

## 3. Accesibilidad (a11y) y Resiliencia UX

1. **Navegación por teclado y lectores de pantalla:**
   - Incluye un enlace **"Saltar al contenido principal"** (`skip-to-content`) visible al enfocar con `Tab`.
   - Usa **focus-trap** dentro de modales y drawers móviles, devolviendo el foco al botón que los abrió al cerrarse.
   - Usa regiones `aria-live="polite"` para toasts y mensajes de estado.
2. **Estados de envío y errores de red:**
   - Bloquea el doble envío en formularios (`isSubmitting` + `disabled` + texto *"Enviando..."*).
   - Si falla una petición de red, muestra un mensaje claro con un botón **"Reintentar"** en la propia interfaz.
3. **Páginas de error personalizadas (`404` y `500`):**
   - Diseña siempre páginas `404` y `500` con la misma estética (*Taste*) del sitio, ofreciendo navegación clara de regreso.
4. **Modo oscuro / claro sin parpadeo (si aplica):**
   - Si el sitio soporta ambos temas, lee la preferencia de `localStorage` o `prefers-color-scheme` en un pequeño script síncrono en `<head>` antes de pintar el `<body>`.
5. **Copywriting y ortografía en español:**
   - Cuida tildes, signos de apertura (`¿`, `¡`), formato local de fechas y monedas, y microcopy humano orientado a la acción (*"Guardar cambios"* en lugar de *"Enviar"*).

---

## 4. Manifest Web y Privacidad Ligera

- Incluye un archivo [`site.webmanifest`](../plantillas/site.webmanifest) enlazado en `<head>` (`<link rel="manifest" href="/site.webmanifest" />`) para que el sitio sea instalable/guardable en móviles con su nombre y color de marca.
- **Analítica sin cookies:** Prefiere analítica respetuosa con la privacidad (Plausible, Umami, etc.) para evitar banners intrusivos; muestra banner de cookies únicamente si cargas scripts de terceros que rastrean al usuario.
