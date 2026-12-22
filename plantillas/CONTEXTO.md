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
├── components/    # Componentes UI reutilizables (Modal, Toast, InputPassword, TablaResponsive)
├── styles/        # Tokens CSS (colores, tipografía, curvas Emil Kowalski)
└── pages/         # Vistas / rutas principales
public/
├── favicon.svg
├── og-image.png
├── robots.txt
└── sitemap.xml
```

---

## 3. Catálogo de Clases y Utilidades Reutilizables (NO Duplicar)
| Clase / Componente | Archivo | Responsabilidad |
| :--- | :--- | :--- |
| `ServicioBase` | `src/core/ServicioBase.ts` | Cliente HTTP centralizado con manejo de errores |
| `GestorNotificaciones` | `src/components/Toast.ts` | Reemplazo de `alert()` nativo con toasts animados |
| `ModalConfirmacion` | `src/components/Modal.ts` | Reemplazo de `confirm()` nativo accesible |
| `CampoContrasena` | `src/components/CampoContrasena.ts` | Input password con toggle ver/ocultar |

---

## 4. Tokens de Diseño Activos
- **Primario:** `#...`
- **Fondo:** `#...`
- **Texto:** `#...`
- **Acento:** `#...`
- **Tipografías:** `[Display]` + `[Body]`
