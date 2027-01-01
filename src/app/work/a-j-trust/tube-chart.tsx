'use client'

import { LabelList, Line, LineChart, ResponsiveContainer, XAxis, YAxis } from 'recharts'
import type { Clicks } from '../clicks-chart'

/* Each number stands on the side of its point where the tube does not pass. */
const PLACES = ['above', 'below', 'left', 'left', 'peak', 'below', 'below', 'above', 'end'] as const
const OFFSETS = {
  above: { dx: 0, dy: -20, textAnchor: 'middle' },
  left: { dx: -18, dy: -6, textAnchor: 'end' },
  below: { dx: 0, dy: 36, textAnchor: 'middle' },
  end: { dx: 0, dy: 54, textAnchor: 'middle' },
  peak: { dx: 0, dy: -28, textAnchor: 'middle' },
} as const

/* The stethoscope tube from the suitcase drawing, laid through the clicks of every month. */
export function TubeChart({ data }: { data: Clicks[] }) {
  return (
    <div className="tube h-[24rem] lg:h-[36rem]" aria-hidden="true">
      <ResponsiveContainer initialDimension={{ width: 1232, height: 576 }}>
        <LineChart data={data} margin={{ top: 0, right: 0, bottom: 0, left: 0 }} accessibilityLayer={false}>
          <XAxis
            dataKey="name"
            tickFormatter={(_, index) => data[index].short}
            interval={0}
            padding={{ left: 20, right: 28 }}
            axisLine={{ stroke: 'var(--line)' }}
            tickLine={false}
            tickMargin={10}
            height={36}
            tick={{ fontFamily: 'inherit', fill: 'var(--muted)' }}
          />
          <YAxis hide domain={[0, 'dataMax']} padding={{ top: 110, bottom: 44 }} />
          {['tube-edge', 'tube-fill', 'tube-light'].map((part) => (
            <Line key={part} dataKey="clicks" type="monotone" className={part} dot={false} activeDot={false} isAnimationActive={false} />
          ))}
          <Line
            dataKey="clicks"
            stroke="none"
            activeDot={false}
            isAnimationActive={false}
            dot={({ cx, cy, index }) =>
              index === data.length - 1 ? (
                <g key={index} className="tube-end" style={{ transformOrigin: `${cx}px ${cy}px` }}>
                  <circle cx={cx} cy={cy} r={24} className="fill-sand stroke-ink" strokeWidth={2.5} />
                  <circle cx={cx} cy={cy} r={17} className="fill-accent stroke-ink" strokeWidth={2} />
                  <circle cx={cx} cy={cy} r={6} className="fill-sand stroke-ink" strokeWidth={2} />
                </g>
              ) : (
                <g key={index} />
              )
            }
          >
            <LabelList
              dataKey="clicks"
              content={({ x, y, value, index = 0 }) => {
                const place = PLACES[index]
                return (
                  <text x={Number(x)} y={Number(y)} {...OFFSETS[place]} className={place === 'peak' ? 'tube-peak' : 'tube-number'}>
                    {Number(value).toLocaleString('en-IN')}
                  </text>
                )
              }}
            />
          </Line>
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
