import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import Login from './pages/Auth/Login'
import Register from './pages/Auth/Register'
import Dashboard from './pages/Dashboard'
import Assessment from './pages/Assessment'
import AssessmentDetail from './pages/AssessmentDetail'
import FacultyPanel from './pages/FacultyPanel'
import AdminPanel from './pages/AdminPanel'
import ChatPage from './pages/ChatPage'

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/chat" element={<ChatPage />} />
        <Route path="/assessments/new" element={<Assessment />} />
        <Route path="/assessments/:id" element={<AssessmentDetail />} />
        <Route path="/faculty" element={<FacultyPanel />} />
        <Route path="/admin" element={<AdminPanel />} />
      </Routes>
    </div>
  )
}
