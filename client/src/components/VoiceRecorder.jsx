import React, { useState, useRef } from 'react'
import axios from 'axios'

export default function VoiceRecorder(){
  const [recording, setRecording] = useState(false)
  const [audioURL, setAudioURL] = useState(null)
  const mediaRef = useRef(null)
  const chunksRef = useRef([])

  const start = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
    const mr = new MediaRecorder(stream)
    mediaRef.current = mr
    chunksRef.current = []
    mr.ondataavailable = (e) => chunksRef.current.push(e.data)
    mr.onstop = () => {
      const blob = new Blob(chunksRef.current, { type: 'audio/webm' })
      setAudioURL(URL.createObjectURL(blob))
    }
    mr.start()
    setRecording(true)
  }

  const stop = () => {
    mediaRef.current && mediaRef.current.stop()
    setRecording(false)
  }

  const upload = async () => {
    if (!audioURL) return alert('No recording')
    const blob = await fetch(audioURL).then(r=>r.blob())
    const form = new FormData();
    form.append('files', blob, 'recording.webm')
    const token = localStorage.getItem('token')
    try{
      await axios.post('/uploads', form, { headers: { Authorization: `Bearer ${token}` } })
      alert('Audio uploaded (stub)')
    }catch(err){
      alert(err.response?.data?.error || err.message)
    }
  }

  const transcribe = async () => {
    if (!audioURL) return alert('No recording')
    const blob = await fetch(audioURL).then(r=>r.blob())
    const form = new FormData();
    form.append('file', blob, 'recording.webm')
    const token = localStorage.getItem('token')
    try{
      const res = await axios.post('/stt', form, { headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'multipart/form-data' } })
      alert('Transcription: ' + (res.data.text || res.data.transcript || '(none)'))
    }catch(err){
      alert(err.response?.data?.error || err.message)
    }
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2">
        {!recording ? <button onClick={start} className="px-3 py-1 bg-rose-600 text-white">Record</button> : <button onClick={stop} className="px-3 py-1 bg-gray-600 text-white">Stop</button>}
        <button onClick={upload} className="px-3 py-1 bg-blue-600 text-white">Upload Recording</button>
        <button onClick={transcribe} className="px-3 py-1 bg-indigo-600 text-white">Transcribe</button>
      </div>
      {audioURL && <audio controls src={audioURL} />}
    </div>
  )
}
