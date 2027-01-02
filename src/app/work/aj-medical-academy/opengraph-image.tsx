import { ImageResponse } from 'next/og'
import { PALETTE } from '../../site'

export const alt = 'AJ Medical Academy: a mock exam that survives a lost connection'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

/* The exam's question grid with 14 answered, as in the test on the page. */
export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 56, background: PALETTE.black, color: PALETTE.sand }}>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 104, lineHeight: 1, letterSpacing: -5 }}>AJ Medical Academy</div>
          <div style={{ fontSize: 34, marginTop: 20 }}>A mock exam that survives a lost connection</div>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14 }}>
          {Array.from({ length: 36 }, (_, index) => (
            <div
              key={index}
              style={{
                width: 77, height: 77, borderRadius: 12, fontSize: 28, display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: index < 14 ? PALETTE.sand : PALETTE.surface,
                color: index < 14 ? PALETTE.black : PALETTE.muted,
              }}
            >
              {index + 1}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  )
}
