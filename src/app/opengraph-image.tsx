import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'
import { PALETTE, TITLE } from './site'

export const alt = TITLE
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function OgImage() {
  const photo = await readFile(join(process.cwd(), 'public/portrait-og.jpg'), 'base64')
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: PALETTE.black, color: PALETTE.sand }}>
        <div style={{ width: 650, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: 56 }}>
          <div style={{ fontSize: 120, lineHeight: 0.95, letterSpacing: -5 }}>Shoaib Ansari</div>
          <div style={{ display: 'flex', flexDirection: 'column', fontSize: 44, lineHeight: 1.2, letterSpacing: -1, marginTop: 32 }}>
            <span>Full-stack developer</span>
            <span>and AI builder</span>
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`data:image/jpeg;base64,${photo}`} width={550} height={630} style={{ objectFit: 'cover' }} alt="" />
      </div>
    ),
    size,
  )
}
