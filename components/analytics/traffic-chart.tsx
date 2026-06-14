'use client'

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

const data = [
  { hour: '12 AM', traffic: 240 },
  { hour: '2 AM', traffic: 140 },
  { hour: '4 AM', traffic: 220 },
  { hour: '6 AM', traffic: 390 },
  { hour: '8 AM', traffic: 890 },
  { hour: '10 AM', traffic: 1240 },
  { hour: '12 PM', traffic: 1890 },
  { hour: '2 PM', traffic: 1390 },
  { hour: '4 PM', traffic: 1490 },
  { hour: '6 PM', traffic: 2340 },
  { hour: '8 PM', traffic: 1890 },
  { hour: '10 PM', traffic: 1190 },
]

export function TrafficChart() {
  return (
    <div className="dashboard-card p-6">
      <h3 className="text-lg font-semibold text-white mb-4">Hourly Traffic</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <defs>
            <linearGradient id="colorTraffic" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#a78bfa" stopOpacity={0.8} />
              <stop offset="95%" stopColor="#7c3aed" stopOpacity={0.2} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e293b/30" />
          <XAxis dataKey="hour" stroke="#64748b" style={{ fontSize: '12px' }} />
          <YAxis stroke="#64748b" style={{ fontSize: '12px' }} />
          <Tooltip
            contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #a78bfa' }}
            labelStyle={{ color: '#a78bfa' }}
          />
          <Legend />
          <Bar dataKey="traffic" fill="url(#colorTraffic)" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
