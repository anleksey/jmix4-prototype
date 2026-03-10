import { useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import Footer from '../components/Footer'

const PLANS = [
  { id: 'rad', label: 'RAD', pricePerUser: 540 },
  { id: 'enterprise', label: 'Enterprise', pricePerUser: 900 },
]

// current subscription state
const CURRENT_PLAN = { id: 'rad', users: 3, pricePerUser: 540 }
const PROMO_VALID = 'JMIX20'
const PROMO_DISCOUNT = 0.5

const DAYS_REMAINING = 315
const DAYS_TOTAL = 365

export default function SubscriptionEditPage() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [plan, setPlan] = useState(CURRENT_PLAN.id)
  const [users, setUsers] = useState(CURRENT_PLAN.users)
  const [promo, setPromo] = useState('')
  const [promoApplied, setPromoApplied] = useState(false)
  const [promoError, setPromoError] = useState('')
  const [paymentMethod, setPaymentMethod] = useState('online')
  const [purchased, setPurchased] = useState(false)

  const selectedPlan = PLANS.find(p => p.id === plan) || PLANS[0]
  const currentAnnualPrice = CURRENT_PLAN.pricePerUser * CURRENT_PLAN.users
  const newAnnualPrice = selectedPlan.pricePerUser * users

  const promoDiscountRegular = promoApplied ? Math.round(newAnnualPrice * PROMO_DISCOUNT) : 0
  const regularPaymentTotal = newAnnualPrice - promoDiscountRegular

  const remainingRatio = DAYS_REMAINING / DAYS_TOTAL
  const difference = newAnnualPrice - currentAnnualPrice
  const isDowngrade = difference < 0

  // one-off only applies on upgrade
  const oneOffBase = isDowngrade ? 0 : difference * remainingRatio
  const promoDiscountOneOff = promoApplied ? Math.round(oneOffBase * PROMO_DISCOUNT) : 0
  const oneOffTotal = Math.max(0, Math.round(oneOffBase - promoDiscountOneOff))

  const isUnchanged = plan === CURRENT_PLAN.id && users === CURRENT_PLAN.users

  function applyPromo() {
    if (promo.trim().toUpperCase() === PROMO_VALID) {
      setPromoApplied(true)
      setPromoError('')
    } else {
      setPromoError('Invalid promo code')
      setPromoApplied(false)
    }
  }

  function handlePurchase() {
    setPurchased(true)
    setTimeout(() => navigate(`/subscription/${id}`), 1800)
  }

  if (purchased) {
    return (
      <div className="min-h-screen bg-gray-50 font-sans flex flex-col items-center justify-center gap-4">
        <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center">
          <svg className="w-7 h-7 text-green-600" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M4 10l4 4 8-8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <p className="text-lg font-medium text-gray-800">Subscription updated successfully!</p>
        <p className="text-sm text-gray-500">Redirecting…</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800 flex flex-col">
      <main className="max-w-5xl mx-auto px-6 py-8 flex-1 w-full">

        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
          <Link to="/account" className="text-indigo-600 hover:underline">Account</Link>
          <span>/</span>
          <Link to={`/subscription/${id}`} className="text-indigo-600 hover:underline truncate max-w-xs">
            Jmix Commercial Subscription (Users: {CURRENT_PLAN.users})
          </Link>
          <span>/</span>
          <span className="text-gray-700">Edit Subscription</span>
        </div>

        {/* Page header */}
        <div className="bg-white border border-gray-200 rounded-sm px-6 py-5 mb-6 flex items-center justify-between">
          <h1 className="text-xl font-semibold text-gray-900">Edit Subscription</h1>
          <Link to="/store" className="border border-indigo-700 text-indigo-700 text-sm font-medium px-4 py-2 rounded hover:bg-indigo-50 transition-colors">
            Purchase new subscription
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">

          {/* ── Form ── */}
          <div className="lg:col-span-3 space-y-5">

            {/* Plan */}
            <div className="bg-white border border-gray-200 rounded-sm px-6 py-5">
              <label className="block text-sm font-medium text-gray-800 mb-3">
                Plan
                <span className="ml-1 text-gray-400 cursor-help" title="Select your subscription plan">
                  <svg className="inline w-3.5 h-3.5" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <circle cx="8" cy="8" r="6" />
                    <path d="M8 7v5M8 5h.01" strokeLinecap="round" />
                  </svg>
                </span>
              </label>
              <div className="flex rounded overflow-hidden border border-indigo-600 w-fit">
                {PLANS.map((p, i) => (
                  <button
                    key={p.id}
                    onClick={() => setPlan(p.id)}
                    className={`px-5 py-2 text-sm font-medium transition-colors ${
                      plan === p.id ? 'bg-indigo-50 text-indigo-700' : 'bg-white text-gray-600 hover:bg-gray-50'
                    } ${i > 0 ? 'border-l border-indigo-600' : ''}`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Users */}
            <div className="bg-white border border-gray-200 rounded-sm px-6 py-5">
              <label className="block text-sm font-medium text-gray-800 mb-3">Users</label>
              <div className="inline-flex items-stretch border border-gray-300 rounded">
                <button
                  onClick={() => setUsers(u => Math.max(1, u - 1))}
                  className="px-4 py-2 text-gray-500 hover:bg-gray-100 transition-colors text-lg leading-none border-r border-gray-300 select-none"
                >
                  −
                </button>
                <input
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  value={users}
                  onChange={e => {
                    const v = parseInt(e.target.value)
                    if (!isNaN(v) && v >= 1) setUsers(v)
                    else if (e.target.value === '') setUsers(1)
                  }}
                  className="w-16 text-center text-sm py-2 outline-none"
                />
                <button
                  onClick={() => setUsers(u => u + 1)}
                  className="px-4 py-2 text-gray-500 hover:bg-gray-100 transition-colors text-lg leading-none border-l border-gray-300 select-none"
                >
                  +
                </button>
              </div>
            </div>

            {/* Payment Method */}
            <div className="bg-white border border-gray-200 rounded-sm px-6 py-5">
              <label className="block text-sm font-medium text-gray-800 mb-3">Payment method</label>
              <div className="flex rounded overflow-hidden border border-indigo-600 w-fit mb-2">
                {['online', 'offline'].map((m, i) => (
                  <button
                    key={m}
                    onClick={() => m === 'online' && setPaymentMethod('online')}
                    disabled={m === 'offline'}
                    className={`px-5 py-2 text-sm font-medium transition-colors ${
                      paymentMethod === m ? 'bg-indigo-50 text-indigo-700'
                      : m === 'offline' ? 'bg-gray-50 text-gray-300 cursor-not-allowed'
                      : 'bg-white text-gray-600 hover:bg-gray-50'
                    } ${i > 0 ? 'border-l border-indigo-600' : ''}`}
                  >
                    {m.charAt(0).toUpperCase() + m.slice(1)}
                  </button>
                ))}
              </div>
              <p className="text-xs text-gray-400">Offline payments are not available for subscriptions paid by a card.</p>
            </div>

            {/* Payment Card */}
            <div className="bg-white border border-gray-200 rounded-sm px-6 py-5">
              <label className="block text-sm font-medium text-gray-800 mb-3">
                Payment card <span className="text-gray-400 font-normal">(optional)</span>
              </label>
              <div className="border border-gray-200 rounded px-4 py-3 flex items-center justify-between">
                <div className="flex items-center gap-2.5 text-sm text-gray-700">
                  <svg className="w-5 h-5 text-gray-400" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <rect x="1" y="4" width="18" height="12" rx="2" />
                    <path d="M1 8h18" />
                  </svg>
                  MasterCard *1357
                </div>
                <button className="text-indigo-600 text-sm hover:underline">Edit</button>
              </div>
            </div>

            {/* Promo Code */}
            <div className="bg-white border border-gray-200 rounded-sm px-6 py-5">
              <label className="block text-sm font-medium text-gray-800 mb-3">Promo code</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Enter promo code"
                  value={promo}
                  onChange={e => { setPromo(e.target.value); setPromoError('') }}
                  className={`border rounded px-3 py-2 text-sm w-48 outline-none focus:ring-2 focus:ring-indigo-300 ${promoError ? 'border-red-400' : 'border-gray-300'}`}
                />
                <button onClick={applyPromo} className="border border-gray-300 text-gray-700 text-sm px-4 py-2 rounded hover:bg-gray-50 transition-colors">
                  Apply
                </button>
              </div>
              {promoError && <p className="text-red-500 text-xs mt-1.5">{promoError}</p>}
              {promoApplied && <p className="text-green-500 text-xs mt-1.5">Promo code applied — 50% discount!</p>}
            </div>
          </div>

          {/* ── Order Summary ── */}
          <div className="lg:col-span-2">
            <div className="bg-white border border-gray-200 rounded-sm overflow-hidden sticky top-6">

              {/* Regular payment */}
              <div className="bg-gray-50 border-b border-gray-100 px-5 py-3">
                <h3 className="text-sm font-semibold text-gray-800">Regular payment at end of current period</h3>
              </div>
              <div className="px-5 py-4 space-y-2.5 border-b border-gray-100">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">{selectedPlan.label} annual × {users}</span>
                  <span className="text-gray-800">${newAnnualPrice.toLocaleString()}</span>
                </div>
                {promoApplied && (
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Promo code discount</span>
                    <span className="text-green-500">−${promoDiscountRegular.toLocaleString()}</span>
                  </div>
                )}
              </div>
              <div className="px-5 py-3 flex justify-between border-b border-gray-200">
                <span className="text-sm font-semibold text-gray-800">Total</span>
                <span className="text-sm font-semibold text-gray-900">${regularPaymentTotal.toLocaleString()}</span>
              </div>

              {/* One-off section */}
              <div className="bg-gray-50 border-b border-gray-100 px-5 py-3">
                <h3 className="text-sm font-semibold text-gray-800">Subscription update one-off payment</h3>
              </div>
              <div className="px-5 py-4 space-y-2.5 border-b border-gray-100">

                {isDowngrade ? (
                  /* ── Downgrade case ── */
                  <>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Current regular payment</span>
                      <span className="text-gray-800">${currentAnnualPrice.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">New regular payment</span>
                      <span className="text-gray-800">${newAnnualPrice.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Difference</span>
                      <span className="text-red-500">−${Math.abs(difference).toLocaleString()}</span>
                    </div>
                    <div className="mt-2 rounded bg-amber-50 border border-amber-200 px-3 py-2.5 text-xs text-amber-700">
                      Downgrade will take effect at the next billing period. No immediate charge.
                    </div>
                  </>
                ) : (
                  /* ── Upgrade case ── */
                  <>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Current regular payment</span>
                      <span className="text-gray-800">${currentAnnualPrice.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">New regular payment</span>
                      <span className="text-gray-800">${newAnnualPrice.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Difference</span>
                      <span className="text-gray-800">+${difference.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Remaining days</span>
                      <span className="text-gray-800">
                        {(remainingRatio * 100).toFixed(2)}% ({DAYS_REMAINING}/{DAYS_TOTAL})
                      </span>
                    </div>
                    {promoApplied && (
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Promo code discount</span>
                        <span className="text-green-500">−${promoDiscountOneOff.toLocaleString()}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500 text-xs leading-relaxed">
                        Required payment ${difference.toLocaleString()}×{(remainingRatio * 100).toFixed(2)}%
                      </span>
                      <span className="text-gray-800">${oneOffTotal.toLocaleString()}</span>
                    </div>
                  </>
                )}
              </div>

              <div className="px-5 py-3 flex justify-between border-b border-gray-200">
                <span className="text-sm font-semibold text-gray-800">Total</span>
                <span className="text-sm font-semibold text-gray-900">
                  {isDowngrade ? '$0' : `$${oneOffTotal.toLocaleString()}`}
                </span>
              </div>

              {/* Buttons */}
              <div className="px-5 py-4 flex flex-col gap-2">
                <button
                  onClick={handlePurchase}
                  disabled={isUnchanged}
                  className="w-full bg-indigo-700 hover:bg-indigo-800 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-medium py-3 rounded transition-colors"
                >
                  {isDowngrade ? 'Save changes' : 'Purchase'}
                </button>
                <button
                  onClick={() => navigate(`/subscription/${id}`)}
                  className="w-full border border-gray-300 text-gray-700 text-sm py-2.5 rounded hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
