import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'

export default function Dashboard({ role }) {
  const { session, logout } = useAuth()
  const navigate = useNavigate()
  const isOfficial = role === 'official'

  const onLogout = async () => {
    await logout()
    navigate(isOfficial ? '/official-login' : '/login')
  }

  // Placeholder content. Replace with real data from your backend.
  const cards = isOfficial
    ? [
        { t: 'Active incidents', v: '0', n: '[PLACEHOLDER]' },
        { t: 'Clients monitored', v: '0', n: '[PLACEHOLDER]' },
        { t: 'Pending reports', v: '0', n: '[PLACEHOLDER]' },
      ]
    : [
        { t: 'Security status', v: 'Secure', n: '[PLACEHOLDER]' },
        { t: 'Open requests', v: '0', n: '[PLACEHOLDER]' },
        { t: 'Latest report', v: 'None yet', n: '[PLACEHOLDER]' },
      ]

  return (
    <div className="dash">
      <header className="auth-top">
        <Link to="/" className="logo">SENTRIX<span>.</span></Link>
        <button className="btn-sm" onClick={onLogout}>Log out</button>
      </header>

      <main className="dash-body">
        <p className={`mono eyebrow ${isOfficial ? 'amber' : 'cyan'}`}>
          {isOfficial ? 'Officials dashboard' : 'User dashboard'}
        </p>
        <h1 className="auth-title">Hello, {session?.name}</h1>
        <p className="lead small-lead">{session?.email}</p>

        <div className="dash-grid">
          {cards.map((c) => (
            <div className="team-card" key={c.t}>
              <p className="mono role">{c.t}</p>
              <div className="stat-val">{c.v}</div>
              <p className="mono small">{c.n}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}