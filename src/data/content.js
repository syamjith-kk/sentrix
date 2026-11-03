// Replace every [PLACEHOLDER] with real info.
export const steps = [
  { id: '01', title: 'Detect', text: 'Continuous monitoring spots abnormal behavior across endpoints, networks and cloud, in seconds.',
    lines: ['> monitoring endpoints...', '> anomaly: lateral movement', '> severity: HIGH'] },
  { id: '02', title: 'Analyze', text: 'We trace the intrusion path, identify the entry point and measure the blast radius.',
    lines: ['> tracing origin...', '> entry point: phishing payload', '> affected hosts: 3'] },
  { id: '03', title: 'Respond', text: 'Compromised nodes are isolated and threats contained before they spread further.',
    lines: ['> isolating hosts...', '> revoking credentials', '> status: CONTAINED'] },
  { id: '04', title: 'Report', text: 'Clear forensic reports and hardening steps so the same door never opens twice.',
    lines: ['> compiling forensic report...', '> recommendations: 7', '> status: SECURED'] },
]

export const stats = [
  { to: 24, prefix: '', suffix: '/7', label: 'Monitoring [PLACEHOLDER]' },
  { to: 60, prefix: '<', suffix: ' sec', label: 'Avg. detection time [PLACEHOLDER]' },
  { to: 100, prefix: '', suffix: '+', label: 'Threats stopped [PLACEHOLDER]' },
  { to: 4, prefix: '', suffix: '', label: 'Founders, all in security' },
]

export const team = [
  { name: 'Thomas', role: 'Co-Founder · [ROLE]', bio: '[PLACEHOLDER: one line about Thomas]' },
  { name: 'Midhun', role: 'Co-Founder · [ROLE]', bio: '[PLACEHOLDER: one line about Midhun]' },
  { name: 'Syam', role: 'Co-Founder · [ROLE]', bio: '[PLACEHOLDER: one line about Syam]' },
  { name: 'Nazif', role: 'Co-Founder · [ROLE]', bio: '[PLACEHOLDER: one line about Nazif]' },
]

export const principles = [
  { title: 'Speed over noise', text: 'Alerts that matter, delivered fast, without drowning you in false positives.' },
  { title: 'Transparency', text: 'You see what we see. Every finding comes with evidence and a clear fix.' },
  { title: 'Built by practitioners', text: 'Our team lives in cryptography, forensics and intrusion detection.' },
]

export const faq = [
  { q: 'Who is Sentrix for?', a: '[PLACEHOLDER] Startups and growing businesses that need serious security without a large in-house team.' },
  { q: 'What services do you offer?', a: '[PLACEHOLDER] Threat detection, penetration testing, forensics and security consulting.' },
  { q: 'How do we get started?', a: 'Book a demo. We will review your setup and propose a plan within days.' },
]