// Genera los íconos de la PWA (PNG) a partir del logo de BioScripture.
// Uso: node scripts/generate-pwa-icons.mjs
import { Resvg, initWasm } from '@resvg/resvg-wasm'
import { createRequire } from 'node:module'
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const require = createRequire(import.meta.url)
const outDir = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'icons')
mkdirSync(outDir, { recursive: true })
await initWasm(readFileSync(require.resolve('@resvg/resvg-wasm/index_bg.wasm')))

// Mismo dibujo que BrandLogo.vue (viewBox 40x40).
const glyph = `
  <path d="M9 14.5c2.3-1.3 5-1.9 7.4-1.5 1.2.2 2.3.7 3.1 1.6v14.6c-.8-.7-1.9-1.2-3.1-1.4-2.4-.4-5.1.2-7.4 1.5V14.5Z" fill="white" fill-opacity="0.92"/>
  <path d="M31 14.5c-2.3-1.3-5-1.9-7.4-1.5-1.2.2-2.3.7-3.1 1.6v14.6c.8-.7 1.9-1.2 3.1-1.4 2.4-.4 5.1.2 7.4 1.5V14.5Z" fill="white" fill-opacity="0.78"/>
  <path d="M20 4.6c1.7 1.9 2.6 3.6 2.6 5.2 0 1.55-1.16 2.6-2.6 2.6s-2.6-1.05-2.6-2.6c0-1.6.9-3.3 2.6-5.2Z" fill="url(#f)"/>`
const defs = `<defs>
  <linearGradient id="g" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#146B63"/><stop offset="1" stop-color="#0B3E3D"/></linearGradient>
  <linearGradient id="f" x1="20" y1="4" x2="20" y2="17" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#F3E3B4"/><stop offset="1" stop-color="#C89B3C"/></linearGradient>
</defs>`

// "any": cuadrado redondeado como el logo. "maskable": fondo completo y logo en la zona segura (80%).
const anySvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40">${defs}<rect width="40" height="40" rx="9" fill="url(#g)"/>${glyph}</svg>`
const maskSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40">${defs}<rect width="40" height="40" fill="url(#g)"/><g transform="translate(4 4) scale(0.8)">${glyph}</g></svg>`

const render = (svg, size, name) => {
  const png = new Resvg(svg, { fitTo: { mode: 'width', value: size } }).render().asPng()
  writeFileSync(join(outDir, name), png)
  console.log(`  ✓ ${name}`)
}
render(anySvg, 192, 'icon-192.png')
render(anySvg, 512, 'icon-512.png')
render(maskSvg, 512, 'icon-maskable-512.png')
render(maskSvg, 180, 'apple-touch-icon.png')
