import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useParams } from 'react-router-dom'

export default function AssessmentDetail(){
  const { id } = useParams()
  const [data, setData] = useState(null)

  useEffect(()=>{(async()=>{
    const token = localStorage.getItem('token')
    try{
      const res = await axios.get(`/assessments/${id}`, { headers: { Authorization: `Bearer ${token}` } })
      setData(res.data)
    }catch(err){ console.error(err) }
  })()},[id])

  if(!data) return <div>Loading...</div>

  return (
    <div>
      <h2 className="text-xl font-semibold">{data.title || 'Assessment'}</h2>
      <div className="mt-3 bg-white p-4 rounded shadow">
        <h3>Results</h3>
        <pre className="whitespace-pre-wrap">{JSON.stringify(data.results, null, 2)}</pre>
        <a className="inline-block mt-3 px-3 py-2 bg-slate-800 text-white" href={`/api/reports/${id}/pdf`}>Download PDF</a>
      </div>
    </div>
  )
}
