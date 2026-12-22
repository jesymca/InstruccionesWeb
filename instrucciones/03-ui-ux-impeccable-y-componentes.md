# 03 — UI/UX *Impeccable*, Componentes y 100% Responsive

> **Objetivo:** Aplicar criterio profesional de auditoría UI (*Impeccable*), eliminar diálogos nativos feos de JavaScript, cuidar los formularios y garantizar una experiencia impecable en teléfonos móviles.

---

## 1. Extra #2: *Impeccable* (Criterio y Auditoría UI)

Cada pantalla y componente debe pasar esta auditoría visual y de usabilidad:

- **Jerarquía y alineación:** Todos los elementos alineados a una grilla consistente. Sin márgenes descompensados ni textos pegados a los bordes.
- **Contraste accesible (WCAG AA mínimo):** Texto normal ≥ `4.5:1`, texto grande e iconos ≥ `3:1`. Verifica tanto en modo claro como en modo oscuro si existen ambos.
- **Todos los estados diseñados:** Ningún botón, input o lista puede tener solo estado "normal". Diseña explícitamente:
  - `hover` (retroalimentación sutil),
  - `focus-visible` (anillo de foco claro para teclado),
  - `active` (ligero hundimiento `scale(0.98)`),
  - `disabled` (opacidad reducida y `cursor: not-allowed`),
  - `loading` (skeletons o spinners elegantes, nunca pantalla en blanco),
  - `empty` (estado vacío útil con icono y acción clara),
  - `error` (mensaje específico y accionable junto al campo afectado).

---

## 2. Prohibición de `alert()`, `confirm()` y `prompt()` Nativos

**Queda estrictamente prohibido** usar funciones bloqueantes nativas del navegador (`window.alert`, `window.confirm`, `window.prompt`) o tooltips nativos feos como única respuesta visual.

En su lugar, implementa siempre componentes propios reutilizables (encapsulados en clases o componentes POO):
- **Notificaciones / Feedback:** Sistema de **Toasts** no intrusivos en una esquina (éxito, error, advertencia, información) con barra de progreso o cierre manual y animación suave.
- **Confirmaciones destructivas:** **Modal / Diálogo de confirmación accesible** (`role="dialog"`, `aria-modal="true"`, cierre con `Escape` y clic fuera, botón primario y botón secundario claros).
- **Entrada rápida:** Popover o modal con formulario validado.

---

## 3. Regla Obligatoria: Ver / Ocultar Contraseña

**Todo campo `<input type="password">` (login, registro, cambio de clave, configuración) DEBE incluir:**
1. Un botón integrado dentro o junto al campo con **icono de ojo abierto / ojo tachado** (SVG nítido).
2. Cambio dinámico entre `type="password"` y `type="text"`.
3. Accesibilidad completa: `type="button"` (para no enviar el formulario por accidente), `aria-label="Mostrar contraseña"` / `"Ocultar contraseña"` y `aria-pressed`.
4. Estilo coherente con el input, sin mover ni romper el layout al alternar el estado.

---

## 4. 100% Responsive (Especial Atención a Móviles y Tablas)

Un sitio profesional se diseña **Mobile-First** y se prueba desde `320px` hasta pantallas ultra-anchas:

- **Cero scroll horizontal involuntario:** Ninguna página debe desbordar en `360px` o `390px` de ancho (`overflow-x` bajo control).
- **Tablas 100% adaptables en celular:**
  - Nunca dejes una tabla de 6 columnas aplastada o rompiendo el viewport en móvil.
  - **Solución A (Tarjetas en móvil):** En pantallas `< 768px`, transforma cada `<tr>` en una tarjeta apilada usando `data-label="Columna"` en cada `<td>`.
  - **Solución B (Contenedor fluido):** Si la tabla requiere comparación horizontal, envuélvela en un contenedor con `overflow-x: auto`, sombras laterales indicadoras de scroll y primera columna fijada (`sticky left-0`) cuando aplique.
- **Menús y Despliegues (Dropdowns / Modales / Drawers):**
  - En móvil, los menús de navegación deben convertirse en un **Drawer lateral o menú móvil accesible** con botón hamburguesa animado y áreas táctiles mínimas de `44x44px`.
  - Los dropdowns y tooltips deben detectar los bordes de la pantalla para no quedar cortados fuera del móvil.
- **Tipografía e imágenes fluidas:** Usa `clamp()` para titulares, `max-width: 100%; height: auto;` en imágenes y `aspect-ratio` para evitar saltos de layout (CLS = 0).
