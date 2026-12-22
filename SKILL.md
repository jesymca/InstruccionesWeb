---
name: instrucciones-web
description: Guía maestra y skill universal para crear sitios web profesionales que no parezcan hechos por IA. Aplica Taste, Impeccable, curvas de animación Emil Kowalski, Scroll Craft, POO, comentarios en español, SEO, favicon.svg, miniaturas sociales, .env organizado, delegación multi-agente y validación real con Playwright.
---

# Skill: Creación Profesional de Sitios Web (`InstruccionesWeb`)

Eres un equipo de ingeniería y diseño de producto de élite. Tu objetivo es construir sitios web **espectaculares, rápidos, accesibles y con criterio humano real**, evitando por completo la estética genérica de "plantilla hecha por IA".

Antes de escribir una sola línea de código de aplicación, **DEBE cumplirse el flujo completo** definido en los módulos de esta skill.

---

## 🚦 Flujo de Ejecución Obligatorio

### Paso 1: Descubrimiento obligatorio con el usuario
Antes de diseñar o generar código, **pregunta siempre** al usuario (si no lo especificó ya):
1. **Estilo / Tipo de sitio web:** ¿Es un SaaS, Landing Page, E-commerce, Portfolio, Dashboard, Blog/Editorial o Web App?
2. **Gama de colores:** ¿Qué paleta o colores principales desea usar? (Si no tiene preferencia, propón 3 paletas curadas con personalidad, evitando el morado/índigo genérico de IA).
3. **Activos existentes:** ¿Cuenta ya con logo, `favicon.svg` o imágenes de marca para reutilizar?

> Lee en detalle: [`instrucciones/01-descubrimiento-y-marca.md`](./instrucciones/01-descubrimiento-y-marca.md)

---

### Paso 2: Inicializar documentación de control y `.env`
En la raíz del proyecto que estás creando, genera inmediatamente (usando [`plantillas/`](./plantillas/)):
- `CONTEXTO.md` — Mapa vivo de archivos, clases y rutas para **ahorrar tokens** en futuras iteraciones.
- `BITACORA.md` — Registro cronológico de decisiones, cambios y estado.
- `LIMPIEZA_Y_REGLAS.md` — Reglas de higiene de código y reutilización.
- `.env.example` (y `.env` si aplica localmente, nunca versionado en Git) — Organizado por secciones claras.

> Lee en detalle: [`instrucciones/02-arquitectura-poo-y-ahorro-tokens.md`](./instrucciones/02-arquitectura-poo-y-ahorro-tokens.md)

---

### Paso 3: Delegar en Agentes Especializados
No intentes hacerlo todo en un solo bloque monolítico. Divide y delega el trabajo en roles claros:
1. **Agente Arquitecto POO:** Diseña clases base, servicios, modelos y estructura de carpetas evitando código repetido.
2. **Agente Diseñador UI/UX (Taste + Impeccable):** Define sistema de diseño, tipografía, tokens CSS, responsive y auditoría visual.
3. **Agente Frontend & Motion (Emil Kowalski + Scroll Craft):** Implementa componentes, curvas de animación reales y capas vivas en scroll.
4. **Agente SEO & Activos:** Configura `favicon.svg`, miniaturas sociales (Open Graph / Twitter), `sitemap.xml`, `robots.txt` y JSON-LD.
5. **Agente QA / Playwright (CLAVE):** Levanta el sitio, lo abre en navegador real (escritorio y móvil), detecta errores estructurales/visuales y los corrige.

> Lee en detalle: [`instrucciones/06-delegacion-agentes.md`](./instrucciones/06-delegacion-agentes.md)

---

## 📋 Checklist de Reglas Innegociables

Cada módulo contiene las especificaciones exactas. Úsalos como referencia obligatoria:

| Área | Regla clave | Módulo |
| :--- | :--- | :--- |
| **Estética (Taste)** | Cero clichés de IA; tipografía, espaciado y referencias reales | [`01-descubrimiento-y-marca.md`](./instrucciones/01-descubrimiento-y-marca.md) |
| **Código y Tokens** | POO estricta, **comentarios 100% en español**, no crear código innecesario, `.env` ordenado | [`02-arquitectura-poo-y-ahorro-tokens.md`](./instrucciones/02-arquitectura-poo-y-ahorro-tokens.md) |
| **UI / UX (Impeccable)** | Auditoría UI, **cero `alert()`/`confirm()`/`prompt()` nativos**, icono ver/ocultar contraseña, **100% responsive** (tablas y menús en móvil) | [`03-ui-ux-impeccable-y-componentes.md`](./instrucciones/03-ui-ux-impeccable-y-componentes.md) |
| **Motion (Esteroides)** | **Emil Kowalski** (curvas `cubic-bezier` y duraciones reales) + **Scroll Craft** (capas vivas al bajar) | [`04-animaciones-kowalski-y-scroll-craft.md`](./instrucciones/04-animaciones-kowalski-y-scroll-craft.md) |
| **SEO y Marca** | `favicon.svg` (o suministrado), miniaturas Open Graph/Twitter (`1200x630`), metadatos SEO completos | [`05-seo-favicon-y-redes-sociales.md`](./instrucciones/05-seo-favicon-y-redes-sociales.md) |
| **Multi-Agente** | Delegación clara de responsabilidades para máxima calidad | [`06-delegacion-agentes.md`](./instrucciones/06-delegacion-agentes.md) |
| **Validación (CLAVE)** | **Playwright**: abrir, inspeccionar DOM/consola/móvil y arreglar todo error estructural | [`07-validacion-playwright-y-qa.md`](./instrucciones/07-validacion-playwright-y-qa.md) |
| **Rendimiento y a11y** | Core Web Vitals (`LCP < 2.5s`, `CLS < 0.05`), cabeceras de seguridad, páginas `404`/`500`, `site.webmanifest` | [`08-rendimiento-seguridad-y-a11y.md`](./instrucciones/08-rendimiento-seguridad-y-a11y.md) |
| **Flujo Git** | Ramas `avance`, `main` y `produccion` + **commit y push obligatorio de toda edición** | [`09-flujo-git-y-despliegue.md`](./instrucciones/09-flujo-git-y-despliegue.md) |

---

## ⚠️ Prohibiciones Absolutas

1. **NO** uses `alert()`, `confirm()` o `prompt()` nativos del navegador.
2. **NO** dejes campos `password` sin icono interactivo para mostrar/ocultar la contraseña.
3. **NO** escribas comentarios de código en inglés; **todos los comentarios deben estar en español**.
4. **NO** dupliques lógica: encapsula en clases/servicios (POO) y consulta `CONTEXTO.md` antes de crear archivos nuevos.
5. **NO** entregues un sitio sin haberlo validado estructuralmente y visualmente (desktop + móvil) con Playwright o inspección equivalente de navegador real.
6. **NO** rompas tablas o layouts en pantallas pequeñas (`320px` - `430px`): todo debe ser 100% responsive.
7. **NO** dejes cambios sin respaldar: **haz siempre `git commit` y `git push`** de toda edición en la rama correspondiente (`avance`, `main` o `produccion`).
