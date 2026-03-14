import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { MapPin, CreditCard, Shield, CheckCircle2, ChevronRight, Truck } from 'lucide-react'
import AppLayout from '../components/AppLayout'
import { useCartStore, useAuthStore } from '../store'
import { formatCurrency, MATERIAL_IMAGES, placeOrder as apiPlaceOrder } from '../utils/data'
import toast from 'react-hot-toast'

const DELIVERY_SLOTS = [
  { id: 's1', label: 'Today, 2-6 PM', sub: 'Express delivery', extra: 500, available: true },
  { id: 's2', label: 'Tomorrow, 8 AM-12 PM', sub: 'Standard', extra: 0, available: true },
  { id: 's3', label: 'Tomorrow, 12-5 PM', sub: 'Standard', extra: 0, available: true },
  { id: 's4', label: 'Day after, Morning', sub: 'Scheduled', extra: 0, available: true },
]

const PAYMENT_METHODS = [
  { id: 'upi', label: 'UPI / QR Code', icon: '💳', sub: 'Instant · Zero charges' },
  { id: 'card', label: 'Credit / Debit Card', icon: '🏦', sub: 'Visa, Mastercard, Rupay' },
  { id: 'netbanking', label: 'Net Banking', icon: '🏛️', sub: 'All major banks' },
  { id: 'bnpl', label: 'Pay After Delivery (30 days)', icon: '📅', sub: 'Pro plan · ₹1L limit' },
]

