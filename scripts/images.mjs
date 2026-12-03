// Imagens responsivas: cada PNG de capa/captura ganha variantes AVIF e WebP em larguras menores,
// geradas no build. Os PNG originais permanecem intactos como fonte e como fallback do <picture>.
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';

const FORMATS = [
  { type: 'image/avif', ext: 'avif', encode: (image) => image.avif({ quality: 50, effort: 4 }) },
  { type: 'image/webp', ext: 'webp', encode: (image) => image.webp({ quality: 82 }) }
];

// Valores calibrados a partir da largura CSS medida em cada ponto de quebra do layout.
export const COVER_SIZES =
  '(max-width: 680px) calc(100vw - 34px), (max-width: 900px) 420px, (max-width: 1100px) 340px, 360px';
export const SCREENSHOT_SIZES = '(max-width: 680px) calc(100vw - 34px), 860px';
export const ASIDE_COVER_SIZES = '(max-width: 1100px) calc(100vw - 80px), 280px';

const dimCache = new Map();

// Dimensoes do PNG de origem, lidas do cabecalho do arquivo (sem decodificar a imagem).
export function pngDimensions(relSrc) {
  if (dimCache.has(relSrc)) return dimCache.get(relSrc);
  let dims = null;
  try {
    const buf = readFileSync(relSrc.replace(/^\//, ''));
    if (buf.length >= 24 && buf.subarray(0, 8).toString('hex') === '89504e470d0a1a0a') {
      dims = { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
    }
  } catch {
    // Arquivo ausente: o validador do site reporta a referencia quebrada.
  }
  dimCache.set(relSrc, dims);
  return dims;
}

// Larguras geradas: os degraus uteis abaixo da original, mais a original (sem sufixo).
export function variantWidths(srcWidth, steps) {
  const widths = steps.filter((w) => w < srcWidth * 0.85);
  return [...widths, srcWidth];
}

export const variantUrl = (src, ext, width, srcWidth) =>
  src.replace(/\.png$/, width === srcWidth ? `.${ext}` : `-${width}.${ext}`);

// <picture> com AVIF, WebP e PNG; o <img> interno mantem os atributos de layout e de carregamento.
// width/height podem ser informados quando a imagem so existe na saida do build (capas geradas).
export function pictureHtml({ src, alt, sizes, steps, loading = 'lazy', imgAttrs = '', width, height }) {
  const dims = width && height ? { width, height } : pngDimensions(src);
  if (!dims) {
    return `<img alt="${alt}" src="${src}"${imgAttrs}/>`;
  }
  const widths = variantWidths(dims.width, steps);
  const sources = FORMATS.map(
    (f) =>
      `<source type="${f.type}" srcset="${widths
        .map((w) => `${variantUrl(src, f.ext, w, dims.width)} ${w}w`)
        .join(', ')}" sizes="${sizes}"/>`
  ).join('');
  return `<picture>${sources}<img alt="${alt}" src="${src}" width="${dims.width}" height="${dims.height}" loading="${loading}" decoding="async" sizes="${sizes}"${imgAttrs}/></picture>`;
}

// Codifica as variantes de todo PNG dentro dos diretorios de saida informados.
export async function optimizeImages(dist, dirs, stepsFor) {
  const files = [];
  // Varredura recursiva: as capturas ficam em assets/projects/<projeto>/.
  const walk = (rel) => {
    for (const entry of readdirSync(join(dist, rel), { withFileTypes: true })) {
      const child = join(rel, entry.name);
      if (entry.isDirectory()) walk(child);
      else if (/\.png$/i.test(entry.name)) files.push(child);
    }
  };
  for (const dir of dirs) walk(dir);
  let pngBytes = 0;
  const jobs = [];
  for (const rel of files) {
    const input = readFileSync(join(dist, rel));
    pngBytes += input.length;
    const meta = await sharp(input).metadata();
    const steps = stepsFor(rel, meta.width);
    if (!steps) continue;
    for (const w of variantWidths(meta.width, steps)) {
      let image = sharp(input);
      if (w !== meta.width) image = image.resize({ width: w, kernel: 'lanczos3' });
      for (const f of FORMATS) {
        const out = join(dist, variantUrl(rel, f.ext, w, meta.width));
        jobs.push(f.encode(image.clone()).toFile(out));
      }
    }
  }
  const results = await Promise.all(jobs);
  const variantBytes = results.reduce((sum, r) => sum + r.size, 0);
  return { files: files.length, variants: results.length, pngBytes, variantBytes };
}
