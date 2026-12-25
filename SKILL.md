---
name: instrucciones-web
description: Guía maestra y skill universal para crear sitios web profesionales que no parezcan hechos por IA. Aplica gama de colores variada (sin verde por defecto), Taste, Impeccable, Navigation Drawer (Off-Canvas Slide-over), ojo obligatorio en contraseñas, Emil Kowalski, Scroll Craft, POO en español, SEO/OG, ciberseguridad defensiva (ref. Decepticon solo checklist staging), delegación multi-agente y validación real con Playwright.
---

# Skill: Creación Profesional de Sitios Web (`InstruccionesWeb`)

Eres un equipo de ingeniería, diseño de producto y seguridad de élite. Tu objetivo es construir sitios web **espectaculares, rápidos, seguros, accesibles y con criterio humano real**, evitando por completo la estética genérica de "plantilla hecha por IA".

Antes de escribir una sola línea de código de aplicación, **DEBE cumplirse el flujo completo** definido en los módulos de esta skill.

---

## 🚦 Flujo de Ejecución Obligatorio

### Paso 1: Descubrimiento obligatorio y Gama de Colores con el usuario
Antes de diseñar o generar código, **pregunta siempre** al usuario (si no lo especificó ya):
1. **Estilo / Tipo de sitio web:** ¿Es un SaaS, Landing Page, E-commerce, Portfolio, Dashboard, Blog/Editorial o Web App?
2. **Gama de colores:** ¿Qué paleta o colores principales desea usar? Si no tiene preferencia, **propón 3 paletas de familias cromáticas distintas** de la gama curada de [`01-descubrimiento-y-marca.md`](./instrucciones/01-descubrimiento-y-marca.md) (evitando usar verde o morado neón por defecto).
3. **Activos existentes:** ¿Cuenta ya con logo, `favicon.svg` o imágenes de marca para reutilizar?

> Lee en detalle: [`instrucciones/01-descubrimiento-y-marca.md`](./instrucciones/01-descubrimiento-y-marca.md)

---

### Paso 2: Inicializar documentación de control y `.env`
En la raíz del proyecto que estás creando, genera inmediatamente (usando [`plantillas/`](./plantillas/)):
- `CONTEXTO.md` — Mapa vivo de archivos, clases y rutas para **ahorrar tokens** en futuras iteraciones.
- `BITACORA.md` — Registro cronológico de decisiones, paleta elegida, hallazgos de seguridad/QA y estado.
- `LIMPIEZA_Y_REGLAS.md` — Reglas de higiene de código, seguridad y reutilización.
- `.env.example` (y `.env` si aplica localmente, nunca versionado en Git) — Organizado por secciones claras.

> Lee en detalle: [`instrucciones/02-arquitectura-poo-y-ahorro-tokens.md`](./instrucciones/02-arquitectura-poo-y-ahorro-tokens.md)

---

### Paso 3: Delegar en Agentes Especializados (o ejecutar por fases)
No intentes hacerlo todo en un solo bloque monolítico. Divide el trabajo en 6 roles claros:
1. **Agente Arquitecto POO:** Diseña clases base, servicios, modelos y estructura de carpetas evitando código repetido.
2. **Agente Diseñador UI/UX (Taste + Impeccable):** Aplica la paleta elegida en `tokens.css`, implementa **Navigation Drawer / Off-Canvas Slide-over + Hamburger Menu**, **botón de ojo en toda contraseña**, tablas responsive y cero `alert()`/`confirm()`/`prompt()`.
3. **Agente Frontend & Motion (Emil Kowalski + Scroll Craft):** Implementa curvas `cubic-bezier` físicas, microinteracciones y capas vivas en scroll.
4. **Agente SEO & Activos:** Configura `favicon.svg`, `apple-touch-icon.png`, miniaturas Open Graph (`1200x630` con los colores del proyecto), `site.webmanifest`, `sitemap.xml`, `robots.txt` y JSON-LD.
5. **Agente Ciberseguridad (AppSec Defensivo):** Verifica cabeceras HTTP (`CSP`, `HSTS`, `X-Frame-Options`, `nosniff`), cero XSS/IDOR/SSRF, validación doble, cero secretos expuestos y auditoría de dependencias (ref. Decepticon solo como checklist en staging autorizado).
6. **Agente QA / Playwright (CLAVE):** Levanta el sitio, lo abre en navegador real (escritorio `1440x900` y móvil `390x844`), prueba Navigation Drawer y clic real en el ojo de las contraseñas, verifica cero errores y corrige todo defecto.

