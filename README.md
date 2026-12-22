# InstruccionesWeb 🚀

Sistema modular de instrucciones y **Skill universal para IAs** diseñado para construir sitios web con nivel de estudio profesional — **sin aspecto genérico de IA** — aplicando buenas prácticas de ingeniería (POO, ahorro de tokens, SEO completo, 100% responsive) y los **5 extras que lo cambian todo**:

1. **Taste** — Referencias de diseño reales y criterio estético.
2. **Impeccable** — Criterio y auditoría UI rigurosa.
3. **Emil Kowalski** — Curvas de animación y duración real (microinteracciones táctiles).
4. **Scroll Craft** — Capas vivas al bajar y narrativa visual en scroll.
5. **Playwright (CLAVE)** — Abre, revisa en navegador real (móvil y escritorio) y arregla hasta que no haya errores.

---

## 📦 Cómo usar este repositorio en cualquier proyecto

Puedes integrar estas instrucciones en cualquier proyecto nuevo o existente de tres formas:

### Opción 1: Como Skill (Antigravity, Claude Code, Codex, etc.)
Clona este repositorio dentro de la carpeta de skills de tu proyecto:
```bash
git clone https://github.com/jesymca/InstruccionesWeb.git .agent/skills/instrucciones-web
```
*(También funciona en `.claude/skills/instrucciones-web` o `.skills/instrucciones-web` según tu herramienta).*

### Opción 2: Como submódulo o carpeta de referencia universal (`AGENTS.md`)
Clona el repo en una carpeta `docs/instrucciones-web` (o en la raíz) y dile a tu IA:
> *"Lee `SKILL.md` y sigue todas las instrucciones de `instrucciones/` para construir este sitio web."*

### Opción 3: Uso directo con cualquier chat de IA
Copia el contenido de [`SKILL.md`](./SKILL.md) y los módulos de [`instrucciones/`](./instrucciones/) en las instrucciones de tu proyecto (`.cursorrules`, `.windsurfrules`, `CLAUDE.md`, `GEMINI.md`, etc.).

---

## 🗂️ Estructura del repositorio

```text
InstruccionesWeb/
├── SKILL.md                         # Punto de entrada maestro (formato Skill universal)
├── AGENTS.md                        # Guía de arquitectura multi-agente y reglas globales
├── README.md                        # Esta guía de uso
├── instrucciones/
│   ├── 01-descubrimiento-y-marca.md # Preguntas iniciales, anti-clichés IA y Taste
│   ├── 02-arquitectura-poo-y-ahorro-tokens.md # POO, comentarios en español, .env y MDs de control
│   ├── 03-ui-ux-impeccable-y-componentes.md   # Auditoría Impeccable, no alerts nativos, password toggle, responsive
│   ├── 04-animaciones-kowalski-y-scroll-craft.md # Curvas reales, microinteracciones y capas vivas al hacer scroll
│   ├── 05-seo-favicon-y-redes-sociales.md     # favicon.svg, miniaturas OG/Social y SEO técnico completo
│   ├── 06-delegacion-agentes.md               # Cómo dividir el trabajo entre agentes especializados
│   ├── 07-validacion-playwright-y-qa.md       # Verificación real con Playwright, cero errores estructurales
│   ├── 08-rendimiento-seguridad-y-a11y.md     # Core Web Vitals, seguridad HTTP, accesibilidad y 404/500
│   └── 09-flujo-git-y-despliegue.md           # Ramas avance/main/produccion + commit y push obligatorios
├── scripts/
│   ├── auditar-sitio.mjs            # Script Playwright automático (escritorio + móvil)
│   └── generar-og.mjs               # Generador automático de miniatura Open Graph 1200x630
└── plantillas/
    ├── BITACORA.md                  # Plantilla de bitácora del proyecto
    ├── CONTEXTO.md                  # Plantilla de mapa de archivos para ahorrar tokens
    ├── LIMPIEZA_Y_REGLAS.md         # Plantilla de control de deuda técnica y reutilización
    ├── tokens.css                   # Curvas Emil Kowalski, Scroll Craft y tablas móviles
    ├── site.webmanifest             # Manifest web listo para personalizar
    └── .env.example                 # Plantilla organizada de variables de entorno
```

---

## ⚡ Resumen de reglas innegociables

- **Preguntar antes de asumir:** Estilo del sitio (SaaS, Landing Page, E-commerce, etc.) y gama de colores deseada.
- **Identidad visual completa:** `favicon.svg` (o el provisto por el usuario) + miniaturas para redes sociales (`og:image` / `twitter:image`) + SEO completo.
- **Cero JavaScript nativo feo:** Prohibido `alert()`, `confirm()`, `prompt()`. Usar toasts y modales accesibles.
- **Formularios cuidados:** Todo campo de contraseña incluye botón de **ver/ocultar contraseña** con icono.
- **100% Responsive real:** Tablas, menús y layouts adaptados a teléfono móvil sin desbordamientos.
- **Código limpio en español:** Comentarios siempre en **español**, aplicando **POO** para reutilizar lógica y evitar código duplicado.
- **Documentación para ahorrar tokens:** Generar `CONTEXTO.md`, `BITACORA.md` y `LIMPIEZA_Y_REGLAS.md` dentro del proyecto destino.
- **Delegación multi-agente + Playwright:** Trabajar por roles especializados y validar siempre el resultado visual y estructural en un navegador real con Playwright.
