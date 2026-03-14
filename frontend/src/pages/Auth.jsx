import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff, ArrowRight, Building2, Store } from 'lucide-react'
import { useAuthStore } from '../store'
import { api } from '../utils/data'
import toast from 'react-hot-toast'

const DEMO_ACCOUNTS = {
  builder:  { name: 'Vikram Nair',  email: 'builder@demo.com',  password: 'demo123', role: 'builder',  plan: 'Pro Builder' },
  supplier: { name: 'Rajesh Hegde', email: 'supplier@demo.com', password: 'demo123', role: 'supplier', plan: 'Supplier'    },
}

const redirect = (role, navigate) => {
  if (role === 'supplier') navigate('/supplier/dashboard')
  else if (role === 'admin') navigate('/admin/dashboard')
  else navigate('/app/dashboard')
}

export function LoginPage() {
  const [email, setEmail]     = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading]  = useState(false)
  const { login } = useAuthStore()
  const navigate   = useNavigate()

  const handleLogin = async (e) => {
    e?.preventDefault()
    if (!email || !password) { toast.error('Enter email and password'); return }
    setLoading(true)
    try {
      // Try real API first
      const { data } = await api.post('/auth/login', { email, password })
      login(data.user, data.token)
      toast.success(`Welcome back, ${data.user.name}!`)
      redirect(data.user.role, navigate)
    } catch (apiErr) {
      // Fallback: check demo accounts (works offline too)
      const demo = Object.values(DEMO_ACCOUNTS).find(d => d.email === email && d.password === password)
      if (demo) {
        login(demo, 'demo-token-' + demo.role)
        toast.success(`Welcome back, ${demo.name}!`)
        redirect(demo.role, navigate)
      } else {
        toast.error(apiErr?.response?.data?.error || 'Invalid credentials')
      }
    }
    setLoading(false)
  }

  const quickLogin = async (demoKey) => {
    const d = DEMO_ACCOUNTS[demoKey]
    setLoading(true)
    try {
      const { data } = await api.post('/auth/login', { email: d.email, password: d.password })
      login(data.user, data.token)
      toast.success(`Logged in as ${data.user.name}`)
      redirect(data.user.role, navigate)
    } catch {
      login(d, 'demo-token-' + d.role)
      toast.success(`Logged in as ${d.name} (offline mode)`)
      redirect(d.role, navigate)
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen grid-bg flex items-center justify-center p-4 pt-20">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-6">
            <div className="w-10 h-10 bg-brand-500 rounded-xl flex items-center justify-center text-xl">🧱</div>
            <span className="font-display font-bold text-2xl text-white">STRUCTO</span>
          </Link>
          <h1 className="font-display text-2xl font-bold text-white mb-2">Welcome back</h1>
          <p className="text-white/40 text-sm">Sign in to your STRUCTO account</p>
        </div>

        <div className="card p-6">
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="text-xs font-semibold text-white/50 uppercase tracking-wider mb-1.5 block">Email</label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)}
                     placeholder="you@company.com" className="input" required />
            </div>
            <div>
              <label className="text-xs font-semibold text-white/50 uppercase tracking-wider mb-1.5 block">Password</label>
              <div className="relative">
                <input type={showPass ? 'text' : 'password'} value={password}
                       onChange={e => setPassword(e.target.value)}
                       placeholder="Enter password" className="input pr-11" required />
                <button type="button" onClick={() => setShowPass(!showPass)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white">
                  {showPass ? <EyeOff size={16}/> : <Eye size={16}/>}
                </button>
              </div>
            </div>
            <div className="flex items-center justify-between text-xs">
              <label className="flex items-center gap-2 text-white/40 cursor-pointer">
                <input type="checkbox" className="accent-brand-500" />Remember me
              </label>
              <a href="#" className="text-brand-400 hover:text-brand-300">Forgot password?</a>
            </div>
            <button type="submit" disabled={loading}
                    className="btn-primary w-full flex items-center justify-center gap-2 mt-2">
              {loading ? <div className="spinner" /> : <>Sign In <ArrowRight size={16}/></>}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-5">
            <div className="flex-1 border-t border-white/8" />
            <span className="text-xs text-white/30">or try a demo</span>
            <div className="flex-1 border-t border-white/8" />
          </div>

          {/* Demo quick-login */}
          <div className="space-y-2">
            {[
              { key: 'builder', icon: <Building2 size={14}/>, label: 'Builder Demo', sub: 'Vikram Nair · Pro Plan' },
              { key: 'supplier', icon: <Store size={14}/>, label: 'Supplier Demo', sub: 'Rajesh Hegde · Metro Hub' },
            ].map(d => (
              <button key={d.key} onClick={() => quickLogin(d.key)}
                      className="w-full flex items-center gap-3 p-3 rounded-xl border border-white/8 hover:border-white/20 hover:bg-white/3 transition-all text-left">
                <div className="w-8 h-8 rounded-lg bg-brand-500/15 flex items-center justify-center text-brand-400">{d.icon}</div>
                <div>
                  <p className="text-xs font-semibold text-white">{d.label}</p>
                  <p className="text-xs text-white/30">{d.sub}</p>
                </div>
                <ArrowRight size={14} className="ml-auto text-white/20" />
              </button>
            ))}
          </div>
        </div>

        <p className="text-center text-sm text-white/40 mt-6">
          Don't have an account?{' '}
          <Link to="/signup" className="text-brand-400 hover:text-brand-300 font-semibold">Create one free</Link>
        </p>
      </div>
    </div>
  )
}

