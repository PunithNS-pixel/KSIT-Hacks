import { useState } from 'react'
import { CheckCircle2, Zap, Building2, Star, ArrowRight, X } from 'lucide-react'
import AppLayout from '../components/AppLayout'
import { useAuthStore } from '../store'
import toast from 'react-hot-toast'

const PLANS = [
  {
    id: 'free',
    name: 'Basic',
    price: 0,
    period: 'month',
    color: '#6b7280',
    icon: <Building2 size={20}/>,
    tagline: 'For occasional orders',
    features: [
      { text: 'Up to 5 orders/month', included: true },
      { text: 'Standard delivery slots', included: true },
      { text: 'Basic GPS tracking', included: true },
      { text: 'GST invoices', included: true },
      { text: 'Email support', included: true },
      { text: 'Priority scheduling', included: false },
      { text: 'Cashback on orders', included: false },
      { text: 'Account manager', included: false },
      { text: 'Project expense reports', included: false },
      { text: 'BNPL credit access', included: false },
    ],
    cta: 'Current Plan',
    current: true,
  },
  {
    id: 'pro',
    name: 'Pro Builder',
    price: 2999,
    period: 'month',
    color: '#f97316',
    icon: <Zap size={20}/>,
    tagline: 'Best for active builders',
    popular: true,
    savings: '₹8,640/yr cashback',
    features: [
      { text: 'Unlimited orders', included: true },
      { text: 'Priority delivery scheduling', included: true },
      { text: 'Live GPS tracking', included: true },
      { text: 'GST invoices + e-waybills', included: true },
      { text: 'Dedicated chat support', included: true },
      { text: '5% cashback on all orders', included: true },
      { text: 'Dedicated account manager', included: true },
      { text: 'Project expense reports', included: true },
      { text: '₹1L BNPL credit limit', included: true },
      { text: 'Price lock alerts', included: true },
    ],
    cta: 'Upgrade to Pro',
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: null,
    period: 'custom',
    color: '#3b82f6',
    icon: <Star size={20}/>,
    tagline: 'For large firms & multi-site',
    features: [
      { text: 'Unlimited orders & sites', included: true },
      { text: 'Dedicated delivery team', included: true },
      { text: 'Multi-site tracking', included: true },
      { text: 'Custom invoicing & ITC advisory', included: true },
      { text: '24/7 priority support', included: true },
      { text: 'Custom cashback %', included: true },
      { text: 'Named account manager', included: true },
      { text: 'ERP/SAP integration', included: true },
      { text: 'Net-30/60 credit terms', included: true },
      { text: 'White-label portal option', included: true },
    ],
    cta: 'Contact Sales',
  },
]

const CASHBACK_EXAMPLE = [
  { label: 'Monthly spend', value: '₹3,00,000' },
  { label: '5% cashback earned', value: '₹15,000', highlight: true },
  { label: 'Pro plan cost', value: '₹2,999' },
  { label: 'Net benefit', value: '₹12,001', highlight: true, green: true },
]

