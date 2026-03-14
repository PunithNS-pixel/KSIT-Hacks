import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2, Truck, Shield, Zap, Star, ChevronRight, Package, Users, TrendingUp, MapPin } from 'lucide-react'

const STATS = [
  { value: '₹40L Cr', label: 'Market Opportunity', sub: 'India Construction Materials' },
  { value: '2,800+', label: 'Active Builders', sub: 'Bengaluru Beta' },
  { value: '150+', label: 'Verified Suppliers', sub: 'KYC & BIS Verified' },
  { value: '4.2 hrs', label: 'Avg Delivery Time', sub: 'From order to site' },
]

const FEATURES = [
  { icon: <Package size={22}/>, color: '#f97316', title: 'Smart Material Catalog', desc: '500+ SKUs across cement, steel, bricks, aggregates — with real-time pricing and BIS verification badges.' },
  { icon: <Truck size={22}/>, color: '#3b82f6', title: 'GPS-Tracked Delivery', desc: 'Drop a pin on your construction site. No address needed. Track your truck live as it approaches.' },
  { icon: <Shield size={22}/>, color: '#10b981', title: 'Quality Assurance', desc: 'Payment held in escrow until delivery confirmed. Photo+weight verification at dispatch. Dispute resolution in 48 hrs.' },
  { icon: <Zap size={22}/>, color: '#a855f7', title: 'GST-Ready Invoices', desc: 'Auto-generated, GST-compliant invoices with correct HSN codes. E-waybill auto-created for interstate orders.' },
  { icon: <TrendingUp size={22}/>, color: '#eab308', title: 'Live Price Tracking', desc: 'Material prices updated daily from market indices. 7-day price trend graphs. Price locked for 30 min at checkout.' },
  { icon: <Users size={22}/>, color: '#06b6d4', title: 'Pro Builder Plans', desc: 'Unlimited orders, 5% cashback, priority delivery, and a dedicated account manager for active builders.' },
]

const HOW_IT_WORKS = [
  { step: '01', title: 'Create Your Account', desc: 'Sign up as a builder or architect. Complete KYC verification in under 5 minutes with Aadhaar + GST.' },
  { step: '02', title: 'Browse & Order', desc: 'Search materials by category or project type. Compare brands and prices. Build your site shopping list.' },
  { step: '03', title: 'Pin Your Site', desc: 'Drop a GPS pin on your construction site map. No street address? No problem — we navigate to coordinates.' },
  { step: '04', title: 'Track & Receive', desc: 'Watch your truck move in real-time. Get SMS updates. Confirm delivery and release payment from escrow.' },
]

const PLANS = [
  { name: 'Basic', price: 'Free', period: '', color: '#6b7280', features: ['5 orders/month', 'Standard delivery slots', 'Basic order tracking', 'GST invoices', 'Email support'], cta: 'Get Started' },
  { name: 'Pro Builder', price: '₹2,999', period: '/month', color: '#f97316', popular: true, features: ['Unlimited orders', 'Priority scheduling', '5% cashback on all orders', 'Dedicated account manager', 'Project-wise expense reports', 'Live price alerts'], cta: 'Start Pro Trial' },
  { name: 'Enterprise', price: 'Custom', period: '', color: '#3b82f6', features: ['Multi-site management', 'Net-30/60 credit purchases', 'ERP/SAP integration', 'Real-time inventory reservation', 'White-label portal option', 'SLA guarantees'], cta: 'Contact Sales' },
]

const TESTIMONIALS = [
  { name: 'Kiran Reddy', role: 'Civil Contractor, Bengaluru', quote: 'We used to spend half a day calling suppliers for cement. STRUCTO cuts that to 10 minutes. The site pin feature is brilliant — no more "I can\'t find your site" excuses.', rating: 5 },
  { name: 'Priya Shankar', role: 'Architect, Hyderabad', quote: 'The GST invoice automation alone saved us ₹15,000 in CA fees last quarter. Enterprise plan pays for itself in the first week.', rating: 5 },
  { name: 'Mohammed Farhan', role: 'Builder, Chennai', quote: 'Escrow payment gave me confidence to try new suppliers. Got better prices and the quality assurance is real — driver photos before dispatch.', rating: 5 },
]

