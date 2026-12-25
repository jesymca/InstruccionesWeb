/**
 * Componentes UI reutilizables con Programación Orientada a Objetos (POO)
 * para InstruccionesWeb.
 *
 * Incluye:
 *  - ControladorNavigationDrawer (Navigation Drawer / Off-Canvas Slide-over + Hamburger Menu)
 *  - CampoContrasena (Botón obligatorio con icono de ojo para ver/ocultar contraseñas)
 *  - GestorNotificaciones (Toasts accesibles en reemplazo de alert())
 *  - ModalConfirmacion (Diálogo accesible en reemplazo de confirm())
 *
 * Seguridad: construye nodos DOM con createElement/textContent sin usar innerHTML
 * con entradas de usuario para prevenir XSS.
 */

/**
 * Crea un icono SVG vectorial de forma segura mediante createElementNS.
 * @param {string[]} rutas - Lista de valores del atributo `d` de cada `<path>`.
 * @returns {SVGSVGElement} Elemento SVG accesible listo para insertar.
 */
function crearIconoSvg(rutas) {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('width', '20');
  svg.setAttribute('height', '20');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '2');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  svg.setAttribute('aria-hidden', 'true');

  for (const d of rutas) {
    const trazo = document.createElementNS(ns, 'path');
    trazo.setAttribute('d', d);
    svg.appendChild(trazo);
  }
  return svg;
}

/**
 * Controla un Navigation Drawer / Off-Canvas Menu (variante Slide-over con backdrop)
 * disparado por un botón Hamburger Menu.
 * Gestiona atributos ARIA, focus-trap, Escape, clic en backdrop y retorno del foco.
 */
export class ControladorNavigationDrawer {
  /**
   * Inicializa el controlador del cajón de navegación.
   * @param {object} config - Selectores o elementos del drawer.
   * @param {HTMLElement} config.botonAbrir - Botón hamburguesa disparador.
   * @param {HTMLElement} config.drawer - Panel deslizante (`<aside>` o `<nav>`).
   * @param {HTMLElement} config.backdrop - Fondo oscurecido superpuesto.
   * @param {HTMLElement | null} [config.botonCerrar] - Botón interno para cerrar.
   */
  constructor({ botonAbrir, drawer, backdrop, botonCerrar = null }) {
    if (!botonAbrir || !drawer || !backdrop) {
      throw new Error('ControladorNavigationDrawer requiere botonAbrir, drawer y backdrop.');
    }

    this.botonAbrir = botonAbrir;
    this.drawer = drawer;
    this.backdrop = backdrop;
    this.botonCerrar = botonCerrar || drawer.querySelector('[data-drawer-cerrar]');
    this.estaAbierto = false;

    this._manejarTeclado = this._manejarTeclado.bind(this);
    this._vincularEventos();
  }

  /**
   * Configura atributos iniciales y oyentes de interacción.
   */
  _vincularEventos() {
    this.drawer.setAttribute('role', 'dialog');
    this.drawer.setAttribute('aria-modal', 'true');
    this.drawer.setAttribute('aria-hidden', 'true');
    this.botonAbrir.setAttribute('aria-expanded', 'false');

    if (this.drawer.id && !this.botonAbrir.getAttribute('aria-controls')) {
      this.botonAbrir.setAttribute('aria-controls', this.drawer.id);
    }

    this.botonAbrir.addEventListener('click', () => this.alternar());
    this.backdrop.addEventListener('click', () => this.cerrar());

    if (this.botonCerrar) {
      this.botonCerrar.addEventListener('click', () => this.cerrar());
    }

    // Cierra automáticamente al navegar a un enlace interno en móvil
    this.drawer.querySelectorAll('a[href]').forEach((enlace) => {
      enlace.addEventListener('click', () => this.cerrar());
    });
  }

  /**
   * Abre o cierra el drawer según su estado actual.
   */
  alternar() {
    if (this.estaAbierto) {
      this.cerrar();
    } else {
      this.abrir();
    }
  }

  /**
   * Desliza el Navigation Drawer hacia adentro y activa el focus-trap.
   */
  abrir() {
    if (this.estaAbierto) return;
    this.estaAbierto = true;

    this.drawer.classList.add('es-activo');
    this.backdrop.classList.add('es-activo');
    this.drawer.setAttribute('aria-hidden', 'false');
    this.botonAbrir.setAttribute('aria-expanded', 'true');
    document.body.classList.add('drawer-abierto');

    document.addEventListener('keydown', this._manejarTeclado);

    // Mueve el foco al primer elemento enfocable dentro del panel
    const enfocables = this._obtenerEnfocables();
    if (enfocables.length > 0) {
      enfocables[0].focus();
    }
  }

  /**
   * Oculta el Navigation Drawer fuera de pantalla y devuelve el foco al botón hamburguesa.
   */
  cerrar() {
    if (!this.estaAbierto) return;
    this.estaAbierto = false;

    this.drawer.classList.remove('es-activo');
    this.backdrop.classList.remove('es-activo');
    this.drawer.setAttribute('aria-hidden', 'true');
    this.botonAbrir.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('drawer-abierto');

    document.removeEventListener('keydown', this._manejarTeclado);
    this.botonAbrir.focus();
  }

