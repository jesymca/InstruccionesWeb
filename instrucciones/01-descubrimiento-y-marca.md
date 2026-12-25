# 01 — Descubrimiento, Marca, Gama de Colores y *Taste*

> **Objetivo:** Evitar que el sitio parezca hecho por IA desde el minuto cero y erradicar el sesgo de generar todas las webs en color verde o morado genérico. Antes de generar código, define el carácter, el estilo y una paleta cromática deliberada junto con el usuario.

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
   - Pregunta qué colores representan su marca o qué sensación busca (ej. editorial cálido, corporativo azul, industrial oscuro, lujo sobrio, minimalista suizo, vibrante creativo).
   - **Si el usuario no tiene preferencia**, propón siempre **3 opciones de familias cromáticas distintas** tomadas del catálogo de la sección 2 (nunca repitas el mismo color en todos los proyectos).

3. **Activos existentes:**
   - Pregunta si ya tiene logotipo, `favicon.svg` o imágenes propias para usarlas en lugar de generar placeholders.

---

## 2. Regla Anti-Monocultivo Cromático y Gama de Colores Curada

> **PROHIBIDO el "verde por defecto" o "morado neón por defecto":**
> - **NO** reutilices tonos verdes (`#0F766E`, `#10B981`) por inercia ni dejes tokens de plantilla sin personalizar. El verde solo se usa cuando el rubro o la marca del usuario lo justifican (botánica, agro, salud ambiental, sostenibilidad).
> - **NO** uses fondos oscuros con degradados morado/índigo neón típicos de plantillas genéricas de IA.

Elige una paleta de esta **Gama Curada de 8 Paletas** (o construye una equivalente con contraste WCAG AA ≥ `4.5:1`) y aplícala de forma coherente en `tokens.css` (`data-paleta`), `site.webmanifest`, `favicon.svg`, `<meta name="theme-color">` y `scripts/generar-og.mjs`:

| Identificador (`data-paleta`) | Estilo / Rubro ideal | Fondo | Superficie | Texto | Acento principal |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`editorial-terracota`** | Editorial, gastronomía, estudio creativo | `#FAF8F5` | `#FFFFFF` | `#18181B` | `#C85A32` (Terracota) |
| **`corporativo-cobalto`** | B2B, consultoría, SaaS institucional | `#F8FAFC` | `#FFFFFF` | `#0F172A` | `#1D4ED8` (Azul Cobalto) |
| **`industrial-ambar`** | Ingeniería, logística, dev-tools oscuros | `#0B0D10` | `#141820` | `#F3F4F6` | `#D97706` (Ámbar / Oro técnico) |
| **`lujo-burdeos`** | Moda, inmobiliaria premium, cultura | `#FBF9F6` | `#FFFFFF` | `#1F171A` | `#881337` (Burdeos / Vino) |
| **`fintech-oceano`** | Fintech, analítica, ciberseguridad | `#09111E` | `#101D32` | `#F1F5F9` | `#0284C7` (Cian Acero) |
| **`estudio-carmesi`** | Agencias, eventos, producto digital | `#121215` | `#1B1B20` | `#FAFAFA` | `#E11D48` (Carmesí vivo) |
| **`monocromo-suizo`** | Arquitectura, portfolio minimalista | `#FFFFFF` | `#F4F4F5` | `#09090B` | `#18181B` (Tinta negra) |
| **`botanico-oliva`** | Agro, bienestar, eco *(solo si aplica al rubro)* | `#F7F7F2` | `#FFFFFF` | `#1C241E` | `#3F6212` (Oliva profundo) |

### Regla de proporción cromática (`60 / 30 / 10`)
- **60% Neutro base** (fondo principal y aire visual).
- **30% Superficies y tipografía** (tarjetas, bordes finos `1px`, jerarquía de texto).
- **10% Color de acento** (CTA principal, enlaces activos, foco de teclado e indicadores clave — nunca pintes toda la pantalla con el color de acento).

---

## 3. Extra #1: *Taste* (Referencias de Diseño)

Un sitio hecho por IA se delata en 2 segundos por sus clichés. **Elimina estos patrones por defecto:**

| ❌ Cliché típico de IA (Prohibido) | ✅ Criterio *Taste* (Profesional) |
| :--- | :--- |
| Todas las webs en verde esmeralda o morado neón por defecto | Paleta intencional elegida entre una gama variada y acorde a la marca |
| 3 tarjetas idénticas en fila con icono en círculo arriba | Layouts asimétricos (Bento, editorial, split-screen, listas con ritmo) |
| Tipografía genérica sin contraste (`Inter` para todo en el mismo peso) | Pareja tipográfica con carácter (ej. Display con personalidad + Sans legible o Mono para datos) |
| Textos de relleno robóticos ("Potencia tu futuro con IA revolucionaria") | Copy concreto, directo, orientado a beneficios reales y en español natural |
| Sombras difusas enormes y bordes arcoíris en todas las cajas | Bordes finos `1px` sutiles, contraste limpio, elevación discreta y funcional |
| Emojis usados como iconos de interfaz en botones y menús | Iconografía vectorial consistente (Lucide, Phosphor, Heroicons o SVG propios) |

---

## 4. Reglas de Tipografía y Ritmo Visual

- **Escala tipográfica clara:** El `h1` debe dominar visualmente (ej. `clamp(2.25rem, 5vw, 4.25rem)` con `letter-spacing: -0.03em` y `line-height: 1.05`).
- **Ancho de lectura:** Los párrafos descriptivos no deben superar `60ch–68ch` para que sean cómodos de leer.
- **Espaciado generoso (aire):** Usa una escala consistente (`4px / 8px / 16px / 24px / 48px / 80px / 120px`). El espacio en blanco es diseño, no espacio desperdiciado.
- **Contraste de superficies:** Alterna secciones claras/oscuras o cambia la densidad visual entre bloques para mantener el interés al navegar.