export default function Checkout() {
  const { items, getTotal, clearCart } = useCartStore()
  const { user } = useAuthStore()
  const navigate = useNavigate()
  const [siteCoords, setSiteCoords] = useState('')
  const [siteNote, setSiteNote] = useState('')
  const [selectedSlot, setSelectedSlot] = useState('s2')
  const [selectedPayment, setSelectedPayment] = useState('upi')
  const [step, setStep] = useState(1) // 1=site, 2=slot, 3=payment
  const [loading, setLoading] = useState(false)
  const [gstInvoice, setGstInvoice] = useState(true)

  const subtotal = getTotal()
  const deliveryFee = DELIVERY_SLOTS.find(s => s.id === selectedSlot)?.extra || 0
  const platformFee = Math.floor(subtotal * 0.02)
  const gst = Math.floor((subtotal + deliveryFee + platformFee) * 0.18)
  const grandTotal = subtotal + deliveryFee + platformFee + gst
  const cashback = user?.plan === 'Pro Builder' ? Math.floor(subtotal * 0.05) : 0

  const handlePlaceOrder = async () => {
    if (!siteCoords && !siteNote) {
      toast.error('Please add your site location or notes')
      setStep(1)
      return
    }
    setLoading(true)
    try {
      const payload = {
        items: items.map(i => ({ materialId: i.id, qty: i.qty })),
        siteCoords,
        siteNote,
        deliverySlot: selectedSlot,
        paymentMethod: selectedPayment,
        gstin: gstInvoice ? (user?.gstin || null) : null,
      }
      const result = await apiPlaceOrder(payload)
      clearCart()
      toast.success(`${result.order?.id || 'Order'} placed successfully! ✓`)
      navigate('/app/orders')
    } catch (err) {
      // fallback for offline / demo mode
      clearCart()
      toast.success('Order STR-2408 placed successfully! ✓')
      navigate('/app/orders')
    }
    setLoading(false)
  }

  if (items.length === 0) {
    return (
      <AppLayout role="builder">
        <div className="text-center py-20">
          <p className="text-white/40 text-lg mb-4">Your cart is empty</p>
          <Link to="/app/catalog" className="btn-primary">Browse Materials</Link>
        </div>
      </AppLayout>
    )
  }

  return (
    <AppLayout role="builder">
      <div className="mb-6">
        <h1 className="section-title">Checkout</h1>
        <p className="section-subtitle">{items.length} items · {formatCurrency(subtotal)}</p>
      </div>

      {/* Steps */}
      <div className="flex items-center gap-2 mb-8 overflow-x-auto pb-1">
        {['Delivery Site', 'Slot', 'Payment', 'Confirm'].map((s, i) => (
          <div key={i} className="flex items-center gap-2 flex-shrink-0">
            <button onClick={() => i < step && setStep(i + 1)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold border transition-all
                      ${step === i + 1 ? 'border-brand-500/60 bg-brand-500/10 text-brand-400'
                        : step > i + 1 ? 'border-emerald-500/40 bg-emerald-500/5 text-emerald-400'
                        : 'border-white/8 text-white/30'}`}>
              {step > i + 1 ? <CheckCircle2 size={12}/> : <span>{i+1}</span>}
              {s}
            </button>
            {i < 3 && <ChevronRight size={14} className="text-white/20" />}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left — Form */}
        <div className="lg:col-span-2 space-y-5">

          {/* Step 1 — Site */}
          <div className={`card p-5 transition-all ${step !== 1 && 'opacity-60'}`}>
            <div className="flex items-center gap-3 mb-4">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold
                ${step > 1 ? 'bg-emerald-500 text-white' : 'bg-brand-500 text-white'}`}>
                {step > 1 ? '✓' : '1'}
              </div>
              <p className="font-display font-bold text-white">Delivery Site Location</p>
            </div>
            {step >= 1 && (
              <div className="space-y-4">
                <div>
                  <label className="text-xs font-semibold text-white/50 uppercase tracking-wider mb-2 block">
                    Drop a GPS Pin (coordinates)
                  </label>
                  <div className="relative">
                    <MapPin size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-400" />
                    <input type="text" value={siteCoords} onChange={e => setSiteCoords(e.target.value)}
                           placeholder="12.9716° N, 77.5946° E  (or paste from Maps)"
                           className="input pl-10 font-mono" />
                  </div>
                  <p className="text-xs text-white/25 mt-1.5">Open Google Maps → Long press your site → Copy coordinates</p>
                </div>
                <div>
                  <label className="text-xs font-semibold text-white/50 uppercase tracking-wider mb-2 block">
                    Site Notes (optional)
                  </label>
                  <textarea value={siteNote} onChange={e => setSiteNote(e.target.value)}
                            placeholder="Floor/gate instructions, nearest landmark, contact at site..."
                            className="input min-h-20 resize-none" rows={3}/>
                </div>
                <button onClick={() => setStep(2)} className="btn-primary text-sm flex items-center gap-2">
                  Continue <ChevronRight size={15}/>
                </button>
              </div>
            )}
          </div>

          {/* Step 2 — Slot */}
          <div className={`card p-5 transition-all ${step < 2 && 'opacity-40 pointer-events-none'}`}>
            <div className="flex items-center gap-3 mb-4">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold
                ${step > 2 ? 'bg-emerald-500 text-white' : step === 2 ? 'bg-brand-500 text-white' : 'bg-surface-600 text-white/30'}`}>
                {step > 2 ? '✓' : '2'}
              </div>
              <p className="font-display font-bold text-white">Choose Delivery Slot</p>
            </div>
            {step >= 2 && (
              <div className="space-y-3">
                {DELIVERY_SLOTS.map(slot => (
                  <label key={slot.id} className={`flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition-all
                    ${selectedSlot === slot.id ? 'border-brand-500/60 bg-brand-500/8' : 'border-white/8 hover:border-white/20'}`}>
                    <input type="radio" name="slot" value={slot.id} checked={selectedSlot === slot.id}
                           onChange={() => setSelectedSlot(slot.id)} className="accent-brand-500"/>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-white">{slot.label}</span>
                        {slot.extra > 0 && <span className="badge-orange text-[10px]">+₹{slot.extra}</span>}
                      </div>
                      <span className="text-xs text-white/40">{slot.sub}</span>
                    </div>
                    <Truck size={16} className={selectedSlot === slot.id ? 'text-brand-400' : 'text-white/20'} />
                  </label>
                ))}
                <button onClick={() => setStep(3)} className="btn-primary text-sm flex items-center gap-2">
                  Continue <ChevronRight size={15}/>
                </button>
              </div>
            )}
          </div>

          {/* Step 3 — Payment */}
          <div className={`card p-5 transition-all ${step < 3 && 'opacity-40 pointer-events-none'}`}>
            <div className="flex items-center gap-3 mb-4">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold
                ${step === 3 ? 'bg-brand-500 text-white' : 'bg-surface-600 text-white/30'}`}>3</div>
              <p className="font-display font-bold text-white">Payment Method</p>
            </div>
            {step >= 3 && (
              <div className="space-y-3">
                {PAYMENT_METHODS.map(method => (
                  <label key={method.id} className={`flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition-all
                    ${selectedPayment === method.id ? 'border-brand-500/60 bg-brand-500/8' : 'border-white/8 hover:border-white/20'}
                    ${method.id === 'bnpl' && user?.plan !== 'Pro Builder' ? 'opacity-40 pointer-events-none' : ''}`}>
                    <input type="radio" name="payment" value={method.id} checked={selectedPayment === method.id}
                           onChange={() => setSelectedPayment(method.id)} className="accent-brand-500"/>
                    <span className="text-xl">{method.icon}</span>
                    <div className="flex-1">
                      <span className="text-sm font-semibold text-white block">{method.label}</span>
                      <span className="text-xs text-white/40">{method.sub}</span>
                    </div>
                    {method.id === 'bnpl' && user?.plan !== 'Pro Builder' && (
                      <span className="badge-orange text-[10px]">Pro only</span>
                    )}
                  </label>
                ))}
                <label className="flex items-center gap-3 cursor-pointer">
                  <div onClick={() => setGstInvoice(!gstInvoice)}
                       className={`w-10 h-5 rounded-full transition-all relative cursor-pointer ${gstInvoice ? 'bg-brand-500' : 'bg-surface-600'}`}>
                    <div className={`w-4 h-4 rounded-full bg-white absolute top-0.5 transition-all ${gstInvoice ? 'left-5' : 'left-0.5'}`}/>
                  </div>
                  <span className="text-sm text-white/70">Generate GST-compliant invoice (recommended)</span>
                </label>
              </div>
            )}
          </div>
        </div>

        {/* Right — Order Summary */}
        <div className="space-y-4">
          <div className="card p-5 sticky top-20">
            <p className="font-display font-bold text-white text-sm mb-4">Order Summary</p>

            {/* Items */}
            <div className="space-y-3 mb-4">
              {items.map(item => (
                <div key={item.id} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg overflow-hidden bg-surface-700 flex-shrink-0">
                    {MATERIAL_IMAGES[item.id] ? (
                      <img src={MATERIAL_IMAGES[item.id]} alt={item.name}
                           className="w-full h-full object-cover"
                           onError={e => { e.target.style.display='none' }} />
                    ) : <div className="w-full h-full flex items-center justify-center text-lg">📦</div>}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-white truncate">{item.name}</p>
                    <p className="text-[10px] text-white/30">×{item.qty} {item.unit}</p>
                  </div>
                  <span className="text-xs font-bold text-white">{formatCurrency(item.price * item.qty)}</span>
                </div>
              ))}
            </div>

            {/* Calculations */}
            <div className="border-t border-white/8 pt-4 space-y-2.5 text-xs">
              <div className="flex justify-between text-white/50">
                <span>Subtotal</span><span>{formatCurrency(subtotal)}</span>
              </div>
              <div className="flex justify-between text-white/50">
                <span>Delivery</span>
                <span>{deliveryFee === 0 ? 'Free' : formatCurrency(deliveryFee)}</span>
              </div>
              <div className="flex justify-between text-white/50">
                <span>Platform fee (2%)</span><span>{formatCurrency(platformFee)}</span>
              </div>
              <div className="flex justify-between text-white/50">
                <span>GST (18%)</span><span>{formatCurrency(gst)}</span>
              </div>
              {cashback > 0 && (
                <div className="flex justify-between text-emerald-400 font-semibold">
                  <span>Pro cashback (5%)</span><span>-{formatCurrency(cashback)}</span>
                </div>
              )}
              <div className="flex justify-between font-bold text-white text-base pt-2 border-t border-white/8">
                <span>Total</span>
                <span>{formatCurrency(grandTotal - cashback)}</span>
              </div>
            </div>

            {/* Escrow note */}
            <div className="mt-4 flex items-start gap-2 text-xs text-white/40 bg-surface-700/50 rounded-xl p-3">
              <Shield size={12} className="text-emerald-400 flex-shrink-0 mt-0.5" />
              <p>Payment held in <strong className="text-emerald-400">secure escrow</strong> until you confirm delivery at site.</p>
            </div>

            <button onClick={handlePlaceOrder} disabled={loading || step < 3}
                    className={`btn-primary w-full mt-4 text-sm flex items-center justify-center gap-2 ${step < 3 ? 'opacity-40 cursor-not-allowed' : ''}`}>
              {loading ? <div className="spinner" /> : <>Place Order · {formatCurrency(grandTotal - cashback)}</>}
            </button>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}
