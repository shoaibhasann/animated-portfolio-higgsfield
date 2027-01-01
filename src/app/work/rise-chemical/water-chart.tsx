'use client'

import { Area, ComposedChart, LabelList, Line, ResponsiveContainer, XAxis, YAxis } from 'recharts'
import type { Clicks } from '../clicks'

/* The clicks of every week are the surface of the water, from one edge of the page to the other. */
export function WaterChart({ data }: { data: Clicks[] }) {
  const last = data.length - 1

  return (
    <div className="water-chart h-64 lg:h-[24rem]" aria-hidden="true">
      <ResponsiveContainer initialDimension={{ width: 1440, height: 384 }}>
        <ComposedChart data={data} margin={{ top: 0, right: 0, bottom: 0, left: 0 }} accessibilityLayer={false}>
          <XAxis dataKey="name" hide />
          <YAxis hide domain={[0, 'dataMax']} padding={{ top: 48 }} />
          <Area dataKey="clicks" type="monotone" className="water-fill" stroke="none" fill="var(--sand)" fillOpacity={1} activeDot={false} isAnimationActive={false} />
          {['water-deep', 'water-under'].map((part) => (
            <Line key={part} dataKey="clicks" type="monotone" className={part} dot={false} activeDot={false} isAnimationActive={false} />
          ))}
          <Line dataKey="clicks" type="monotone" className="water-edge" dot={false} activeDot={false} isAnimationActive={false}>
            <LabelList
              dataKey="clicks"
              content={({ x, y, value, index = 0 }) => (
                <text
                  // Kept off the line: the steep week stands a little to the left, the last one under the surface.
                  x={Number(x) + (index === 0 ? 8 : index === last ? -12 : index === last - 4 ? -10 : 0)}
                  y={Number(y) + (index === last ? 56 : -16)}
                  textAnchor={index === 0 ? 'start' : index === last ? 'end' : 'middle'}
                  className="water-number"
                >
                  {value}
                </text>
              )}
            />
          </Line>
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  )
}
