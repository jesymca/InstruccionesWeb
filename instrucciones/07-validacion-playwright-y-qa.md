# 07 — Extra #5 (CLAVE): Validación Real con *Playwright* y QA Estructural

> **Objetivo:** *"Abre, revisa y arregla."* Un sitio web nunca está terminado en el código; está terminado cuando se abre en un navegador real (escritorio y móvil) y se verifica que todo funciona sin errores.

---

## 1. Validación Estructural Previa (Build y Linting)

Antes de abrir el navegador:
1. Ejecuta el build de producción o verificador de tipos (`npm run build`, `tsc --noEmit`, `eslint`, etc.) y corrige **todos** los errores y warnings críticos.
2. Verifica que no existan enlaces internos rotos (`href="#"` muertos o rutas 404), imágenes sin `src` válido o etiquetas HTML mal cerradas.
3. Confirma que `favicon.svg`, `og-image.png`, `robots.txt` y `sitemap.xml` existen en la ruta pública correcta.

---

## 2. Auditoría en Navegador Real con Playwright

Levanta el servidor local del proyecto y ejecuta una inspección automatizada con **Playwright** (puedes usar directamente el script reutilizable [`scripts/auditar-sitio.mjs`](../scripts/auditar-sitio.mjs)) cubriendo **dos viewports obligatorios**:
- **Escritorio:** `1440 × 900`
- **Teléfono móvil:** `390 × 844` (y opcionalmente `360 × 800`)

### Qué debe revisar Playwright automáticamente:
1. **Cero errores en consola y red:**
   - `console.error`: debe ser `0`.
   - `pageerror` (excepciones JS no capturadas): debe ser `0`.
   - Peticiones HTTP fallidas (`404`, `500` en CSS, JS, fuentes o imágenes): deben ser `0`.
2. **Cero desbordamiento horizontal en móvil y escritorio:**
   - Verifica `document.documentElement.scrollWidth <= window.innerWidth`. Si es mayor, hay un elemento rompiendo el responsive: **localízalo y arréglalo**.
3. **Tablas y despliegues en móvil:**
   - Comprueba visualmente (con captura de pantalla) que las tablas se ven legibles (en tarjetas o scroll horizontal contenido) y los menús/modales caben dentro de `390px`.
4. **Interactividad real:**
   - Prueba abrir y cerrar el menú móvil.
   - Si hay formularios con contraseña, haz clic en el icono de **ver/ocultar contraseña** y verifica que el atributo `type` cambia entre `password` y `text`.
   - Verifica que ninguna acción dispara `alert()`, `confirm()` o `prompt()` nativos (interceptando `page.on('dialog')`).
5. **SEO y Metadatos en el DOM:**
   - Verifica presencia de `<title>`, `<meta name="description">`, `<link rel="icon">`, `og:title`, `og:image`, y exactamente **un `<h1>`**.
6. **Imágenes cargadas:**
   - Verifica que todas las etiquetas `<img>` visibles tengan `complete === true` y `naturalWidth > 0`.

---

## 3. Ciclo "Abre, Revisa y Arregla"

Si Playwright detecta cualquier fallo (visual, consola, responsive o estructural):
1. **Corrige** el código fuente.
2. **Re-ejecuta** la validación de Playwright en ese viewport.
3. **Registra** en `BITACORA.md` qué se detectó y cómo se resolvió.
4. Solo cuando **todas las comprobaciones pasen en verde** (0 errores de consola, 0 desbordamiento móvil, 0 imágenes rotas, capturas limpias), presenta el resultado final al usuario.
