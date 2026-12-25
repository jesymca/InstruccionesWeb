# 10 — Ciberseguridad Defensiva y Auditoría AppSec (Referencia Decepticon)

> **Objetivo:** Incorporar ciberseguridad desde el diseño (*Security by Design*) para proteger autenticación, formularios, APIs, cabeceras HTTP y secretos antes de publicar en producción.

---

## 1. Referencia y Frontera Ética / Técnica Obligatoria

- **Referencia metodológica:** [`https://github.com/jesymca/Decepticon`](https://github.com/jesymca/Decepticon) (enfoque estructurado multi-fase: *reconocimiento de superficie → análisis → detección → verificación → parcheo*).
- **PROHIBICIÓN ESTRICTA:** **NO** importes, instales, copies ni empaquetes código ofensivo, payloads, scripts de explotación ni la CLI de Decepticon dentro de `package.json`, `src/`, `public/` o el bundle web de la aplicación.
- **Uso exclusivo en entornos propios autorizados:** Si existe un fork o notas locales de Decepticon en tu entorno de trabajo, utilízalos **únicamente como checklist de auditoría defensiva sobre staging o entornos propios debidamente autorizados** (reglas de alcance explícitas), jamás contra sistemas de terceros ni incluidos en el sitio entregado.

---

## 2. Checklist Obligatorio de Ciberseguridad Defensiva (OWASP Top 10)

### A. Superficie Expuesta y Cero Secretos en Cliente
- [ ] **Cero secretos en frontend:** Ninguna clave privada (`AUTH_SECRET`, `JWT_SECRET`, `DATABASE_URL`, tokens de servidor o API keys privadas) usa prefijos públicos (`NEXT_PUBLIC_`, `VITE_`, `PUBLIC_`) ni aparece en JS, HTML o `localStorage`.
- [ ] **Archivos sensibles bloqueados:** `.env`, `.git/`, dumps `.sql`, copias `.bak`, endpoints `/debug` y sourcemaps (`.map`) nunca son accesibles públicamente en producción.
- [ ] **Errores seguros:** En producción se muestran mensajes genéricos al usuario y códigos amigables (`404`/`500`), nunca *stack traces*, consultas SQL ni rutas internas del servidor.

### B. Cabeceras HTTP de Seguridad (Endurecimiento)
Configura estas cabeceras en `next.config`, `vercel.json`, Nginx, Cloudflare o middleware del servidor:
- [ ] **`Content-Security-Policy` (CSP):** Política estricta (`default-src 'self'`, `object-src 'none'`, `base-uri 'self'`, `frame-ancestors 'none'`) adaptada únicamente a dominios confiables del proyecto.
- [ ] **`Strict-Transport-Security` (HSTS):** `max-age=31536000; includeSubDomains` en HTTPS.
- [ ] **`X-Content-Type-Options: nosniff`** (evita MIME-sniffing).
- [ ] **`X-Frame-Options: DENY`** (bloquea *clickjacking*).
- [ ] **`Referrer-Policy: strict-origin-when-cross-origin`**.
- [ ] **`Permissions-Policy`:** Deshabilita cámara, micrófono o geolocalización si el sitio no los usa.
- [ ] **Sin fingerprinting:** Oculta `X-Powered-By` y versiones exactas del servidor/framework.

### C. Prevención de XSS, Inyección y DOM Inseguro
- [ ] **Cero HTML crudo no sanitizado:** Prohibido `innerHTML`, `outerHTML`, `document.write()`, `eval()`, `new Function()` o `dangerouslySetInnerHTML` con entradas externas sin sanitización estricta (p. ej. DOMPurify con lista blanca).
- [ ] **URLs y enlaces seguros:** Rechaza esquemas `javascript:` / `data:text/html` en enlaces dinámicos. Todo enlace externo con `target="_blank"` incluye `rel="noopener noreferrer"`.
- [ ] **Consultas parametrizadas:** Todo acceso a base de datos usa consultas preparadas o ORM tipado; cero concatenación directa de strings SQL/NoSQL.
- [ ] **Validación doble (Cliente + Servidor):** Todo formulario y endpoint API valida tipos, longitudes y formatos con esquemas estrictos (Zod, Valibot, Pydantic) y descarta propiedades inesperadas (*anti mass-assignment*).

### D. Autenticación, Contraseñas, Sesiones y CSRF
- [ ] **Toggle ver/ocultar contraseña seguro:** Todo `<input type="password">` usa `CampoContrasena` (ojo interactivo accesible) sin registrar ni almacenar la clave en logs, analítica o `localStorage`.
- [ ] **Cookies endurecidas:** Cookies de sesión con `HttpOnly`, `Secure` (en HTTPS) y `SameSite=Lax` o `Strict`.
- [ ] **Protección CSRF:** Validación de `Origin`/`Referer` y token CSRF en rutas que modifican estado mediante cookies.
- [ ] **Hashing fuerte:** Contraseñas almacenadas únicamente con `Argon2id` o `bcrypt` (nunca MD5/SHA1/texto plano).
- [ ] **Anti-fuerza bruta:** *Rate limiting* y protección anti-bot (*honeypot* o Turnstile) en login, registro, recuperación de contraseña y contacto.

### E. Control de Acceso (IDOR), SSRF, Rutas y Archivos
- [ ] **Autorización en servidor:** Verifica sesión, rol y **propiedad del recurso** en cada endpoint (nunca confíes en `userId`, `role` o `precio` enviados desde el navegador).
- [ ] **Anti-SSRF:** Si el backend realiza peticiones a URLs externas, valida mediante lista blanca de hosts y bloquea IPs privadas, loopback (`127.0.0.1`) y metadata cloud (`169.254.169.254`).
- [ ] **Anti-Path Traversal y Uploads:** Normaliza rutas en servidor rechazando `..`; en subidas de archivos valida tamaño máximo, extensión permitida y firma real (*magic bytes*), almacenando fuera de directorios ejecutables.

### F. Cadena de Suministro y Dependencias
- [ ] **Auditoría de paquetes:** Ejecuta `npm audit` (o equivalente del gestor) y corrige vulnerabilidades críticas/altas antes de fusionar a `main`.
- [ ] **Lockfile e integridad:** Versiona el lockfile (`package-lock.json` / `pnpm-lock.yaml`) y añade `integrity` (SRI) si cargas algún script externo imprescindible.

---

## 3. Flujo de Auditoría Pre-Despliegue (Staging Autorizado)

Antes de promover cambios de `avance` → `main` → `produccion`:

1. **Verificación automatizada pasiva con Playwright:**
   Ejecuta el script del repositorio en modo estricto sobre tu servidor local o staging propio:
   ```bash
   node scripts/auditar-sitio.mjs http://localhost:3000 --estricto-seguridad
   ```
   Comprueba enlaces `target="_blank"`, ausencia de `javascript:`, ausencia de secretos visibles en HTML y presencia de cabeceras de seguridad HTTP.
2. **Revisión de checklist Decepticon (solo entorno propio autorizado):**
   Valida punto por punto la lista de la sección 2 (exposición de superficie, autenticación, IDOR, CSRF, CSP y dependencias) registrando hallazgos y parches en `BITACORA.md` — **sin incluir ninguna herramienta ofensiva en el repositorio del sitio**.
3. **Cierre limpio:** No promuevas a `produccion` mientras exista un solo hallazgo crítico o alto sin resolver.
