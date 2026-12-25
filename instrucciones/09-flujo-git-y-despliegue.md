# 09 — Flujo Git, Ramas (`avance`, `main`, `produccion`) y Commits Obligatorios

> **Objetivo:** Mantener un historial limpio, trazable y seguro en todos los proyectos, asegurando que ninguna edición hecha por la IA quede sin respaldar en el repositorio remoto.

---

## 1. Estructura Obligatoria de Ramas

Todo proyecto gestionado con **InstruccionesWeb** debe trabajar con tres ramas principales:

| Rama | Propósito | Cuándo usarla |
| :--- | :--- | :--- |
| **`avance`** | Desarrollo activo e iteraciones diarias | Rama de trabajo continuo para nuevas funcionalidades, ajustes UI y pruebas |
| **`main`** | Integración estable (Staging / Pre-producción) | Recibe cambios probados desde `avance` tras pasar Playwright y build |
| **`produccion`** | Código en producción | Solo recibe merges desde `main` cuando el sitio está 100% validado y listo para publicar |

### Creación inicial de ramas (si el repo es nuevo)
```bash
git branch -M main
git push -u origin main
git checkout -b avance && git push -u origin avance
git checkout -b produccion && git push -u origin produccion
git checkout avance
```

---

## 2. Regla Innegociable: Commit y Push de Toda Edición

**Toda edición realizada en el código o documentación DEBE terminar con `commit` y `push`.**

1. **Nunca dejes cambios sueltos sin commit** al finalizar una tarea o responder al usuario (salvo que el usuario pida explícitamente no hacer commit/push).
2. **Verifica antes de hacer commit:**
   - Que `CONTEXTO.md` y `BITACORA.md` estén actualizados.
   - Que no haya archivos `.env` con secretos, `node_modules/` ni código ofensivo/CLI externo en el bundle.
   - Que el build, el checklist de [`10-ciberseguridad-y-auditoria.md`](./10-ciberseguridad-y-auditoria.md) y Playwright estén en verde si se modificó código del sitio.
3. **Mensajes de commit claros en español** (formato *Conventional Commits*):
   - `feat: agregar sección de precios responsive y toggle de moneda`
   - `fix: corregir desbordamiento horizontal de tabla en móvil 390px`
   - `style: ajustar curvas de animación Emil Kowalski en modales`
   - `docs: actualizar BITACORA.md y CONTEXTO.md`
4. **Flujo estándar de cierre de tarea:**
   ```bash
   git status
   git add -A
   git commit -m "tipo: descripción clara en español"
   git push origin <rama-actual>
   ```
5. **Promoción entre ramas:**
   - Cuando una funcionalidad en `avance` pasa todas las pruebas, se fusiona en `main` (`git merge avance`) y se hace `git push origin main`.
   - Cuando `main` está lista para salir al público, se fusiona en `produccion` (`git merge main`) y se hace `git push origin produccion`.
