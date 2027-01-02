import { ImageResponse } from 'next/og'
import { PALETTE } from '../../site'
import { MOST, WEEKS } from './weeks'

export const alt = 'AJSMC: Google showed this Chennai hospital 24,272 times in December 2026'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

/* The rungs of the page, one for each week. */
export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', background: PALETTE.black, color: PALETTE.sand }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: 336, padding: '24px 56px 0' }}>
          {WEEKS.map(([week, shown]) => (
            <div key={week} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: 20 }}>
              <div style={{ width: 20, height: 20, borderRadius: 10, background: PALETTE.coral }} />
              <div style={{ width: 3, height: Math.round((shown / MOST) * 250), background: shown === MOST ? PALETTE.coral : PALETTE.sand }} />
              <div style={{ width: 20, height: 20, borderRadius: 10, background: PALETTE.sand }} />
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', padding: '40px 56px 0' }}>
          <div style={{ fontSize: 112, lineHeight: 1, letterSpacing: -5 }}>AJSMC</div>
          <div style={{ fontSize: 34, marginTop: 20 }}>Google showed this Chennai hospital 24,272 times in December</div>
        </div>
      </div>
    ),
    size,
  )
}
