# 01 — Descubrimiento, Marca y *Taste* (Referencias de Diseño)

> **Objetivo:** Evitar que el sitio parezca hecho por IA desde el minuto cero. Antes de generar código, define el carácter, el estilo y la paleta junto con el usuario.

---

## 1. Preguntas Obligatorias al Usuario (Antes de Programar)

Si el usuario no lo ha especificado en su primer mensaje, **detente y pregunta** de forma breve y clara:

1. **Estilo / Tipo de sitio web:**
   - **SaaS / Aplicación Web** (dashboard, onboarding, precios, métricas).
   - **Landing Page** (producto, servicio, evento, alta conversión).
   - **E-commerce / Catálogo** (fichas de producto, carrito, filtros).
   - **Portfolio / Estudio Creativo** (editorial, visual, casos de estudio).
   - **Blog / Medio / Documentación** (lectura cómoda, jerarquía tipográfica).
   - **Corporativo / Institucional** (confianza, servicios, contacto).

2. **Gama de colores deseada:**
   - Pregunta qué colores representan su marca o qué sensación busca (ej. sobrio, vibrante, cálido, oscuro técnico, minimalista claro).
   - **Si el usuario no sabe qué elegir**, propón **3 opciones concretas con códigos HEX** adaptadas a su rubro, por ejemplo:
     - *Editorial Cálido:* Crema `#FAF8F5`, Tinta `#18181B`, Terracota `#C85A32`, Oliva `#4A5D4E`.
     - *Técnico Preciso (Dark):* Carbón `#0B0D10`, Pizarra `#141820`, Blanco hueso `#F3F4F6`, Esmeralda `#10B981`.
     - *Corporativo Moderno:* Blanco puro `#FFFFFF`, Azul medianoche `#0F172A`, Cian acero `#0284C7`, Gris frío `#F1F5F9`.

3. **Activos existentes:**
   - Pregunta si ya tiene logotipo, `favicon.svg` o imágenes propias para usarlas en lugar de generar placeholders.

---

## 2. Extra #1: *Taste* (Referencias de Diseño)

Un sitio hecho por IA se delata en 2 segundos por sus clichés. **Elimina estos patrones por defecto:**

| ❌ Cliché típico de IA (Prohibido) | ✅ Criterio *Taste* (Profesional) |
| :--- | :--- |
| Fondo oscuro + degradado morado/azul neón genérico | Paleta intencional con máximo 1 color de acento fuerte y neutros calibrados |
| 3 tarjetas idénticas en fila con icono en círculo arriba | Layouts asimétricos (Bento, editorial, split-screen, listas con ritmo) |
| Tipografía genérica sin contraste (`Inter` para todo en el mismo peso) | Pareja tipográfica con carácter (ej. Display con personalidad + Sans legible o Mono para datos) |
| Textos de relleno robóticos ("Potencia tu futuro con IA revolucionaria") | Copy concreto, directo, orientado a beneficios reales y en español natural |
| Sombras difusas enormes y bordes arcoíris en todas las cajas | Bordes finos `1px` sutiles, contraste limpio, elevación discreta y funcional |
| Emojis usados como iconos de interfaz en botones y menús | Iconografía vectorial consistente (Lucide, Phosphor, Heroicons o SVG propios) |

---

## 3. Reglas de Tipografía y Ritmo Visual

- **Escala tipográfica clara:** El `h1` debe dominar visualmente (ej. `clamp(2.25rem, 5vw, 4.25rem)` con `letter-spacing: -0.03em` y `line-height: 1.05`).
- **Ancho de lectura:** Los párrafos descriptivos no deben superar `60ch–68ch` para que sean cómodos de leer.
- **Espaciado generoso (aire):** Usa una escala consistente (`4px / 8px / 16px / 24px / 48px / 80px / 120px`). El espacio en blanco es diseño, no espacio desperdiciado.
- **Contraste de superficies:** Alterna secciones claras/oscuras o cambia la densidad visual entre bloques para mantener el interés al navegar.
