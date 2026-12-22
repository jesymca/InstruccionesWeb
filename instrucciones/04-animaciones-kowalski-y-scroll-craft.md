# 04 — Animaciones (*Emil Kowalski*) y Profundidad (*Scroll Craft*)

> **Objetivo:** Darle al sitio web "músculos y esteroides" visuales sin caer en animaciones lentas, mareantes o artificiales. El movimiento debe sentirse físico, rápido y con propósito.

---

## 1. Extra #3: Filosofía *Emil Kowalski* (Curvas y Duración Real)

Las transiciones con `ease` o `linear` por defecto se sienten baratas. Aplica física real en cada interacción:

### Curvas recomendadas (Tokens CSS obligatorios)
Define estas variables en tu hoja de estilos global:
```css
:root {
  /* Curva principal de salida rápida y frenado suave (ideal para UI, modales, drawers) */
  --curva-suave: cubic-bezier(0.22, 1, 0.36, 1);
  /* Curva ágil para microinteracciones, hover, dropdowns y toasts */
  --curva-agil: cubic-bezier(0.16, 1, 0.3, 1);
  /* Curva con ligero rebote controlado para elementos táctiles */
  --curva-elastica: cubic-bezier(0.34, 1.56, 0.64, 1);

  /* Duraciones reales: ni instantáneas ni lentas */
  --duracion-micro: 160ms;
  --duracion-media: 280ms;
  --duracion-entrada: 480ms;
}
```

### Reglas de movimiento táctil
- **Microinteracciones rápidas:** Botones, toggles y checkboxes responden en `150ms–200ms`. Al hacer clic (`:active`), aplica `transform: scale(0.97)` para dar respuesta física.
- **Modales, Drawers y Popovers:** Deben entrar combinando `opacity` + `transform` (desplazamiento sutil de `8px–16px` o `scale(0.96) -> scale(1)`), nunca apareciendo de golpe.
- **Solo propiedades aceleradas por GPU:** Anima únicamente `transform` y `opacity` (y `clip-path` cuando sea necesario). **Nunca animes `width`, `height`, `top`, `left` o `margin`** en transiciones frecuentes.
- **Origen lógico:** Un menú que sale de un botón debe animarse desde `transform-origin` cercano a ese botón.
- **Accesibilidad obligatoria:** Respeta siempre `@media (prefers-reduced-motion: reduce)` reduciendo desplazamientos y duraciones a lo mínimo indispensable.

---

## 2. Extra #4: *Scroll Craft* (Capas Vivas al Bajar)

El usuario no debe sentir que está viendo una hoja estática. Al hacer scroll, la página debe cobrar vida con elegancia:

- **Revelado progresivo con ritmo (*Stagger*):**
  - Usa `IntersectionObserver` (o CSS `animation-timeline: view()` con fallback) para revelar secciones y tarjetas conforme entran en el viewport.
  - Aplica un retraso escalonado sutil (`60ms–90ms` entre elementos hermanos) para que aparezcan en cascada ordenada, nunca todos después de 2 segundos de espera.
  - Dispara el revelado **una sola vez** (`unobserve` tras mostrarse) para no distraer si el usuario sube y baja.
- **Capas de profundidad (Parallax sutil y Sticky Storytelling):**
  - En secciones clave (Hero, muestra de producto, características), separa visualmente fondo, contenido y elementos flotantes con desplazamientos diferenciales suaves (`translateY` controlado por scroll o CSS).
  - Usa contenedores `position: sticky` para narrativas paso a paso (ej. texto que avanza a la izquierda mientras una vista previa cambia a la derecha en escritorio, apilándose limpiamente en móvil).
- **Indicador de progreso o navegación viva:**
  - Barra sutil de progreso de lectura o header inteligente que cambia su elevación/desenfoque (`backdrop-filter: blur(12px)`) al superar los primeros `24px` de scroll.
- **Regla de oro del Scroll:** **Nunca secuestres ni ralentices el scroll nativo** del usuario (*scroll hijacking* prohibido). El usuario siempre mantiene el control total de su rueda/dedo.
