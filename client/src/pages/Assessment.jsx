import React, { useState, useRef } from 'react'
import axios from 'axios'
import VoiceRecorder from '../components/VoiceRecorder'

export default function Assessment(){
  const [text, setText] = useState('')
  const [files, setFiles] = useState([])
  const fileRef = useRef()

  const submit = async (e) =>{
    e.preventDefault();
    const token = localStorage.getItem('token');
    try{
      const res = await axios.post('/assessments', { inputText: text }, { headers: { Authorization: `Bearer ${token}` } });
      alert('Assessment submitted (stub)')
    }catch(err){
      alert(err.response?.data?.error || err.message)
    }
  }

  const onFileChange = (e) => setFiles(e.target.files)

  const uploadFiles = async () => {
    const token = localStorage.getItem('token');
    const form = new FormData();
    for (const f of fileRef.current.files) form.append('files', f);
    try{
      const res = await axios.post('/uploads', form, { headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'multipart/form-data' } });
      alert('Files uploaded (stub)')
    }catch(err){
      alert(err.response?.data?.error || err.message)
    }
  }

  return (
    <div className="max-w-3xl mx-auto">
      <h2 className="text-xl font-semibold mb-4">New Assessment</h2>
      <form onSubmit={submit} className="space-y-4">
        <textarea className="w-full p-3 border" rows={6} value={text} onChange={e=>setText(e.target.value)} placeholder="Describe your project..." />
        <div>
          <input ref={fileRef} type="file" multiple onChange={onFileChange} />
          <button type="button" onClick={uploadFiles} className="ml-2 px-3 py-1 bg-slate-700 text-white">Upload Files</button>
        </div>
        <div>
          <VoiceRecorder />
        </div>
        <div>
          <button className="px-4 py-2 bg-emerald-600 text-white">Run Assessment</button>
        </div>
      </form>
    </div>
  )
}
