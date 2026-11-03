import { useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import NetworkCanvas from '../components/NetworkCanvas'
import { steps, stats, team, principles, faq } from '../data/content'

gsap.registerPlugin(ScrollTrigger)

// Splits text into words so they can reveal on scroll
const Words = ({ text }) => (
  <>{text.split(' ').map((w, i) => <span className="w" key={i}>{w} </span>)}</>
)

export default function Home() {
  const root = useRef(null)
  const scene = useRef({ infected: 0, secure: 0 })
  const [active, setActive] = useState(0)
  const [sent, setSent] = useState(false)

  useLayoutEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const ctx = gsap.context(() => {
      if (reduce) {
        scene.current.infected = 1
        scene.current.secure = 1
        gsap.utils.toArray('.counter').forEach((el) => (el.textContent = el.dataset.to))
        return
      }

      // Progress bar
      gsap.to('.progress', { scaleX: 1, ease: 'none',
        scrollTrigger: { trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: true } })

      // Word reveals
      gsap.utils.toArray('.split').forEach((el) => {
        gsap.from(el.querySelectorAll('.w'), { opacity: 0.12, stagger: 0.1, ease: 'none',
          scrollTrigger: { trigger: el, start: 'top 85%', end: 'top 45%', scrub: true } })
      })

      // Scene: threat spreads, then Sentrix re-lights the network
      gsap.to(scene.current, { infected: 1, ease: 'none',
        scrollTrigger: { trigger: '#threat', start: 'top top', end: 'bottom bottom', scrub: true } })
      gsap.to(scene.current, { secure: 1, ease: 'none',
        scrollTrigger: { trigger: '#defense', start: 'top top', end: 'bottom bottom', scrub: true } })

      gsap.timeline({ scrollTrigger: { trigger: '#threat', start: 'top top', end: 'bottom bottom', scrub: true } })
        .from('.threat-line', { opacity: 0, y: 40, stagger: 0.4 })

      // Blind spot: detection gap grows
      gsap.timeline({ scrollTrigger: { trigger: '#blind', start: 'top top', end: 'bottom bottom', scrub: true } })
        .from('.gap-fill', { scaleX: 0, transformOrigin: 'left center', ease: 'none' })
        .from('.gap-label', { opacity: 0, y: 20 }, '<0.5')

      // Defense stages light up
      gsap.timeline({ scrollTrigger: { trigger: '#defense', start: 'top top', end: 'bottom bottom', scrub: true } })
        .from('.stage', { opacity: 0.15, x: -30, stagger: 0.5 })

      // How it works: active step
      gsap.utils.toArray('.step').forEach((el, i) => {
        ScrollTrigger.create({ trigger: el, start: 'top 55%', end: 'bottom 55%',
          onToggle: (self) => self.isActive && setActive(i) })
      })

      // Counters
      gsap.utils.toArray('.counter').forEach((el) => {
        const obj = { v: 0 }
        gsap.to(obj, { v: Number(el.dataset.to), duration: 1.6, ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          onUpdate: () => (el.textContent = Math.round(obj.v)) })
      })

      // Team + principles reveal
      gsap.from('.team-card', { y: 60, opacity: 0, stagger: 0.12, duration: 0.8,
        scrollTrigger: { trigger: '.team-grid', start: 'top 80%' } })
      gsap.from('.principle', { y: 40, opacity: 0, stagger: 0.12, duration: 0.7,
        scrollTrigger: { trigger: '.principles', start: 'top 85%' } })
    }, root)

    return () => ctx.revert()
  }, [])

  const onSubmit = (e) => {
    e.preventDefault()
    // TODO: send to a real endpoint (Formspree, EmailJS, your backend)
    setSent(true)
  }

  return (
    <div ref={root}>
      <div className="progress" />
      <NetworkCanvas scene={scene} />
      <div className="vignette" />

      <nav className="nav" aria-label="Main">
        <a href="#top" className="logo">SENTRIX<span>.</span></a>
        <div className="nav-links">
          <a href="#threat">Threat</a>
          <a href="#how">How it works</a>
          <a href="#team">Team</a>
          <Link to="/official-login">Officials</Link>
          <Link to="/login" className="keep">Login</Link>
          <a href="#contact" className="btn-sm">Book a demo</a>
        </div>
      </nav>

      <main>
        {/* 1. HERO */}
        <section id="top" className="hero">
          <p className="mono eyebrow">Cybersecurity, reimagined</p>
          <h1>Security that <em>sees it coming.</em></h1>
          <p className="lead">Sentrix detects, analyzes and stops threats before they spread.</p>
          <p className="mono scroll-hint">Scroll to see what we see ↓</p>
        </section>

        {/* 2. THE THREAT */}
        <section id="threat" className="pin">
          <div className="pin-inner">
            <p className="mono eyebrow danger">01 / The threat</p>
            <h2 className="threat-line">One click. One node.</h2>
            <h2 className="threat-line">Then everything.</h2>
            <p className="lead threat-line">Modern attacks move laterally in minutes. By the time most teams notice, the damage is already spreading.</p>
          </div>
        </section>

        {/* 3. THE BLIND SPOT */}
        <section id="blind" className="pin">
          <div className="pin-inner">
            <p className="mono eyebrow amber">02 / The blind spot</p>
            <h2 className="split"><Words text="Traditional tools see it too late." /></h2>
            <div className="timeline">
              <div className="gap-track"><div className="gap-fill" /></div>
              <div className="gap-marks mono">
                <span>Attack begins</span>
                <span className="gap-label">Detection gap: [PLACEHOLDER] days</span>
                <span>Finally detected</span>
              </div>
            </div>
          </div>
        </section>

        {/* 4. SENTRIX ENTERS */}
        <section id="defense" className="pin tall">
          <div className="pin-inner">
            <p className="mono eyebrow cyan">03 / Sentrix enters</p>
            <h2 className="split"><Words text="The network lights back up." /></h2>
            <ul className="stages">
              <li className="stage"><b>Detect</b> the anomaly in seconds</li>
              <li className="stage"><b>Isolate</b> compromised nodes</li>
              <li className="stage"><b>Respond</b> and restore trust</li>
            </ul>
          </div>
        </section>

        {/* 5. HOW IT WORKS */}
        <section id="how" className="how">
          <div className="how-sticky">
            <div className="how-card" key={active}>
              <span className="mono big-num">{steps[active].id}</span>
              <h3>{steps[active].title}</h3>
              <pre className="mono terminal">{steps[active].lines.join('\n')}</pre>
            </div>
          </div>
          <div className="how-steps">
            <p className="mono eyebrow cyan">04 / How it works</p>
            {steps.map((s) => (
              <article className="step" key={s.id}>
                <h3>{s.id}. {s.title}</h3>
                <p>{s.text}</p>
              </article>
            ))}
          </div>
        </section>

        {/* 6. NUMBERS */}
        <section className="stats">
          {stats.map((s) => (
            <div className="stat" key={s.label}>
              <div className="stat-val">{s.prefix}<span className="counter" data-to={s.to}>0</span>{s.suffix}</div>
              <p className="mono">{s.label}</p>
            </div>
          ))}
        </section>

        {/* 7. TEAM */}
        <section id="team" className="block">
          <p className="mono eyebrow cyan">05 / The founders</p>
          <h2 className="split"><Words text="Four founders. One mission." /></h2>
          <div className="team-grid">
            {team.map((m) => (
              <article className="team-card" key={m.name}>
                <div className="avatar" role="img" aria-label={`${m.name} photo placeholder`}>{m.name[0]}</div>
                <h3>{m.name}</h3>
                <p className="mono role">{m.role}</p>
                <p>{m.bio}</p>
                <div className="socials mono"><a href="#">in</a><a href="#">gh</a><a href="#">x</a></div>
              </article>
            ))}
          </div>
        </section>

        {/* 8. TRUST */}
        <section className="block">
          <p className="mono eyebrow cyan">06 / Why Sentrix</p>
          <div className="principles">
            {principles.map((p) => (
              <div className="principle" key={p.title}><h3>{p.title}</h3><p>{p.text}</p></div>
            ))}
          </div>
          <div className="faq">
            {faq.map((f) => (
              <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
            ))}
          </div>
        </section>

        {/* 9. CTA */}
        <section id="contact" className="block cta">
          <h2 className="split"><Words text="Secure your systems before they're tested." /></h2>
          {sent ? (
            <p className="lead cyan">Thanks! We'll be in touch shortly.</p>
          ) : (
            <form onSubmit={onSubmit} className="form">
              <input required name="name" placeholder="Name" aria-label="Name" />
              <input required type="email" name="email" placeholder="Email" aria-label="Email" />
              <input name="company" placeholder="Company" aria-label="Company" />
              <textarea required name="message" rows="4" placeholder="Tell us about your setup" aria-label="Message" />
              <button className="btn" type="submit">Book a demo</button>
            </form>
          )}
        </section>
      </main>

      {/* 10. FOOTER */}
      <footer className="footer">
        <a href="#top" className="logo">SENTRIX<span>.</span></a>
        <div className="mono foot-links">
          <a href="#threat">Threat</a>
          <a href="#how">How it works</a>
          <a href="#team">Team</a>
          <a href="#contact">Contact</a>
          <Link to="/login">User login</Link>
          <Link to="/official-login">Officials login</Link>
        </div>
        <div className="mono socials"><a href="#">in</a><a href="#">gh</a><a href="#">x</a></div>
        <p className="mono small">© {new Date().getFullYear()} Sentrix. All rights reserved.</p>
      </footer>
    </div>
  )
}