export function SignupPage() {
  const [step, setStep] = useState(1)
  const [role, setRole] = useState('')
  const [form, setForm] = useState({ name: '', email: '', phone: '', gstin: '', password: '' })
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)
  const { login } = useAuthStore()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.password) { toast.error('Fill all required fields'); return }
    setLoading(true)
    try {
      const { data } = await api.post('/auth/signup', { ...form, role })
      login(data.user, data.token)
      toast.success(`Welcome to STRUCTO, ${data.user.name}! 🎉`)
      navigate(role === 'supplier' ? '/supplier/dashboard' : '/app/dashboard')
    } catch (err) {
      if (err?.response?.data?.error) {
        toast.error(err.response.data.error)
      } else {
        // Offline fallback
        const user = { ...form, role, plan: 'Free' }
        login(user, 'offline-token')
        toast.success(`Welcome to STRUCTO, ${form.name}! 🎉`)
        navigate(role === 'supplier' ? '/supplier/dashboard' : '/app/dashboard')
      }
    }
    setLoading(false)
  }

  const update = (key, val) => setForm(f => ({ ...f, [key]: val }))

  const roles = [
    { id: 'builder', icon: <Building2 size={24}/>, title: 'Builder / Contractor', desc: 'I need to order construction materials for my projects' },
    { id: 'architect', icon: <Building2 size={24}/>, title: 'Architect / Designer', desc: 'I specify materials and manage procurement for clients' },
    { id: 'supplier', icon: <Store size={24}/>, title: 'Material Supplier', desc: 'I want to list and sell building materials on STRUCTO' },
  ]

  return (
    <div className="min-h-screen grid-bg flex items-center justify-center p-4 pt-20">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-6">
            <div className="w-10 h-10 bg-brand-500 rounded-xl flex items-center justify-center text-xl">🧱</div>
            <span className="font-display font-bold text-2xl text-white">STRUCTO</span>
          </Link>
          <h1 className="font-display text-2xl font-bold text-white mb-2">Create your account</h1>
          <p className="text-white/40 text-sm">Step {step} of 2</p>
          <div className="flex gap-2 justify-center mt-3">
            {[1,2].map(s => (
              <div key={s} className={`h-1.5 rounded-full transition-all ${step >= s ? 'bg-brand-500 w-12' : 'bg-white/10 w-6'}`} />
            ))}
          </div>
        </div>

        <div className="card p-6">
          {step === 1 && (
            <div>
              <p className="text-sm font-semibold text-white mb-4">I am a...</p>
              <div className="space-y-3">
                {roles.map(r => (
                  <button key={r.id} onClick={() => setRole(r.id)}
                          className={`w-full flex items-center gap-4 p-4 rounded-xl border transition-all text-left
                            ${role === r.id ? 'border-brand-500/60 bg-brand-500/8 shadow-sm shadow-brand-500/20' : 'border-white/8 hover:border-white/20'}`}>
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors
                      ${role === r.id ? 'bg-brand-500 text-white' : 'bg-white/5 text-white/40'}`}>{r.icon}</div>
                    <div>
                      <p className="text-sm font-semibold text-white">{r.title}</p>
                      <p className="text-xs text-white/40 mt-0.5">{r.desc}</p>
                    </div>
                    {role === r.id && <div className="ml-auto w-5 h-5 rounded-full bg-brand-500 flex items-center justify-center text-white text-xs">✓</div>}
                  </button>
                ))}
              </div>
              <button onClick={() => setStep(2)} disabled={!role}
                      className="btn-primary w-full mt-5 flex items-center justify-center gap-2">
                Continue <ArrowRight size={16}/>
              </button>
            </div>
          )}

          {step === 2 && (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-white/50 uppercase tracking-wider mb-1.5 block">Full Name</label>
                <input type="text" value={form.name} onChange={e => update('name', e.target.value)}
                       placeholder="Your name" className="input" required />
              </div>
              <div>
                <label className="text-xs font-semibold text-white/50 uppercase tracking-wider mb-1.5 block">Email</label>
                <input type="email" value={form.email} onChange={e => update('email', e.target.value)}
                       placeholder="you@company.com" className="input" required />
              </div>
              <div>
                <label className="text-xs font-semibold text-white/50 uppercase tracking-wider mb-1.5 block">Phone (WhatsApp)</label>
                <input type="tel" value={form.phone} onChange={e => update('phone', e.target.value)}
                       placeholder="+91 98765 43210" className="input" required />
              </div>
              <div>
                <label className="text-xs font-semibold text-white/50 uppercase tracking-wider mb-1.5 block">GSTIN (optional)</label>
                <input type="text" value={form.gstin} onChange={e => update('gstin', e.target.value.toUpperCase())}
                       placeholder="29AABCS1234X1Z5" className="input font-mono" maxLength={15} />
              </div>
              <div>
                <label className="text-xs font-semibold text-white/50 uppercase tracking-wider mb-1.5 block">Password</label>
                <div className="relative">
                  <input type={showPass ? 'text' : 'password'} value={form.password}
                         onChange={e => update('password', e.target.value)}
                         placeholder="Min 8 characters" className="input pr-11" required minLength={8} />
                  <button type="button" onClick={() => setShowPass(!showPass)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white">
                    {showPass ? <EyeOff size={16}/> : <Eye size={16}/>}
                  </button>
                </div>
              </div>
              <p className="text-xs text-white/30">By signing up you agree to our Terms of Service and Privacy Policy.</p>
              <div className="flex gap-3 pt-1">
                <button type="button" onClick={() => setStep(1)} className="btn-ghost py-2.5 flex-1 text-sm">Back</button>
                <button type="submit" disabled={loading} className="btn-primary flex-1 flex items-center justify-center gap-2 text-sm">
                  {loading ? <div className="spinner" /> : <>Create Account</>}
                </button>
              </div>
            </form>
          )}
        </div>

        <p className="text-center text-sm text-white/40 mt-6">
          Already have an account?{' '}
          <Link to="/login" className="text-brand-400 hover:text-brand-300 font-semibold">Sign in</Link>
        </p>
      </div>
    </div>
  )
}
