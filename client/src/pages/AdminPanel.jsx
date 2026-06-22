import React, { useEffect, useState } from 'react'
import axios from 'axios'

export default function AdminPanel(){
  const [users, setUsers] = useState([])

  useEffect(()=>{(async()=>{
    const token = localStorage.getItem('token')
    try{
      const res = await axios.get('/admin/users', { headers: { Authorization: `Bearer ${token}` } })
      setUsers(res.data)
    }catch(err){ console.error(err) }
  })()},[])

  const changeRole = async (id, role) => {
    const token = localStorage.getItem('token')
    await axios.put(`/admin/users/${id}/role`, { role }, { headers: { Authorization: `Bearer ${token}` } })
    setUsers(u=>u.map(x=>x._id===id?{...x,role}:x))
  }

  return (
    <div>
      <h2 className="text-xl font-semibold">Admin Panel</h2>
      <div className="mt-3 space-y-3">
        {users.map(u=> (
          <div key={u._id} className="p-3 bg-white rounded shadow flex items-center justify-between">
            <div>
              <div className="font-semibold">{u.name}</div>
              <div className="text-sm">{u.email}</div>
            </div>
            <div className="space-x-2">
              <button onClick={()=>changeRole(u._id,'user')} className="px-2 py-1 bg-gray-200">User</button>
              <button onClick={()=>changeRole(u._id,'faculty')} className="px-2 py-1 bg-amber-200">Faculty</button>
              <button onClick={()=>changeRole(u._id,'admin')} className="px-2 py-1 bg-red-200">Admin</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
