# 03 — UI/UX *Impeccable*, Navigation Drawer, Contraseñas y 100% Responsive

> **Objetivo:** Aplicar criterio profesional de auditoría UI (*Impeccable*), eliminar diálogos nativos feos de JavaScript, garantizar el **Navigation Drawer / Off-Canvas Menu** en móvil, exigir el **icono de ojo en toda contraseña** y asegurar una experiencia impecable en cualquier pantalla.

---

## 1. Extra #2: *Impeccable* (Criterio y Auditoría UI)

Cada pantalla y componente debe pasar esta auditoría visual y de usabilidad:

- **Jerarquía y alineación:** Todos los elementos alineados a una grilla consistente. Sin márgenes descompensados ni textos pegados a los bordes.
- **Contraste accesible (WCAG AA mínimo):** Texto normal ≥ `4.5:1`, texto grande e iconos ≥ `3:1`. Verifica tanto en modo claro como en modo oscuro si existen ambos.
- **Todos los estados diseñados:** Ningún botón, input o lista puede tener solo estado "normal". Diseña explícitamente:
  - `hover` (retroalimentación sutil),
  - `focus-visible` (anillo de foco claro para teclado),
  - `active` (ligero hundimiento `scale(0.97)`),
  - `disabled` (opacidad reducida y `cursor: not-allowed`),
  - `loading` (skeletons o spinners elegantes, nunca pantalla en blanco),
  - `empty` (estado vacío útil con icono y acción clara),
  - `error` (mensaje específico y accionable junto al campo afectado).

---

## 2. Prohibición de `alert()`, `confirm()` y `prompt()` Nativos

**Queda estrictamente prohibido** usar funciones bloqueantes nativas del navegador (`window.alert`, `window.confirm`, `window.prompt`) o tooltips nativos feos como única respuesta visual.

En su lugar, utiliza siempre componentes POO propios (ver implementación base en [`plantillas/componentes-ui.js`](../plantillas/componentes-ui.js)):
- **Notificaciones / Feedback:** `GestorNotificaciones` — sistema de **Toasts** no intrusivos en una esquina (`aria-live="polite"`) con icono, cierre manual y animación suave.
- **Confirmaciones destructivas:** `ModalConfirmacion` — **Modal accesible** (`role="dialog"`, `aria-modal="true"`, cierre con `Escape` y clic fuera, botón primario y botón secundario claros).
- **Entrada rápida:** Popover o modal con formulario validado.

---

## 3. Regla Innegociable: El Ojo para Ver / Ocultar Contraseña SIEMPRE se Aplica

**Todo campo `<input type="password">` (login, registro, confirmación de contraseña, cambio o recuperación de clave, tokens en configuración) DEBE incluir obligatoriamente el botón interactivo con icono de ojo.** Sin excepciones.

### Requisitos obligatorios de `CampoContrasena`
1. **Icono vectorial claro:** Botón integrado dentro del contenedor del campo con SVG nítido de **ojo abierto** (cuando está oculta) y **ojo tachado** (cuando es visible), con `aria-hidden="true"` en el SVG.
2. **Alternancia real:** Cambia dinámicamente el atributo del input entre `type="password"` y `type="text"`.
3. **Accesibilidad completa:**
   - `type="button"` obligatorio (para nunca enviar el formulario por accidente al pulsar el ojo).
   - `aria-label="Mostrar contraseña"` / `"Ocultar contraseña"` actualizado al alternar.
   - `aria-pressed="false"` / `"true"` sincronizado con el estado visible.
   - Área táctil cómoda (`min-width: 40px; min-height: 40px`).
4. **Cero salto de layout:** Reserva `padding-inline-end` en el `<input>` para que el icono nunca cubra caracteres ni mueva el ancho del campo al hacer clic.
5. **Inicialización automática:** Usa la clase POO `CampoContrasena` (y `CampoContrasena.inicializarTodos()` en [`plantillas/componentes-ui.js`](../plantillas/componentes-ui.js)) para garantizar que ningún `<input type="password">` quede olvidado sin su botón de ojo.

