import { createHash } from 'node:crypto'
import { existsSync } from 'node:fs'
import { mkdir, readFile, readdir } from 'node:fs/promises'
import sharp from 'sharp'

const widths = [160, 240, 360, 480, 640, 960, 1440, 1920]
const quality = 83

export async function prepareImages() {
  const manifest: Record<string, { width: number; height: number; srcSet: string }> = {}
  await mkdir('public/optimized', { recursive: true })

  // Process one original at a time to limit memory use on the build server.
  for (const file of await readdir('public/images')) {
    if (!/\.(png|jpe?g)$/i.test(file)) continue
    const src = '/images/' + file
    const input = await readFile('public' + src)
    const hash = createHash('sha256').update(input).update(String(quality)).digest('hex').slice(0, 16)
    const { width, height } = (await sharp(input).metadata()).autoOrient
    const candidates = []
    for (const target of widths) {
      const size = Math.min(width, target)
      const url = `/optimized/${hash}-${size}.webp`
      if (!existsSync('public' + url)) {
        await sharp(input).autoOrient().resize(size).webp({ quality }).toFile('public' + url)
      }
      candidates.push(`${url} ${size}w`)
      if (size === width) break
    }
    manifest[src] = { width, height, srcSet: candidates.join(', ') }
  }
  return manifest
}
