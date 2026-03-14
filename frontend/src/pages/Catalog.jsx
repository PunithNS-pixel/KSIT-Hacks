import { useState, useMemo, useEffect } from 'react'
import { Search, SlidersHorizontal, ShoppingCart, Star, Shield, Truck, Plus, Minus, X, ChevronDown, Loader2 } from 'lucide-react'
import AppLayout from '../components/AppLayout'
import { MATERIALS, CATEGORIES, formatCurrency, MATERIAL_IMAGES, fetchMaterials, fetchCategories } from '../utils/data'
import { useCartStore } from '../store'
import toast from 'react-hot-toast'

// ── Material Card with real photo ────────────────────────────────────────────
function MaterialCard({ mat }) {
  const { addItem, items, updateQty } = useCartStore()
  const cartItem = items.find(i => i.id === mat.id)
  const qty = cartItem?.qty || 0
  const [imgError, setImgError] = useState(false)
  const imgUrl = MATERIAL_IMAGES[mat.id]

  const handleAdd = () => {
    addItem(mat)
    toast.success(`${mat.name} added to cart`, { icon: '🛒' })
  }

  return (
    <div className="card overflow-hidden hover:border-white/18 hover:-translate-y-0.5 transition-all duration-200 group flex flex-col">
      {/* Image */}
      <div className="relative h-44 bg-surface-700 overflow-hidden flex-shrink-0">
        {imgUrl && !imgError ? (
          <img
            src={imgUrl}
            alt={mat.name}
            onError={() => setImgError(true)}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-5xl bg-surface-700">
            {mat.category === 'cement' ? '🏗️' : mat.category === 'steel' ? '⚙️' :
             mat.category === 'bricks' ? '🧱' : mat.category === 'aggregates' ? '🪨' :
             mat.category === 'tiles' ? '🪟' : mat.category === 'plumbing' ? '🔧' :
             mat.category === 'electrical' ? '⚡' : '📦'}
          </div>
        )}

        {/* Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-surface-900/80 via-transparent to-transparent" />

        {/* Discount badge */}
        {mat.discount > 0 && (
          <div className="absolute top-2.5 left-2.5 bg-brand-500 text-black text-[11px] font-extrabold px-2.5 py-1 rounded-full shadow-md">
            -{mat.discount}%
          </div>
        )}

        {/* BIS badge */}
        {mat.bis && (
          <div className="absolute bottom-2.5 left-2.5 flex items-center gap-1 bg-black/60 backdrop-blur-sm border border-emerald-500/50 rounded-full px-2 py-1">
            <Shield size={9} className="text-emerald-400" />
            <span className="text-emerald-400 text-[9px] font-bold tracking-wide">BIS VERIFIED</span>
          </div>
        )}

        {/* Brand */}
        <div className="absolute top-2.5 right-2.5 bg-black/60 backdrop-blur-sm rounded-full px-2.5 py-1">
          <span className="text-[10px] font-bold text-white/90 tracking-wide">{mat.brand}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        <h3 className="text-sm font-bold text-white leading-snug mb-0.5 line-clamp-2">{mat.name}</h3>
        <p className="text-xs text-white/35 mb-2.5">per {mat.unit}</p>

        {/* Rating */}
        <div className="flex items-center gap-1.5 mb-3">
          <div className="flex gap-0.5">
            {Array(5).fill(0).map((_, i) => (
              <Star key={i} size={10}
                fill={i < Math.floor(mat.rating) ? '#f97316' : 'none'}
                className={i < Math.floor(mat.rating) ? 'text-brand-500' : 'text-white/15'} />
            ))}
          </div>
          <span className="text-[10px] text-white/35">{mat.rating} ({mat.reviews})</span>
        </div>

        {/* Price */}
        <div className="flex items-baseline gap-2 mb-2.5 mt-auto">
          <span className="font-display text-lg font-extrabold text-white">{formatCurrency(mat.price)}</span>
          {mat.originalPrice > mat.price && (
            <span className="text-xs text-white/25 line-through">{formatCurrency(mat.originalPrice)}</span>
          )}
        </div>

        {/* Supplier / delivery */}
        <div className="flex items-center gap-1.5 mb-3">
          <Truck size={11} className="text-blue-400 flex-shrink-0" />
          <span className="text-[10px] text-white/40 truncate">{mat.supplierName}</span>
        </div>

        {/* Add to cart */}
        {qty === 0 ? (
          <button onClick={handleAdd}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl
                             bg-brand-500/12 hover:bg-brand-500 border border-brand-500/35 hover:border-brand-500
                             text-brand-400 hover:text-white text-xs font-bold transition-all duration-200 group/btn">
            <Plus size={13} className="group-hover/btn:rotate-90 transition-transform duration-200"/>
            Add to Cart
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <button onClick={() => updateQty(mat.id, qty - 1)}
                    className="w-9 h-9 rounded-xl bg-surface-700 hover:bg-surface-600 border border-white/8 flex items-center justify-center text-white transition-colors flex-shrink-0">
              <Minus size={13}/>
            </button>
            <div className="flex-1 text-center bg-surface-700 border border-white/8 rounded-xl py-2">
              <span className="text-sm font-bold text-white">{qty}</span>
              <p className="text-[9px] text-white/25 leading-none mt-0.5">{mat.unit}</p>
            </div>
            <button onClick={() => updateQty(mat.id, qty + 1)}
                    className="w-9 h-9 rounded-xl bg-brand-500 hover:bg-brand-400 flex items-center justify-center text-white transition-colors flex-shrink-0">
              <Plus size={13}/>
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

// ── Catalog Page ─────────────────────────────────────────────────────────────
export default function Catalog() {
  const [search, setSearch]               = useState('')
  const [activeCategory, setActiveCategory] = useState('all')
  const [sortBy, setSortBy]               = useState('popular')
  const [bisOnly, setBisOnly]             = useState(false)
  const [apiMaterials, setApiMaterials]   = useState(null)   // null = loading
  const [apiError, setApiError]           = useState(false)
  const { getCount, getTotal, items }     = useCartStore()
  const count   = getCount()
  const total   = getTotal()

  // Fetch from API; fallback to static data on error
  useEffect(() => {
    fetchMaterials()
      .then(mats => setApiMaterials(mats))
      .catch(() => { setApiError(true); setApiMaterials(MATERIALS) })
  }, [])

  const source = apiMaterials ?? MATERIALS

  const filtered = useMemo(() => {
    let mats = [...source]
    if (activeCategory !== 'all') mats = mats.filter(m => m.category === activeCategory)
    if (search)  mats = mats.filter(m => m.name.toLowerCase().includes(search.toLowerCase()) || (m.brand || '').toLowerCase().includes(search.toLowerCase()))
    if (bisOnly) mats = mats.filter(m => m.bis)
    if      (sortBy === 'price-asc')  mats.sort((a, b) => a.price - b.price)
    else if (sortBy === 'price-desc') mats.sort((a, b) => b.price - a.price)
    else if (sortBy === 'rating')     mats.sort((a, b) => b.rating - a.rating)
    else mats.sort((a, b) => (b.reviews || 0) - (a.reviews || 0))
    return mats
  }, [source, search, activeCategory, sortBy, bisOnly])

  const loading = apiMaterials === null

  return (
    <AppLayout role="builder">
      <div className="flex items-start justify-between mb-6 flex-wrap gap-4">
        <div>
          <h1 className="section-title">Material Catalog</h1>
          <p className="section-subtitle">
            {loading ? 'Loading from database…' : `${source.length} materials · ${apiError ? 'Offline mode' : 'Live prices'}`}
          </p>
        </div>
        {count > 0 && (
          <div className="flex items-center gap-3 card px-4 py-2.5 border-brand-500/30 bg-brand-500/5">
            <ShoppingCart size={16} className="text-brand-400"/>
            <span className="text-sm font-bold text-white">{count} item{count > 1 ? 's' : ''}</span>
            <span className="text-xs text-white/40">{formatCurrency(total)}</span>
            <a href="/app/checkout" className="btn-primary text-xs py-1.5 px-3 ml-1">Checkout →</a>
          </div>
        )}
      </div>

      {/* Search + Sort */}
      <div className="flex gap-3 mb-4 flex-wrap">
        <div className="flex-1 relative min-w-56">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30" />
          <input type="text" placeholder="Search cement, steel, bricks…" value={search}
                 onChange={e => setSearch(e.target.value)} className="input pl-10" />
        </div>
        <div className="relative">
          <select value={sortBy} onChange={e => setSortBy(e.target.value)}
                  className="input pr-10 appearance-none min-w-40 cursor-pointer">
            <option value="popular">Most Popular</option>
            <option value="rating">Top Rated</option>
            <option value="price-asc">Price: Low → High</option>
            <option value="price-desc">Price: High → Low</option>
          </select>
          <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 pointer-events-none"/>
        </div>

        {/* BIS filter toggle */}
        <label className="flex items-center gap-2.5 card px-4 py-2 cursor-pointer hover:border-white/15 transition-colors">
          <div onClick={() => setBisOnly(!bisOnly)}
               className={`w-9 h-5 rounded-full transition-colors relative flex-shrink-0 ${bisOnly ? 'bg-brand-500' : 'bg-surface-600'}`}>
            <div className={`w-4 h-4 rounded-full bg-white absolute top-0.5 transition-all shadow ${bisOnly ? 'left-4' : 'left-0.5'}`}/>
          </div>
          <span className="text-xs text-white/60 whitespace-nowrap flex items-center gap-1">
            <Shield size={11} className="text-emerald-400"/> BIS only
          </span>
        </label>
      </div>

      {/* Category pills */}
      <div className="flex gap-2 overflow-x-auto pb-3 mb-5" style={{ scrollbarWidth: 'none' }}>
        {CATEGORIES.map(cat => (
          <button key={cat.id} onClick={() => setActiveCategory(cat.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl border text-sm font-medium whitespace-nowrap transition-all flex-shrink-0
                    ${activeCategory === cat.id
                      ? 'border-brand-500/60 bg-brand-500/10 text-brand-400 shadow-sm shadow-brand-500/10'
                      : 'border-white/8 text-white/50 hover:border-white/20 hover:text-white/80 bg-surface-800/60'}`}>
            <span>{cat.icon}</span>
            <span>{cat.name}</span>
            <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded-md ${activeCategory === cat.id ? 'bg-brand-500/20 text-brand-400' : 'text-white/20'}`}>
              {cat.count}
            </span>
          </button>
        ))}
      </div>

      {/* Results info */}
      <div className="flex items-center gap-3 mb-4">
        <p className="text-sm text-white/40">
          <span className="text-white font-semibold">{filtered.length}</span> materials
          {bisOnly && <span className="text-emerald-400 ml-2">· BIS only</span>}
          {search && <span className="text-brand-400 ml-2">· "{search}"</span>}
        </p>
        {(bisOnly || search || activeCategory !== 'all') && (
          <button onClick={() => { setBisOnly(false); setSearch(''); setActiveCategory('all') }}
                  className="text-xs text-white/30 hover:text-white flex items-center gap-1 transition-colors">
            <X size={11}/> Clear
          </button>
        )}
      </div>

      {/* Loading skeleton */}
      {loading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {Array(8).fill(0).map((_, i) => (
            <div key={i} className="card overflow-hidden">
              <div className="h-44 shimmer" />
              <div className="p-4 space-y-3">
                <div className="h-4 shimmer rounded w-3/4" />
                <div className="h-3 shimmer rounded w-1/2" />
                <div className="h-6 shimmer rounded w-1/3" />
                <div className="h-9 shimmer rounded" />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Grid */}
      {!loading && filtered.length === 0 && (
        <div className="text-center py-20 text-white/30">
          <div className="text-5xl mb-3">🔍</div>
          <p className="text-sm">No materials match your filters.</p>
          <button onClick={() => { setBisOnly(false); setSearch(''); setActiveCategory('all') }}
                  className="text-brand-400 text-sm mt-2 hover:text-brand-300">Clear filters</button>
        </div>
      )}

      {!loading && filtered.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map(mat => (
            <MaterialCard key={mat.id} mat={mat} />
          ))}
        </div>
      )}
    </AppLayout>
  )
}