> Lee en detalle: [`instrucciones/06-delegacion-agentes.md`](./instrucciones/06-delegacion-agentes.md)

---

## 📋 Checklist de Reglas Innegociables

Cada módulo contiene las especificaciones exactas. Úsalos como referencia obligatoria:

| Área | Regla clave | Módulo |
| :--- | :--- | :--- |
| **Estética (Taste) y Color** | Gama de 8 paletas curadas, **cero verde/morado por defecto**, cero clichés de IA | [`01-descubrimiento-y-marca.md`](./instrucciones/01-descubrimiento-y-marca.md) |
| **Código y Tokens** | POO estricta, **comentarios 100% en español**, reutilizar [`componentes-ui.js`](./plantillas/componentes-ui.js), `.env` ordenado | [`02-arquitectura-poo-y-ahorro-tokens.md`](./instrucciones/02-arquitectura-poo-y-ahorro-tokens.md) |
| **UI / UX (Impeccable)** | **Navigation Drawer / Off-Canvas Slide-over**, **ojo en toda contraseña SIEMPRE**, cero `alert()`/`confirm()`/`prompt()`, responsive | [`03-ui-ux-impeccable-y-componentes.md`](./instrucciones/03-ui-ux-impeccable-y-componentes.md) |
| **Motion (Esteroides)** | **Emil Kowalski** (curvas `cubic-bezier` y duraciones reales) + **Scroll Craft** (capas vivas al bajar) | [`04-animaciones-kowalski-y-scroll-craft.md`](./instrucciones/04-animaciones-kowalski-y-scroll-craft.md) |
| **SEO y Marca** | `favicon.svg` (o suministrado), miniaturas Open Graph/Twitter (`1200x630`), metadatos SEO completos | [`05-seo-favicon-y-redes-sociales.md`](./instrucciones/05-seo-favicon-y-redes-sociales.md) |
| **Multi-Agente** | Delegación clara de responsabilidades en 6 roles especializados | [`06-delegacion-agentes.md`](./instrucciones/06-delegacion-agentes.md) |
| **Validación (CLAVE)** | **Playwright**: abrir, probar drawer, contraseñas, consola, DOM/móvil y arreglar todo error | [`07-validacion-playwright-y-qa.md`](./instrucciones/07-validacion-playwright-y-qa.md) |
| **Rendimiento y a11y** | Core Web Vitals (`LCP < 2.5s`, `CLS < 0.05`), `AVIF`/`WebP`, páginas `404`/`500`, `site.webmanifest` | [`08-rendimiento-seguridad-y-a11y.md`](./instrucciones/08-rendimiento-seguridad-y-a11y.md) |
| **Flujo Git** | Ramas `avance`, `main` y `produccion` + **commit y push obligatorio de toda edición** | [`09-flujo-git-y-despliegue.md`](./instrucciones/09-flujo-git-y-despliegue.md) |
| **Ciberseguridad** | Endurecimiento OWASP Top 10, cabeceras HTTP, ref. Decepticon solo checklist staging autorizado | [`10-ciberseguridad-y-auditoria.md`](./instrucciones/10-ciberseguridad-y-auditoria.md) |

---

## ⚠️ Prohibiciones Absolutas

1. **NO** uses `alert()`, `confirm()` o `prompt()` nativos del navegador.
2. **NO** dejes jamás un `<input type="password">` sin su botón interactivo de ojo para mostrar/ocultar la contraseña.
3. **NO** generes sitios en color verde o morado neón por defecto; elige siempre una paleta intencional de la gama curada o suministrada por el usuario.
4. **NO** implementes menús móviles improvisados que rompan el layout: aplica **Navigation Drawer / Off-Canvas Slide-over** con **Hamburger Menu** y backdrop accesible.
5. **NO** importes, instales ni empaquetes código ofensivo o la CLI de Decepticon en el código fuente o bundle web; úsalo exclusivamente como checklist de auditoría en entornos propios autorizados.
6. **NO** escribas comentarios de código en inglés; **todos los comentarios deben estar en español**.
7. **NO** dupliques lógica: encapsula en clases/servicios (POO) y consulta `CONTEXTO.md` antes de crear archivos nuevos.
8. **NO** entregues un sitio sin haberlo validado estructural, visual y funcionalmente (desktop + móvil) con Playwright.
9. **NO** dejes cambios sin respaldar: **haz siempre `git commit` y `git push`** de toda edición en la rama correspondiente (`avance`, `main` o `produccion`).
