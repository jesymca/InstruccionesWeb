/**
 * Script reutilizable de auditoría automática con Playwright para InstruccionesWeb.
 * Verifica errores de consola, red, responsive (escritorio y móvil), SEO,
 * imágenes rotas, diálogos nativos prohibidos y toggle de contraseñas.
 *
 * Uso:
 *   node scripts/auditar-sitio.mjs http://localhost:3000
 */

import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

/**
 * Clase encargada de ejecutar la auditoría completa sobre un sitio web real.
 */
class AuditorPlaywright {
  /**
   * Inicializa el auditor con la URL objetivo y la carpeta de capturas.
   * @param {string} urlObjetivo - URL base del sitio a auditar.
   * @param {string} carpetaCapturas - Ruta donde guardar capturas de verificación.
   */
  constructor(urlObjetivo, carpetaCapturas = './capturas-qa') {
    this.urlObjetivo = urlObjetivo;
    this.carpetaCapturas = carpetaCapturas;
    this.viewports = [
      { nombre: 'escritorio', width: 1440, height: 900 },
      { nombre: 'movil', width: 390, height: 844 },
    ];
    this.erroresTotales = [];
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

    if (this.erroresTotales.length > 0) {
      console.error('\n❌ AUDITORÍA FALLIDA. Errores encontrados:');
      for (const err of this.erroresTotales) {
        console.error(`  - ${err}`);
      }
      return false;
    }

    console.log('\n✅ AUDITORÍA APROBADA: 0 errores estructurales, de consola o responsive.');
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

    await pagina.goto(this.urlObjetivo, { waitUntil: 'networkidle' });

    // Evalúa estructura DOM, desbordamiento, SEO e imágenes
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

      // Verifica que todas las imágenes visibles hayan cargado correctamente
      const imagenesRotas = Array.from(document.querySelectorAll('img'))
        .filter((img) => !img.complete || img.naturalWidth === 0)
        .map((img) => img.src || img.alt || 'imagen sin src');

      // Verifica que los campos de contraseña tengan un botón hermano de alternancia
      const camposClaveSinToggle = Array.from(
        document.querySelectorAll('input[type="password"]')
      ).filter((input) => {
        const contenedor = input.parentElement;
        return !contenedor || !contenedor.querySelector('button');
      }).length;

      return {
        desbordamiento,
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
        cantidadH1,
        titulo,
        metaDesc,
        ogImage,
        favicon,
        imagenesRotas,
        camposClaveSinToggle,
      };
    });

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
    if (reporte.imagenesRotas.length > 0) {
      this.erroresTotales.push(`[${vp.nombre}] Imágenes rotas: ${reporte.imagenesRotas.join(', ')}`);
    }
    if (reporte.camposClaveSinToggle > 0) {
      this.erroresTotales.push(
        `[${vp.nombre}] Hay ${reporte.camposClaveSinToggle} campo(s) de contraseña sin botón de ver/ocultar.`
      );
    }

    // Guarda captura completa de pantalla para inspección visual
    const rutaCaptura = path.join(this.carpetaCapturas, `${vp.nombre}.png`);
    await pagina.screenshot({ path: rutaCaptura, fullPage: true });
    console.log(`📸 Captura guardada en: ${rutaCaptura}`);

    await contexto.close();
  }
}

// Punto de entrada CLI
const urlArg = process.argv[2] || 'http://localhost:3000';
const auditor = new AuditorPlaywright(urlArg);
const exito = await auditor.ejecutar();
process.exit(exito ? 0 : 1);