export default function Landing() {
  const [activeCategory, setActiveCategory] = useState('cement')
  const [count, setCount] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => setCount(c => c < 2800 ? c + 47 : 2800), 20)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="pt-16">
      {/* Hero */}
      <section className="relative min-h-screen flex items-center grid-bg overflow-hidden">
        {/* Background glow */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/8 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-24 lg:py-32">
          <div className="max-w-4xl">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 badge-orange mb-8 text-sm px-4 py-2">
              <span className="w-2 h-2 rounded-full bg-brand-500 animate-pulse" />
              Now live in Bengaluru — 150+ verified suppliers
            </div>

            {/* Headline */}
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-[1.05] tracking-tight mb-6">
              Building materials,{' '}
              <span className="gradient-text">delivered to<br/>your site</span>
            </h1>
            <p className="text-xl text-white/60 max-w-2xl leading-relaxed mb-10">
              India's first on-demand construction materials platform. Order cement, steel, bricks, and aggregates from 150+ verified suppliers. Real-time GPS tracking right to your construction site.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 mb-16">
              <Link to="/signup" className="btn-primary flex items-center gap-2 text-base px-8 py-4">
                Order Materials Now <ArrowRight size={18}/>
              </Link>
              <Link to="/supplier/register" className="btn-ghost flex items-center gap-2 text-base px-8 py-4">
                Become a Supplier
              </Link>
            </div>

            {/* Trust indicators */}
            <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-white/40">
              {['BIS-verified materials', 'GST-compliant invoices', 'Escrow payments', 'Live GPS tracking'].map(t => (
                <div key={t} className="flex items-center gap-2">
                  <CheckCircle2 size={14} className="text-emerald-500" />{t}
                </div>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-20">
            {STATS.map((stat, i) => (
              <div key={i} className="card p-5 text-center hover:border-brand-500/20 transition-colors">
                <div className="font-display text-2xl font-extrabold text-white mb-1">{stat.value}</div>
                <div className="text-sm font-semibold text-white/70">{stat.label}</div>
                <div className="text-xs text-white/30 mt-0.5">{stat.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Live counter strip */}
      <div className="bg-brand-500/10 border-y border-brand-500/20 py-3">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap items-center justify-center gap-8 text-sm">
          <div className="flex items-center gap-2 text-brand-400">
            <span className="w-2 h-2 rounded-full bg-brand-500 animate-pulse" />
            <span className="font-mono font-bold">{count.toLocaleString('en-IN')}</span>
            <span className="text-white/50">builders joined this month</span>
          </div>
          <div className="flex items-center gap-2 text-emerald-400">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" style={{ animationDelay: '0.5s' }} />
            <span className="font-mono font-bold">₹2.4 Cr</span>
            <span className="text-white/50">materials delivered today</span>
          </div>
          <div className="flex items-center gap-2 text-blue-400">
            <MapPin size={12} />
            <span className="font-mono font-bold">47 deliveries</span>
            <span className="text-white/50">in progress right now</span>
          </div>
        </div>
      </div>

      {/* Features */}
      <section id="features" className="py-24 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="badge-orange inline-block mb-4">Platform Features</div>
            <h2 className="font-display text-4xl font-extrabold text-white mb-4">Everything a builder needs</h2>
            <p className="text-white/50 text-lg max-w-2xl mx-auto">Designed specifically for India's construction workflow — from ordering to delivery to GST filing.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURES.map((f, i) => (
              <div key={i} className="card p-6 hover:border-white/15 transition-all group">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110"
                     style={{ background: `${f.color}15`, color: f.color, border: `1px solid ${f.color}25` }}>
                  {f.icon}
                </div>
                <h3 className="font-display font-bold text-white mb-2">{f.title}</h3>
                <p className="text-sm text-white/50 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-24 px-4 sm:px-6 bg-surface-800/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="badge-blue inline-block mb-4">Simple Process</div>
            <h2 className="font-display text-4xl font-extrabold text-white mb-4">Order in 4 steps</h2>
            <p className="text-white/50 text-lg max-w-xl mx-auto">From opening the app to materials arriving at your site — all in a few taps.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {HOW_IT_WORKS.map((step, i) => (
              <div key={i} className="relative">
                {i < 3 && <div className="hidden lg:block absolute top-8 left-[calc(100%+1rem)] w-8 border-t-2 border-dashed border-white/10 z-10" />}
                <div className="card p-6">
                  <div className="font-mono text-5xl font-extrabold mb-4 leading-none" style={{ color: 'rgba(249,115,22,0.25)' }}>{step.step}</div>
                  <h3 className="font-display font-bold text-white mb-2">{step.title}</h3>
                  <p className="text-sm text-white/50 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="badge-green inline-block mb-4">Pricing Plans</div>
            <h2 className="font-display text-4xl font-extrabold text-white mb-4">Choose your plan</h2>
            <p className="text-white/50 text-lg max-w-xl mx-auto">Pro subscribers save more in cashback than they pay in subscription fees. It's designed that way.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {PLANS.map((plan, i) => (
              <div key={i} className={`card p-7 relative transition-all ${plan.popular ? 'border-brand-500/40 shadow-lg shadow-brand-500/10' : 'hover:border-white/15'}`}>
                {plan.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-brand-500 text-black text-xs font-bold px-4 py-1 rounded-full">MOST POPULAR</div>
                )}
                <div className="text-sm font-semibold mb-1" style={{ color: plan.color }}>{plan.name}</div>
                <div className="flex items-end gap-1 mb-1">
                  <span className="font-display text-3xl font-extrabold text-white">{plan.price}</span>
                  <span className="text-white/40 text-sm mb-1">{plan.period}</span>
                </div>
                <div className="border-t border-white/8 mt-5 pt-5 space-y-3 mb-6">
                  {plan.features.map((f, j) => (
                    <div key={j} className="flex items-center gap-2.5 text-sm text-white/70">
                      <CheckCircle2 size={14} style={{ color: plan.color, flexShrink: 0 }} />{f}
                    </div>
                  ))}
                </div>
                <Link to="/signup"
                      className={`block text-center py-3 px-6 rounded-xl font-semibold text-sm transition-all
                        ${plan.popular ? 'btn-primary' : 'btn-ghost'}`}>
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-4 sm:px-6 bg-surface-800/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl font-extrabold text-white mb-4">What builders are saying</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="card p-6">
                <div className="flex gap-1 mb-4">
                  {Array(t.rating).fill(0).map((_, j) => (
                    <Star key={j} size={14} fill="#f97316" className="text-brand-500" />
                  ))}
                </div>
                <p className="text-sm text-white/70 leading-relaxed mb-5 italic">"{t.quote}"</p>
                <div>
                  <p className="text-sm font-semibold text-white">{t.name}</p>
                  <p className="text-xs text-white/40 mt-0.5">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-white mb-6">
            Ready to build smarter?
          </h2>
          <p className="text-white/50 text-lg mb-10">Join 2,800+ builders in Bengaluru who've switched from phone calls to STRUCTO.</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/signup" className="btn-primary flex items-center gap-2 text-base px-10 py-4">
              Start Ordering — It's Free <ArrowRight size={18}/>
            </Link>
            <Link to="/supplier/register" className="btn-ghost flex items-center gap-2 text-base px-10 py-4">
              List Your Supplier Business <ChevronRight size={18}/>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/8 py-12 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-brand-500 rounded-lg flex items-center justify-center">🧱</div>
                <span className="font-display font-bold text-lg text-white">STRUCTO</span>
              </div>
              <p className="text-sm text-white/40 leading-relaxed max-w-xs">India's first on-demand construction materials delivery platform. Built for builders, architects, and contractors.</p>
            </div>
            {[
              { title: 'Platform', links: ['Browse Materials', 'Suppliers', 'Pricing', 'How it Works'] },
              { title: 'For Business', links: ['Supplier Portal', 'Enterprise Plan', 'API Access', 'Partnerships'] },
              { title: 'Company', links: ['About', 'Blog', 'Careers', 'Contact'] },
            ].map(col => (
              <div key={col.title}>
                <p className="text-xs font-bold text-white/40 uppercase tracking-wider mb-4">{col.title}</p>
                <div className="space-y-2.5">
                  {col.links.map(l => <a key={l} href="#" className="block text-sm text-white/50 hover:text-white transition-colors">{l}</a>)}
                </div>
              </div>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row justify-between items-center pt-8 border-t border-white/8 gap-4">
            <p className="text-xs text-white/30">© 2024 STRUCTO Technologies Pvt. Ltd. · Bengaluru, India</p>
            <div className="flex gap-6 text-xs text-white/30">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">GST: 29AABCS1234X1Z5</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
