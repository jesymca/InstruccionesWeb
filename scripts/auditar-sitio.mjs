/**
 * Script reutilizable de auditoría automática con Playwright para InstruccionesWeb.
 * Verifica errores de consola, red, responsive (escritorio y móvil), SEO,
 * imágenes rotas, diálogos nativos prohibidos, Navigation Drawer móvil,
 * interacción real del botón ojo en contraseñas e higiene pasiva de ciberseguridad.
 *
 * Uso:
 *   node scripts/auditar-sitio.mjs http://localhost:3000
 *   node scripts/auditar-sitio.mjs https://staging.tudominio.com --estricto-seguridad
 */

import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

/**
 * Clase encargada de ejecutar la auditoría completa sobre un sitio web real.
 */
class AuditorPlaywright {
  /**
   * Inicializa el auditor con la URL objetivo, opciones y carpeta de capturas.
   * @param {string} urlObjetivo - URL base del sitio a auditar.
   * @param {object} [opciones] - Opciones adicionales de auditoría.
   * @param {string} [opciones.carpetaCapturas='./capturas-qa'] - Ruta de salida para capturas.
   * @param {boolean} [opciones.estrictoSeguridad=false] - Si exige cabeceras HTTP en la respuesta.
   */
  constructor(urlObjetivo, { carpetaCapturas = './capturas-qa', estrictoSeguridad = false } = {}) {
    this.urlObjetivo = urlObjetivo;
    this.carpetaCapturas = carpetaCapturas;
    this.estrictoSeguridad = estrictoSeguridad;
    this.viewports = [
      { nombre: 'escritorio', width: 1440, height: 900 },
      { nombre: 'movil', width: 390, height: 844 },
    ];
    this.erroresTotales = [];
    this.advertenciasTotales = [];
  }

  /**
   * Ejecuta la auditoría en todos los viewports configurados.
   * @returns {Promise<boolean>} Verdadero si el sitio aprueba sin errores críticos.
   */
  async ejecutar() {
    if (!fs.existsSync(this.carpetaCapturas)) {
      fs.mkdirSync(this.carpetaCapturas, { recursive: true });
    }

    const navegador = await chromium.launch();

    try {
      for (const vp of this.viewports) {
        await this.auditarViewport(navegador, vp);
      }
    } finally {
      await navegador.close();
    }

    if (this.advertenciasTotales.length > 0) {
      console.warn('\n⚠️ ADVERTENCIAS (revisar antes de pasar a producción):');
      for (const adv of this.advertenciasTotales) {
        console.warn(`  - ${adv}`);
      }
    }

    if (this.erroresTotales.length > 0) {
      console.error('\n❌ AUDITORÍA FALLIDA. Errores encontrados:');
      for (const err of this.erroresTotales) {
        console.error(`  - ${err}`);
      }
      return false;
    }

    console.log('\n✅ AUDITORÍA APROBADA: 0 errores estructurales, de consola, responsive o seguridad DOM.');
    return true;
  }

