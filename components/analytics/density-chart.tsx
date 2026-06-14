'use client'

import { PieChart, Pie, Cell, Legend, Tooltip, ResponsiveContainer } from 'recharts'

const data = [
  { name: 'Low', value: 35 },
  { name: 'Medium', value: 45 },
  { name: 'High', value: 15 },
  { name: 'Critical', value: 5 },
]

const COLORS = ['#10b981', '#f59e0b', '#ef4444', '#7c2d12']

export function DensityChart() {
  return (
    <div className="dashboard-card p-6">
      <h3 className="text-lg font-semibold text-white mb-4">Density Distribution</h3>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie data={data} cx="50%" cy="50%" labelLine={false} label={(entry) => entry.name} outerRadius={100} fill="#8884d8" dataKey="value">
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #22d3ee' }} />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}
