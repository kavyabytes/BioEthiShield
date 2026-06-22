import React, { useEffect, useState } from 'react'
import axios from 'axios'

export default function FacultyPanel(){
  const [subs, setSubs] = useState([])

  useEffect(()=>{(async()=>{
    const token = localStorage.getItem('token')
    try{
      const res = await axios.get('/faculty/submissions', { headers: { Authorization: `Bearer ${token}` } })
      setSubs(res.data)
    }catch(err){ console.error(err) }
  })()},[])

  return (
    <div>
      <h2 className="text-xl font-semibold">Faculty Panel</h2>
      <div className="mt-3 space-y-3">
        {subs.map(s=> (
          <div key={s._id} className="p-3 bg-white rounded shadow">
            <div className="font-semibold">{s.title || 'Untitled'}</div>
            <div className="text-sm">By: {s.user?.name}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
