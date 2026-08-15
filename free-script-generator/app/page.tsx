'use client'

import { useEffect, useState } from 'react'
import { LoginScreen } from '@/components/login-screen'
import { ScriptGenerator } from '@/components/script-generator'

const AUTH_KEY = 'free-scripts-auth'

export default function Page() {
  const [authed, setAuthed] = useState<boolean | null>(null)

  useEffect(() => {
    try {
      setAuthed(window.localStorage.getItem(AUTH_KEY) === '1')
    } catch {
      setAuthed(false)
    }
  }, [])

  function login() {
    try {
      window.localStorage.setItem(AUTH_KEY, '1')
    } catch {
      // ignore
    }
    setAuthed(true)
  }

  function logout() {
    try {
      window.localStorage.removeItem(AUTH_KEY)
    } catch {
      // ignore
    }
    setAuthed(false)
  }

  // Avoid a flash before we know the auth state.
  if (authed === null) {
    return <div className="min-h-dvh bg-background" />
  }

  return authed ? (
    <ScriptGenerator onLogout={logout} />
  ) : (
    <LoginScreen onLogin={login} />
  )
}
