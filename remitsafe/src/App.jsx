import { useState, useRef, useCallback, useMemo, useEffect } from 'react'
import { motion } from 'framer-motion'
import { BackgroundPaths } from '@/components/ui/background-paths'
import { AnimatedText } from '@/components/ui/animated-underline-text'
import { CobeGlobe } from '@/components/ui/cobe-globe'
import { Line, Bar } from 'react-chartjs-2'
import {
  Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement,
  BarElement, Filler, Tooltip, Legend,
} from 'chart.js'
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Filler, Tooltip, Legend)

const FlagImg = ({ iso, name, size = 24 }) => (
  <img 
    src={`https://flagcdn.com/w80/${iso}.png`}
    srcSet={`https://flagcdn.com/w160/${iso}.png 2x`}
    alt={`${name} flag`}
    className="rounded-full object-cover"
    style={{ width: size, height: size }}
  />
)

// ─── Root App: Landing → Dashboard ───
function App() {
  const [page, setPage] = useState('landing')
  if (page === 'dashboard') return <Dashboard onBack={() => setPage('landing')} />
  return <Landing onStart={() => setPage('dashboard')} />
}

// ─── Landing Page ───
function Landing({ onStart }) {
  const countries = [
    { name: 'Nepal', code: 'NP', iso: 'np' },
    { name: 'India', code: 'IN', iso: 'in' },
    { name: 'Egypt', code: 'EG', iso: 'eg' },
    { name: 'Philippines', code: 'PH', iso: 'ph' },
    { name: 'Mexico', code: 'MX', iso: 'mx' },
    { name: 'Bangladesh', code: 'BD', iso: 'bd' },
    { name: 'Pakistan', code: 'PK', iso: 'pk' },
    { name: 'Ethiopia', code: 'ET', iso: 'et' },
  ]

  const steps = [
    { num: '01', title: 'Enter your transfer', desc: 'Amount, destination, provider, and the rate they offered you.', icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" /></svg>
    )},
    { num: '02', title: '4 AI agents scan', desc: 'Rate anomaly, predatory terms, scam patterns, and alerts — all running in parallel.', icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" /></svg>
    )},
    { num: '03', title: 'Get your report', desc: 'Risk score, cost charts, better alternatives, and multilingual alerts for your family.', icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" /></svg>
    )},
  ]

  return (
    <div className="min-h-screen bg-primary overflow-hidden">
      {/* Animated background paths */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-40">
        <BackgroundPaths />
      </div>

      {/* Nav — white bar */}
      <nav className="relative z-10 bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-6 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-1">
            <span className="text-xl font-black italic text-secondary" style={{ fontFamily: 'Georgia, serif' }}>RemitReach</span>
          </div>
          <button onClick={onStart}
            className="min-h-[44px] px-6 py-2.5 bg-secondary text-white text-sm font-semibold rounded-full hover:bg-secondary/90 active:scale-[0.97] transition-all cursor-pointer">
            Scan a transfer
          </button>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section className="relative z-10 max-w-5xl mx-auto px-6 pt-16 sm:pt-24 pb-12 text-center">
        {/* Trust badges */}
        <motion.div className="flex items-center justify-center gap-3 mb-10"
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <span className="inline-flex items-center gap-1.5 bg-secondary/10 backdrop-blur-sm text-secondary text-xs font-semibold px-3.5 py-2 rounded-full">
            <ShieldIcon className="w-3.5 h-3.5" /> 4 AI Agents
          </span>
          <span className="inline-flex items-center gap-1.5 bg-secondary/10 backdrop-blur-sm text-secondary text-xs font-semibold px-3.5 py-2 rounded-full">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            Real-time rates
          </span>
        </motion.div>

        {/* Title — each word on its own line with block bg */}
        <div className="space-y-3 mb-8">
          {['STOP', 'OVERPAYING ON', 'REMITTANCES'].map((line, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.15, duration: 0.6, type: 'spring', stiffness: 100 }}>
              <span className="inline-block bg-secondary text-white px-6 py-2 sm:px-8 sm:py-3 text-4xl sm:text-6xl md:text-7xl font-black tracking-tight leading-none">
                {line}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Subtitle with animated underline */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8, duration: 0.8 }}
          className="max-w-lg mx-auto mb-10">
          <p className="text-lg sm:text-xl text-secondary/70 leading-relaxed">
            Scan for hidden fees, bad rates, and scam patterns.
          </p>
          <div className="mt-4">
            <AnimatedText
              text="Protecting immigrant families sending money home"
              textClassName="text-base sm:text-lg font-bold text-secondary"
              underlineClassName="text-primary-dark"
              underlineDuration={2}
            />
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1, duration: 0.4 }}>
          <button onClick={onStart}
            className="min-h-[52px] px-10 py-4 bg-secondary text-white text-base font-bold rounded-full hover:bg-secondary/90 active:scale-[0.97] transition-all cursor-pointer shadow-xl shadow-secondary/20">
            Scan your transfer free
          </button>
        </motion.div>
      </section>

      {/* ── Phone mockup ── */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 pb-16">
        <motion.div className="max-w-xs mx-auto"
          initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2, duration: 0.7 }}>
          {/* iPhone frame */}
          <div className="bg-secondary rounded-[3rem] p-3 shadow-2xl shadow-secondary/30">
            {/* Dynamic Island */}
            <div className="flex justify-center pt-2 pb-3">
              <div className="w-28 h-7 bg-black rounded-full" />
            </div>
          <div className="bg-white rounded-[2.25rem] overflow-hidden">
            <div className="bg-secondary px-5 pt-5 pb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-primary text-xs font-bold uppercase tracking-wider">RemitReach Scan</span>
                <span className="flex items-center gap-1.5 text-white/40 text-xs"><span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" /> Live</span>
              </div>
              <p className="text-white/70 text-sm">Scan across 8+ corridors</p>
            </div>
            <div className="p-5 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs text-tertiary/50 mb-0.5">You send</div>
                  <div className="text-2xl font-black text-secondary">$500 <span className="text-sm font-normal text-tertiary/40">USD</span></div>
                </div>
                <div className="w-8 h-8 rounded-full bg-neutral flex items-center justify-center">
                  <svg className="w-4 h-4 text-tertiary/40" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
                </div>
                <div className="text-right">
                  <div className="text-xs text-tertiary/50 mb-0.5">They get</div>
                  <div className="text-2xl font-black text-secondary">65,500 <span className="text-sm font-normal text-tertiary/40">NPR</span></div>
                </div>
              </div>
              <div className="h-px bg-neutral" />
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-danger/10 flex items-center justify-center shrink-0">
                  <AlertTriangle className="w-4 h-4 text-danger" />
                </div>
                <div>
                  <div className="text-sm font-bold text-danger">13.7% rate markup detected</div>
                  <div className="text-xs text-tertiary/50">You're losing $68 on this transfer</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-safe/10 flex items-center justify-center shrink-0">
                  <CheckCircle className="w-4 h-4 text-safe" />
                </div>
                <div>
                  <div className="text-sm font-bold text-safe">Save $68.73 with Wise</div>
                  <div className="text-xs text-tertiary/50">Better rate + lower fees</div>
                </div>
              </div>
              <button onClick={onStart}
                className="w-full min-h-[44px] py-3 bg-primary text-secondary text-sm font-bold rounded-xl hover:bg-primary-dark active:scale-[0.98] transition-all cursor-pointer">
                Try it yourself
              </button>
            </div>
          </div>
          {/* iPhone home bar */}
          <div className="flex justify-center py-3">
            <div className="w-32 h-1 bg-white/30 rounded-full" />
          </div>
          </div>
        </motion.div>
      </section>

      {/* ── How it works + Countries ── */}
      <section className="relative z-10 bg-secondary">
        <div className="max-w-6xl mx-auto px-6 py-16 sm:py-24">
          <motion.h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight text-center mb-4"
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            How it works
          </motion.h2>
          <p className="text-center text-white/40 text-sm mb-14 max-w-md mx-auto">Three steps. Zero signup. Real-time protection.</p>

          {/* Steps — connected timeline */}
          <div className="relative max-w-3xl mx-auto">
            {/* Connecting line */}
            <div className="hidden sm:block absolute left-1/2 top-0 bottom-0 w-px bg-white/10 -translate-x-1/2" />

            <div className="space-y-12 sm:space-y-0">
              {steps.map((s, i) => (
                <motion.div key={s.num}
                  className={`relative sm:flex items-center gap-8 ${i % 2 === 0 ? 'sm:flex-row' : 'sm:flex-row-reverse'} sm:mb-16 last:sm:mb-0`}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15, duration: 0.5 }}>
                  {/* Content */}
                  <div className={`flex-1 ${i % 2 === 0 ? 'sm:text-right' : 'sm:text-left'}`}>
                    <div className={`bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/5 hover:border-primary/30 transition-colors duration-300`}>
                      <div className="flex items-center gap-3 mb-3">
                        <span className="text-primary">{s.icon}</span>
                        <span className="text-primary text-xs font-black tracking-wider">STEP {s.num}</span>
                      </div>
                      <h3 className="text-xl font-bold text-white">{s.title}</h3>
                      <p className="text-sm text-white/50 mt-2 leading-relaxed">{s.desc}</p>
                    </div>
                  </div>
                  {/* Center dot */}
                  <div className="hidden sm:flex w-12 h-12 rounded-full bg-primary items-center justify-center shrink-0 z-10 shadow-lg shadow-primary/30">
                    <span className="text-secondary font-black text-sm">{s.num}</span>
                  </div>
                  {/* Empty space for alternating layout */}
                  <div className="flex-1 hidden sm:block" />
                </motion.div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <motion.div className="text-center mt-16"
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            <button onClick={onStart}
              className="min-h-[52px] px-10 py-4 bg-primary text-secondary text-base font-bold rounded-full hover:bg-primary-dark active:scale-[0.97] transition-all cursor-pointer">
              Scan your transfer now
            </button>
          </motion.div>

          {/* Countries — circle icons, not emojis */}
          <div className="mt-20 pt-16 border-t border-white/5">
            <p className="text-center text-sm text-white/30 mb-8 uppercase tracking-wider font-medium">Protecting families sending money to</p>
            <div className="flex items-center justify-center gap-5 sm:gap-8 flex-wrap">
              {countries.map((c, i) => (
                <motion.div key={c.code} className="flex flex-col items-center gap-2.5 group cursor-default"
                  initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full overflow-hidden border-2 border-white/10 group-hover:border-primary/50 transition-colors duration-300 shadow-lg">
                    <FlagImg iso={c.iso} name={c.name} size={56} />
                  </div>
                  <span className="text-xs text-white/40 font-medium group-hover:text-white/60 transition-colors">{c.name}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <div className="relative z-10 bg-secondary border-t border-white/5">
        <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className="text-sm font-black italic text-white/40" style={{ fontFamily: 'Georgia, serif' }}>RemitReach</span>
          <span className="text-xs text-white/20">Built by Sabal · Powered by Amazon Bedrock · AWS Hackathon 2026</span>
        </div>
      </div>
    </div>
  )
}

// ─── SVG Icons ───
const ShieldIcon = ({ className = 'w-6 h-6' }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
  </svg>
)
const AlertTriangle = ({ className = 'w-4 h-4' }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
  </svg>
)
const CheckCircle = ({ className = 'w-4 h-4' }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
)
const ChevronDown = ({ className = 'w-4 h-4' }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
  </svg>
)
const GlobeIcon = ({ className = 'w-4 h-4' }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
  </svg>
)
const TerminalIcon = ({ className = 'w-4 h-4' }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 7.5l3 2.25-3 2.25m4.5 0h3m-9 8.25h13.5A2.25 2.25 0 0021 18V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v12a2.25 2.25 0 002.25 2.25z" />
  </svg>
)

const COUNTRIES = [
  { code: 'NPR', name: 'Nepal', flag: '🇳🇵', iso: 'np' },
  { code: 'INR', name: 'India', flag: '🇮🇳', iso: 'in' },
  { code: 'EGP', name: 'Egypt', flag: '🇪🇬', iso: 'eg' },
  { code: 'PHP', name: 'Philippines', flag: '🇵🇭', iso: 'ph' },
  { code: 'MXN', name: 'Mexico', flag: '🇲🇽', iso: 'mx' },
  { code: 'BDT', name: 'Bangladesh', flag: '🇧🇩', iso: 'bd' },
  { code: 'PKR', name: 'Pakistan', flag: '🇵🇰', iso: 'pk' },
  { code: 'ETB', name: 'Ethiopia', flag: '🇪🇹', iso: 'et' },
]

const SERVICES = ['Western Union', 'MoneyGram', 'Ria', 'Remitly', 'Wise', 'WorldRemit', 'Xoom', 'Other']

const GLOBE_MARKERS = [
  { id: "usa", location: [38.9, -77.0], label: "USA" },
  { id: "nepal", location: [27.7, 85.3], label: "Nepal" },
  { id: "india", location: [28.6, 77.2], label: "India" },
  { id: "egypt", location: [30.0, 31.2], label: "Egypt" },
  { id: "philippines", location: [14.6, 121.0], label: "Philippines" },
  { id: "mexico", location: [19.4, -99.1], label: "Mexico" },
  { id: "bangladesh", location: [23.8, 90.4], label: "Bangladesh" },
  { id: "pakistan", location: [33.7, 73.0], label: "Pakistan" },
  { id: "ethiopia", location: [9.0, 38.7], label: "Ethiopia" },
]

const GLOBE_ARCS = [
  { id: "usa-nepal", from: [38.9, -77.0], to: [27.7, 85.3], label: "USA → Nepal" },
  { id: "usa-india", from: [38.9, -77.0], to: [28.6, 77.2] },
  { id: "usa-mexico", from: [38.9, -77.0], to: [19.4, -99.1] },
  { id: "usa-philippines", from: [38.9, -77.0], to: [14.6, 121.0] },
]

const PROVIDER_LINKS = {
  'Wise': 'https://wise.com/us/send-money/',
  'Remitly': 'https://www.remitly.com/us/en/',
  'OFX': 'https://www.ofx.com/en-us/',
  'Xoom': 'https://www.xoom.com/',
  'WorldRemit': 'https://www.worldremit.com/',
  'Instarem': 'https://www.instarem.com/',
  'Google Pay': 'https://pay.google.com/',
  'IME Pay': 'https://imepay.com.np/',
}

const AGENTS = [
  { id: 1, name: 'Rate Check', desc: 'Comparing exchange rates' },
  { id: 2, name: 'Terms Scan', desc: 'Scanning for predatory clauses' },
  { id: 3, name: 'Scam Detect', desc: 'Matching fraud patterns' },
  { id: 4, name: 'Alert Gen', desc: 'Generating multilingual alert' },
]

// ─── Animated counter hook ───
function useCountUp(target, duration = 800) {
  const [value, setValue] = useState(0)
  useEffect(() => {
    if (target === null) return
    const start = performance.now()
    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3) // ease-out cubic
      setValue(parseFloat((eased * target).toFixed(1)))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [target, duration])
  return value
}

function Dashboard({ onBack }) {
  const [form, setForm] = useState({
    amount: '500', currency: 'NPR', service: 'Western Union',
    offeredRate: '', fee: '', terms: '',
  })
  const [agents, setAgents] = useState({})
  const [compositeRisk, setCompositeRisk] = useState(null)
  const [riskWeights, setRiskWeights] = useState(null)
  const [finalResult, setFinalResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [showTranslation, setShowTranslation] = useState(false)
  const [logOpen, setLogOpen] = useState(false)
  const [agentMessages, setAgentMessages] = useState([])
  const liveRef = useRef(null)
  const resultRef = useRef(null)

  const selectedCountry = COUNTRIES.find(c => c.code === form.currency)
  const animatedRisk = useCountUp(compositeRisk, 1000)

  const announce = useCallback((msg) => {
    if (liveRef.current) liveRef.current.textContent = msg
  }, [])

  const addMessage = useCallback((from, to, msg) => {
    setAgentMessages(prev => [...prev, { from, to, msg }])
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true); setError(null); setAgents({}); setAgentMessages([])
    setCompositeRisk(null); setRiskWeights(null); setFinalResult(null); setShowTranslation(false)
    announce('Analyzing your transfer...')
    addMessage('orch', 'all', 'Starting analysis...')
    try {
      const res = await fetch('http://localhost:3001/analyze', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, amount: parseFloat(form.amount), offeredRate: parseFloat(form.offeredRate), fee: parseFloat(form.fee) }),
      })
      const reader = res.body.getReader()
      const decoder = new TextDecoder()
      let buffer = ''
      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        buffer += decoder.decode(value, { stream: true })
        const lines = buffer.split('\n')
        buffer = lines.pop()
        let currentEvent = null
        for (const line of lines) {
          if (line.startsWith('event: ')) currentEvent = line.slice(7)
          else if (line.startsWith('data: ') && currentEvent) {
            handleSSE(currentEvent, JSON.parse(line.slice(6)))
            currentEvent = null
          }
        }
      }
    } catch (err) { setError(err.message) }
    finally { setLoading(false) }
  }

  const handleSSE = (event, data) => {
    if (event === 'status') addMessage('orch', 'all', `Market rate: ${data.realRate}`)
    else if (event === 'agent-start') {
      setAgents(p => ({ ...p, [data.agent]: { status: 'running' } }))
      addMessage('orch', `ag${data.agent}`, `Deploy ${data.name}`)
    } else if (event === 'agent-result') {
      setAgents(p => ({ ...p, [data.agent]: { status: 'done', data: data.data } }))
      addMessage(`ag${data.agent}`, 'orch', `Risk: ${data.data?.riskScore}/10`)
    } else if (event === 'risk-score') {
      setCompositeRisk(data.composite); setRiskWeights(data.weights)
      addMessage('aggr', 'orch', `Composite: ${data.composite}/10`)
      announce(`Risk score: ${data.composite} out of 10`)
      setTimeout(() => resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 300)
    } else if (event === 'complete') {
      setFinalResult(data); addMessage('orch', 'all', 'Done.')
    } else if (event === 'error') setError(data.error)
  }

  const update = (f) => (e) => setForm({ ...form, [f]: e.target.value })

  const costItems = useMemo(() => {
    if (!finalResult?.agent1 || !finalResult?.agent4?.alternatives) return null
    const cur = { name: form.service, totalCost: finalResult.agent1.feeAnalysis.feeCharged + finalResult.agent1.rateAnalysis.moneyLostOnRate }
    const alts = finalResult.agent4.alternatives.map(alt => {
      const savings = parseFloat(alt.estimatedSavings.replace(/[^0-9.]/g, '')) || 0
      return { name: alt.service, totalCost: Math.max(0, cur.totalCost - savings) }
    })
    return [cur, ...alts]
  }, [finalResult, form.service])

  const rateData = useMemo(() => {
    if (!finalResult?.agent1?.rateAnalysis) return null
    const r = finalResult.agent1.rateAnalysis
    const totalLost = finalResult.agent1.totalMoneyLost || r.moneyLostOnRate
    const isGoodDeal = r.isGoodDeal || false
    return { offered: r.offeredRate, market: r.realRate, markup: r.markupPercent, lost: r.moneyLostOnRate, totalLost, isGoodDeal }
  }, [finalResult])

  // Summary sentence for judges
  const summaryLine = useMemo(() => {
    if (!rateData || !costItems) return null
    const cheapest = costItems.reduce((a, b) => a.totalCost < b.totalCost ? a : b)
    const diff = (costItems[0].totalCost - cheapest.totalCost).toFixed(2)
    if (parseFloat(diff) <= 0) return `${form.service} is competitively priced for this corridor.`
    return `This transfer costs you $${diff} more than ${cheapest.name} — switch and save.`
  }, [rateData, costItems, form.service])

  const riskColor = compositeRisk > 7 ? 'text-danger' : compositeRisk > 4 ? 'text-warning' : 'text-safe'
  const riskBg = compositeRisk > 7 ? 'bg-danger/5' : compositeRisk > 4 ? 'bg-warning/5' : 'bg-safe/5'
  const markupColor = rateData ? (parseFloat(rateData.markup) > 5 ? 'text-danger' : parseFloat(rateData.markup) > 2 ? 'text-warning' : 'text-safe') : 'text-safe'
  const overpayColor = rateData ? (parseFloat(rateData.totalLost) > 20 ? 'text-danger' : parseFloat(rateData.totalLost) > 5 ? 'text-warning' : 'text-safe') : 'text-safe'
  const markupBg = rateData ? (parseFloat(rateData.markup) > 5 ? 'bg-danger/5' : parseFloat(rateData.markup) > 2 ? 'bg-warning/5' : 'bg-safe/5') : 'bg-safe/5'
  const overpayBg = rateData ? (parseFloat(rateData.totalLost) > 20 ? 'bg-danger/5' : parseFloat(rateData.totalLost) > 5 ? 'bg-warning/5' : 'bg-safe/5') : 'bg-safe/5'

  return (
    <div className="min-h-screen bg-white text-tertiary">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-secondary focus:text-white focus:rounded-lg focus:text-sm">Skip to content</a>
      <div ref={liveRef} aria-live="polite" aria-atomic="true" className="sr-only" role="status" />

      {/* ── Header ── */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-neutral">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            {onBack && (
              <button onClick={onBack} className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg hover:bg-neutral transition cursor-pointer" aria-label="Back to home">
                <svg className="w-5 h-5 text-tertiary/50" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" /></svg>
              </button>
            )}
            <span className="text-lg font-black italic text-secondary" style={{ fontFamily: 'Georgia, serif' }}>RemitReach</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2" role="group" aria-label="Agent status">
              {AGENTS.map(a => {
                const st = agents[a.id]?.status
                return (
                  <div key={a.id} className="flex items-center gap-1.5" title={`${a.name}: ${st || 'idle'}`}>
                    <span className={`w-2 h-2 rounded-full transition-colors duration-200 ${
                      st === 'done' ? 'bg-safe' : st === 'running' ? 'bg-primary animate-pulse' : 'bg-neutral-dark'
                    }`} aria-hidden="true" />
                    <span className="text-xs text-tertiary/40 hidden sm:inline">{a.name}</span>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </header>

      <main id="main" className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">

          {/* ── LEFT: Form ── */}
          <aside className="lg:col-span-4 xl:col-span-3">
            <div className="lg:sticky lg:top-20 space-y-5">
              <div>
                <h1 className="text-xl font-bold text-secondary leading-tight">Check your transfer</h1>
                <p className="text-sm text-tertiary/60 mt-1 leading-relaxed">Scan for hidden fees, bad rates, and scam patterns.</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-3" aria-label="Transfer details">
                <InputField label="Amount (USD)" id="amount" type="number" min="1" value={form.amount} onChange={update('amount')} prefix="$" />

                <div className="grid grid-cols-2 gap-3">
                  <SelectField label="Sending to" id="currency" value={form.currency} onChange={update('currency')}
                    options={COUNTRIES.map(c => ({ value: c.code, label: `${c.flag} ${c.name}` }))} />
                  <SelectField label="Provider" id="service" value={form.service} onChange={update('service')}
                    options={SERVICES.map(s => ({ value: s, label: s }))} />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <InputField label="Rate offered" id="offeredRate" type="number" step="any" value={form.offeredRate} onChange={update('offeredRate')} placeholder="e.g. 131" />
                  <InputField label="Fee charged" id="fee" type="number" step="any" value={form.fee} onChange={update('fee')} prefix="$" placeholder="e.g. 12" />
                </div>

                <div>
                  <label htmlFor="terms" className="block text-xs text-tertiary/60 font-medium mb-1.5">Terms & conditions <span className="text-tertiary/30">(optional)</span></label>
                  <textarea id="terms" value={form.terms} onChange={update('terms')} rows={2} placeholder="Paste any fine print here..."
                    className="w-full bg-neutral rounded-xl px-3 py-3 text-sm text-secondary placeholder-tertiary/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 resize-none transition" />
                </div>

                <button type="submit" disabled={loading} aria-busy={loading}
                  className="w-full min-h-[44px] py-3 rounded-xl bg-primary text-secondary text-sm font-bold hover:bg-primary-dark active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer">
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24" aria-hidden="true"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>
                      Scanning...
                    </span>
                  ) : 'Scan transfer'}
                </button>
              </form>

              {/* ── Agent step indicator (during loading) ── */}
              {loading && (
                <div className="space-y-2 pt-2 animate-fade-in">
                  {AGENTS.map(a => {
                    const st = agents[a.id]?.status
                    const isDone = st === 'done'
                    const isRunning = st === 'running'
                    return (
                      <div key={a.id} className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-300 ${isDone ? 'bg-safe/5' : isRunning ? 'bg-primary/5' : 'bg-neutral/40'}`}>
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${isDone ? 'bg-safe/15' : isRunning ? 'bg-primary/15' : 'bg-neutral'}`}>
                          {isDone ? <CheckCircle className="w-3.5 h-3.5 text-safe" /> :
                           isRunning ? <svg className="w-3.5 h-3.5 text-primary animate-spin" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg> :
                           <span className="w-1.5 h-1.5 rounded-full bg-tertiary/20" />}
                        </div>
                        <div className="min-w-0">
                          <div className={`text-xs font-semibold ${isDone ? 'text-safe' : isRunning ? 'text-secondary' : 'text-tertiary/30'}`}>{a.name}</div>
                          <div className={`text-xs truncate ${isDone ? 'text-safe/60' : isRunning ? 'text-tertiary/50' : 'text-tertiary/20'}`}>
                            {isDone ? `Risk: ${agents[a.id]?.data?.riskScore}/10` : isRunning ? a.desc : 'Waiting...'}
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          </aside>

          {/* ── RIGHT: Dashboard ── */}
          <section className="lg:col-span-8 xl:col-span-9 space-y-6" aria-label="Analysis results">

            {/* Loading skeleton */}
            {loading && !compositeRisk && (
              <div className="space-y-4 animate-pulse" aria-label="Loading results">
                <div className="rounded-2xl bg-neutral/50 h-24" />
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {[1, 2, 3].map(i => <div key={i} className="rounded-2xl bg-neutral/40 h-32" />)}
                </div>
                <div className="rounded-2xl bg-neutral/30 h-52" />
              </div>
            )}

            {/* Empty state — World map */}
            {!loading && !finalResult && !compositeRisk && (
              <div className="flex flex-col items-center justify-center py-10 sm:py-16 text-center">
                <div className="relative w-full max-w-lg mx-auto mb-6">
                  <CobeGlobe 
                    size={420}
                    markers={GLOBE_MARKERS}
                    arcs={GLOBE_ARCS}
                    markerColor={[0.09, 0.23, 0.02]}
                    arcColor={[0.4, 0.6, 0.3]}
                    baseColor={[1, 1, 1]}
                    glowColor={[0.94, 0.93, 0.91]}
                    mapBrightness={8}
                    markerSize={0.035}
                    speed={0.003}
                  />
                </div>
                <h2 className="text-xl font-bold text-secondary">Protecting your family's money</h2>
                <p className="text-sm text-tertiary/50 mt-2 max-w-md leading-relaxed">Enter your transfer details and our AI agents will scan for hidden costs and fraud patterns across global corridors.</p>
                <div className="flex flex-wrap justify-center gap-2 mt-5">
                  {COUNTRIES.map(c => (
                    <span key={c.code} className="flex items-center gap-1.5 bg-neutral/60 rounded-full pl-1 pr-3 py-1 text-xs text-tertiary/60">
                      <FlagImg iso={c.iso} name={c.name} size={20} />
                      {c.name}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* ── Summary banner (the one-liner that hits judges) ── */}
            {summaryLine && (
              <div className={`rounded-2xl p-5 ${riskBg} border ${compositeRisk > 7 ? 'border-danger/15' : compositeRisk > 4 ? 'border-warning/15' : 'border-safe/15'} animate-slide-up`} role="alert">
                <p className="text-base sm:text-lg font-semibold text-secondary leading-snug flex items-center gap-2">
                  {selectedCountry && <FlagImg iso={selectedCountry.iso} name={selectedCountry.name} size={28} />}
                  <span>{summaryLine}</span>
                </p>
              </div>
            )}

            {/* ── Stat cards ── */}
            {compositeRisk !== null && (
              <div ref={resultRef} className="grid grid-cols-1 sm:grid-cols-3 gap-4 animate-slide-up" tabIndex={-1}>
                {/* Risk score — animated */}
                <div className={`rounded-2xl p-5 ${riskBg}`}
                  role="status" aria-label={`Risk score: ${compositeRisk} out of 10`}>
                  <div className="text-xs text-tertiary/60 font-medium uppercase tracking-wider">Risk Score</div>
                  <div className="flex items-baseline gap-1 mt-2">
                    <span className={`text-5xl font-black tabular-nums ${riskColor}`}>{animatedRisk}</span>
                    <span className="text-tertiary/30 text-sm font-medium">/10</span>
                  </div>
                  <div className={`flex items-center gap-1.5 mt-2 text-xs font-bold ${riskColor}`}>
                    {compositeRisk > 4 ? <AlertTriangle className="w-3.5 h-3.5" /> : <CheckCircle className="w-3.5 h-3.5" />}
                    {compositeRisk > 7 ? 'DO NOT SEND' : compositeRisk > 4 ? 'CAUTION' : 'LOOKS SAFE'}
                  </div>
                </div>

                {rateData && !rateData.isGoodDeal && (
                  <div className={`rounded-2xl p-5 ${markupBg}`} aria-label={`Rate markup: ${rateData.markup}%`}>
                    <div className="text-xs text-tertiary/60 font-medium uppercase tracking-wider">Rate Markup</div>
                    <div className="flex items-baseline gap-1 mt-2">
                      <span className={`text-5xl font-black tabular-nums ${markupColor}`}>+{rateData.markup}%</span>
                    </div>
                    <p className="text-xs text-tertiary/50 mt-2">{rateData.offered} vs {rateData.market} market</p>
                  </div>
                )}

                {rateData && rateData.isGoodDeal && (
                  <div className="rounded-2xl p-5 bg-safe/5" aria-label="Fair rate">
                    <div className="text-xs text-tertiary/60 font-medium uppercase tracking-wider">Exchange Rate</div>
                    <div className="flex items-center gap-2 mt-2">
                      <CheckCircle className="w-8 h-8 text-safe" />
                      <span className="text-2xl font-black text-safe">Fair Rate</span>
                    </div>
                    <p className="text-xs text-tertiary/50 mt-2">{rateData.offered} vs {rateData.market} market</p>
                  </div>
                )}

                {rateData && !rateData.isGoodDeal && (
                  <div className={`rounded-2xl p-5 ${overpayBg}`} aria-label={`You overpay $${rateData.totalLost}`}>
                    <div className="text-xs text-tertiary/60 font-medium uppercase tracking-wider">You Overpay</div>
                    <div className="flex items-baseline gap-1 mt-2">
                      <span className={`text-5xl font-black tabular-nums ${overpayColor}`}>${rateData.totalLost}</span>
                    </div>
                    <p className="text-xs text-tertiary/50 mt-2">${rateData.lost} rate + ${(rateData.totalLost - rateData.lost).toFixed(2)} excess fee</p>
                  </div>
                )}

                {rateData && rateData.isGoodDeal && (
                  <div className="rounded-2xl p-5 bg-safe/5" aria-label="Low cost transfer">
                    <div className="text-xs text-tertiary/60 font-medium uppercase tracking-wider">Total Extra Cost</div>
                    <div className="flex items-baseline gap-1 mt-2">
                      <span className={`text-5xl font-black tabular-nums ${rateData.totalLost > 5 ? 'text-warning' : 'text-safe'}`}>${rateData.totalLost}</span>
                    </div>
                    <p className="text-xs text-tertiary/50 mt-2">
                      {rateData.totalLost === 0 ? 'No extra cost detected' : 'Fee only — rate is competitive'}
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* ── Rate line chart ── */}
            {rateData && (
              <div className="bg-white rounded-2xl border border-neutral p-5 animate-slide-up"
                role="figure" aria-label={`Rate comparison chart showing $${rateData.totalLost} overpayment`}>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-5">
                  <div>
                    <h3 className="text-xs text-tertiary/60 font-medium uppercase tracking-wider">Rate Comparison</h3>
                    <p className={`text-lg font-bold ${rateData.isGoodDeal ? 'text-safe' : overpayColor} mt-0.5`}>
                      {rateData.isGoodDeal ? 'Rate is at or below market — good deal' : `+$${rateData.totalLost} overpaying`}
                    </p>
                  </div>
                  <div className="flex gap-4 text-xs text-tertiary/50">
                    <span className="flex items-center gap-1.5">
                      <span className="w-3 h-[3px] rounded-full bg-danger/60" aria-hidden="true" /> Offered
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="w-3 h-[3px] rounded-full bg-safe" aria-hidden="true" /> Market
                    </span>
                  </div>
                </div>
                <div className="h-48 sm:h-52">
                  <RateChart offered={rateData.offered} market={rateData.market} amount={parseFloat(form.amount)} />
                </div>
              </div>
            )}

            {/* ── Red Flags + Alternatives ── */}
            {finalResult && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 animate-slide-up">
                <div className="bg-neutral/40 rounded-2xl p-5">
                  <h3 className="text-xs text-tertiary/60 font-bold uppercase tracking-wider mb-4">Red Flags</h3>
                  {finalResult.agent2?.redFlags?.length > 0 ? (
                    <ul className="space-y-3" role="list">
                      {finalResult.agent2.redFlags.slice(0, 5).map((f, i) => (
                        <li key={i} className="flex gap-3">
                          <span className="mt-0.5 shrink-0">
                            <AlertTriangle className={`w-4 h-4 ${f.risk === 'high' ? 'text-danger' : 'text-warning'}`} />
                          </span>
                          <div>
                            <p className="text-sm text-secondary font-medium leading-snug">{f.clause}</p>
                            <p className="text-xs text-tertiary/50 mt-1 leading-relaxed">{f.explanation}</p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="flex items-center gap-2 text-sm text-safe">
                      <CheckCircle className="w-4 h-4" />
                      <span>No red flags found in terms.</span>
                    </div>
                  )}

                  {finalResult.agent3?.patternsDetected?.length > 0 && (
                    <div className="mt-5 pt-5 border-t border-tertiary/10">
                      <h4 className="flex items-center gap-1.5 text-xs text-danger font-bold uppercase tracking-wider mb-3">
                        <AlertTriangle className="w-3.5 h-3.5" /> Scam Patterns
                      </h4>
                      <ul className="space-y-3" role="list">
                        {finalResult.agent3.patternsDetected.map((p, i) => (
                          <li key={i} className="text-sm">
                            <span className="font-semibold text-secondary">{p.pattern}</span>
                            <span className="text-tertiary/40 text-xs ml-1.5">({p.confidence})</span>
                            <p className="text-xs text-tertiary/50 mt-0.5 leading-relaxed">{p.evidence}</p>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {finalResult.agent4?.alternatives && (
                  <div className="bg-neutral/40 rounded-2xl p-5">
                    <h3 className="text-xs text-tertiary/60 font-bold uppercase tracking-wider mb-4">Better Options</h3>
                    <p className="text-xs text-tertiary/40 mb-3 flex items-center gap-1">
                      <AlertTriangle className="w-3 h-3" /> Potential rates — verify on provider site before sending
                    </p>
                    <div className="space-y-2.5" role="list" aria-label="Alternative providers">
                      {finalResult.agent4.alternatives.map((alt, i) => (
                        <a key={i} href={PROVIDER_LINKS[alt.service] || '#'} target="_blank" rel="noopener noreferrer"
                          className="bg-white rounded-xl p-4 flex items-center justify-between hover:shadow-md transition-shadow block" role="listitem">
                          <div>
                            <div className="text-sm font-semibold text-secondary flex items-center gap-1.5">
                              {alt.service}
                              <svg className="w-3 h-3 text-tertiary/30" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-4.5-6H21m0 0v7.5m0-7.5L10.5 15" /></svg>
                            </div>
                            <div className="text-xs text-tertiary/50 mt-0.5">Fee: {alt.fee} · {alt.rateInfo}</div>
                          </div>
                          <span className="flex items-center gap-1 text-safe text-sm font-bold shrink-0">
                            <CheckCircle className="w-4 h-4" />
                            Save {alt.estimatedSavings}
                          </span>
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* ── Cost bar chart with direct labels ── */}
            {costItems && (
              <div className="bg-white rounded-2xl border border-neutral p-5 animate-slide-up"
                role="figure" aria-label={`Total cost comparison across ${costItems.length} providers`}>
                <h3 className="text-xs text-tertiary/60 font-bold uppercase tracking-wider mb-4">
                  Total Cost on ${form.amount} Transfer
                </h3>
                <div className="h-48 sm:h-56">
                  <CostBarChart items={costItems} currentName={form.service} />
                </div>
              </div>
            )}

            {/* ── Alert summary + Translation ── */}
            {finalResult?.agent4?.alertInLanguage && (
              <div className="bg-neutral/40 rounded-2xl p-5 animate-slide-up">
                {finalResult.agent1 && (
                  <p className="text-base font-medium text-secondary leading-relaxed mb-4">{finalResult.agent1.summary}</p>
                )}
                <button onClick={() => setShowTranslation(!showTranslation)}
                  aria-expanded={showTranslation}
                  aria-label={showTranslation ? `Hide ${finalResult.agent4.language} translation` : `View alert in ${finalResult.agent4.language}`}
                  className="flex items-center gap-2 min-h-[44px] px-3 py-2 text-sm text-tertiary/60 hover:text-secondary rounded-lg focus-visible:ring-2 focus-visible:ring-primary transition cursor-pointer">
                  <GlobeIcon className="w-4 h-4" />
                  <span>{showTranslation ? 'Hide translation' : `View in ${finalResult.agent4.language}`}</span>
                  <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${showTranslation ? 'rotate-180' : ''}`} />
                </button>
                {showTranslation && (
                  <div className="mt-3 bg-white rounded-xl p-4 text-sm text-tertiary/70 whitespace-pre-wrap leading-relaxed animate-slide-up"
                    lang={form.currency === 'NPR' ? 'ne' : form.currency === 'INR' ? 'hi' : form.currency === 'EGP' ? 'ar' : 'en'}>
                    {finalResult.agent4.alertInLanguage}
                  </div>
                )}
              </div>
            )}

            {error && (
              <div role="alert" className="flex items-start gap-3 bg-danger/5 border border-danger/15 rounded-xl p-4">
                <AlertTriangle className="w-5 h-5 text-danger shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-danger">Analysis failed</p>
                  <p className="text-xs text-tertiary/50 mt-0.5">{error}</p>
                </div>
              </div>
            )}
          </section>
        </div>
      </main>

      {/* ── Agent log footer ── */}
      {agentMessages.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 z-50">
          <button onClick={() => setLogOpen(!logOpen)}
            aria-expanded={logOpen} aria-controls="agent-log-panel"
            className="w-full min-h-[44px] bg-secondary text-white/60 text-xs font-mono px-4 sm:px-6 py-3 flex items-center justify-between cursor-pointer hover:text-white/80 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset transition">
            <div className="flex items-center gap-2">
              <TerminalIcon className="w-4 h-4 text-primary" />
              <span>Agent Log · {agentMessages.length} events</span>
            </div>
            <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${logOpen ? '' : 'rotate-180'}`} />
          </button>
          {logOpen && (
            <div id="agent-log-panel" className="bg-secondary max-h-48 overflow-y-auto px-4 sm:px-6 py-3 space-y-1 font-mono text-xs">
              {agentMessages.map((m, i) => (
                <div key={i} className="flex gap-2">
                  <span className="text-primary font-medium">{m.from}</span>
                  <span className="text-white/20" aria-hidden="true">→</span>
                  <span className="text-white/40">{m.to}</span>
                  <span className="text-white/30">{m.msg}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      <footer className="max-w-7xl mx-auto px-4 sm:px-6 py-8 border-t border-neutral">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <span className="text-sm font-black italic text-tertiary/50" style={{ fontFamily: 'Georgia, serif' }}>RemitReach</span>
          <div className="text-xs text-tertiary/30 leading-relaxed">
            Powered by Amazon Bedrock · 4 AI Agents · Real-time exchange rates
          </div>
          <div className="text-xs text-tertiary/30">
            Built by <span className="text-tertiary/50 font-medium">Sabal</span> · AWS Hackathon 2026
          </div>
        </div>
      </footer>
    </div>
  )
}

// ─── Form Components ───

function InputField({ label, id, prefix, ...props }) {
  return (
    <div>
      <label htmlFor={id} className="block text-xs text-tertiary/60 font-medium mb-1.5">{label}</label>
      <div className="flex items-center bg-neutral rounded-xl px-3 focus-within:ring-2 focus-within:ring-primary focus-within:ring-offset-1 transition-shadow duration-200">
        {prefix && <span className="text-tertiary/40 text-sm mr-1" aria-hidden="true">{prefix}</span>}
        <input id={id} {...props} required className="w-full min-h-[44px] bg-transparent py-2.5 text-sm text-secondary font-medium placeholder-tertiary/30 focus:outline-none" />
      </div>
    </div>
  )
}

function SelectField({ label, id, options, ...props }) {
  return (
    <div>
      <label htmlFor={id} className="block text-xs text-tertiary/60 font-medium mb-1.5">{label}</label>
      <select id={id} {...props} className="w-full min-h-[44px] bg-neutral rounded-xl px-3 py-2.5 text-sm text-secondary font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 appearance-none cursor-pointer transition-shadow duration-200">
        {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </div>
  )
}

// ─── Charts ───

function RateChart({ offered, market, amount }) {
  const steps = 8
  const labels = []
  const offeredLine = []
  const marketLine = []
  for (let i = 0; i <= steps; i++) {
    const amt = Math.round((amount / steps) * i) || 1
    labels.push(`$${amt}`)
    const lostAtThisAmt = parseFloat(((market - offered) / market * amt).toFixed(2))
    offeredLine.push(parseFloat((amt - lostAtThisAmt).toFixed(2)))
    marketLine.push(amt)
  }

  const data = {
    labels,
    datasets: [
      {
        label: 'Your value (offered rate)',
        data: offeredLine,
        borderColor: 'rgba(220, 38, 38, 0.7)',
        backgroundColor: 'rgba(220, 38, 38, 0.06)',
        fill: true, tension: 0.4, pointRadius: 0, pointHoverRadius: 5,
        pointHoverBackgroundColor: '#DC2626', borderWidth: 2,
      },
      {
        label: 'Fair value (market rate)',
        data: marketLine,
        borderColor: '#16A34A',
        backgroundColor: 'rgba(22, 163, 74, 0.06)',
        fill: true, tension: 0.4, pointRadius: 0, pointHoverRadius: 5,
        pointHoverBackgroundColor: '#16A34A', borderWidth: 2,
      },
    ],
  }

  const options = {
    responsive: true, maintainAspectRatio: false,
    interaction: { intersect: false, mode: 'index' },
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#163B06', titleColor: '#fff', bodyColor: '#fff',
        padding: 12, cornerRadius: 8, bodyFont: { family: 'system-ui', size: 13 },
        callbacks: { label: (ctx) => `${ctx.dataset.label}: $${ctx.parsed.y.toFixed(2)}` },
      },
    },
    scales: {
      x: { display: true, grid: { display: false }, ticks: { color: '#999', font: { size: 11 } } },
      y: { display: false },
    },
  }

  return <Line data={data} options={options} />
}

function CostBarChart({ items, currentName }) {
  const cheapest = Math.min(...items.map(i => i.totalCost))
  const data = {
    labels: items.map(i => i.name),
    datasets: [{
      label: 'Total cost',
      data: items.map(i => parseFloat(i.totalCost.toFixed(2))),
      backgroundColor: items.map(i =>
        i.name === currentName ? 'rgba(220, 38, 38, 0.15)' :
        i.totalCost === cheapest ? 'rgba(159, 232, 112, 0.35)' : 'rgba(240, 240, 240, 0.9)'
      ),
      borderColor: items.map(i =>
        i.name === currentName ? 'rgba(220, 38, 38, 0.4)' :
        i.totalCost === cheapest ? 'rgba(122, 204, 74, 0.7)' : 'rgba(224, 224, 224, 1)'
      ),
      borderWidth: 1, borderRadius: 6, barThickness: 32,
    }],
  }

  const options = {
    responsive: true, maintainAspectRatio: false, indexAxis: 'y',
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#163B06', titleColor: '#fff', bodyColor: '#fff',
        padding: 12, cornerRadius: 8,
        callbacks: { label: (ctx) => `Total cost: $${ctx.parsed.x}` },
      },
    },
    scales: {
      x: { display: true, grid: { color: 'rgba(0,0,0,0.04)' }, ticks: { color: '#999', font: { size: 11 }, callback: v => `$${v}` } },
      y: { display: true, grid: { display: false }, ticks: { color: '#555', font: { size: 12, weight: '600' } } },
    },
  }

  return <Bar data={data} options={options} />
}

// ─── World Map ───

function WorldMap() {
  const dotRows = [
    [2, [14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30]],
    [3, [12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38]],
    [4, [10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43]],
    [5, [10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45]],
    [6, [11,12,13,14,15,16,17,18,19,20,21,22,23,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46]],
    [7, [12,13,14,15,16,17,18,19,20,21,22,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47]],
    [8, [14,15,16,17,18,19,20,21,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46]],
    [9, [15,16,17,18,19,20,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45]],
    [10, [16,17,18,19,20,29,30,31,32,33,34,35,36,37,38,39,40,41,42]],
    [11, [17,18,19,30,31,32,33,34,35,36,37,38,39]],
    [12, [17,18,31,32,33,34,35,36,37,38]],
    [13, [38,39,40,41,42,43]],
    [14, [39,40,41,42,43]],
  ]

  const corridors = [
    { to: [7, 38], label: 'Nepal' },
    { to: [6, 37], label: 'India' },
    { to: [7, 32], label: 'Egypt' },
    { to: [8, 44], label: 'Philippines' },
    { to: [7, 16], label: 'Mexico' },
    { to: [7, 39], label: 'Bangladesh' },
    { to: [6, 36], label: 'Pakistan' },
    { to: [8, 33], label: 'Ethiopia' },
  ]
  const usPos = [4, 18]
  const gap = 9

  const activeDots = new Set()
  dotRows.forEach(([row, dotCols]) => dotCols.forEach(c => activeDots.add(`${row}-${c}`)))

  return (
    <svg viewBox={`0 0 ${50 * gap} ${16 * gap}`} className="w-full h-auto opacity-80" aria-hidden="true">
      <defs>
        <filter id="glow">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>

      {Array.from({ length: 16 }, (_, r) =>
        Array.from({ length: 50 }, (_, c) => {
          if (!activeDots.has(`${r}-${c}`)) return null
          return <circle key={`${r}-${c}`} cx={c * gap + gap / 2} cy={r * gap + gap / 2} r={1.5} fill="#163B06" opacity={0.12} />
        })
      )}

      {corridors.map((cor, i) => {
        const x1 = usPos[1] * gap + gap / 2
        const y1 = usPos[0] * gap + gap / 2
        const x2 = cor.to[1] * gap + gap / 2
        const y2 = cor.to[0] * gap + gap / 2
        const midX = (x1 + x2) / 2
        const midY = Math.min(y1, y2) - 20
        return (
          <g key={i}>
            <path d={`M ${x1} ${y1} Q ${midX} ${midY} ${x2} ${y2}`}
              fill="none" stroke="#9FE870" strokeWidth="1.5" strokeDasharray="4 3" opacity={0.5}>
              <animate attributeName="stroke-dashoffset" from="14" to="0" dur={`${2 + i * 0.3}s`} repeatCount="indefinite" />
            </path>
            <circle cx={x2} cy={y2} r={3} fill="#9FE870" opacity={0.8} filter="url(#glow)" />
            <circle cx={x2} cy={y2} r={6} fill="#9FE870" opacity={0.1}>
              <animate attributeName="r" values="5;8;5" dur="2.5s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.15;0.05;0.15" dur="2.5s" repeatCount="indefinite" />
            </circle>
          </g>
        )
      })}

      <circle cx={usPos[1] * gap + gap / 2} cy={usPos[0] * gap + gap / 2} r={4} fill="#163B06" opacity={0.8} />
      <circle cx={usPos[1] * gap + gap / 2} cy={usPos[0] * gap + gap / 2} r={8} fill="#163B06" opacity={0.08}>
        <animate attributeName="r" values="7;10;7" dur="3s" repeatCount="indefinite" />
      </circle>
    </svg>
  )
}

export default App
