'use client'
import { useState, useEffect } from 'react'

const STORAGE_KEY = 'pageant:publicUser'

export function usePublicUser(){
  const [publicUser, setPublicUser] = useState<{ id: string; email?: string } | null>(null)
  useEffect(()=>{
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      try { setPublicUser(JSON.parse(raw)) } catch { }
    }
  },[])
  function save(data: { id: string; email?: string }){
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
    setPublicUser(data)
  }
  function clear(){
    localStorage.removeItem(STORAGE_KEY)
    setPublicUser(null)
  }
  return { publicUser, save, clear }
}
