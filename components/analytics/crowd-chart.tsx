'use client'

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

const data = [
  { time: '12 AM', count: 240 },
  { time: '3 AM', count: 120 },
  { time: '6 AM', count: 420 },
  { time: '9 AM', count: 890 },
  { time: '12 PM', count: 1240 },
  { time: '3 PM', count: 1890 },
  { time: '6 PM', count: 2340 },
  { time: '9 PM', count: 1890 },
]

export function CrowdChart() {
  return (
    <div className="dashboard-card p-6">
      <h3 className="text-lg font-semibold text-white mb-4">Crowd Count Over Time</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <defs>
            <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.8} />
              <stop offset="95%" stopColor="#06b6d4" stopOpacity={0.1} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e293b/30" />
          <XAxis dataKey="time" stroke="#64748b" style={{ fontSize: '12px' }} />
          <YAxis stroke="#64748b" style={{ fontSize: '12px' }} />
          <Tooltip
            contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #22d3ee' }}
            labelStyle={{ color: '#22d3ee' }}
          />
          <Legend />
          <Line
            type="monotone"
            dataKey="count"
            stroke="#22d3ee"
            strokeWidth={2}
            dot={{ fill: '#22d3ee', r: 4 }}
            activeDot={{ r: 6 }}
            fillOpacity={1}
            fill="url(#colorCount)"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
