import React, { useContext } from 'react'
import ChatContext from '../context/ChatContext'
import ChatList from '../components/ChatList'
import ChatWindow from '../components/ChatWindow'

export default function ChatPage(){
  const { state } = useContext(ChatContext)

  return (
    <div className="flex flex-col md:flex-row gap-4">
      <div className="w-full md:w-80">
        <ChatList />
      </div>
      <div className="flex-1">
        {state.activeId ? <ChatWindow /> : <div className="p-6 bg-white rounded shadow">No active chat</div>}
      </div>
    </div>
  )
}
