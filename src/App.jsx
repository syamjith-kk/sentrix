import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Home from './pages/Home'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import ProtectedRoute from './components/ProtectedRoute'
import './App.css'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const { pathname } = useLocation()

  // Smooth scrolling, synced with GSAP ScrollTrigger
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ lerp: 0.1 })
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (t) => lenis.raf(t * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    return () => { gsap.ticker.remove(tick); lenis.destroy() }
  }, [])

  // Start at the top on every page change
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login role="user" />} />
      <Route path="/official-login" element={<Login role="official" />} />
      <Route path="/dashboard" element={<ProtectedRoute role="user"><Dashboard role="user" /></ProtectedRoute>} />
      <Route path="/official-dashboard" element={<ProtectedRoute role="official"><Dashboard role="official" /></ProtectedRoute>} />
      <Route path="*" element={<Login role="user" />} />
    </Routes>
  )
}