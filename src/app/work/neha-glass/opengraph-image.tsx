import { ImageResponse } from 'next/og'
import { PALETTE } from '../../site'
import { TOTAL } from './designs'

export const alt = 'Neha Glass: 414 designs and one enquiry for all of them'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

/* One dot for each design in the catalogue. */
export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 56, background: PALETTE.black, color: PALETTE.sand }}>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 112, lineHeight: 1, letterSpacing: -5 }}>Neha Glass</div>
          <div style={{ fontSize: 34, marginTop: 20 }}>414 designs and one enquiry for all of them</div>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {Array.from({ length: TOTAL }, (_, index) => (
            <div key={index} style={{ width: 18, height: 18, borderRadius: 9, background: PALETTE.sand }} />
          ))}
        </div>
      </div>
    ),
    size,
  )
}
