import React, { useContext, useState, useEffect, useRef } from 'react'
import ChatContext from '../context/ChatContext'
import ChatMessage from './ChatMessage'
import axios from 'axios'

export default function ChatWindow(){
  const { state, addMessage } = useContext(ChatContext)
  const chat = state.chats.find(c=>c.id===state.activeId)
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef()

  useEffect(()=>{ setInput('') }, [state.activeId])
  useEffect(()=>{ bottomRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [chat?.messages?.length])

  const send = async (e) => {
    e.preventDefault()
    if (!input.trim()) return
    const userMsg = { id: Date.now(), role: 'user', text: input, createdAt: Date.now() }
    addMessage(chat.id, userMsg)
    setInput('')
    setLoading(true)
    try{
      // attempt backend analysis if token exists
      const token = localStorage.getItem('token')
      if (token){
        const res = await axios.post('/assessments', { inputText: userMsg.text, title: chat.title }, { headers: { Authorization: `Bearer ${token}` } })
        const report = res.data.report
        const assistantText = `Assessment Result — Overall: ${report?.overall?.percentage || report?.overall?.percentage === 0 ? report.overall.percentage + '%' : 'N/A'} Level: ${report?.overall?.level || 'N/A'}\nHighlights: ${(report?.highlights || []).join('; ')}`
        const assistantMsg = { id: Date.now()+1, role: 'assistant', text: assistantText, createdAt: Date.now() }
        addMessage(chat.id, assistantMsg)
      } else {
        // fallback stub response
        const assistantMsg = { id: Date.now()+1, role: 'assistant', text: '(stub) Received your message and generated a preliminary assessment. Connect backend to enable real analysis.', createdAt: Date.now() }
        addMessage(chat.id, assistantMsg)
      }
    }catch(err){
      const assistantMsg = { id: Date.now()+1, role: 'assistant', text: '(error) Failed to analyze: ' + (err.response?.data?.error || err.message), createdAt: Date.now() }
      addMessage(chat.id, assistantMsg)
    }finally{ setLoading(false) }
  }

  if (!chat) return <div className="p-6 bg-white rounded shadow">No chat selected</div>

  return (
    <div className="flex flex-col h-[75vh] bg-white rounded shadow">
      <div className="p-4 border-b">
        <div className="font-semibold">{chat.title}</div>
      </div>
      <div className="flex-1 overflow-auto p-4 space-y-3">
        {chat.messages.map(m => <ChatMessage key={m.id} message={m} />)}
        <div ref={bottomRef} />
      </div>
      <form onSubmit={send} className="p-4 border-t">
        <div className="flex gap-2">
          <input className="flex-1 p-2 border rounded" value={input} onChange={e=>setInput(e.target.value)} placeholder="Describe your project or ask a question..." />
          <button disabled={loading} className="px-4 py-2 bg-slate-800 text-white rounded">{loading? 'Running...':'Send'}</button>
        </div>
      </form>
    </div>
  )
}
