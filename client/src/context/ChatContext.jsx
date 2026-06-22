import React, { createContext, useReducer, useEffect } from 'react'
import { v4 as uuidv4 } from 'uuid'

const STORAGE_KEY = 'bioethishield_chats_v1'

const ChatContext = createContext()

const initialState = {
  chats: [],
  activeId: null,
  loading: false,
  error: null,
}

function reducer(state, action) {
  switch (action.type) {
    case 'LOAD':
      return { ...state, chats: action.payload.chats, activeId: action.payload.activeId }
    case 'CREATE':
      return { ...state, chats: [action.payload, ...state.chats], activeId: action.payload.id }
    case 'DELETE':
      const remaining = state.chats.filter(c => c.id !== action.payload)
      return { ...state, chats: remaining, activeId: remaining[0]?.id || null }
    case 'RENAME':
      return { ...state, chats: state.chats.map(c => c.id === action.payload.id ? { ...c, title: action.payload.title } : c) }
    case 'ADD_MESSAGE':
      return { ...state, chats: state.chats.map(c => c.id === action.payload.id ? { ...c, messages: [...c.messages, action.payload.message], updatedAt: Date.now() } : c) }
    case 'SET_ACTIVE':
      return { ...state, activeId: action.payload }
    case 'SET_LOADING':
      return { ...state, loading: action.payload }
    case 'SET_ERROR':
      return { ...state, error: action.payload }
    default:
      return state
  }
}

export function ChatProvider({ children }){
  const [state, dispatch] = useReducer(reducer, initialState)

  useEffect(()=>{
    try{
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw){
        const parsed = JSON.parse(raw)
        dispatch({ type: 'LOAD', payload: { chats: parsed.chats || [], activeId: parsed.activeId || (parsed.chats?.[0]?.id) } })
      } else {
        // create a starter chat
        const starter = { id: uuidv4(), title: 'New Assessment', messages: [], createdAt: Date.now(), updatedAt: Date.now() }
        dispatch({ type: 'CREATE', payload: starter })
      }
    }catch(err){ console.error(err) }
  }, [])

  useEffect(()=>{
    // persist
    try{
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ chats: state.chats, activeId: state.activeId }))
    }catch(err){ console.error('persist error', err) }
  }, [state.chats, state.activeId])

  const createChat = (title='New Assessment') => {
    const chat = { id: uuidv4(), title, messages: [], createdAt: Date.now(), updatedAt: Date.now() }
    dispatch({ type: 'CREATE', payload: chat })
    return chat
  }

  const deleteChat = (id) => dispatch({ type: 'DELETE', payload: id })
  const renameChat = (id, title) => dispatch({ type: 'RENAME', payload: { id, title } })
  const addMessage = (id, message) => dispatch({ type: 'ADD_MESSAGE', payload: { id, message } })
  const setActive = (id) => dispatch({ type: 'SET_ACTIVE', payload: id })

  return (
    <ChatContext.Provider value={{ state, createChat, deleteChat, renameChat, addMessage, setActive, dispatch }}>
      {children}
    </ChatContext.Provider>
  )
}

export default ChatContext
