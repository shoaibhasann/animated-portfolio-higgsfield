import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'

export const alt = 'Shoaib Ansari, freelance Next.js developer in Delhi'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function OgImage() {
  const photo = await readFile(join(process.cwd(), 'public/portrait-og-2.jpg'), 'base64')
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: '#0a0a0a', color: '#d8ccb8' }}>
        <div style={{ width: 650, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: 56 }}>
          <div style={{ fontSize: 120, lineHeight: 0.95, letterSpacing: -5 }}>Shoaib Ansari</div>
          <div style={{ fontSize: 34, lineHeight: 1.35, marginTop: 32 }}>I build websites that people find on Google.</div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`data:image/jpeg;base64,${photo}`} width={550} height={630} style={{ objectFit: 'cover' }} alt="" />
      </div>
    ),
    size,
  )
}
