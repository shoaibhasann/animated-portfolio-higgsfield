import { ImageResponse } from 'next/og'
import { PALETTE } from '../../site'

export const alt = 'SoldXP: first line of code on 14 December 2026, first online order on 31 December'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

/* One square for each day from 14 to 31 December; the lit ones are the dates on the page. */
const LIT = [14, 20, 30, 31]

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 56, background: PALETTE.black, color: PALETTE.sand }}>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 104, lineHeight: 1, letterSpacing: -5 }}>SoldXP</div>
          <div style={{ fontSize: 34, marginTop: 20 }}>From first line of code to first online order in 17 days</div>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14 }}>
          {Array.from({ length: 18 }, (_, index) => index + 14).map((day) => (
            <div
              key={day}
              style={{
                width: 108, height: 108, borderRadius: 14, fontSize: 36, display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: LIT.includes(day) ? PALETTE.sand : PALETTE.surface,
                color: LIT.includes(day) ? PALETTE.black : PALETTE.muted,
              }}
            >
              {day}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  )
}