  /**
   * Audita un viewport específico (escritorio o móvil).
   * @param {import('playwright').Browser} navegador - Instancia de Chromium.
   * @param {{ nombre: string, width: number, height: number }} vp - Configuración de pantalla.
   */
  async auditarViewport(navegador, vp) {
    console.log(`\n🔍 Auditando viewport ${vp.nombre} (${vp.width}x${vp.height})...`);
    const contexto = await navegador.newContext({
      viewport: { width: vp.width, height: vp.height },
    });
    const pagina = await contexto.newPage();

    const erroresConsola = [];
    const erroresRed = [];
    let dialogoNativoDetectado = false;

    // Escucha errores de consola y excepciones no capturadas
    pagina.on('console', (msg) => {
      if (msg.type() === 'error') erroresConsola.push(msg.text());
    });
    pagina.on('pageerror', (err) => {
      erroresConsola.push(err.message);
    });

    // Detecta recursos con estado HTTP >= 400
    pagina.on('response', (res) => {
      if (res.status() >= 400) {
        erroresRed.push(`${res.status()} en ${res.url()}`);
      }
    });

    // Prohibido usar alert(), confirm() o prompt() nativos
    pagina.on('dialog', async (dialogo) => {
      dialogoNativoDetectado = true;
      await dialogo.dismiss();
    });

    const respuestaPrincipal = await pagina.goto(this.urlObjetivo, { waitUntil: 'networkidle' });

    // Evalúa cabeceras HTTP de seguridad en la respuesta principal (solo una vez en escritorio)
    if (vp.nombre === 'escritorio' && respuestaPrincipal) {
      this.verificarCabecerasSeguridad(respuestaPrincipal.headers());
    }

    // Evalúa estructura DOM, desbordamiento, SEO, imágenes e higiene de seguridad
    const reporte = await pagina.evaluate(() => {
      const desbordamiento =
        document.documentElement.scrollWidth > window.innerWidth;
      const cantidadH1 = document.querySelectorAll('h1').length;
      const titulo = document.title?.trim() || '';
      const metaDesc =
        document.querySelector('meta[name="description"]')?.getAttribute('content') || '';
      const ogImage =
        document.querySelector('meta[property="og:image"]')?.getAttribute('content') || '';
      const favicon =
        document.querySelector('link[rel*="icon"]')?.getAttribute('href') || '';
      const manifest =
        document.querySelector('link[rel="manifest"]')?.getAttribute('href') || '';

      // Verifica que todas las imágenes visibles hayan cargado correctamente
      const imagenesRotas = Array.from(document.querySelectorAll('img'))
        .filter((img) => !img.complete || img.naturalWidth === 0)
        .map((img) => img.src || img.alt || 'imagen sin src');

      // Detecta enlaces target="_blank" sin rel="noopener" (prevención tabnabbing)
      const enlacesInsegurosBlank = Array.from(document.querySelectorAll('a[target="_blank"]'))
        .filter((enlace) => {
          const rel = (enlace.getAttribute('rel') || '').toLowerCase();
          return !rel.includes('noopener');
        })
        .map((enlace) => enlace.getAttribute('href') || '(sin href)');

      // Detecta URIs javascript: prohibidas por seguridad XSS
      const enlacesJavascript = Array.from(document.querySelectorAll('a[href]'))
        .filter((enlace) => (enlace.getAttribute('href') || '').trim().toLowerCase().startsWith('javascript:'))
        .length;

      // Detecta posibles fugas accidentales de secretos en el HTML renderizado
      const htmlCrudo = document.documentElement.outerHTML;
      const posiblesSecretos =
        /-----BEGIN [A-Z ]*PRIVATE KEY-----|DATABASE_URL=|AUTH_SECRET=|STRIPE_SECRET_KEY=/i.test(
          htmlCrudo
        );

      return {
        desbordamiento,
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
        cantidadH1,
        titulo,
        metaDesc,
        ogImage,
        favicon,
        manifest,
        imagenesRotas,
        enlacesInsegurosBlank,
        enlacesJavascript,
        posiblesSecretos,
      };
    });

    // Verifica de forma interactiva que TODO input[type="password"] tenga botón de ojo funcional
    await this.verificarCamposContrasena(pagina, vp.nombre);

    // En móvil, verifica si existe Navigation Drawer / botón hamburguesa funcional
    if (vp.nombre === 'movil') {
      await this.verificarNavigationDrawer(pagina, vp.nombre);
    }

    // Registra errores encontrados en este viewport
    if (erroresConsola.length > 0) {
      this.erroresTotales.push(`[${vp.nombre}] Errores de consola: ${erroresConsola.join(' | ')}`);
    }
    if (erroresRed.length > 0) {
      this.erroresTotales.push(`[${vp.nombre}] Recursos fallidos: ${erroresRed.join(' | ')}`);
    }
    if (dialogoNativoDetectado) {
      this.erroresTotales.push(`[${vp.nombre}] Se detectó alert/confirm/prompt nativo prohibido.`);
    }
    if (reporte.desbordamiento) {
      this.erroresTotales.push(
        `[${vp.nombre}] Desbordamiento horizontal: scrollWidth=${reporte.scrollWidth} > innerWidth=${reporte.innerWidth}`
      );
    }
    if (reporte.cantidadH1 !== 1) {
      this.erroresTotales.push(`[${vp.nombre}] Debe existir exactamente un <h1> (hay ${reporte.cantidadH1}).`);
    }
    if (!reporte.titulo || !reporte.metaDesc) {
      this.erroresTotales.push(`[${vp.nombre}] Falta <title> o <meta name="description">.`);
    }
    if (!reporte.favicon) {
      this.erroresTotales.push(`[${vp.nombre}] Falta <link rel="icon"> (favicon.svg).`);
    }
    if (!reporte.ogImage) {
      this.erroresTotales.push(`[${vp.nombre}] Falta <meta property="og:image"> para redes sociales.`);
    }
    if (!reporte.manifest) {
      this.advertenciasTotales.push(`[${vp.nombre}] Falta <link rel="manifest"> (site.webmanifest).`);
    }
    if (reporte.imagenesRotas.length > 0) {
      this.erroresTotales.push(`[${vp.nombre}] Imágenes rotas: ${reporte.imagenesRotas.join(', ')}`);
    }
    if (reporte.enlacesInsegurosBlank.length > 0) {
      this.erroresTotales.push(
        `[${vp.nombre}] Enlaces target="_blank" sin rel="noopener": ${reporte.enlacesInsegurosBlank.join(', ')}`
      );
    }
    if (reporte.enlacesJavascript > 0) {
      this.erroresTotales.push(
        `[${vp.nombre}] Se detectaron ${reporte.enlacesJavascript} enlace(s) con esquema inseguro javascript:.`
      );
    }
    if (reporte.posiblesSecretos) {
      this.erroresTotales.push(
        `[${vp.nombre}] Posible secreto o clave privada expuesta en el HTML del cliente.`
      );
    }

    // Guarda captura completa de pantalla para inspección visual
    const rutaCaptura = path.join(this.carpetaCapturas, `${vp.nombre}.png`);
    await pagina.screenshot({ path: rutaCaptura, fullPage: true });
    console.log(`📸 Captura guardada en: ${rutaCaptura}`);

    await contexto.close();
  }

