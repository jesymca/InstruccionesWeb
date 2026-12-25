# InstruccionesWeb

<div align="center">

**Skill universal y arquitectura de ingeniería para que las IAs creen sitios web profesionales que NO parezcan hechos por IA.**

<br />

<!-- Etiquetas de Propósito y Enfoque -->
[![Propósito](https://img.shields.io/badge/Propósito-Diseño_Web_Anti--IA-1D4ED8?style=for-the-badge)](./SKILL.md)
[![Calidad UI](https://img.shields.io/badge/UI%2FUX-Taste_%2B_Impeccable-C85A32?style=for-the-badge)](./instrucciones/01-descubrimiento-y-marca.md)
[![Motion](https://img.shields.io/badge/Motion-Emil_Kowalski_%2B_Scroll_Craft-0F172A?style=for-the-badge)](./instrucciones/04-animaciones-kowalski-y-scroll-craft.md)
[![QA Real](https://img.shields.io/badge/QA-Playwright_Desktop_%2B_Móvil-0284C7?style=for-the-badge)](./instrucciones/07-validacion-playwright-y-qa.md)
[![Seguridad](https://img.shields.io/badge/AppSec-OWASP_%2B_Checklist_Decepticon-881337?style=for-the-badge)](./instrucciones/10-ciberseguridad-y-auditoria.md)

<!-- Etiquetas de IAs Compatibles -->
[![Antigravity](https://img.shields.io/badge/IA-Antigravity-18181B?style=flat-square&logo=google&logoColor=white)](#-1-uso-en-antigravity)
[![Claude Code](https://img.shields.io/badge/IA-Claude_Code-D97706?style=flat-square&logo=anthropic&logoColor=white)](#-2-uso-en-claude-code)
[![OpenAI Codex](https://img.shields.io/badge/IA-OpenAI_Codex-10A37F?style=flat-square&logo=openai&logoColor=white)](#-3-uso-en-openai-codex)
[![Cursor & Windsurf](https://img.shields.io/badge/IA-Cursor_%2F_Windsurf_%2F_Copilot-334155?style=flat-square)](#-4-uso-en-otros-asistentes-cursor-windsurf-copilot)

<!-- Etiquetas de Lenguajes, Tecnologías y Licencia -->
[![HTML5](https://img.shields.io/badge/HTML5-Semántico-E34F26?style=flat-square&logo=html5&logoColor=white)](#)
[![CSS3](https://img.shields.io/badge/CSS3-Tokens_%26_Drawer-1572B6?style=flat-square&logo=css3&logoColor=white)](#)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B_POO-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](#)
[![TypeScript](https://img.shields.io/badge/TypeScript-Tipado_Estricto-3178C6?style=flat-square&logo=typescript&logoColor=white)](#)
[![React / Next.js](https://img.shields.io/badge/React_%2F_Next.js-Compatible-000000?style=flat-square&logo=nextdotjs&logoColor=white)](#)
[![Astro / Vue](https://img.shields.io/badge/Astro_%2F_Vue_%2F_Vite-Compatible-FF5D01?style=flat-square&logo=astro&logoColor=white)](#)
[![Node.js](https://img.shields.io/badge/Node.js-Scripts_QA_%26_OG-339933?style=flat-square&logo=nodedotjs&logoColor=white)](#)
[![Idioma](https://img.shields.io/badge/Idioma-100%25_Español-1D4ED8?style=flat-square)](#)
[![Licencia](https://img.shields.io/badge/Licencia-AGPL--3.0-475569?style=flat-square)](./LICENSE)

</div>

---

## 🎯 ¿Para qué sirve `InstruccionesWeb`?

Cuando pides a una IA normal que cree un sitio web sin guía, casi siempre repite los mismos errores de plantilla genérica: **todas las webs salen del mismo color (verde o morado neón), usan tarjetas idénticas, ignoran el diseño móvil, lanzan `alert()` nativos feos, olvidan el botón de ojo en las contraseñas, descuidan la seguridad y nunca prueban el resultado en un navegador real.**

**`InstruccionesWeb`** resuelve esto de raíz actuando como **manual de arquitectura, skill estándar y kit de plantillas** para que cualquier IA trabaje con criterio de estudio profesional:

1. **Gama de Colores Real (Cero verde por defecto):** Obliga a elegir entre 8 paletas curadas (Terracota, Cobalto, Ámbar, Burdeos, Océano, Carmesí, Monocromo, Botánico) o la identidad del cliente.
2. **Taste + Impeccable:** Tipografía con carácter, jerarquía clara, estados interactivos completos, **Navigation Drawer / Off-Canvas Slide-over** con **Hamburger Menu** y **ojo obligatorio en toda contraseña**.
3. **Emil Kowalski + Scroll Craft:** Curvas `cubic-bezier` físicas (`150ms–480ms`) y capas vivas al hacer scroll respetando `prefers-reduced-motion`.
4. **POO + Ahorro de Tokens:** Clases reutilizables en español (`CONTEXTO.md`, `BITACORA.md`, `componentes-ui.js`) para evitar duplicar código.
5. **Ciberseguridad Defensiva (AppSec):** Checklist OWASP Top 10 e higiene de staging (inspirado en el ciclo de verificación de [`Decepticon`](https://github.com/jesymca/Decepticon), **sin importar código ofensivo en el bundle**).
6. **Playwright (CLAVE):** Abre el sitio en Chromium real (escritorio `1440×900` y móvil `390×844`), prueba el drawer y los campos de contraseña, y corrige todo fallo antes de entregar.

---

## 🤖 Cómo usarlo en Claude, Codex o Antigravity

El estándar **Agent Skills (`SKILL.md`)** y **`AGENTS.md`** permite usar este mismo repositorio sin cambiar nada en las principales herramientas de desarrollo con IA.

### 🟣 1. Uso en Antigravity

Antigravity descubre automáticamente las skills ubicadas en `.agent/skills/` (o `.agents/skills/`) dentro de tu proyecto, y las reglas globales de `AGENTS.md` o `GEMINI.md`.

**Instalación en tu proyecto web:**
```bash
# Dentro de la raíz de tu nuevo proyecto web:
git clone https://github.com/jesymca/InstruccionesWeb.git .agent/skills/instrucciones-web
cp .agent/skills/instrucciones-web/AGENTS.md ./AGENTS.md
```
*(Si prefieres instalarlo de forma global para todos tus proyectos en Antigravity, clónalo en `~/.gemini/config/skills/instrucciones-web`).*

**Cómo indicarle a Antigravity qué hacer:**
> *"Usa la skill `instrucciones-web` (lee `SKILL.md` y sigue todos los módulos de `instrucciones/`). Antes de programar, pregúntame el estilo del sitio, la paleta de la gama de colores y si tengo activos de marca."*

---

### 🟠 2. Uso en Claude Code

Claude Code lee las skills desde `.claude/skills/` (por proyecto) o `~/.claude/skills/` (global), y carga automáticamente el archivo `CLAUDE.md` en la raíz del proyecto.

**Instalación en tu proyecto web:**
```bash
# 1. Clona la skill en la carpeta oficial de Claude Code
git clone https://github.com/jesymca/InstruccionesWeb.git .claude/skills/instrucciones-web

# 2. Crea el archivo puente CLAUDE.md para que Claude siga el flujo desde el primer mensaje
cat << 'EOF' > CLAUDE.md
Lee obligatoriamente `.claude/skills/instrucciones-web/SKILL.md` y `.claude/skills/instrucciones-web/AGENTS.md` antes de escribir código.
Sigue en orden estricto los módulos `01` al `10` de `.claude/skills/instrucciones-web/instrucciones/`.
EOF
```

**Cómo invocarlo en Claude Code:**
- Escribe directamente **`/instrucciones-web`** en la sesión de Claude Code, o pídele:
  > *"Sigue `CLAUDE.md` y la skill `instrucciones-web` para diseñar, construir, auditar en ciberseguridad y validar con Playwright mi sitio web."*

---

### 🟢 3. Uso en OpenAI Codex

Codex CLI lee automáticamente **`AGENTS.md`** en la raíz del repositorio y descubre skills en **`.agents/skills/`** (o `~/.agents/skills/`).

**Instalación en tu proyecto web:**
```bash
# 1. Clona la skill en la ruta estándar de Codex
git clone https://github.com/jesymca/InstruccionesWeb.git .agents/skills/instrucciones-web

# 2. Copia AGENTS.md en la raíz del proyecto para activación automática al abrir Codex
cp .agents/skills/instrucciones-web/AGENTS.md ./AGENTS.md
```

**Cómo invocarlo en Codex:**
> *"Lee `AGENTS.md` y `.agents/skills/instrucciones-web/SKILL.md`. Ejecuta el flujo completo paso a paso empezando por el Paso 1 (Descubrimiento y gama de colores)."*

---

### ⚪ 4. Uso en otros asistentes (Cursor, Windsurf, Copilot)

Clona el repositorio en `.agents/skills/instrucciones-web` y copia o referencia el contenido de [`SKILL.md`](./SKILL.md) y [`AGENTS.md`](./AGENTS.md) en `.cursorrules`, `.windsurfrules` o `.github/copilot-instructions.md`.

---

## 🧭 Cómo se deben hacer las cosas (Flujo Paso a Paso)

Cualquier IA que trabaje con `InstruccionesWeb` **debe respetar este orden exacto** sin saltarse fases:

| Fase | Qué hace la IA | Regla clave / Resultado esperado | Módulo |
| :--- | :--- | :--- | :--- |
| **1. Descubrimiento y Color** | Pregunta tipo de web, activos y **paleta de colores** | Propone 3 paletas distintas de la gama curada (**prohibido verde/morado por defecto**) | [`01`](./instrucciones/01-descubrimiento-y-marca.md) |
| **2. Control y Tokens** | Crea `CONTEXTO.md`, `BITACORA.md`, `LIMPIEZA_Y_REGLAS.md` y `.env.example` | Ahorra tokens en futuras sesiones y evita duplicar clases o secretos | [`02`](./instrucciones/02-arquitectura-poo-y-ahorro-tokens.md) |
| **3. Arquitectura POO y UI** | Implementa clases base, **Navigation Drawer** y **ojo en contraseñas** | **Hamburger Menu + Drawer Slide-over**, **ojo SIEMPRE en password**, cero `alert()`/`confirm()` | [`03`](./instrucciones/03-ui-ux-impeccable-y-componentes.md) |
| **4. Motion y Scroll** | Añade curvas *Emil Kowalski* y *Scroll Craft* | Transiciones GPU (`transform`/`opacity`) con `prefers-reduced-motion` | [`04`](./instrucciones/04-animaciones-kowalski-y-scroll-craft.md) |
| **5. SEO, Favicon y OG** | Crea `favicon.svg`, `og-image.png` (`1200×630`), `robots.txt` y JSON-LD | Tarjetas listas para WhatsApp/X/LinkedIn con los colores reales del proyecto | [`05`](./instrucciones/05-seo-favicon-y-redes-sociales.md) |
| **6. Multi-Agente** | Divide el trabajo en 6 roles (POO, UI, Motion, SEO, Ciberseguridad, QA) | Evita mezclar responsabilidades y mejora calidad de código | [`06`](./instrucciones/06-delegacion-agentes.md) |
| **7. Ciberseguridad** | Aplica checklist AppSec OWASP y cabeceras HTTP seguras | Ref. [`Decepticon`](https://github.com/jesymca/Decepticon) **solo** como checklist en staging autorizado (cero código ofensivo en bundle) | [`10`](./instrucciones/10-ciberseguridad-y-auditoria.md) |
| **8. Rendimiento y a11y** | Optimiza `LCP < 2.5s`, `CLS < 0.05`, páginas `404`/`500` y `site.webmanifest` | Navegación por teclado, skip-link y formatos `AVIF`/`WebP` | [`08`](./instrucciones/08-rendimiento-seguridad-y-a11y.md) |
| **9. Playwright QA** | Ejecuta `node scripts/auditar-sitio.mjs` en escritorio y móvil | Prueba clic real en el **ojo de contraseña** y apertura/cierre del **Navigation Drawer** | [`07`](./instrucciones/07-validacion-playwright-y-qa.md) |
| **10. Git y Despliegue** | Gestiona ramas `avance` → `main` → `produccion` | **Commit en español y `push` obligatorio** tras toda edición | [`09`](./instrucciones/09-flujo-git-y-despliegue.md) |

---

## 🧩 Patrones UI Obligatorios Incluidos en `plantillas/`

### 1. Navigation Drawer / Off-Canvas Menu (Slide-over)
Distingue e implementa correctamente las tres piezas estándar de sistemas de diseño modernos:
- **Navigation Drawer / Off-Canvas Menu:** Panel deslizante oculto fuera de pantalla (`translateX(-100%)`) que muestra la navegación principal.
- **Hamburger Menu:** Botón de tres líneas (`☰`, `44×44 px` mínimo) con `aria-expanded` y `aria-controls` que dispara la apertura/cierre.
- **Drawer Layout / Slide-over:** Variante superpuesta sobre el contenido con **backdrop oscurecido**, `focus-trap`, cierre con `Escape` y retorno de foco al disparador (`ControladorNavigationDrawer` en [`plantillas/componentes-ui.js`](./plantillas/componentes-ui.js)).

### 2. Ojo de Ver / Ocultar Contraseña (SIEMPRE aplicado)
Cada `<input type="password">` del proyecto utiliza `CampoContrasena` (o `CampoContrasena.inicializarTodos()`) con icono SVG nítido, `type="button"`, `aria-pressed` y cero salto de layout.

### 3. Gama de 8 Paletas Curadas (Sin verde por defecto)
Incluidas listas para usar mediante `data-paleta="..."` en [`plantillas/tokens.css`](./plantillas/tokens.css) y compatibles con [`scripts/generar-og.mjs`](./scripts/generar-og.mjs):
`editorial-terracota` · `corporativo-cobalto` · `industrial-ambar` · `lujo-burdeos` · `fintech-oceano` · `estudio-carmesi` · `monocromo-suizo` · `botanico-oliva`.

---

## 🗂️ Estructura del Repositorio

```text
InstruccionesWeb/
├── SKILL.md                                     # Punto de entrada maestro (estándar Agent Skills)
├── AGENTS.md                                    # Contrato global para Antigravity, Codex y Claude
├── README.md                                    # Guía completa de instalación, flujo y uso
├── LICENSE                                      # Licencia GNU AGPL-3.0
├── instrucciones/
│   ├── 01-descubrimiento-y-marca.md             # Preguntas iniciales, gama de 8 paletas y Taste
│   ├── 02-arquitectura-poo-y-ahorro-tokens.md   # POO, comentarios en español, .env y MDs de control
│   ├── 03-ui-ux-impeccable-y-componentes.md     # Impeccable, Navigation Drawer, ojo contraseña, responsive
│   ├── 04-animaciones-kowalski-y-scroll-craft.md# Curvas reales, microinteracciones y capas vivas en scroll
│   ├── 05-seo-favicon-y-redes-sociales.md       # favicon.svg, miniaturas OG/Social y SEO técnico
│   ├── 06-delegacion-agentes.md                 # División del trabajo en 6 agentes especializados
│   ├── 07-validacion-playwright-y-qa.md         # Verificación real con Playwright (escritorio + móvil)
│   ├── 08-rendimiento-seguridad-y-a11y.md       # Core Web Vitals, accesibilidad, 404/500 y manifest
│   ├── 09-flujo-git-y-despliegue.md             # Ramas avance/main/produccion + commit y push obligatorios
│   └── 10-ciberseguridad-y-auditoria.md         # Checklist AppSec OWASP y referencia defensiva Decepticon
├── scripts/
│   ├── auditar-sitio.mjs                        # Auditoría Playwright (UI, Drawer, contraseñas, seguridad DOM)
│   └── generar-og.mjs                           # Generador de miniatura Open Graph 1200x630 multi-paleta
└── plantillas/
    ├── BITACORA.md                              # Plantilla de bitácora cronológica
    ├── CONTEXTO.md                              # Plantilla de mapa de archivos para ahorrar tokens
    ├── LIMPIEZA_Y_REGLAS.md                     # Plantilla de limpieza, seguridad y QA
    ├── tokens.css                               # Multi-paleta, Emil Kowalski, Scroll Craft, Drawer y tablas móviles
    ├── componentes-ui.js                        # Clases POO: Navigation Drawer, CampoContrasena, Toasts, Modales
    ├── site.webmanifest                         # Manifest web listo para personalizar
    └── .env.example                             # Plantilla organizada de variables de entorno
```

---

## 🛠️ Requisitos Rápidos para Scripts de QA y OG

En el proyecto destino donde vayas a correr `scripts/auditar-sitio.mjs` o `scripts/generar-og.mjs`:
```bash
npm install -D playwright
npx playwright install chromium
```

Ejemplo de ejecución:
```bash
# Generar miniatura social con tu paleta elegida
node scripts/generar-og.mjs --paleta editorial-terracota --titulo "Mi Marca" --subtitulo "Propuesta clara de valor"

# Auditar sitio en local (escritorio + móvil + drawer + ojo en contraseñas)
node scripts/auditar-sitio.mjs http://localhost:3000

# Auditar staging propio exigiendo cabeceras HTTP de seguridad
node scripts/auditar-sitio.mjs https://staging.tudominio.com --estricto-seguridad
```

---

## 👤 Autor

Creado y mantenido por **José Herrera** ([@jesymca](https://github.com/jesymca)) — bajo licencia [GNU AGPL-3.0](./LICENSE).