export default function Subscription() {
  const { user, updateUser } = useAuthStore()
  const [billing, setBilling] = useState('monthly')
  const [loading, setLoading] = useState(null)

  const handleUpgrade = async (planId) => {
    setLoading(planId)
    await new Promise(r => setTimeout(r, 1500))
    if (planId === 'enterprise') {
      toast.success('Our sales team will contact you within 24 hours!')
    } else {
      updateUser({ plan: 'Pro Builder' })
      toast.success('Upgraded to Pro Builder! 🎉 Enjoy 5% cashback starting now.')
    }
    setLoading(null)
  }

  const annualDiscount = billing === 'annual' ? 0.85 : 1

  return (
    <AppLayout role="builder">
      <div className="mb-8">
        <h1 className="section-title">Subscription Plans</h1>
        <p className="section-subtitle">Save more in cashback than you spend on the plan</p>
      </div>

      {/* Billing toggle */}
      <div className="flex items-center gap-3 mb-8 justify-center">
        <span className={`text-sm ${billing === 'monthly' ? 'text-white' : 'text-white/40'}`}>Monthly</span>
        <button onClick={() => setBilling(b => b === 'monthly' ? 'annual' : 'monthly')}
                className="relative w-14 h-7 rounded-full transition-colors"
                style={{ background: billing === 'annual' ? '#f97316' : 'rgba(255,255,255,0.1)' }}>
          <div className={`absolute top-1 w-5 h-5 rounded-full bg-white shadow transition-all ${billing === 'annual' ? 'left-8' : 'left-1'}`}/>
        </button>
        <span className={`text-sm ${billing === 'annual' ? 'text-white' : 'text-white/40'}`}>
          Annual <span className="badge-green ml-1">Save 15%</span>
        </span>
      </div>

      {/* Current plan */}
      {user?.plan && (
        <div className="card p-4 mb-8 border-brand-500/25 bg-brand-500/5 flex items-center gap-3">
          <Zap size={18} className="text-brand-400" />
          <p className="text-sm text-white">Current plan: <strong className="text-brand-400">{user.plan}</strong></p>
        </div>
      )}

      {/* Plans grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {PLANS.map(plan => {
          const finalPrice = plan.price ? Math.floor(plan.price * annualDiscount) : null
          return (
            <div key={plan.id}
                 className={`card p-7 relative flex flex-col transition-all
                   ${plan.popular ? 'border-brand-500/40 shadow-xl shadow-brand-500/10' : 'hover:border-white/15'}`}>
              {plan.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-brand-500 text-black text-xs font-extrabold px-5 py-1.5 rounded-full tracking-wide">
                  MOST POPULAR
                </div>
              )}

              {/* Header */}
              <div className="mb-6">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
                     style={{ background: `${plan.color}15`, color: plan.color, border: `1px solid ${plan.color}25` }}>
                  {plan.icon}
                </div>
                <p className="font-display text-xl font-extrabold text-white">{plan.name}</p>
                <p className="text-xs text-white/40 mt-1">{plan.tagline}</p>
                <div className="mt-4 flex items-end gap-1">
                  {finalPrice !== null ? (
                    <>
                      <span className="font-display text-4xl font-extrabold text-white">₹{finalPrice.toLocaleString('en-IN')}</span>
                      <span className="text-white/40 text-sm mb-1.5">/{billing === 'annual' ? 'mo (billed annually)' : 'month'}</span>
                    </>
                  ) : (
                    <span className="font-display text-4xl font-extrabold text-white">Custom</span>
                  )}
                </div>
                {plan.savings && billing === 'monthly' && (
                  <p className="text-xs text-emerald-400 mt-1.5">Avg. {plan.savings} on ₹3L/mo spend</p>
                )}
              </div>

              {/* Features */}
              <div className="flex-1 space-y-3 mb-6">
                {plan.features.map((f, i) => (
                  <div key={i} className="flex items-center gap-2.5">
                    {f.included
                      ? <CheckCircle2 size={14} style={{ color: plan.color, flexShrink: 0 }}/>
                      : <X size={14} className="text-white/15 flex-shrink-0"/>
                    }
                    <span className={`text-xs ${f.included ? 'text-white/70' : 'text-white/25'}`}>{f.text}</span>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <button
                onClick={() => !plan.current && handleUpgrade(plan.id)}
                disabled={plan.current || loading === plan.id}
                className={`w-full py-3 px-6 rounded-xl font-semibold text-sm transition-all flex items-center justify-center gap-2
                  ${plan.current ? 'bg-white/5 text-white/30 cursor-not-allowed'
                    : plan.popular ? 'btn-primary'
                    : 'btn-ghost'}`}>
                {loading === plan.id ? <div className="spinner" /> : (
                  <>{plan.cta} {!plan.current && <ArrowRight size={14}/>}</>
                )}
              </button>
            </div>
          )
        })}
      </div>

      {/* ROI Calculator */}
      <div className="card p-6 max-w-lg">
        <p className="font-display font-bold text-white mb-2">💰 Pro Plan ROI Calculator</p>
        <p className="text-xs text-white/40 mb-5">For a builder spending ₹3,00,000/month on materials:</p>
        <div className="space-y-3">
          {CASHBACK_EXAMPLE.map((item, i) => (
            <div key={i} className={`flex items-center justify-between px-4 py-3 rounded-xl
              ${item.green ? 'bg-emerald-500/10 border border-emerald-500/20' : item.highlight ? 'bg-white/3' : ''}`}>
              <span className="text-sm text-white/60">{item.label}</span>
              <span className={`font-mono font-bold text-sm ${item.green ? 'text-emerald-400' : item.highlight ? 'text-white' : 'text-white/50'}`}>
                {item.value}
              </span>
            </div>
          ))}
        </div>
        <p className="text-xs text-white/30 mt-4">The plan pays for itself with just ₹60,000 of monthly spend at 5% cashback.</p>
      </div>
    </AppLayout>
  )
}