  /**
   * Comprueba que todo campo password tenga botón de ojo y alterne realmente entre password y text.
   * @param {import('playwright').Page} pagina - Página activa de Playwright.
   * @param {string} nombreViewport - Nombre del viewport actual.
   */
  async verificarCamposContrasena(pagina, nombreViewport) {
    const inputs = pagina.locator('input[type="password"]');
    const total = await inputs.count();

    for (let i = 0; i < total; i += 1) {
      const input = inputs.nth(i);
      const contenedor = input.locator('..');
      const botonToggle = contenedor
        .locator('button[data-toggle-contrasena], button')
        .first();

      if ((await botonToggle.count()) === 0) {
        this.erroresTotales.push(
          `[${nombreViewport}] El campo de contraseña #${i + 1} no tiene botón de ojo para ver/ocultar.`
        );
        continue;
      }

      // Verifica que sea type="button" para no enviar formularios accidentalmente
      const tipoBoton = await botonToggle.getAttribute('type');
      if (tipoBoton !== 'button') {
        this.erroresTotales.push(
          `[${nombreViewport}] El botón de ojo de la contraseña #${i + 1} debe tener type="button".`
        );
      }

      // Prueba clic real para confirmar que alterna entre password y text
      if (await botonToggle.isVisible()) {
        await botonToggle.click();
        const tipoMostrado = await input.getAttribute('type');
        if (tipoMostrado !== 'text') {
          this.erroresTotales.push(
            `[${nombreViewport}] El botón de ojo #${i + 1} no cambió el input a type="text".`
          );
        } else {
          await botonToggle.click();
          const tipoOculto = await input.getAttribute('type');
          if (tipoOculto !== 'password') {
            this.erroresTotales.push(
              `[${nombreViewport}] El botón de ojo #${i + 1} no restauró el input a type="password".`
            );
          }
        }
      }
    }
  }