---

## 4. Patrón Obligatorio de Menú Móvil: Navigation Drawer / Off-Canvas Menu

En navegación móvil (y opcionalmente en dashboards de escritorio), implementa el patrón estándar **Navigation Drawer / Off-Canvas Menu** evitando menús improvisados que empujan o rompen el layout.

### Distinción clara de las tres piezas del patrón
1. **Navigation Drawer / Off-Canvas Menu:** El panel deslizante que vive oculto fuera de la pantalla (habitualmente por el borde izquierdo con `transform: translateX(-100%)`) y se desliza hacia adentro para mostrar los enlaces de navegación, perfil o acciones.
2. **Hamburger Menu (menú hamburguesa):** El botón con ícono de tres líneas horizontales (`☰`, SVG nítido o barras animadas) que actúa como disparador para abrir o cerrar ese cajón.
3. **Drawer Layout / Slide-over:** La variante recomendada donde el panel se superpone al contenido acompañado de un **fondo oscurecido (*backdrop*)** en lugar de empujar el contenido lateralmente, evitando reflows y saltos visuales (`CLS = 0`).

### Reglas técnicas y de accesibilidad del Drawer
- **Animación acelerada por GPU:** Desliza el panel únicamente con `transform` y el backdrop con `opacity`, aplicando `--curva-suave` y `--duracion-media` (*Emil Kowalski*) más `@media (prefers-reduced-motion: reduce)`. **Nunca** animes `left`, `right` o `width`.
- **Disparador táctil accesible:** El botón hamburguesa debe medir mínimo `44 × 44 px` y exponer `aria-expanded="false|true"`, `aria-controls="id-drawer"` y `aria-label="Abrir menú de navegación"`.
- **Semántica y Focus Trap:** El panel abierto actúa como capa modal en móvil (`role="dialog"`, `aria-modal="true"`, `aria-label="Menú de navegación"`), atrapa el foco con `Tab`/`Shift+Tab`, se cierra con `Escape` o clic en el `backdrop`, bloquea el scroll del fondo (`body.drawer-abierto`) y **devuelve el foco al botón hamburguesa** al cerrarse.
- **Implementación base:** Usa `ControladorNavigationDrawer` en [`plantillas/componentes-ui.js`](../plantillas/componentes-ui.js) y sus clases CSS en [`plantillas/tokens.css`](../plantillas/tokens.css).

---

## 5. 100% Responsive (Especial Atención a Móviles y Tablas)

Un sitio profesional se diseña **Mobile-First** y se prueba desde `320px` hasta pantallas ultra-anchas:

- **Cero scroll horizontal involuntario:** Ninguna página debe desbordar en `360px` o `390px` de ancho (`scrollWidth <= innerWidth`).
- **Tablas 100% adaptables en celular:**
  - Nunca dejes una tabla de 6 columnas aplastada o rompiendo el viewport en móvil.
  - **Solución A (Tarjetas en móvil):** En pantallas `< 768px`, transforma cada `<tr>` en una tarjeta apilada usando `data-label="Columna"` en cada `<td>` (ya incluido en [`plantillas/tokens.css`](../plantillas/tokens.css)).
  - **Solución B (Contenedor fluido):** Si la tabla requiere comparación horizontal, envuélvela en `.tabla-contenedor` (`overflow-x: auto`) con primera columna fijada (`sticky left-0`) cuando aplique.
- **Dropdowns y Tooltips:** Deben detectar los bordes del viewport para no quedar cortados fuera del móvil.
- **Tipografía e imágenes fluidas:** Usa `clamp()` para titulares, `max-width: 100%; height: auto;` en imágenes y `aspect-ratio` para evitar saltos de layout (`CLS = 0`).
