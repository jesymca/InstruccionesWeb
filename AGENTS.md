# AGENTS.md — Instrucciones Globales para Agentes de IA

Este archivo define el contrato operativo para cualquier agente de IA (**Antigravity**, **Claude Code**, **OpenAI Codex**, Cursor, Windsurf, Copilot, Gemini, etc.) que trabaje en un proyecto basado en **InstruccionesWeb**.

## 1. Lectura Obligatoria al Iniciar
1. Lee [`SKILL.md`](./SKILL.md) para conocer el flujo completo y el orden obligatorio de pasos.
2. Si el proyecto ya tiene `CONTEXTO.md`, **léelo primero** antes de explorar o leer múltiples archivos, para ahorrar tokens.
3. Consulta `BITACORA.md` para saber qué se hizo en la sesión anterior.

## 2. Principios de Ingeniería, UI y Seguridad
- **Gama de colores intencional:** Nunca uses verde (`#0F766E`, `#10B981`) ni morado neón por defecto. Consulta o propón paletas variadas desde [`instrucciones/01-descubrimiento-y-marca.md`](./instrucciones/01-descubrimiento-y-marca.md).
- **Idioma de comentarios:** 100% español en todo el código fuente (JSDoc, docstrings, comentarios en línea).
- **Arquitectura POO:** Prioriza clases, herencia/composición, servicios y utilidades centralizadas (reutiliza [`plantillas/componentes-ui.js`](./plantillas/componentes-ui.js)). Antes de crear una función o componente nuevo, verifica si ya existe uno extensible.
- **Patrón Navigation Drawer obligatorio en móvil:** Usa **Navigation Drawer / Off-Canvas Menu** (variante **Drawer Layout / Slide-over** con backdrop) y **Hamburger Menu** accesible (`ControladorNavigationDrawer`).
- **Ojo en contraseñas SIEMPRE:** Todo `<input type="password">` debe tener botón de ojo ver/ocultar contraseña (`CampoContrasena`), sin excepciones.
- **Ciberseguridad defensiva:** Aplica [`instrucciones/10-ciberseguridad-y-auditoria.md`](./instrucciones/10-ciberseguridad-y-auditoria.md). **NO** importes ni empaquetes código ofensivo/CLI de Decepticon en el bundle web; úsalo únicamente como checklist de auditoría en staging/entornos propios autorizados.
- **Limpieza continua:** Elimina código muerto, importaciones sin usar y archivos huérfanos en cada iteración.
- **Entorno seguro:** Organiza variables en `.env.example` y `.env` por bloques lógicos. Nunca expongas claves privadas en el cliente.

## 3. Los 5 Extras Obligatorios ("Músculos y Esteroides")
Todo sitio web generado bajo estas instrucciones debe aplicar:
1. **Taste:** Referencias de diseño reales, tipografía con intención, cero estética genérica de IA.
2. **Impeccable:** Auditoría de UI (contraste, espaciado, estados interactivos, Navigation Drawer, ojo en contraseñas, responsive en móvil).
3. **Emil Kowalski:** Curvas `cubic-bezier` físicas y duraciones reales (`150ms–500ms`), respetando `prefers-reduced-motion`.
4. **Scroll Craft:** Capas vivas al hacer scroll (revelado progresivo, profundidad sutil, barra de progreso o parallax controlado).
5. **Playwright (CLAVE):** Pruebas reales en navegador (escritorio y móvil) para abrir, revisar consola/layout/drawer/contraseñas/enlaces y arreglar cualquier defecto antes de dar la tarea por terminada.

## 4. Delegación Multi-Agente
Cuando tu entorno soporte subagentes o múltiples agentes, delega según [`instrucciones/06-delegacion-agentes.md`](./instrucciones/06-delegacion-agentes.md). Si trabajas como agente único, ejecuta los roles de forma secuencial y explícita en tu flujo de trabajo.

## 5. Flujo Git Obligatorio (Ramas, Commit y Push)
- Trabaja con la estructura de tres ramas: **`avance`** (desarrollo), **`main`** (integración estable) y **`produccion`** (publicación).
- **Toda edición debe terminar con `git commit` (mensaje en español) y `git push`** hacia el repositorio remoto, siguiendo [`instrucciones/09-flujo-git-y-despliegue.md`](./instrucciones/09-flujo-git-y-despliegue.md).
