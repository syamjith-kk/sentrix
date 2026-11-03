import { useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import NetworkCanvas from '../components/NetworkCanvas'
import { useAuth } from '../auth/AuthContext'

export default function Login({ role }) {
  const isOfficial = role === 'official'
  const scene = useRef({ infected: 0, secure: 1 })
  const { login, signUp } = useAuth()
  const navigate = useNavigate()

  const [mode, setMode] = useState('signin') // 'signin' | 'signup' (users only)
  const [form, setForm] = useState({ fullName: '', email: '', password: '', officialId: '' })
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [loading, setLoading] = useState(false)

  const signup = !isOfficial && mode === 'signup'
  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const onSubmit = async (e) => {
    e.preventDefault()
    setError(''); setNotice(''); setLoading(true)
    try {
      if (signup) {
        if (form.password.length < 8) throw new Error('Password must be at least 8 characters.')
        await signUp(form)
        setNotice('Account created. Check your email to confirm it, then sign in.')
        setMode('signin')
      } else {
        await login(role, form)
        navigate(isOfficial ? '/official-dashboard' : '/dashboard')
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-page">
      <NetworkCanvas scene={scene} />
      <div className="vignette" />

      <header className="auth-top">
        <Link to="/" className="logo">SENTRIX<span>.</span></Link>
        <Link to="/" className="mono muted-link">← Back to site</Link>
      </header>

      <main className="auth-card">
        <p className={`mono eyebrow ${isOfficial ? 'amber' : 'cyan'}`}>
          {isOfficial ? 'Officials portal' : 'User portal'}
        </p>
        <h1 className="auth-title">
          {isOfficial ? 'Official sign in' : signup ? 'Create your account' : 'Welcome back'}
        </h1>
        <p className="lead small-lead">
          {isOfficial ? 'Authorized personnel only. Activity is logged.' : 'Access your Sentrix account.'}
        </p>

        <form onSubmit={onSubmit} className="form auth-form">
          {signup && (
            <label>Full name
              <input name="fullName" value={form.fullName} onChange={onChange} required autoComplete="name" />
            </label>
          )}
          {isOfficial && (
            <label>Official ID
              <input name="officialId" value={form.officialId} onChange={onChange} placeholder="SX-001" required autoComplete="off" />
            </label>
          )}
          <label>Email
            <input type="email" name="email" value={form.email} onChange={onChange} required autoComplete="email" />
          </label>
          <label>Password
            <input type="password" name="password" value={form.password} onChange={onChange} required minLength={signup ? 8 : undefined}
              autoComplete={signup ? 'new-password' : 'current-password'} />
          </label>

          {error && <p className="auth-error" role="alert">{error}</p>}
          {notice && <p className="cyan" role="status">{notice}</p>}

          <button className="btn" type="submit" disabled={loading}>
            {loading ? 'Please wait...' : signup ? 'Create account' : 'Sign in'}
          </button>
        </form>

        {!isOfficial && (
          <p className="mono switch">
            {signup
              ? <>Already have an account? <a href="#" onClick={(e) => { e.preventDefault(); setMode('signin') }}>Sign in</a></>
              : <>New here? <a href="#" onClick={(e) => { e.preventDefault(); setMode('signup') }}>Create an account</a></>}
          </p>
        )}

        <p className="mono switch">
          {isOfficial
            ? <>Not an official? <Link to="/login">User login</Link></>
            : <>Are you an official? <Link to="/official-login">Officials login</Link></>}
        </p>
      </main>
    </div>
  )
}