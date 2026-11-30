import { copyFile, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

import chromium from '@sparticuz/chromium';
import puppeteer from 'puppeteer-core';

const output = new URL('./dist/', import.meta.url);
const html = new URL('index.html', output);
const pdf = new URL('curriculo-renan-mulinari.pdf', output);

await mkdir(output, { recursive: true });
await copyFile(new URL('./index.html', import.meta.url), html);

chromium.setGraphicsMode = false;
const browser = await puppeteer.launch({
  args: chromium.args,
  executablePath: await chromium.executablePath(),
  headless: 'shell',
});

try {
  const page = await browser.newPage();
  await page.goto(html.href, { waitUntil: 'load' });
  await page.pdf({
    path: fileURLToPath(pdf),
    format: 'A4',
    preferCSSPageSize: true,
    printBackground: true,
    waitForFonts: true,
  });
} finally {
  await browser.close();
}

console.log('Currículo gerado a partir de index.html.');
