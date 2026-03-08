'use client'

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

const data = [
  { month: 'Jan', netWorth: 62000, assets: 110000, debt: 48000 },
  { month: 'Feb', netWorth: 64500, assets: 112000, debt: 47500 },
  { month: 'Mar', netWorth: 66200, assets: 114000, debt: 47800 },
  { month: 'Apr', netWorth: 68900, assets: 116000, debt: 47100 },
  { month: 'May', netWorth: 70500, assets: 118000, debt: 47500 },
  { month: 'Jun', netWorth: 72100, assets: 120000, debt: 47900 },
  { month: 'Jul', netWorth: 74300, assets: 121500, debt: 47200 },
  { month: 'Aug', netWorth: 75800, assets: 123000, debt: 47200 },
  { month: 'Sep', netWorth: 77200, assets: 124500, debt: 47300 },
  { month: 'Oct', netWorth: 78100, assets: 125800, debt: 47700 },
  { month: 'Nov', netWorth: 79000, assets: 126500, debt: 47500 },
  { month: 'Dec', netWorth: 79500, assets: 124500, debt: 45000 },
]

export function OverviewChart() {
  return (
    <ResponsiveContainer width="100%" height={400}>
      <LineChart data={data} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
        <XAxis dataKey="month" stroke="var(--muted-foreground)" />
        <YAxis stroke="var(--muted-foreground)" />
        <Tooltip 
          contentStyle={{
            backgroundColor: 'var(--card)',
            border: `1px solid var(--border)`,
            borderRadius: '0.5rem',
          }}
          labelStyle={{ color: 'var(--foreground)' }}
        />
        <Legend />
        <Line 
          type="monotone" 
          dataKey="netWorth" 
          stroke="var(--primary)" 
          strokeWidth={2}
          dot={{ fill: 'var(--primary)', r: 4 }}
          activeDot={{ r: 6 }}
          name="Net Worth"
        />
        <Line 
          type="monotone" 
          dataKey="assets" 
          stroke="var(--accent)" 
          strokeWidth={2}
          dot={{ fill: 'var(--accent)', r: 4 }}
          activeDot={{ r: 6 }}
          name="Total Assets"
        />
        <Line 
          type="monotone" 
          dataKey="debt" 
          stroke="var(--destructive)" 
          strokeWidth={2}
          dot={{ fill: 'var(--destructive)', r: 4 }}
          activeDot={{ r: 6 }}
          name="Total Debt"
        />
      </LineChart>
    </ResponsiveContainer>
  )
}
