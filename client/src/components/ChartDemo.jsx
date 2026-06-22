import React from 'react'
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts'

const pieData = [{ name: 'Low', value: 40 }, { name: 'Medium', value: 30 }, { name: 'High', value: 20 }, { name: 'Critical', value: 10 }]
const COLORS = ['#10b981', '#f59e0b', '#ef4444', '#7f1d1d']

export default function ChartDemo(){
  return (
    <div className="space-y-4">
      <h3 className="font-semibold">Risk Distribution</h3>
      <PieChart width={300} height={200}>
        <Pie data={pieData} dataKey="value" cx="50%" cy="50%" outerRadius={60}>
          {pieData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
      </PieChart>
    </div>
  )
}
