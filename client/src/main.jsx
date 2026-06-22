import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import axios from 'axios'
import App from './App'
import { ChatProvider } from './context/ChatContext'
import './styles/main.css'

axios.defaults.baseURL = import.meta.env.VITE_API_URL || '/api'
axios.defaults.withCredentials = true

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ChatProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </ChatProvider>
  </React.StrictMode>
)
