#!/usr/bin/env node
/**
 * Генерация производных файлов для портфолио (public/works/):
 *  - thumbs/<name>.jpg — превью высотой 720px
 *  - <name>.webp и thumbs/<name>.webp — webp-версии
 *
 * Использование: положите новые фото в public/works/ (именование
 * NN-TRANSLIT-OPISANIE.jpg, см. docs/works-photos.md), затем:
 *   npm run thumbs
 *
 * Запускается локально при добавлении фото; на проде не выполняется.
 */
import { readdir, mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const WORKS_DIR = path.resolve(import.meta.dirname, "../public/works");
const THUMBS_DIR = path.join(WORKS_DIR, "thumbs");

const THUMB_HEIGHT = 720;
const JPEG_QUALITY = 80;
const WEBP_QUALITY = 80;

await mkdir(THUMBS_DIR, { recursive: true });

const files = (await readdir(WORKS_DIR)).filter((f) => /\.(jpe?g|png)$/i.test(f));

if (!files.length) {
  console.log("В public/works/ нет изображений.");
  process.exit(0);
}

for (const file of files) {
  const src = path.join(WORKS_DIR, file);
  const base = file.replace(/\.(jpe?g|png)$/i, "");

  // 1. Превью (jpg)
  await sharp(src)
    .resize({ height: THUMB_HEIGHT, withoutEnlargement: true })
    .jpeg({ quality: JPEG_QUALITY, progressive: true, mozjpeg: true })
    .toFile(path.join(THUMBS_DIR, `${base}.jpg`));

  // 2. Webp полного фото
  await sharp(src)
    .webp({ quality: WEBP_QUALITY })
    .toFile(path.join(WORKS_DIR, `${base}.webp`));

  // 3. Webp превью
  await sharp(path.join(THUMBS_DIR, `${base}.jpg`))
    .webp({ quality: WEBP_QUALITY })
    .toFile(path.join(THUMBS_DIR, `${base}.webp`));

  console.log("✓", file);
}

console.log(`\nГотово: ${files.length} фото → thumbs + webp.`);
