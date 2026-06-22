import React from 'react'
import Sidebar from '../components/Sidebar'
import ChartDemo from '../components/ChartDemo'

export default function Dashboard(){
  return (
    <div className="flex gap-6">
      <Sidebar />
      <div className="flex-1">
        <h2 className="text-2xl font-semibold mb-4">Dashboard</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-white rounded shadow"><ChartDemo /></div>
          <div className="p-4 bg-white rounded shadow">Placeholder for recent assessments</div>
        </div>
      </div>
    </div>
  )
}
