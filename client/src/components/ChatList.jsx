import React, { useContext, useState } from 'react'
import ChatContext from '../context/ChatContext'

export default function ChatList(){
  const { state, createChat, setActive, deleteChat, renameChat } = useContext(ChatContext)
  const [q, setQ] = useState('')
  const [renaming, setRenaming] = useState(null)
  const [newTitle, setNewTitle] = useState('')

  const filtered = state.chats.filter(c => c.title.toLowerCase().includes(q.toLowerCase()) || c.messages.some(m=>m.text?.toLowerCase().includes(q.toLowerCase())))

  return (
    <div className="bg-white p-4 rounded shadow h-[75vh] flex flex-col">
      <div className="flex items-center gap-2 mb-3">
        <button onClick={()=>{ const c = createChat(); setActive(c.id)}} className="flex-1 py-2 bg-emerald-600 text-white rounded">New Chat</button>
      </div>
      <input placeholder="Search chats or messages" value={q} onChange={e=>setQ(e.target.value)} className="w-full p-2 border rounded mb-3" />
      <div className="flex-1 overflow-auto">
        {filtered.map(c => (
          <div key={c.id} className={`p-2 rounded mb-2 cursor-pointer border ${state.activeId===c.id? 'bg-slate-100 border-slate-300': 'bg-white'}`}>
            <div className="flex justify-between items-center">
              {renaming===c.id ? (
                <div className="flex-1">
                  <input className="w-full p-1 border" value={newTitle} onChange={e=>setNewTitle(e.target.value)} />
                  <div className="flex gap-2 mt-1">
                    <button onClick={()=>{ renameChat(c.id, newTitle); setRenaming(null)}} className="px-2 py-1 bg-blue-600 text-white">Save</button>
                    <button onClick={()=>setRenaming(null)} className="px-2 py-1 bg-gray-200">Cancel</button>
                  </div>
                </div>
              ) : (
                <div className="flex-1" onClick={()=>setActive(c.id)}>
                  <div className="font-semibold">{c.title}</div>
                  <div className="text-xs text-slate-500">{c.messages?.slice(-1)[0]?.text?.slice(0,80) || 'No messages yet'}</div>
                </div>
              )}
              <div className="ml-2 flex flex-col gap-1">
                <button onClick={()=>{ setRenaming(c.id); setNewTitle(c.title)}} className="text-xs text-amber-600">Rename</button>
                <button onClick={()=>{ if(confirm('Delete chat?')) deleteChat(c.id) }} className="text-xs text-rose-600">Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
