import React from 'react'

export default function ChatMessage({ message }){
  const isUser = message.role === 'user'
  return (
    <div className={`flex ${isUser? 'justify-end': 'justify-start'}`}>
      <div className={`${isUser? 'bg-emerald-600 text-white':'bg-slate-100 text-slate-900'} p-3 rounded max-w-[75%]`}>{message.text}</div>
    </div>
  )
}
