import { createContext, useContext, useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

const AuthContext = createContext(null)

async function loadProfile(userId) {
  const { data, error } = await supabase
    .from('profiles')
    .select('role, full_name, official_id')
    .eq('id', userId)
    .single()
  if (error) throw error
  return data
}

const toSession = (user, p) => ({
  role: p.role,
  name: p.full_name || user.email,
  email: user.email,
  officialId: p.official_id,
})

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let alive = true

    const apply = async (sb) => {
      if (!sb) { if (alive) setSession(null); return }
      try {
        const p = await loadProfile(sb.user.id)
        if (alive) setSession(toSession(sb.user, p))
      } catch {
        if (alive) setSession(null)
      }
    }

    supabase.auth.getSession().then(async ({ data }) => {
      await apply(data.session)
      if (alive) setLoading(false)
    })

    // setTimeout avoids a known deadlock when calling Supabase inside this callback
    const { data: sub } = supabase.auth.onAuthStateChange((_event, s) => {
      setTimeout(() => apply(s), 0)
    })

    return () => { alive = false; sub.subscription.unsubscribe() }
  }, [])

  const login = async (role, { email, password, officialId = '' }) => {
    const { data, error } = await supabase.auth.signInWithPassword({ email: email.trim(), password })
    if (error) throw new Error('Invalid email or password.')

    let p
    try { p = await loadProfile(data.user.id) }
    catch { await supabase.auth.signOut(); throw new Error('Account profile not found.') }

    const wrongRole = p.role !== role
    const wrongId = role === 'official' && (p.official_id || '').toUpperCase() !== officialId.trim().toUpperCase()
    if (wrongRole || wrongId) {
      await supabase.auth.signOut()
      throw new Error(role === 'official'
        ? 'Invalid credentials or not authorized for the officials portal.'
        : 'Please use the correct login page for your account.')
    }

    setSession(toSession(data.user, p))
    return p
  }

  const signUp = async ({ email, password, fullName }) => {
    const { data, error } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        data: { full_name: fullName },
        emailRedirectTo: `${window.location.origin}/login`,
      },
    })
    if (error) throw new Error(error.message)
    return data
  }

  const logout = async () => {
    await supabase.auth.signOut()
    setSession(null)
  }

  return (
    <AuthContext.Provider value={{ session, loading, login, signUp, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)