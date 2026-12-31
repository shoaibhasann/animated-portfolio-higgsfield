'use client'

import { Bar, BarChart, Cell, LabelList, ResponsiveContainer, XAxis } from 'recharts'

/* `short` is the label under the bar and may be empty; `name` is the full period. */
export type Clicks = { short: string; name: string; clicks: number }

const TEXT = { fontSize: 15, fontFamily: 'inherit' }

export function ClicksChart({ data }: { data: Clicks[] }) {
  const peak = Math.max(...data.map((item) => item.clicks))

  return (
    <div className="h-72 lg:h-[26rem]" aria-hidden="true">
      <ResponsiveContainer initialDimension={{ width: 1232, height: 416 }}>
        <BarChart data={data} margin={{ top: 28, right: 0, bottom: 0, left: 0 }} barCategoryGap="14%" accessibilityLayer={false}>
          <XAxis dataKey="name" tickFormatter={(_, index) => data[index].short} interval={0} axisLine={{ stroke: 'var(--line)' }} tickLine={false} tickMargin={10} height={36} tick={{ ...TEXT, fill: 'var(--muted)' }} />
          <Bar dataKey="clicks" radius={[6, 6, 0, 0]} isAnimationActive={false}>
            {data.map((item) => (
              <Cell key={item.name} fill={item.clicks === peak ? 'var(--ink)' : 'var(--bar)'} />
            ))}
            <LabelList dataKey="clicks" position="top" offset={8} formatter={(value) => Number(value).toLocaleString('en-IN')} style={{ ...TEXT, fontWeight: 600, fill: 'var(--ink)' }} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
