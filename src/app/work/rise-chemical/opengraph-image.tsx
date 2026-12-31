import { ImageResponse } from 'next/og'
import { WEEKS } from './weeks'

export const alt = 'Rise Chemical: Google clicks went from 108 in four weeks to 195 in the next four'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OgImage() {
  const peak = Math.max(...WEEKS.map((week) => week.clicks))

  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 56, background: '#0a0a0a', color: '#d8ccb8' }}>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 112, lineHeight: 1, letterSpacing: -5 }}>Rise Chemical</div>
          <div style={{ fontSize: 34, marginTop: 20 }}>108 Google clicks in four weeks, 195 in the next four</div>
        </div>
        <div style={{ display: 'flex', alignItems: 'flex-end', height: 280 }}>
          {WEEKS.map((week) => (
            <div
              key={week.name}
              style={{
                flex: 1,
                marginRight: 16,
                height: Math.round((week.clicks / peak) * 280),
                borderRadius: '8px 8px 0 0',
                background: week.clicks === peak ? '#d8ccb8' : '#7a7061',
              }}
            />
          ))}
        </div>
      </div>
    ),
    size,
  )
}
