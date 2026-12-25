/**
 * Generador automático de miniatura Open Graph (1200x630) usando Playwright.
 * Permite crear imágenes sociales nítidas con el título, descripción y colores
 * del proyecto sin depender de herramientas externas pesadas.
 *
 * Uso posicional:
 *   node scripts/generar-og.mjs "Mi Producto" "Descripción clara" "#0F172A" "#1D4ED8" "./public/og-image.png"
 *
 * Uso con paleta curada o flags:
 *   node scripts/generar-og.mjs --paleta editorial-terracota --titulo "Mi Estudio" --subtitulo "Diseño con criterio humano"
 */

import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

/**
 * Catálogo de paletas sincronizadas con instrucciones/01-descubrimiento-y-marca.md.
 */
const PALETAS_CURADAS = {
  'editorial-terracota': { fondo: '#FAF8F5', texto: '#18181B', secundario: '#52525B', acento: '#C85A32' },
  'corporativo-cobalto': { fondo: '#0F172A', texto: '#F8FAFC', secundario: '#CBD5E1', acento: '#2563EB' },
  'industrial-ambar': { fondo: '#0B0D10', texto: '#F3F4F6', secundario: '#9CA3AF', acento: '#D97706' },
  'lujo-burdeos': { fondo: '#FBF9F6', texto: '#1F171A', secundario: '#5C4D52', acento: '#881337' },
  'fintech-oceano': { fondo: '#09111E', texto: '#F1F5F9', secundario: '#94A3B8', acento: '#0284C7' },
  'estudio-carmesi': { fondo: '#121215', texto: '#FAFAFA', secundario: '#A1A1AA', acento: '#E11D48' },
  'monocromo-suizo': { fondo: '#FFFFFF', texto: '#09090B', secundario: '#52525B', acento: '#18181B' },
  'botanico-oliva': { fondo: '#F7F7F2', texto: '#1C241E', secundario: '#4B5A4E', acento: '#3F6212' },
};

/**
 * Clase encargada de renderizar la tarjeta Open Graph en formato PNG 1200x630.
 */
class GeneradorOG {
  /**
   * Configura los parámetros visuales de la miniatura social.
   * @param {object} opciones - Datos de marca y ruta de salida.
   */
  constructor({ titulo, subtitulo, colorFondo, colorAcento, paleta, rutaSalida }) {
    const configPaleta = paleta && PALETAS_CURADAS[paleta] ? PALETAS_CURADAS[paleta] : null;
    const usaFallback = !colorFondo && !colorAcento && !configPaleta;

    if (usaFallback) {
      console.warn(
        '⚠️ No se especificó paleta ni colores personalizados; usando base neutra Corporativo Cobalto. Pasa --paleta o colores HEX del proyecto.'
      );
    }

    this.titulo = titulo || 'Sitio Web Profesional';
    this.subtitulo = subtitulo || 'Diseñado con criterio humano, rendimiento y detalle.';
    this.colorFondo = this.validarColorHex(colorFondo || configPaleta?.fondo, '#0F172A');
    this.colorAcento = this.validarColorHex(colorAcento || configPaleta?.acento, '#2563EB');
    this.colorTexto = this.esColorClaro(this.colorFondo) ? '#18181B' : '#F8FAFC';
    this.colorSecundario = this.esColorClaro(this.colorFondo) ? '#52525B' : '#CBD5E1';
    this.colorLinea = this.esColorClaro(this.colorFondo)
      ? 'rgba(24, 24, 27, 0.14)'
      : 'rgba(255, 255, 255, 0.14)';
    this.rutaSalida = rutaSalida || './public/og-image.png';
  }

  /**
   * Valida que un color tenga formato hexadecimal seguro para evitar inyección CSS.
   * @param {string | undefined} valor - Color candidato.
   * @param {string} respaldo - Color seguro por defecto.
   * @returns {string} Color hexadecimal validado.
   */
  validarColorHex(valor, respaldo) {
    if (typeof valor === 'string' && /^#[0-9a-fA-F]{3,8}$/.test(valor.trim())) {
      return valor.trim();
    }
    return respaldo;
  }

  /**
   * Determina de forma aproximada si un color hexadecimal es claro para ajustar contraste del texto.
   * @param {string} hex - Color hexadecimal de 3 o 6 dígitos.
   * @returns {boolean} Verdadero si el fondo es luminoso.
   */
  esColorClaro(hex) {
    const limpio = hex.replace('#', '');
    const normalizado =
      limpio.length === 3
        ? limpio
            .split('')
            .map((c) => c + c)
            .join('')
        : limpio.slice(0, 6);
    const r = Number.parseInt(normalizado.slice(0, 2), 16);
    const g = Number.parseInt(normalizado.slice(2, 4), 16);
    const b = Number.parseInt(normalizado.slice(4, 6), 16);
    const luminancia = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return luminancia > 0.6;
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
      color: ${this.colorTexto};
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
      color: ${this.colorSecundario};
      max-width: 820px;
    }
    .pie {
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-top: 1px solid ${this.colorLinea};
      padding-top: 28px;
      font-size: 22px;
      color: ${this.colorSecundario};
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
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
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

/**
 * Parsea argumentos CLI en formato --clave valor o posicional clásico.
 * @param {string[]} argv - Lista de argumentos del proceso.
 * @returns {object} Opciones normalizadas para GeneradorOG.
 */
function parsearArgumentos(argv) {
  const args = argv.slice(2);
  if (args.some((a) => a.startsWith('--'))) {
    const opciones = {};
    for (let i = 0; i < args.length; i += 1) {
      const clave = args[i];
      const valor = args[i + 1];
      if (!clave.startsWith('--') || !valor || valor.startsWith('--')) continue;
      const nombre = clave.slice(2);
      if (nombre === 'titulo') opciones.titulo = valor;
      if (nombre === 'subtitulo') opciones.subtitulo = valor;
      if (nombre === 'fondo') opciones.colorFondo = valor;
      if (nombre === 'acento') opciones.colorAcento = valor;
      if (nombre === 'paleta') opciones.paleta = valor;
      if (nombre === 'salida') opciones.rutaSalida = valor;
      i += 1;
    }
    return opciones;
  }

  const [titulo, subtitulo, colorFondo, colorAcento, rutaSalida] = args;
  return { titulo, subtitulo, colorFondo, colorAcento, rutaSalida };
}

// Punto de entrada CLI
const generador = new GeneradorOG(parsearArgumentos(process.argv));
await generador.generar();