  /**
   * Obtiene los elementos interactivos enfocables dentro del cajón.
   * @returns {HTMLElement[]} Lista ordenada de elementos enfocables.
   */
  _obtenerEnfocables() {
    const selector =
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
    return Array.from(this.drawer.querySelectorAll(selector));
  }

  /**
   * Gestiona cierre con Escape y atrapa Tab/Shift+Tab dentro del drawer abierto.
   * @param {KeyboardEvent} evento - Evento de teclado.
   */
  _manejarTeclado(evento) {
    if (evento.key === 'Escape') {
      evento.preventDefault();
      this.cerrar();
      return;
    }

    if (evento.key !== 'Tab') return;

    const enfocables = this._obtenerEnfocables();
    if (enfocables.length === 0) return;

    const primero = enfocables[0];
    const ultimo = enfocables[enfocables.length - 1];

    if (evento.shiftKey && document.activeElement === primero) {
      evento.preventDefault();
      ultimo.focus();
    } else if (!evento.shiftKey && document.activeElement === ultimo) {
      evento.preventDefault();
      primero.focus();
    }
  }
}

/**
 * Envuelve o mejora un <input type="password"> agregando obligatoriamente
 * el botón interactivo con icono de ojo para mostrar/ocultar la contraseña.
 */
export class CampoContrasena {
  // Trazados SVG para ojo abierto y ojo tachado
  static ICONO_OJO_ABIERTO = [
    'M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z',
    'M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z',
  ];

  static ICONO_OJO_CERRADO = [
    'M10.73 5.08A10.43 10.43 0 0 1 12 5c6.4 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68',
    'M6.61 6.61A13.53 13.53 0 0 0 2 12s3.6 7 10 7a9.74 9.74 0 0 0 5.39-1.61',
    'M9.88 9.88a3 3 0 1 0 4.24 4.24',
    'M3 3l18 18',
  ];

  /**
   * Inicializa el componente sobre un input de contraseña existente.
   * @param {HTMLInputElement} input - Campo `<input type="password">` objetivo.
   */
  constructor(input) {
    if (!input || input.tagName !== 'INPUT') {
      throw new Error('CampoContrasena requiere un elemento <input> válido.');
    }

    this.input = input;
    this.visible = false;
    this.boton = null;

    this._montar();
  }

  /**
   * Inicializa automáticamente todos los campos de contraseña de un contenedor.
   * Garantiza que el botón de ojo siempre se aplique sin excepciones.
   * @param {Document | HTMLElement} [raiz=document] - Nodo raíz donde buscar inputs.
   * @returns {CampoContrasena[]} Instancias creadas.
   */
  static inicializarTodos(raiz = document) {
    const inputs = Array.from(raiz.querySelectorAll('input[type="password"]'));
    return inputs
      .filter((input) => input.dataset.campoContrasenaInicializado !== 'true')
      .map((input) => new CampoContrasena(input));
  }

  /**
   * Crea el contenedor relativo y el botón accesible de alternancia si no existen.
   */
  _montar() {
    this.input.dataset.campoContrasenaInicializado = 'true';
    this.input.classList.add('campo-contrasena__input');

    // Reutiliza el contenedor si ya tiene la clase esperada, o crea uno nuevo
    let contenedor = this.input.parentElement;
    if (!contenedor || !contenedor.classList.contains('campo-contrasena')) {
      if (!this.input.parentNode) {
        throw new Error('CampoContrasena requiere que el <input> esté insertado en el DOM.');
      }
      contenedor = document.createElement('div');
      contenedor.className = 'campo-contrasena';
      this.input.parentNode.insertBefore(contenedor, this.input);
      contenedor.appendChild(this.input);
    }

    // Evita duplicar botones si ya se definió uno en el HTML
    const botonExistente = contenedor.querySelector('[data-toggle-contrasena]');
    if (botonExistente) {
      this.boton = botonExistente;
    } else {
      this.boton = document.createElement('button');
      this.boton.type = 'button';
      this.boton.className = 'campo-contrasena__toggle';
      this.boton.dataset.toggleContrasena = 'true';
      contenedor.appendChild(this.boton);
    }

    this.boton.type = 'button';
    this._actualizarVisual();
    this.boton.addEventListener('click', () => this.alternar());
  }

  /**
   * Alterna entre contraseña oculta (`password`) y visible (`text`).
   */
  alternar() {
    this.visible = !this.visible;
    this.input.type = this.visible ? 'text' : 'password';
    this._actualizarVisual();
  }

