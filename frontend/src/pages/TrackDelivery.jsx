import { useState, useEffect } from 'react'
import { MapPin, Phone, MessageCircle, Package, CheckCircle2, Clock, Truck } from 'lucide-react'
import AppLayout from '../components/AppLayout'
import { formatCurrency, MATERIAL_IMAGES } from '../utils/data'

const STEPS = ['Order Placed', 'Confirmed by Supplier', 'Material Loaded', 'In Transit', 'Delivered']

function ProgressBar({ currentStep }) {
  return (
    <div className="relative">
      {/* Track line */}
      <div className="absolute top-5 left-5 right-5 h-0.5 bg-surface-600">
        <div className="h-full bg-brand-500 transition-all duration-1000"
             style={{ width: `${(currentStep / (STEPS.length - 1)) * 100}%` }} />
      </div>
      {/* Steps */}
      <div className="flex justify-between relative">
        {STEPS.map((step, i) => {
          const done = i < currentStep
          const active = i === currentStep
          return (
            <div key={i} className="flex flex-col items-center gap-2" style={{ flex: 1 }}>
              <div className={`w-10 h-10 rounded-full flex items-center justify-center z-10 border-2 transition-all duration-500
                ${done ? 'bg-brand-500 border-brand-500' : active ? 'bg-surface-800 border-brand-500 shadow-lg shadow-brand-500/30' : 'bg-surface-700 border-surface-600'}`}>
                {done ? <CheckCircle2 size={18} className="text-white" /> : active ? <div className="w-3 h-3 rounded-full bg-brand-500 animate-pulse" /> : <div className="w-3 h-3 rounded-full bg-surface-500" />}
              </div>
              <span className={`text-[10px] font-medium text-center leading-tight max-w-16 ${active ? 'text-brand-400' : done ? 'text-white/60' : 'text-white/20'}`}>
                {step}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function FakeMap({ progress }) {
  // Simulated route visualization
  const dotX = 60 + (progress / 100) * 580
  const dotY = 120 + Math.sin((progress / 100) * Math.PI) * 60

  return (
    <div className="relative h-72 bg-surface-700 rounded-xl overflow-hidden">
      {/* Fake map background */}
      <svg width="100%" height="100%" className="absolute inset-0">
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="1"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
        {/* Roads */}
        <path d="M 50 200 Q 200 150 400 180 Q 550 200 650 160" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="12" strokeLinecap="round"/>
        <path d="M 100 100 Q 250 80 400 180 Q 500 240 620 220" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="8" strokeLinecap="round"/>
        <path d="M 50 200 Q 200 150 400 180 Q 550 200 650 160" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="3" strokeLinecap="round" strokeDasharray="8 4"/>
        {/* Route */}
        <path d={`M 80 200 Q 250 140 ${dotX} ${dotY} Q 620 180 640 165`} fill="none" stroke="#f97316" strokeWidth="2.5" strokeDasharray="10 5" opacity="0.8"/>
        {/* Supplier (origin) */}
        <circle cx="80" cy="200" r="8" fill="#10b981" opacity="0.9"/>
        <circle cx="80" cy="200" r="14" fill="#10b981" opacity="0.15"/>
        <text x="80" y="225" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="9">Supplier</text>
        {/* Destination */}
        <circle cx="640" cy="165" r="8" fill="#3b82f6" opacity="0.9"/>
        <circle cx="640" cy="165" r="14" fill="#3b82f6" opacity="0.15"/>
        <text x="640" y="190" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="9">Your Site</text>
        {/* Truck position */}
        <circle cx={dotX} cy={dotY} r="14" fill="#f97316" opacity="0.25" className="animate-ping" style={{ animationDuration: '2s' }}/>
        <circle cx={dotX} cy={dotY} r="10" fill="#f97316"/>
        <text x={dotX} y={dotY + 4} textAnchor="middle" fontSize="10" fill="white">🚚</text>
      </svg>
      {/* Labels */}
      <div className="absolute top-3 left-3 card px-3 py-1.5 flex items-center gap-2">
        <div className="w-2 h-2 rounded-full bg-brand-500 animate-pulse" />
        <span className="text-xs text-white font-mono font-semibold">Live Tracking</span>
      </div>
      <div className="absolute top-3 right-3 card px-3 py-1.5 text-xs text-white/60">
        Bengaluru, KA
      </div>
    </div>
  )
}

export default function TrackDelivery() {
  const [progress, setProgress] = useState(55)
  const [currentStep, setCurrentStep] = useState(3)
  const [eta, setEta] = useState(42)

  // Simulate truck movement
  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(p => {
        const newP = Math.min(p + 0.3, 95)
        setEta(Math.max(2, Math.floor((95 - newP) * 1.2)))
        return newP
      })
    }, 800)
    return () => clearInterval(timer)
  }, [])

  const activeOrder = {
    id: 'STR-2398',
    driver: { name: 'Suresh Babu', phone: '+91 98765 43210', rating: 4.9, vehicle: 'KA-01-MN-5678', vehicleType: 'Flatbed Truck (10 ton)' },
    items: [{ materialId: 'm3', name: 'JSW TMT Steel Bars Fe500D', qty: 2, unit: 'tons' }],
    total: 137000,
    supplier: 'JSW Steel Depot',
    distance: `${Math.max(0.5, (95 - progress) * 0.23).toFixed(1)} km away`,
    pickupTime: '09:15 AM',
  }

  return (
    <AppLayout role="builder">
      <div className="mb-6">
        <h1 className="section-title">Track Delivery</h1>
        <p className="section-subtitle">Live GPS tracking for your active orders</p>
      </div>

      {/* Active Order banner */}
      <div className="card p-4 mb-6 border-brand-500/25 bg-brand-500/5 flex items-center gap-3 flex-wrap">
        <div className="w-10 h-10 bg-brand-500/15 rounded-xl flex items-center justify-center text-brand-400 flex-shrink-0">
          <Truck size={20}/>
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <span className="font-mono font-bold text-white text-sm">{activeOrder.id}</span>
            <span className="badge-orange">In Transit</span>
          </div>
          <p className="text-xs text-white/50 mt-0.5">{activeOrder.driver.name} · {activeOrder.distance}</p>
        </div>
        <div className="text-right">
          <p className="text-sm font-bold text-white">{formatCurrency(activeOrder.total)}</p>
          <p className="text-xs text-emerald-400 mt-0.5 font-semibold">ETA: {eta} mins</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Map */}
        <div className="lg:col-span-2 space-y-5">
          <FakeMap progress={progress} />

          {/* Progress steps */}
          <div className="card p-6">
            <p className="font-display font-bold text-white text-sm mb-6">Delivery Progress</p>
            <ProgressBar currentStep={currentStep} />
            <div className="mt-6 p-3 bg-blue-500/8 border border-blue-500/20 rounded-xl flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse flex-shrink-0" />
              <p className="text-xs text-blue-300 font-medium">Suresh Babu is {activeOrder.distance} from your site. Expected in <strong>{eta} minutes</strong>.</p>
            </div>
          </div>

          {/* Timeline */}
          <div className="card p-5">
            <p className="font-display font-bold text-white text-sm mb-4">Tracking Timeline</p>
            <div className="space-y-4">
              {[
                { time: '09:00 AM', event: 'Order placed & payment confirmed', done: true },
                { time: '09:12 AM', event: 'Order confirmed by JSW Steel Depot', done: true },
                { time: '09:15 AM', event: 'Materials loaded & weigh bridge verified (2.04 tons)', done: true },
                { time: '09:20 AM', event: 'Driver dispatched · KA-01-MN-5678', done: true },
                { time: 'Now', event: `Driver ${activeOrder.distance} from site — tracking active`, done: false, active: true },
                { time: 'Estimated', event: `Delivery to Marathahalli site`, done: false },
              ].map((item, i) => (
                <div key={i} className="flex gap-3">
                  <div className="flex flex-col items-center flex-shrink-0">
                    <div className={`w-2 h-2 rounded-full mt-0.5 ${item.active ? 'bg-brand-500 animate-pulse' : item.done ? 'bg-emerald-500' : 'bg-surface-600'}`} />
                    {i < 5 && <div className={`w-px flex-1 mt-1 ${item.done ? 'bg-emerald-500/30' : 'bg-white/8'}`} style={{ minHeight: 20 }} />}
                  </div>
                  <div className="pb-4">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10px] text-white/30">{item.time}</span>
                      {item.active && <span className="badge-orange text-[10px]">LIVE</span>}
                    </div>
                    <p className={`text-xs mt-0.5 ${item.active ? 'text-brand-400 font-semibold' : item.done ? 'text-white/70' : 'text-white/25'}`}>{item.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right panel */}
        <div className="space-y-4">
          {/* Driver card */}
          <div className="card p-5">
            <p className="font-display font-bold text-white text-sm mb-4">Your Driver</p>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-brand-500 flex items-center justify-center text-white font-bold text-lg">
                {activeOrder.driver.name[0]}
              </div>
              <div>
                <p className="font-semibold text-white">{activeOrder.driver.name}</p>
                <div className="flex items-center gap-1 mt-0.5">
                  <span className="text-yellow-400 text-xs">★</span>
                  <span className="text-xs text-white/60">{activeOrder.driver.rating} rating</span>
                </div>
              </div>
            </div>
            <div className="space-y-2 text-xs text-white/50 mb-4">
              <div className="flex items-center gap-2"><Package size={12}/>{activeOrder.driver.vehicleType}</div>
              <div className="flex items-center gap-2"><MapPin size={12}/>{activeOrder.driver.vehicle}</div>
            </div>
            <div className="flex gap-2">
              <a href={`tel:${activeOrder.driver.phone}`}
                 className="flex-1 flex items-center justify-center gap-2 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-xs hover:bg-emerald-500/20 transition-colors">
                <Phone size={12}/> Call
              </a>
              <button className="flex-1 flex items-center justify-center gap-2 py-2 rounded-xl bg-blue-500/10 border border-blue-500/25 text-blue-400 text-xs hover:bg-blue-500/20 transition-colors">
                <MessageCircle size={12}/> WhatsApp
              </button>
            </div>
          </div>

          {/* Order details */}
          <div className="card p-5">
            <p className="font-display font-bold text-white text-sm mb-4">Order Details</p>
            <div className="space-y-3">
              {activeOrder.items.map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl overflow-hidden bg-surface-700 flex-shrink-0">
                    {MATERIAL_IMAGES[item.materialId] ? (
                      <img src={MATERIAL_IMAGES[item.materialId]} alt={item.name}
                           className="w-full h-full object-cover"
                           onError={e => { e.target.style.display='none' }} />
                    ) : <div className="w-full h-full flex items-center justify-center text-2xl">⚙️</div>}
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-semibold text-white">{item.name}</p>
                    <p className="text-xs text-white/40">{item.qty} {item.unit}</p>
                  </div>
                </div>
              ))}
              <div className="border-t border-white/8 pt-3 space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-white/40">Supplier</span>
                  <span className="text-white">{activeOrder.supplier}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-white/40">Total (escrow)</span>
                  <span className="font-bold text-white">{formatCurrency(activeOrder.total)}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-white/40">Pickup</span>
                  <span className="text-white">{activeOrder.pickupTime}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Confirm delivery */}
          <button className="btn-primary w-full text-sm flex items-center justify-center gap-2 opacity-50 cursor-not-allowed">
            <CheckCircle2 size={16}/> Confirm Receipt (on arrival)
          </button>
          <p className="text-[10px] text-white/25 text-center">Payment released from escrow after confirmation</p>
        </div>
      </div>
    </AppLayout>
  )
}
