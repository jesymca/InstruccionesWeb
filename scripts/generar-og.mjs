/**
 * Generador automático de miniatura Open Graph (1200x630) usando Playwright.
 * Permite crear imágenes sociales nítidas con el título, descripción y colores
 * del proyecto sin depender de herramientas externas pesadas.
 *
 * Uso:
 *   node scripts/generar-og.mjs "Mi Producto" "Descripción clara del sitio" "#0F172A" "#10B981" "./public/og-image.png"
 */

import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

/**
 * Clase encargada de renderizar la tarjeta Open Graph en formato PNG 1200x630.
 */
class GeneradorOG {
  /**
   * Configura los parámetros visuales de la miniatura social.
   * @param {object} opciones - Datos de marca y ruta de salida.
   */
  constructor({ titulo, subtitulo, colorFondo, colorAcento, rutaSalida }) {
    this.titulo = titulo || 'Sitio Web Profesional';
    this.subtitulo = subtitulo || 'Diseñado con criterio humano, rendimiento y detalle.';
    this.colorFondo = colorFondo || '#0B0D10';
    this.colorAcento = colorAcento || '#10B981';
    this.rutaSalida = rutaSalida || './public/og-image.png';
  }

  /**
   * Construye el HTML estilizado de 1200x630 píxeles.
   * @returns {string} Documento HTML completo para capturar.
   */
  construirHtml() {
    return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      width: 1200px;
      height: 630px;
      background: ${this.colorFondo};
      color: #F8FAFC;
      font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      padding: 72px 84px;
      position: relative;
      overflow: hidden;
    }
    .brillo {
      position: absolute;
      top: -180px;
      right: -120px;
      width: 560px;
      height: 560px;
      border-radius: 50%;
      background: radial-gradient(circle, ${this.colorAcento}33 0%, transparent 70%);
      pointer-events: none;
    }
    .insignia {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      font-size: 20px;
      font-weight: 600;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      color: ${this.colorAcento};
    }
    .punto {
      width: 12px;
      height: 12px;
      border-radius: 50%;
      background: ${this.colorAcento};
    }
    .contenido {
      max-width: 960px;
      z-index: 1;
    }
    h1 {
      font-size: 72px;
      line-height: 1.06;
      letter-spacing: -0.03em;
      font-weight: 800;
      margin-bottom: 24px;
    }
    p {
      font-size: 30px;
      line-height: 1.4;
      color: #CBD5E1;
      max-width: 820px;
    }
    .pie {
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-top: 1px solid rgba(255, 255, 255, 0.14);
      padding-top: 28px;
      font-size: 22px;
      color: #94A3B8;
      z-index: 1;
    }
  </style>
</head>
<body>
  <div class="brillo"></div>
  <div class="insignia"><span class="punto"></span><span>Sitio Oficial</span></div>
  <div class="contenido">
    <h1>${this.escaparHtml(this.titulo)}</h1>
    <p>${this.escaparHtml(this.subtitulo)}</p>
  </div>
  <div class="pie">
    <span>Vista previa para redes sociales</span>
    <span>1200 × 630</span>
  </div>
</body>
</html>`;
  }

  /**
   * Escapa caracteres especiales HTML para evitar rupturas de marcado.
   * @param {string} texto - Texto sin escapar.
   * @returns {string} Texto seguro para HTML.
   */
  escaparHtml(texto) {
    return String(texto)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /**
   * Renderiza el HTML en Chromium y exporta la imagen PNG final.
   */
  async generar() {
    const directorio = path.dirname(this.rutaSalida);
    if (!fs.existsSync(directorio)) {
      fs.mkdirSync(directorio, { recursive: true });
    }

    const navegador = await chromium.launch();
    try {
      const pagina = await navegador.newPage({
        viewport: { width: 1200, height: 630 },
        deviceScaleFactor: 1,
      });
      await pagina.setContent(this.construirHtml(), { waitUntil: 'load' });
      await pagina.screenshot({ path: this.rutaSalida });
      console.log(`✅ Miniatura Open Graph generada en: ${this.rutaSalida}`);
    } finally {
      await navegador.close();
    }
  }
}

// Punto de entrada CLI
const [, , titulo, subtitulo, colorFondo, colorAcento, rutaSalida] = process.argv;
const generador = new GeneradorOG({
  titulo,
  subtitulo,
  colorFondo,
  colorAcento,
  rutaSalida,
});
await generador.generar();