  /**
   * Sincroniza icono SVG, aria-label y aria-pressed según el estado actual.
   */
  _actualizarVisual() {
    this.boton.setAttribute(
      'aria-label',
      this.visible ? 'Ocultar contraseña' : 'Mostrar contraseña'
    );
    this.boton.setAttribute('aria-pressed', String(this.visible));

    while (this.boton.firstChild) {
      this.boton.removeChild(this.boton.firstChild);
    }
    const rutas = this.visible
      ? CampoContrasena.ICONO_OJO_CERRADO
      : CampoContrasena.ICONO_OJO_ABIERTO;
    this.boton.appendChild(crearIconoSvg(rutas));
  }
}

/**
 * Reemplazo accesible de window.alert() mediante notificaciones Toast no bloqueantes.
 */
export class GestorNotificaciones {
  /**
   * Inicializa el contenedor único de toasts en el documento.
   */
  constructor() {
    this.contenedor = document.querySelector('.toast-contenedor');
    if (!this.contenedor) {
      this.contenedor = document.createElement('div');
      this.contenedor.className = 'toast-contenedor';
      this.contenedor.setAttribute('aria-live', 'polite');
      this.contenedor.setAttribute('aria-atomic', 'false');
      document.body.appendChild(this.contenedor);
    }
  }

  /**
   * Muestra una notificación temporal segura (texto plano sin innerHTML).
   * @param {string} mensaje - Texto a mostrar al usuario.
   * @param {'info' | 'exito' | 'error' | 'aviso'} [tipo='info'] - Variante visual.
   * @param {number} [duracionMs=4000] - Tiempo antes de cerrarse automáticamente.
   */
  mostrar(mensaje, tipo = 'info', duracionMs = 4000) {
    const toast = document.createElement('div');
    toast.className = `toast toast--${tipo}`;
    toast.setAttribute('role', tipo === 'error' ? 'alert' : 'status');

    const texto = document.createElement('span');
    texto.textContent = mensaje;

    const btnCerrar = document.createElement('button');
    btnCerrar.type = 'button';
    btnCerrar.setAttribute('aria-label', 'Cerrar notificación');
    btnCerrar.textContent = '×';
    btnCerrar.addEventListener('click', () => toast.remove());

    toast.append(texto, btnCerrar);
    this.contenedor.appendChild(toast);

    if (duracionMs > 0) {
      window.setTimeout(() => toast.remove(), duracionMs);
    }
  }
}

/**
 * Reemplazo accesible de window.confirm() mediante diálogo modal con Promesa.
 */
export class ModalConfirmacion {
  /**
   * Solicita confirmación al usuario de manera accesible y devuelve una Promesa.
   * @param {object} opciones - Textos del diálogo.
   * @param {string} opciones.titulo - Título breve de la confirmación.
   * @param {string} opciones.mensaje - Explicación clara del impacto.
   * @param {string} [opciones.textoConfirmar='Confirmar'] - Texto del botón primario.
   * @param {string} [opciones.textoCancelar='Cancelar'] - Texto del botón secundario.
   * @returns {Promise<boolean>} Verdadero si confirma, falso si cancela.
   */
  static solicitar({
    titulo,
    mensaje,
    textoConfirmar = 'Confirmar',
    textoCancelar = 'Cancelar',
  }) {
    const elementoPrevio = document.activeElement;

    return new Promise((resolver) => {
      const backdrop = document.createElement('div');
      backdrop.className = 'modal-backdrop';

      const dialogo = document.createElement('div');
      dialogo.className = 'modal-dialogo';
      dialogo.setAttribute('role', 'dialog');
      dialogo.setAttribute('aria-modal', 'true');

      const h2 = document.createElement('h2');
      h2.id = 'modal-confirmacion-titulo';
      h2.textContent = titulo;
      dialogo.setAttribute('aria-labelledby', h2.id);

      const parrafo = document.createElement('p');
      parrafo.textContent = mensaje;

      const acciones = document.createElement('div');
      acciones.style.display = 'flex';
      acciones.style.justifyContent = 'flex-end';
      acciones.style.gap = '10px';
      acciones.style.marginTop = '20px';

      const btnCancelar = document.createElement('button');
      btnCancelar.type = 'button';
      btnCancelar.textContent = textoCancelar;

      const btnConfirmar = document.createElement('button');
      btnConfirmar.type = 'button';
      btnConfirmar.textContent = textoConfirmar;

      const finalizar = (resultado) => {
        document.removeEventListener('keydown', onKeyDown);
        backdrop.remove();
        if (elementoPrevio && typeof elementoPrevio.focus === 'function') {
          elementoPrevio.focus();
        }
        resolver(resultado);
      };

      const onKeyDown = (evento) => {
        if (evento.key === 'Escape') finalizar(false);
      };

      btnCancelar.addEventListener('click', () => finalizar(false));
      btnConfirmar.addEventListener('click', () => finalizar(true));
      backdrop.addEventListener('click', (evento) => {
        if (evento.target === backdrop) finalizar(false);
      });
      document.addEventListener('keydown', onKeyDown);

      acciones.append(btnCancelar, btnConfirmar);
      dialogo.append(h2, parrafo, acciones);
      backdrop.appendChild(dialogo);
      document.body.appendChild(backdrop);

      btnCancelar.focus();
    });
  }
}
