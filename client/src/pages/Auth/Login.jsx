import React, { useState } from 'react'
import axios from 'axios'

export default function Login(){
  const [email,setEmail]=useState('')
  const [password,setPassword]=useState('')
  const [remember,setRemember]=useState(false)

  const submit = async (e) =>{
    e.preventDefault();
    try{
      const res = await axios.post('/auth/login', { email, password, rememberMe: remember });
      localStorage.setItem('token', res.data.token);
      alert('Logged in (stub)')
    }catch(err){
      alert(err.response?.data?.error || err.message)
    }
  }

  return (
    <div className="max-w-md mx-auto mt-12 bg-white p-6 rounded shadow">
      <h2 className="text-lg font-semibold mb-4">Login</h2>
      <form onSubmit={submit} className="space-y-3">
        <input className="w-full p-2 border" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input className="w-full p-2 border" placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        <label className="inline-flex items-center"><input type="checkbox" checked={remember} onChange={e=>setRemember(e.target.checked)} /> <span className="ml-2">Remember me</span></label>
        <button className="px-4 py-2 bg-slate-800 text-white">Login</button>
      </form>
    </div>
  )
}
