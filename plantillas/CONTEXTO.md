# CONTEXTO.md — Mapa Rápido del Proyecto (Ahorro de Tokens)

> **Regla para cualquier IA:** Lee este archivo PRIMERO antes de explorar carpetas o leer múltiples archivos. Actualízalo cada vez que agregues, renombres o elimines un módulo.

---

## 1. Resumen Técnico
- **Stack:** [Ej. Next.js / Vite + TypeScript / HTML+CSS+JS / etc.]
- **Idioma de comentarios:** Español (obligatorio)
- **Paradigma:** POO (clases base, servicios reutilizables, cero lógica duplicada)

---

## 2. Estructura de Carpetas Clave
```text
src/
├── core/          # Clases base POO (ServicioBase, ValidadorFormulario, etc.)
├── services/      # Servicios de negocio que heredan de ServicioBase
├── components/    # Componentes UI reutilizables (componentes-ui.js, TablaResponsive)
├── styles/        # Tokens CSS (tokens.css: paleta elegida, curvas Emil Kowalski, Drawer)
└── pages/         # Vistas / rutas principales (incluyendo 404 y 500)
public/
├── favicon.svg
├── apple-touch-icon.png
├── og-image.png
├── site.webmanifest
├── robots.txt
└── sitemap.xml
```

---

## 3. Catálogo de Clases y Utilidades Reutilizables (NO Duplicar)
| Clase / Componente | Archivo | Responsabilidad |
| :--- | :--- | :--- |
| `ServicioBase` | `src/core/ServicioBase.ts` | Cliente HTTP centralizado con manejo de errores |
| `ControladorNavigationDrawer` | `src/components/componentes-ui.js` | Navigation Drawer / Off-Canvas Slide-over + Hamburger Menu + focus-trap |
| `CampoContrasena` | `src/components/componentes-ui.js` | Input password con botón obligatorio de ojo ver/ocultar |
| `GestorNotificaciones` | `src/components/componentes-ui.js` | Reemplazo de `alert()` nativo con toasts animados (`aria-live`) |
| `ModalConfirmacion` | `src/components/componentes-ui.js` | Reemplazo de `confirm()` nativo accesible (`role="dialog"`) |

---

## 4. Tokens de Diseño Activos
- **Paleta elegida (`data-paleta`):** `[Ej. editorial-terracota / corporativo-cobalto / industrial-ambar]`
- **Fondo:** `#...`
- **Superficie:** `#...`
- **Texto:** `#...`
- **Acento:** `#...`
- **Tipografías:** `[Display]` + `[Body]`
