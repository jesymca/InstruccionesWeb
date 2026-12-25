# 02 — Arquitectura POO, Comentarios en Español, `.env` y Ahorro de Tokens

> **Objetivo:** Código mantenible, sin duplicidad, documentado en español y estructurado para que cualquier IA futura trabaje gastando el mínimo de tokens.

---

## 1. Documentación Interna Obligatoria (Ahorro de Tokens y Control)

Al iniciar cualquier proyecto, crea en la raíz del proyecto estos tres archivos (puedes copiar las plantillas de `plantillas/`):

1. **`CONTEXTO.md` (Ahorro de tokens):**
   - Índice compacto de la estructura de carpetas, clases principales, servicios, rutas y variables CSS.
   - **Regla para la IA:** Antes de explorar archivos con búsquedas costosas, lee `CONTEXTO.md`. Actualízalo cada vez que agregues o muevas un módulo.
2. **`BITACORA.md` (Bitácora del proyecto):**
   - Registro cronológico de decisiones técnicas, funcionalidades completadas, problemas resueltos y próximos pasos.
3. **`LIMPIEZA_Y_REGLAS.md` (Higiene y reutilización):**
   - Lista de utilidades compartidas existentes, deuda técnica pendiente y checklist de limpieza tras cada cambio.

---

## 2. Principio de Programación Orientada a Objetos (POO) y Cero Duplicidad

Para **evitar escribir código repetido** y **evitar crear código nuevo innecesario**:

- **Busca antes de crear:** Antes de escribir una función, clase o componente nuevo, revisa `CONTEXTO.md` y el código existente. Si ya existe algo similar, **extiéndelo o parametriza la clase existente**.
- **Usa Clases y Herencia/Composición:**
  - **Servicios HTTP / API:** Crea una clase base `ServicioBase` (o `ApiClient`) que centralice `fetch`, manejo de errores, cabeceras, timeouts y tokens. Las entidades (`ServicioUsuarios`, `ServicioProductos`) heredan o componen a partir de ella.
  - **Componentes UI Reutilizables:** Usa o extiende las clases de [`plantillas/componentes-ui.js`](../plantillas/componentes-ui.js) (`ControladorNavigationDrawer`, `CampoContrasena`, `GestorNotificaciones`, `ModalConfirmacion`) en lugar de duplicar lógica de menús, contraseñas, toasts o modales.
  - **Modelos y Validadores:** Encapsula validaciones de formularios, formateadores de moneda/fecha y reglas de negocio en clases o módulos de dominio (`ValidadorFormulario`, `FormateadorDatos`).
- **Limpieza estricta:**
  - Elimina inmediatamente imports no usados, variables muertas, archivos de prueba sobrantes y código comentado obsoleto.

---

## 3. Comentarios 100% en Español

- **Todo el código debe comentarse en idioma español**, sin excepción.
- Comenta **el porqué** y el propósito de negocio, no obviedades:
  - ✅ `// Evita múltiples peticiones simultáneas mientras el usuario escribe en el buscador`
  - ❌ `// Suma 1 a i`
- Documenta clases, métodos públicos y parámetros con JSDoc / TSDoc / Docstrings en español:
  ```ts
  /**
   * Gestiona la autenticación de usuarios y la persistencia segura de sesión.
   */
  export class ServicioAutenticacion extends ServicioBase {
    /**
     * Inicia sesión validando credenciales y almacenando el token en memoria.
     * @param correo - Correo electrónico del usuario.
     * @param clave - Contraseña en texto plano enviada por HTTPS.
     */
    async iniciarSesion(correo: string, clave: string): Promise<Usuario> {
      // ...
    }
  }
  ```

---

## 4. Organización de Archivos `.env`

Todo proyecto que maneje configuración o claves debe tener un `.env.example` (versionado en Git) y un `.env` local (siempre incluido en `.gitignore`), **organizados por bloques comentados en español**:

```dotenv
# ==========================================
# CONFIGURACIÓN GENERAL DE LA APLICACIÓN
# ==========================================
APP_NAME="Mi Proyecto Web"
APP_ENV="development"
APP_URL="http://localhost:3000"
PORT=3000

# ==========================================
# BASE DE DATOS Y CACHÉ
# ==========================================
DATABASE_URL=""
REDIS_URL=""

# ==========================================
# AUTENTICACIÓN Y SEGURIDAD
# ==========================================
AUTH_SECRET=""
JWT_EXPIRES_IN="7d"

# ==========================================
# SERVICIOS EXTERNOS Y APIS
# ==========================================
RESEND_API_KEY=""
STRIPE_PUBLIC_KEY=""
STRIPE_SECRET_KEY=""

# ==========================================
# SEO Y ANALÍTICA
# ==========================================
# Usa PUBLIC_SITE_URL (genérico/Astro), NEXT_PUBLIC_SITE_URL (Next.js) o VITE_SITE_URL (Vite)
PUBLIC_SITE_URL="https://tudominio.com"
PUBLIC_OG_IMAGE_URL="https://tudominio.com/og-image.png"
PUBLIC_GA_ID=""
```

> **Regla de seguridad:** Nunca coloques claves privadas (`SECRET`, `PRIVATE`, `DATABASE_URL`) con prefijos públicos (`NEXT_PUBLIC_`, `VITE_`, `PUBLIC_`). Ver [`10-ciberseguridad-y-auditoria.md`](./10-ciberseguridad-y-auditoria.md).
