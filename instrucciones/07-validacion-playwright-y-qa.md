# 07 — Extra #5 (CLAVE): Validación Real con *Playwright* y QA Estructural

> **Objetivo:** *"Abre, revisa y arregla."* Un sitio web nunca está terminado en el código; está terminado cuando se abre en un navegador real (escritorio y móvil) y se verifica que todo funciona sin errores.

---

## 1. Validación Estructural Previa (Build, Linting y Activos)

Antes de abrir el navegador:
1. Asegúrate de tener Playwright disponible en el proyecto destino (`npm i -D playwright && npx playwright install chromium`).
2. Ejecuta el build de producción o verificador de tipos (`npm run build`, `tsc --noEmit`, `eslint`, etc.) y corrige **todos** los errores y warnings críticos.
3. Verifica que no existan enlaces internos rotos (`href="#"` muertos o rutas 404), imágenes sin `src` válido o etiquetas HTML mal cerradas.
4. Confirma que `favicon.svg`, `apple-touch-icon.png`, `og-image.png`, `site.webmanifest`, `robots.txt` y `sitemap.xml` existen en la ruta pública correcta.

---

## 2. Auditoría en Navegador Real con Playwright

Levanta el servidor local del proyecto y ejecuta la inspección automatizada con [`scripts/auditar-sitio.mjs`](../scripts/auditar-sitio.mjs):
```bash
node scripts/auditar-sitio.mjs http://localhost:3000
# En staging/producción para exigir cabeceras HTTP de seguridad:
node scripts/auditar-sitio.mjs https://staging.tudominio.com --estricto-seguridad
```

Cubre **dos viewports obligatorios**:
- **Escritorio:** `1440 × 900`
- **Teléfono móvil:** `390 × 844` (y opcionalmente `360 × 800`)

### Qué revisa Playwright automáticamente:
1. **Cero errores en consola y red:**
   - `console.error`: debe ser `0`.
   - `pageerror` (excepciones JS no capturadas): debe ser `0`.
   - Peticiones HTTP fallidas (`404`, `500` en CSS, JS, fuentes o imágenes): deben ser `0`.
2. **Cero desbordamiento horizontal en móvil y escritorio:**
   - Verifica `document.documentElement.scrollWidth <= window.innerWidth`. Si es mayor, hay un elemento rompiendo el responsive: **localízalo y arréglalo**.
3. **Navigation Drawer / Off-Canvas Menu y Tablas en móvil:**
   - Prueba abrir el menú hamburguesa (`.hamburger-btn` / `[data-drawer-abrir]`), verifica que el **Navigation Drawer** se abre sin desbordamiento horizontal (`aria-expanded="true"`) y se cierra al presionar `Escape` (`aria-expanded="false"`).
   - Comprueba visualmente (con la captura `movil.png`) que las tablas se ven legibles (en tarjetas o scroll horizontal contenido).
4. **Ojo Ver / Ocultar Contraseña (SIEMPRE aplicado):**
   - Localiza cada `<input type="password">`, verifica que tiene botón `type="button"`, hace **clic real** sobre el ojo y confirma que cambia `password` → `text` → `password`.
5. **Prohibición de diálogos nativos:**
   - Verifica mediante `page.on('dialog')` que ninguna acción dispara `alert()`, `confirm()` o `prompt()` nativos.
6. **SEO y Metadatos en el DOM:**
   - Verifica presencia de `<title>`, `<meta name="description">`, `<link rel="icon">`, `<link rel="manifest">`, `og:title`, `og:image`, y exactamente **un `<h1>`**.
7. **Imágenes cargadas:**
   - Verifica que todas las etiquetas `<img>` visibles tengan `complete === true` y `naturalWidth > 0`.
8. **Higiene pasiva de ciberseguridad en el DOM:**
   - Verifica que `target="_blank"` incluya `rel="noopener"`, sin enlaces `javascript:`, sin secretos visibles en HTML y verifica cabeceras HTTP de seguridad (exigibles con `--estricto-seguridad`).

---

## 3. Ciclo "Abre, Revisa y Arregla"

Si Playwright detecta cualquier fallo (visual, consola, responsive, drawer, contraseñas o seguridad):
1. **Corrige** el código fuente.
2. **Re-ejecuta** la validación de Playwright en ese viewport.
3. **Registra** en `BITACORA.md` qué se detectó y cómo se resolvió.
4. Solo cuando **todas las comprobaciones pasen en verde** (0 errores de consola, 0 desbordamiento móvil, 0 imágenes rotas, capturas limpias), presenta el resultado final al usuario.
