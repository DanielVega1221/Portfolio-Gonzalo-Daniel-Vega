/**
 * Genera public/favicon.ico a partir del SVG de la marca (la letra G).
 *
 * Google elige el icono de los resultados de búsqueda primero desde
 * /favicon.ico en la raíz. Sin ese archivo, termina usando el
 * apple-touch-icon (la foto), que es lo que queremos conservar para iOS
 * y para los previews. Generar el ICO acá deja cada imagen en su lugar.
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const PUBLIC = path.resolve('public');
const SRC = path.join(PUBLIC, 'favicon.svg');
const OUT = path.join(PUBLIC, 'favicon.ico');
const SIZES = [16, 32, 48];

const svg = await fs.readFile(SRC);
const icons = await Promise.all(
  SIZES.map(async (size) => ({
    size,
    data: await sharp(svg).resize(size, size).png().toBuffer(),
  })),
);

// ICO: cabecera de 6 bytes + 16 bytes por entrada + los PNG embebidos.
const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(icons.length, 4);

let offset = header.length + 16 * icons.length;
const entries = icons.map(({ size, data }) => {
  const entry = Buffer.alloc(16);
  entry.writeUInt8(size, 0);
  entry.writeUInt8(size, 1);
  entry.writeUInt8(0, 2); // sin paleta
  entry.writeUInt8(0, 3); // reservado
  entry.writeUInt16LE(1, 4); // planos de color
  entry.writeUInt16LE(32, 6); // bits por píxel
  entry.writeUInt32LE(data.length, 8);
  entry.writeUInt32LE(offset, 12);
  offset += data.length;
  return entry;
});

await fs.writeFile(OUT, Buffer.concat([header, ...entries, ...icons.map((icon) => icon.data)]));
console.log(`favicon.ico generado (${SIZES.join(', ')} px)`);
