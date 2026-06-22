import React from 'react'
import { Link } from 'react-router-dom'
import ChatList from './ChatList'

export default function Sidebar(){
  return (
    <aside className="w-full md:w-64">
      <div className="bg-white p-4 rounded shadow space-y-3">
        <Link to="/assessments/new" className="w-full block text-center py-2 bg-emerald-600 text-white rounded">New Assessment</Link>
        <Link to="/" className="w-full block text-center py-2 bg-slate-200 text-slate-800 rounded">Chats</Link>
        <Link to="/dashboard" className="w-full block text-center py-2 bg-slate-200 text-slate-800 rounded">Dashboard</Link>
      </div>
      <div className="mt-4">
        <ChatList />
      </div>
    </aside>
  )
}