  /**
   * Prueba la apertura y cierre del Navigation Drawer / menú hamburguesa en móvil.
   * @param {import('playwright').Page} pagina - Página activa de Playwright.
   * @param {string} nombreViewport - Nombre del viewport actual.
   */
  async verificarNavigationDrawer(pagina, nombreViewport) {
    const disparador = pagina
      .locator('.hamburger-btn, [data-drawer-abrir], button[aria-controls]')
      .first();

    if ((await disparador.count()) === 0 || !(await disparador.isVisible())) {
      return;
    }

    const idDrawer = await disparador.getAttribute('aria-controls');
    await disparador.click();
    await pagina.waitForTimeout(320);

    const expandido = await disparador.getAttribute('aria-expanded');
    if (expandido !== 'true') {
      this.erroresTotales.push(
        `[${nombreViewport}] Al pulsar el botón hamburguesa, aria-expanded debe cambiar a "true".`
      );
    }

    if (idDrawer) {
      const panelVisible = await pagina.locator(`#${idDrawer}`).isVisible();
      if (!panelVisible) {
        this.erroresTotales.push(
          `[${nombreViewport}] El Navigation Drawer (#${idDrawer}) no se mostró visible tras abrirlo.`
        );
      }
    }

    const desbordamientoAbierto = await pagina.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    if (desbordamientoAbierto) {
      this.erroresTotales.push(
        `[${nombreViewport}] El Navigation Drawer abierto provoca desbordamiento horizontal.`
      );
    }

    await pagina.keyboard.press('Escape');
    await pagina.waitForTimeout(320);

    const cerrado = await disparador.getAttribute('aria-expanded');
    if (cerrado === 'true') {
      this.erroresTotales.push(
        `[${nombreViewport}] El Navigation Drawer no se cerró al presionar la tecla Escape.`
      );
    }
  }

  /**
   * Verifica la presencia de cabeceras de seguridad HTTP recomendadas.
   * @param {Record<string, string>} cabeceras - Cabeceras recibidas en minúsculas.
   */
  verificarCabecerasSeguridad(cabeceras) {
    const requeridas = [
      'x-content-type-options',
      'referrer-policy',
      'content-security-policy',
    ];
    const faltantes = requeridas.filter((nombre) => !cabeceras[nombre]);

    if (!cabeceras['x-frame-options'] && !(cabeceras['content-security-policy'] || '').includes('frame-ancestors')) {
      faltantes.push('x-frame-options / frame-ancestors');
    }

    if (faltantes.length > 0) {
      const mensaje = `[seguridad HTTP] Cabeceras faltantes: ${faltantes.join(', ')}`;
      if (this.estrictoSeguridad) {
        this.erroresTotales.push(mensaje);
      } else {
        this.advertenciasTotales.push(
          `${mensaje} (usa --estricto-seguridad para exigirlas en staging/producción)`
        );
      }
    }
  }
}

// Punto de entrada CLI
const args = process.argv.slice(2);
const estrictoSeguridad = args.includes('--estricto-seguridad');
const urlArg = args.find((a) => !a.startsWith('--')) || 'http://localhost:3000';

const auditor = new AuditorPlaywright(urlArg, { estrictoSeguridad });
const exito = await auditor.ejecutar();
process.exit(exito ? 0 : 1);
