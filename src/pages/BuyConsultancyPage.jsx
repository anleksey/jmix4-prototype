import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import Footer from '../components/Footer'

const PRICE_PER_HOUR = 120
const HOUR_OPTIONS = [20, 50, 80]
const LANGUAGES = [
  'English (USA timezone)',
  'English (EU timezone)',
  'Russian',
]
const PROMO_VALID = 'JMIX20'
const PROMO_DISCOUNT = 0.2

export default function BuyConsultancyPage() {
  const navigate = useNavigate()

  const [hours, setHours] = useState(20)
  const [customHours, setCustomHours] = useState('')
  const [isCustom, setIsCustom] = useState(false)
  const [language, setLanguage] = useState(LANGUAGES[0])
  const [agreed, setAgreed] = useState(false)
  const [promo, setPromo] = useState('')
  const [promoOpen, setPromoOpen] = useState(false)
  const [promoApplied, setPromoApplied] = useState(false)
  const [promoError, setPromoError] = useState('')
  const [purchased, setPurchased] = useState(false)

  const effectiveHours = isCustom ? (parseInt(customHours) || 0) : hours
  const subtotal = effectiveHours * PRICE_PER_HOUR
  const discount = promoApplied ? Math.round(subtotal * PROMO_DISCOUNT) : 0
  const total = subtotal - discount

  function selectHours(h) {
    setHours(h)
    setIsCustom(false)
    setCustomHours('')
  }

  function selectCustom() {
    setIsCustom(true)
    setHours(0)
  }

  function applyPromo() {
    if (promo.trim().toUpperCase() === PROMO_VALID) {
      setPromoApplied(true)
      setPromoError('')
    } else {
      setPromoError('Invalid promo code')
      setPromoApplied(false)
    }
  }

  function handleProceed() {
    if (!agreed || effectiveHours < 1) return
    setPurchased(true)
    setTimeout(() => navigate('/billing'), 1600)
  }

  if (purchased) {
    return (
      <div className="min-h-screen bg-gray-50 font-sans flex flex-col items-center justify-center gap-4">
        <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center">
          <svg className="w-7 h-7 text-green-600" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M4 10l4 4 8-8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <p className="text-lg font-medium text-gray-800">Redirecting to billing info…</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800 flex flex-col">
      <main className="max-w-5xl mx-auto px-6 py-8 flex-1 w-full">

        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
          <Link to="/store" className="text-indigo-600 hover:underline">Store</Link>
          <span className="text-gray-400">/</span>
        </div>

        {/* Page title */}
        <h1 className="text-xl font-semibold text-gray-900 mb-2">Consulting & Development Services</h1>
        <p className="text-sm text-gray-500 mb-6 max-w-2xl leading-relaxed">
          Our team will be happy to help with various aspects of your projects, including general consulting,
          architecture design, code review or development of certain features. We can also discuss undertaking
          the full project based on your requirements.
        </p>

        {/* Main card */}
        <div className="bg-white border border-gray-200 rounded-sm mb-5">
          <div className="flex flex-col lg:flex-row">

            {/* Left — form */}
            <div className="flex-1 px-6 py-6 border-b lg:border-b-0 lg:border-r border-gray-200">
              <h2 className="font-semibold text-gray-900 mb-4">Consulting</h2>

              {/* Feature list */}
              <ul className="space-y-1.5 text-sm text-gray-600 mb-6">
                {[
                  'Help with architecture design',
                  'Code review',
                  'Implementing custom platform features for your project',
                  'Consultancy',
                ].map(item => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-gray-400 mt-0.5">·</span>
                    {item}
                  </li>
                ))}
              </ul>

              {/* Selectors row */}
              <div className="flex flex-wrap gap-6 mb-6">
                {/* Language */}
                <div>
                  <label className="block text-sm text-gray-600 mb-2">Consulting language</label>
                  <div className="relative">
                    <select
                      value={language}
                      onChange={e => setLanguage(e.target.value)}
                      className="appearance-none border border-gray-300 rounded px-3 py-2 pr-8 text-sm text-gray-700 bg-white outline-none focus:ring-2 focus:ring-indigo-300 cursor-pointer"
                    >
                      {LANGUAGES.map(l => <option key={l} value={l}>{l}</option>)}
                    </select>
                    <svg className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" viewBox="0 0 12 8" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M1 1l5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </div>

                {/* Hours */}
                <div>
                  <label className="block text-sm text-gray-600 mb-2">Number of hours</label>
                  <div className="flex items-stretch">
                    {HOUR_OPTIONS.map((h, i) => (
                      <button
                        key={h}
                        onClick={() => selectHours(h)}
                        className={`px-4 py-2 text-sm border transition-colors ${
                          !isCustom && hours === h
                            ? 'bg-white border-indigo-600 text-indigo-700 z-10 relative'
                            : 'bg-white border-gray-300 text-gray-700 hover:border-gray-400'
                        } ${i === 0 ? 'rounded-l' : ''}`}
                        style={{ marginLeft: i > 0 ? '-1px' : 0 }}
                      >
                        {h}
                      </button>
                    ))}
                    <button
                      onClick={selectCustom}
                      className={`px-4 py-2 text-sm border transition-colors ${
                        isCustom
                          ? 'bg-white border-indigo-600 text-indigo-700 z-10 relative'
                          : 'bg-white border-gray-300 text-gray-700 hover:border-gray-400'
                      } rounded-r`}
                      style={{ marginLeft: '-1px' }}
                    >
                      Other
                    </button>
                  </div>
                  {isCustom && (
                    <div className="mt-2">
                      <input
                        type="number"
                        min="1"
                        placeholder="Enter hours"
                        value={customHours}
                        onChange={e => setCustomHours(e.target.value)}
                        className="border border-gray-300 rounded px-3 py-2 text-sm w-32 outline-none focus:ring-2 focus:ring-indigo-300"
                        autoFocus
                      />
                    </div>
                  )}
                </div>
              </div>

              {/* Agreement */}
              <label className="flex items-start gap-2.5 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={e => setAgreed(e.target.checked)}
                  className="mt-0.5 accent-indigo-600 w-4 h-4 shrink-0 cursor-pointer"
                />
                <span className="text-sm text-gray-600">
                  I have read and accepted the{' '}
                  <a href="#" className="text-indigo-600 hover:underline">
                    Jmix Studio and Add-ons License Agreement
                  </a>
                </span>
              </label>
            </div>

            {/* Right — order summary */}
            <div className="lg:w-72 px-6 py-6 flex flex-col gap-4">
              <div>
                <div className="flex justify-between items-center text-sm mb-1">
                  <span className="text-gray-500">Subtotal</span>
                  <span className="text-gray-800 font-medium">
                    {effectiveHours > 0 ? `${effectiveHours} × $${PRICE_PER_HOUR}` : '—'}
                  </span>
                </div>
                {promoApplied && (
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-500">Promo discount</span>
                    <span className="text-green-500 font-medium">−${discount.toLocaleString()}</span>
                  </div>
                )}
              </div>

              {/* Promo code */}
              {!promoApplied ? (
                promoOpen ? (
                  <div>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Promo code"
                        value={promo}
                        onChange={e => { setPromo(e.target.value); setPromoError('') }}
                        className={`flex-1 border rounded px-3 py-1.5 text-sm outline-none focus:ring-2 focus:ring-indigo-300 ${promoError ? 'border-red-400' : 'border-gray-300'}`}
                      />
                      <button onClick={applyPromo} className="border border-gray-300 text-gray-700 text-xs px-3 py-1.5 rounded hover:bg-gray-50 transition-colors whitespace-nowrap">
                        Apply
                      </button>
                    </div>
                    {promoError && <p className="text-red-500 text-xs mt-1">{promoError}</p>}
                  </div>
                ) : (
                  <button onClick={() => setPromoOpen(true)} className="text-indigo-600 hover:underline text-sm text-left">
                    Apply promo code
                  </button>
                )
              ) : (
                <div className="flex items-center justify-between text-sm">
                  <span className="text-green-600">Promo code applied (20% off)</span>
                  <button onClick={() => { setPromoApplied(false); setPromo(''); setPromoOpen(false) }} className="text-gray-400 hover:text-gray-600 text-xs ml-2">✕</button>
                </div>
              )}

              <div className="border-t border-gray-100 pt-3 flex justify-between items-center">
                <span className="font-semibold text-gray-800">Total</span>
                <span className="font-semibold text-gray-900 text-lg">
                  {effectiveHours > 0 ? `$${total.toLocaleString()}` : '$0'}
                </span>
              </div>

              <button
                onClick={handleProceed}
                disabled={!agreed || effectiveHours < 1}
                className="w-full bg-indigo-700 hover:bg-indigo-800 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-medium py-3 rounded transition-colors"
              >
                Proceed to billing info
              </button>

              {!agreed && (
                <p className="text-xs text-gray-400 text-center -mt-1">
                  Please accept the License Agreement to continue
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Bottom info cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="bg-white border border-gray-200 rounded-sm px-6 py-5">
            <h3 className="font-semibold text-gray-800 mb-3">
              Need over 80 hours of consultancy or development services?
            </h3>
            <p className="text-sm text-gray-600">
              Please{' '}
              <a href="mailto:sales@jmix.io" className="text-indigo-600 hover:underline">contact us</a>
              {' '}to check availability and discuss rates.
            </p>
          </div>
          <div className="bg-white border border-gray-200 rounded-sm px-6 py-5">
            <h3 className="font-semibold text-gray-800 mb-3">Custom Development</h3>
            <p className="text-sm text-gray-600">
              We offer reduced rates for custom development projects.
              <br />Please{' '}
              <a href="mailto:sales@jmix.io" className="text-indigo-600 hover:underline">contact us</a>
              {' '}to discuss your requirements.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
