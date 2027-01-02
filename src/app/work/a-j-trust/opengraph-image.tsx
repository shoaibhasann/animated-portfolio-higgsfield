import { ImageResponse } from 'next/og'
import { PALETTE } from '../../site'
import { MONTHS } from './months'

export const alt = 'A J Trust: Google clicks rose from 70 in April 2026 to 1,202 in August'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OgImage() {
  const peak = Math.max(...MONTHS.map((month) => month.clicks))

  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 56, background: PALETTE.black, color: PALETTE.sand }}>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 112, lineHeight: 1, letterSpacing: -5 }}>A J Trust</div>
          <div style={{ fontSize: 34, marginTop: 20 }}>70 Google clicks in April 2026, 1,202 in August</div>
        </div>
        <div style={{ display: 'flex', alignItems: 'flex-end', height: 280 }}>
          {MONTHS.map((month) => (
            <div
              key={month.name}
              style={{
                flex: 1,
                marginRight: 16,
                height: Math.round((month.clicks / peak) * 280),
                borderRadius: '8px 8px 0 0',
                background: month.clicks === peak ? PALETTE.sand : PALETTE.bar,
              }}
            />
          ))}
        </div>
      </div>
    ),
    size,
  )
}
