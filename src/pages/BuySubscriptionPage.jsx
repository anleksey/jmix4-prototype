import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import Footer from '../components/Footer'

// ─── Pricing: RAD, Business, Enterprise (annual saves 25% vs monthly) ─────────
const PRICING = {
  rad:        { label: 'RAD',        year: { price: 1080, perMonth: 120 }, month: { price: 120, perMonth: 120 } },
  business:   { label: 'Business',   year: { price: 810,  perMonth: 90  }, month: { price: 90,  perMonth: 90  } },
  enterprise: { label: 'Enterprise', year: { price: 1800, perMonth: 200 }, month: { price: 1800, perMonth: 200 } },
}
const PLAN_ORDER = ['rad', 'business', 'enterprise']
const INDIVIDUAL_DISCOUNT = 0.5
const PROMO_CODE = 'JMIX20'
const PROMO_DISCOUNT = 0.2

const EXISTING_KEYS = [
  { id: '181227002282-XXXXXXXX', plan: 'RAD', assigned: 'c.peterson@ge.com' },
  { id: '210429022432-XXXXXXXX', plan: 'RAD', assigned: 'p.jackson@ge.com' },
  { id: '181227002283-XXXXXXXX', plan: 'RAD', assigned: null },
]

// ─── Helpers ───────────────────────────────────────────────────────────────────
function annualSavings(planKey) {
  const p = PRICING[planKey]
  if (!p) return null
  const vsMonthly = p.month.price * 12 - p.year.price
  if (vsMonthly <= 0) return null
  const pct = Math.round(vsMonthly / (p.month.price * 12) * 100)
  return { amount: vsMonthly, pct }
}

// ─── Step indicator ────────────────────────────────────────────────────────────
function StepIndicator({ current }) {
  const steps = ['License Settings', 'Billing Info']
  return (
    <div className="flex items-center mb-8">
      {steps.map((label, i) => {
        const done = i < current
        const active = i === current
        return (
          <div key={i} className="flex items-center">
            <div className="flex items-center gap-2">
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-sm font-medium shrink-0
                ${active || done ? 'bg-indigo-700 text-white' : 'border-2 border-gray-300 text-gray-400'}`}>
                {done
                  ? <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M3 8l3.5 3.5L13 5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  : i + 1}
              </div>
              <span className={`text-sm ${active ? 'text-gray-900 font-medium' : done ? 'text-gray-600' : 'text-gray-400'}`}>
                {label}
              </span>
            </div>
            {i < steps.length - 1 && <div className={`mx-4 h-px w-20 ${done ? 'bg-indigo-700' : 'bg-gray-200'}`} />}
          </div>
        )
      })}
    </div>
  )
}

// ─── Radio group ───────────────────────────────────────────────────────────────
function RadioGroup({ options, value, onChange }) {
  return (
    <div className="flex rounded overflow-hidden border border-indigo-600 w-fit">
      {options.map((opt, i) => (
        <button type="button" key={opt.value} onClick={() => onChange(opt.value)}
          className={`px-4 py-1.5 text-sm font-medium transition-colors
            ${value === opt.value ? 'bg-indigo-50 text-indigo-700' : 'bg-white text-gray-600 hover:bg-gray-50'}
            ${i > 0 ? 'border-l border-indigo-600' : ''}`}>
          {opt.label}
        </button>
      ))}
    </div>
  )
}

// ─── Tooltip ───────────────────────────────────────────────────────────────────
function Tooltip({ children, content }) {
  const [show, setShow] = useState(false)
  return (
    <span className="relative inline-flex" onMouseEnter={() => setShow(true)} onMouseLeave={() => setShow(false)}>
      {children}
      {show && (
        <div className="absolute left-0 top-6 z-50 w-72 bg-gray-900 text-white text-xs rounded shadow-xl p-3 leading-relaxed pointer-events-none">
          {content}
        </div>
      )}
    </span>
  )
}

// ─── Plan tooltip content ──────────────────────────────────────────────────────
const PLAN_TOOLTIP = (
  <div>
    <p className="mb-1.5"><strong>RAD</strong> — Core tools for rapid enterprise app development.</p>
    <p className="mb-1.5"><strong>Business</strong> — Team features and additional integrations.</p>
    <p className="mb-2"><strong>Enterprise</strong> — Advanced features, premium support &amp; SLA.</p>
    <a href="https://www.jmix.io/subscription-plans/" target="_blank" rel="noreferrer"
      className="text-indigo-300 hover:text-indigo-200 pointer-events-auto">
      See Jmix plans →
    </a>
  </div>
)

// ─── Payment method tooltip content ───────────────────────────────────────────
const PAYMENT_TOOLTIP = (
  <div>
    <p className="mb-1.5"><strong>Online</strong> – credit card. License keys are sent immediately after payment.</p>
    <p><strong>Offline</strong> – wire transfer. Usually takes 1–3 business days to process the payment.</p>
  </div>
)

// ─── Text input ────────────────────────────────────────────────────────────────
function Field({ label, required, placeholder, value, onChange, error, hint, type = 'text' }) {
  return (
    <div>
      <label className="block text-sm text-gray-700 mb-1">
        {required && <span className="text-red-500 mr-0.5">*</span>}
        {label}
      </label>
      <input type={type} placeholder={placeholder} value={value}
        onChange={e => onChange(e.target.value)}
        className={`w-full border rounded px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-300 transition-colors
          ${error ? 'border-red-400 bg-red-50' : 'border-gray-300'}`} />
      {hint && !error && <p className="text-xs text-gray-400 mt-1">{hint}</p>}
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  )
}

// ─── Existing keys table ───────────────────────────────────────────────────────
function ExistingKeysTable({ selectedKeys, onToggle }) {
  return (
    <div className="mt-3 border border-gray-200 rounded overflow-hidden">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-gray-50 border-b border-gray-200">
            <th className="w-10 px-3 py-2" />
            <th className="text-left font-medium text-gray-600 px-3 py-2">Key ID</th>
            <th className="text-left font-medium text-gray-600 px-3 py-2">Plan</th>
            <th className="text-left font-medium text-gray-600 px-3 py-2">Assigned to</th>
          </tr>
        </thead>
        <tbody>
          {EXISTING_KEYS.map(key => (
            <tr key={key.id} className="border-b border-gray-100 last:border-b-0 hover:bg-gray-50">
              <td className="px-3 py-2.5">
                <input type="checkbox" checked={selectedKeys.includes(key.id)} onChange={() => onToggle(key.id)}
                  className="accent-indigo-600 w-4 h-4 cursor-pointer" />
              </td>
              <td className="px-3 py-2.5 font-mono text-xs text-gray-700">{key.id}</td>
              <td className="px-3 py-2.5 text-gray-600">{key.plan}</td>
              <td className="px-3 py-2.5 text-gray-600">{key.assigned ?? <span className="text-gray-400 italic">Not assigned</span>}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

// ─── Order summary (right panel, both steps) ──────────────────────────────────
function OrderSummary({ licenseTo, plan, users, period, onCta, ctaLabel, promoState, setPromoState, showPromo = true }) {
  const p = PRICING[plan] ?? PRICING.rad
  const base = period === 'year' ? p.year.price : p.month.price
  const price = licenseTo === 'individual' ? Math.round(base * (1 - INDIVIDUAL_DISCOUNT)) : base
  const effectiveUsers = licenseTo === 'individual' ? 1 : users
  const subtotal = price * effectiveUsers
  const savings = period === 'year' ? annualSavings(plan) : null
  const promoDiscount = promoState.applied ? Math.round(subtotal * PROMO_DISCOUNT) : 0
  const total = subtotal - promoDiscount
  const planLabel = p.label

  function applyPromo() {
    if (promoState.input.trim().toUpperCase() === PROMO_CODE) {
      setPromoState(s => ({ ...s, applied: true, error: '' }))
    } else {
      setPromoState(s => ({ ...s, applied: false, error: 'Invalid promo code' }))
    }
  }

  return (
    <div className="lg:w-80 shrink-0 px-6 py-7 flex flex-col gap-4 bg-gray-50 border-l border-gray-200">
      <h3 className="font-semibold text-gray-800 text-sm">Order Summary</h3>

      {/* Product line */}
      <div>
        <div className="flex justify-between items-start text-sm mb-1">
          <span className="text-gray-700">
            Jmix {planLabel} {period === 'year' ? 'annual' : 'monthly'}
            {effectiveUsers > 1 && ` × ${effectiveUsers}`}
          </span>
          <span className="text-gray-900 font-medium ml-3 whitespace-nowrap">${subtotal.toLocaleString()}</span>
        </div>
        {/* Annual savings badge */}
        {savings && (
          <p className="text-xs text-green-600">
            Save ${(savings.amount * effectiveUsers).toLocaleString()} ({savings.pct}%) vs monthly
          </p>
        )}
      </div>

      {/* Auto-renewal note */}
      {period === 'year' && (
        <p className="text-xs text-gray-400 leading-relaxed border-t border-gray-200 pt-3">
          Auto-renewed every 1 year at ${subtotal.toLocaleString()}. Cancel anytime in account settings.
        </p>
      )}

      {/* Promo code */}
      {showPromo && (
        <>
          {!promoState.applied ? (
            promoState.open ? (
              <div>
                <div className="flex gap-2">
                  <input type="text" placeholder="Promo code" value={promoState.input}
                    onChange={e => setPromoState(s => ({ ...s, input: e.target.value, error: '' }))}
                    className={`flex-1 border rounded px-3 py-1.5 text-sm outline-none focus:ring-2 focus:ring-indigo-300 ${promoState.error ? 'border-red-400' : 'border-gray-300'}`}
                    autoFocus />
                  <button type="button" onClick={applyPromo}
                    className="border border-gray-300 text-gray-700 text-xs px-3 py-1.5 rounded hover:bg-gray-50 whitespace-nowrap">Apply</button>
                </div>
                {promoState.error && <p className="text-red-500 text-xs mt-1">{promoState.error}</p>}
              </div>
            ) : (
              <button type="button" onClick={() => setPromoState(s => ({ ...s, open: true }))}
                className="text-indigo-600 hover:underline text-sm text-left">Apply promo code</button>
            )
          ) : (
            <div className="flex justify-between items-center text-sm">
              <div>
                <p className="text-green-600">Promo code applied (20% off)</p>
                <p className="text-green-500 text-xs">−${promoDiscount.toLocaleString()}</p>
              </div>
              <button type="button" onClick={() => setPromoState(s => ({ ...s, applied: false, input: '', open: false }))}
                className="text-gray-400 hover:text-gray-600 ml-2 text-xs">✕</button>
            </div>
          )}
        </>
      )}

      {/* Total */}
      <div className="border-t border-gray-200 pt-3 flex justify-between items-center">
        <span className="font-semibold text-gray-800">Total</span>
        <span className="font-bold text-gray-900 text-lg">${total.toLocaleString()}</span>
      </div>

      {/* CTA */}
      {onCta && (
        <button type="button" onClick={onCta}
          className="w-full bg-indigo-700 hover:bg-indigo-800 text-white text-sm font-medium py-3 rounded transition-colors">
          {ctaLabel}
        </button>
      )}
    </div>
  )
}

// ─── Academic right panel ──────────────────────────────────────────────────────
function AcademicPanel({ onSubmit }) {
  return (
    <div className="lg:w-80 shrink-0 px-6 py-7 flex flex-col gap-5 bg-gray-50 border-l border-gray-200">
      <p className="text-sm font-semibold text-gray-800">Academic licenses are free for educational purposes</p>
      <p className="text-xs text-gray-500 leading-relaxed">
        To apply for an academic license click Continue and submit the form to confirm your status.
        Please use the email at your university domain if possible.
        <br /><br />
        If you want to extend an existing academic license, let us know at{' '}
        <a href="mailto:info@jmix.io" className="text-indigo-600 hover:underline">info@jmix.io</a>.
      </p>
      <button type="button" onClick={onSubmit}
        className="w-full bg-indigo-700 hover:bg-indigo-800 text-white text-sm font-medium py-3 rounded transition-colors mt-auto">
        Get academic license
      </button>
    </div>
  )
}

// ─── Success screen ────────────────────────────────────────────────────────────
function SuccessScreen({ email, onGoToAccount }) {
  return (
    <div className="bg-white border border-gray-200 rounded-sm flex items-center justify-center py-20 px-8">
      <div className="flex flex-col items-center gap-6 max-w-lg text-center">
        <div className="w-16 h-16 rounded-full bg-indigo-50 flex items-center justify-center">
          <svg className="w-9 h-9 text-indigo-700" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <div className="space-y-3">
          <h2 className="text-2xl font-semibold text-gray-900">Thank you for purchasing Jmix Subscription!</h2>
          <p className="text-sm text-gray-600 leading-relaxed">
            The license keys and instructions on how to use them will be sent to <strong>{email || 'your email'}</strong>.
          </p>
          <p className="text-sm text-gray-600 leading-relaxed">
            You can also access the license keys and manage the subscription from your account page.
            The subscription will be automatically renewed in 1 year. You will get a notification 3 days prior to renewal.
          </p>
          <p className="text-sm text-gray-600">We hope you will enjoy developing your applications with the full power of Jmix.</p>
        </div>
        <button type="button" onClick={onGoToAccount}
          className="bg-indigo-700 hover:bg-indigo-800 text-white text-sm font-medium px-6 py-2.5 rounded transition-colors">
          Go to Account
        </button>
      </div>
    </div>
  )
}

function AcademicSuccessScreen({ onGoToAccount }) {
  return (
    <div className="bg-white border border-gray-200 rounded-sm flex items-center justify-center py-20 px-8">
      <div className="flex flex-col items-center gap-6 max-w-lg text-center">
        <div className="w-16 h-16 rounded-full bg-indigo-50 flex items-center justify-center">
          <svg className="w-9 h-9 text-indigo-700" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-semibold text-gray-900">Thank you for reaching out!</h2>
          <p className="text-sm text-gray-600">We will review your application and contact you shortly by email.</p>
        </div>
        <button type="button" onClick={onGoToAccount}
          className="border border-gray-300 text-gray-700 text-sm px-5 py-2 rounded hover:bg-gray-50 transition-colors">
          Back to Account
        </button>
      </div>
    </div>
  )
}

// ─── Step 1: License Settings ──────────────────────────────────────────────────
function Step1({ form, setForm, onSubmit, agreementError, setAgreementError }) {
  const { licenseTo, plan, users, period, useCurrentKeys, selectedKeys, agreed } = form

  function toggleKey(id) {
    setForm(f => ({
      ...f, selectedKeys: f.selectedKeys.includes(id)
        ? f.selectedKeys.filter(k => k !== id)
        : [...f.selectedKeys, id],
    }))
  }

  return (
    <div className="flex-1 px-8 py-7 border-b lg:border-b-0 lg:border-r border-gray-200 min-w-0">
      <StepIndicator current={0} />
      <div className="space-y-7">

        {/* License to */}
        <div>
          <div className="flex items-center gap-1.5 mb-2">
            <label className="text-sm font-medium text-gray-800">License to</label>
            <Tooltip content={<span>Determines the type of license and applicable discounts.</span>}>
              <svg className="w-3.5 h-3.5 text-gray-400 cursor-help" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="8" cy="8" r="6" /><path d="M8 7v5M8 5h.01" strokeLinecap="round" />
              </svg>
            </Tooltip>
          </div>
          <RadioGroup
            value={licenseTo}
            onChange={v => setForm(f => ({ ...f, licenseTo: v, agreed: false }))}
            options={[
              { value: 'company', label: 'Company' },
              { value: 'individual', label: 'Individual' },
              { value: 'academic', label: 'Academic' },
            ]}
          />
          {licenseTo === 'individual' && (
            <p className="mt-2 text-xs text-gray-500 max-w-md leading-relaxed">
              Individual pricing is for developers working on their own (e.g. as a freelancer) paying with personal funds.
              Individuals can acquire only one license key per account.
            </p>
          )}
          {licenseTo === 'academic' && (
            <p className="mt-2 text-xs text-indigo-600">Academic licenses are free. We will review your application and contact you by email.</p>
          )}
        </div>

        {/* Plan (not for academic) */}
        {licenseTo !== 'academic' && (
          <div>
            <div className="flex items-center gap-1.5 mb-2">
              <label className="text-sm font-medium text-gray-800">Plan</label>
              <Tooltip content={PLAN_TOOLTIP}>
                <svg className="w-3.5 h-3.5 text-gray-400 cursor-help" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="8" cy="8" r="6" /><path d="M8 7v5M8 5h.01" strokeLinecap="round" />
                </svg>
              </Tooltip>
            </div>
            <RadioGroup
              value={plan}
              onChange={v => setForm(f => ({ ...f, plan: v }))}
              options={PLAN_ORDER.map(k => ({ value: k, label: PRICING[k].label }))}
            />
          </div>
        )}

        {/* Users + Period (not for academic) */}
        {licenseTo !== 'academic' && (
          <div className="flex flex-wrap gap-8">
            {licenseTo === 'company' && (
              <div>
                <label className="block text-sm font-medium text-gray-800 mb-2">Users</label>
                <div className="inline-flex items-stretch border border-gray-300 rounded">
                  <button type="button" onClick={() => setForm(f => ({ ...f, users: Math.max(1, f.users - 1) }))}
                    className="px-4 py-2 text-gray-500 hover:bg-gray-100 border-r border-gray-300 text-lg leading-none select-none">−</button>
                  <input type="text" inputMode="numeric" value={users}
                    onChange={e => {
                      const v = parseInt(e.target.value)
                      setForm(f => ({ ...f, users: !isNaN(v) && v >= 1 ? v : 1 }))
                    }}
                    className="w-14 text-center text-sm py-2 outline-none" />
                  <button type="button" onClick={() => setForm(f => ({ ...f, users: f.users + 1 }))}
                    className="px-4 py-2 text-gray-500 hover:bg-gray-100 border-l border-gray-300 text-lg leading-none select-none">+</button>
                </div>
              </div>
            )}
            <div>
              <label className="block text-sm font-medium text-gray-800 mb-2">Period</label>
              <RadioGroup
                value={period}
                onChange={v => setForm(f => ({ ...f, period: v }))}
                options={[{ value: 'year', label: '1 year' }, { value: 'month', label: '1 month' }]}
              />
            </div>
          </div>
        )}

        {/* Use current keys (company only) */}
        {licenseTo === 'company' && (
          <div>
            <label className="flex items-start gap-2.5 cursor-pointer">
              <input type="checkbox" checked={useCurrentKeys}
                onChange={e => setForm(f => ({ ...f, useCurrentKeys: e.target.checked }))}
                className="mt-0.5 accent-indigo-600 w-4 h-4 shrink-0" />
              <span className="text-sm text-gray-700">Use my current license keys</span>
            </label>
            {useCurrentKeys && <ExistingKeysTable selectedKeys={selectedKeys} onToggle={toggleKey} />}
          </div>
        )}

        {/* Agreement */}
        <div>
          <label className="flex items-start gap-2.5 cursor-pointer">
            <input type="checkbox" checked={agreed}
              onChange={e => { setForm(f => ({ ...f, agreed: e.target.checked })); if (e.target.checked) setAgreementError(false) }}
              className="mt-0.5 w-4 h-4 shrink-0 accent-indigo-600" />
            <span className={`text-sm ${agreementError ? 'text-red-600' : 'text-gray-600'}`}>
              I have read and accepted the{' '}
              <a href="#" className="text-indigo-600 hover:underline">Jmix Studio and Add-ons License Agreement</a>
            </span>
          </label>
          {agreementError && <p className="mt-1.5 ml-6 text-xs text-red-500">Please accept the License Agreement to continue</p>}
        </div>
      </div>
    </div>
  )
}

// ─── Academic form step (after clicking "Get academic license") ────────────────
function AcademicFormStep({ form, setForm, errors, onBack, onSubmit }) {
  return (
    <div className="flex-1 px-8 py-7 border-b lg:border-b-0 lg:border-r border-gray-200 min-w-0">
      <button type="button" onClick={onBack}
        className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-800 mb-6 transition-colors">
        <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M10 12L6 8l4-4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        Back
      </button>
      <h2 className="text-base font-semibold text-gray-800 mb-6">Academic License Application</h2>
      <div className="space-y-5 max-w-md">
        <div className="grid grid-cols-2 gap-4">
          <Field label="First name" required placeholder="First name"
            value={form.firstName} onChange={v => setForm(f => ({ ...f, firstName: v }))} error={errors.firstName} />
          <Field label="Last name" required placeholder="Last name"
            value={form.lastName} onChange={v => setForm(f => ({ ...f, lastName: v }))} error={errors.lastName} />
        </div>
        <Field label="University email" required placeholder="you@university.edu"
          hint="Please use your university domain email if possible"
          value={form.email} onChange={v => setForm(f => ({ ...f, email: v }))} error={errors.email} />
        <Field label="University / Institution" placeholder="e.g. MIT"
          value={form.university} onChange={v => setForm(f => ({ ...f, university: v }))} />
        <button type="button" onClick={onSubmit}
          className="bg-indigo-700 hover:bg-indigo-800 text-white text-sm font-medium px-6 py-2.5 rounded transition-colors">
          Submit application
        </button>
      </div>
    </div>
  )
}

// ─── Billing form (Company + Individual) ──────────────────────────────────────
function BillingForm({ licenseTo, billing, setBilling, errors, onBack, stepLabel }) {
  const isCompany = licenseTo === 'company'

  return (
    <div className="flex-1 px-8 py-7 border-b lg:border-b-0 lg:border-r border-gray-200 min-w-0">
      <StepIndicator current={1} />

      {/* Back */}
      <button type="button" onClick={onBack}
        className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-800 mb-6 transition-colors">
        <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M10 12L6 8l4-4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        Back to License Settings
      </button>

      <div className="space-y-8">

        {/* Licensee section */}
        <div>
          <h3 className="text-base font-semibold text-gray-800 mb-4">License to {isCompany ? 'Company' : 'Individual'}</h3>
          {isCompany ? (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <Field label="Company name" required placeholder="Company name"
                  value={billing.companyName} onChange={v => setBilling(b => ({ ...b, companyName: v }))} error={errors.companyName} />
                <Field label="Tax number" placeholder="If provided, will be present on your invoice"
                  value={billing.taxNumber} onChange={v => setBilling(b => ({ ...b, taxNumber: v }))} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <Field label="Contact name" required placeholder="Contact name"
                  value={billing.contactName} onChange={v => setBilling(b => ({ ...b, contactName: v }))} error={errors.contactName} />
                <Field label="E-mail" required placeholder="We will send your invoice to this address"
                  value={billing.email} onChange={v => setBilling(b => ({ ...b, email: v }))} error={errors.email} />
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <Field label="First name" required placeholder="First name"
                  value={billing.firstName} onChange={v => setBilling(b => ({ ...b, firstName: v }))} error={errors.firstName} />
                <Field label="Last name" required placeholder="Last name"
                  value={billing.lastName} onChange={v => setBilling(b => ({ ...b, lastName: v }))} error={errors.lastName} />
              </div>
              <Field label="E-mail" required placeholder="We will send your license keys to this address"
                value={billing.email} onChange={v => setBilling(b => ({ ...b, email: v }))} error={errors.email} />
            </div>
          )}
        </div>

        {/* Address section */}
        <div>
          <h3 className="text-base font-semibold text-gray-800 mb-4">Address</h3>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <Field label="Country" required placeholder="Select country"
                value={billing.country} onChange={v => setBilling(b => ({ ...b, country: v }))} error={errors.country} />
              <Field label="State / Region" required placeholder="State or region"
                value={billing.state} onChange={v => setBilling(b => ({ ...b, state: v }))} error={errors.state} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Field label="City" required placeholder="City"
                value={billing.city} onChange={v => setBilling(b => ({ ...b, city: v }))} error={errors.city} />
              <Field label="Postal code" placeholder="ZIP / Postal code"
                value={billing.zip} onChange={v => setBilling(b => ({ ...b, zip: v }))} />
            </div>
            <Field label="Address" required placeholder="Street address"
              value={billing.address} onChange={v => setBilling(b => ({ ...b, address: v }))} error={errors.address} />
          </div>
        </div>

        {/* Payment method */}
        <div>
          <div className="flex items-center gap-1.5 mb-4">
            <h3 className="text-base font-semibold text-gray-800">Payment Method</h3>
            <Tooltip content={PAYMENT_TOOLTIP}>
              <svg className="w-3.5 h-3.5 text-gray-400 cursor-help" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="8" cy="8" r="6" /><path d="M8 7v5M8 5h.01" strokeLinecap="round" />
              </svg>
            </Tooltip>
          </div>
          <RadioGroup
            value={billing.paymentMethod}
            onChange={v => setBilling(b => ({ ...b, paymentMethod: v }))}
            options={[{ value: 'online', label: 'Online' }, { value: 'offline', label: 'Offline' }]}
          />

          {billing.paymentMethod === 'online' && (
            <div className="mt-4 space-y-3">
              <Field label="Card number" required placeholder="1234 5678 9012 3456"
                value={billing.cardNumber} onChange={v => setBilling(b => ({ ...b, cardNumber: v }))} error={errors.cardNumber} />
              <div className="grid grid-cols-2 gap-4">
                <Field label="Expiry date" required placeholder="MM/YY"
                  value={billing.cardExpiry} onChange={v => setBilling(b => ({ ...b, cardExpiry: v }))} error={errors.cardExpiry} />
                <Field label="CVV" required placeholder="123"
                  value={billing.cardCvv} onChange={v => setBilling(b => ({ ...b, cardCvv: v }))} error={errors.cardCvv} />
              </div>
            </div>
          )}

          {billing.paymentMethod === 'offline' && (
            <div className="mt-4 space-y-3">
              <div>
                <label className="block text-sm text-gray-700 mb-1">Currency</label>
                <select
                  value={billing.currency}
                  onChange={e => setBilling(b => ({ ...b, currency: e.target.value }))}
                  className="border border-gray-300 rounded px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-300 bg-white"
                >
                  <option value="USD">USD – US Dollar</option>
                  <option value="EUR">EUR – Euro</option>
                  <option value="GBP">GBP – British Pound</option>
                </select>
              </div>
              <div className="p-4 bg-blue-50 border border-blue-200 rounded text-sm text-blue-800 leading-relaxed">
                After placing the order you will receive an invoice in <strong>{billing.currency}</strong> by email.
                Please transfer the payment within 14 days. License keys will be sent after payment confirmation.
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

// ─── Main component ────────────────────────────────────────────────────────────
export default function BuySubscriptionPage() {
  const navigate = useNavigate()

  // 'step1' | 'billing' | 'academic-form' | 'success' | 'academic-success'
  const [step, setStep] = useState('step1')
  const [agreementError, setAgreementError] = useState(false)

  const [form, setForm] = useState({
    licenseTo: 'company', plan: 'rad', users: 1, period: 'year',
    useCurrentKeys: false, selectedKeys: [], agreed: false,
  })

  const [promoState, setPromoState] = useState({ open: false, input: '', applied: false, error: '' })

  const [billing, setBilling] = useState({
    companyName: '', taxNumber: '', contactName: '', email: '',
    firstName: '', lastName: '',
    country: '', state: '', city: '', zip: '', address: '',
    paymentMethod: 'online', cardNumber: '', cardExpiry: '', cardCvv: '',
    currency: 'USD',
  })
  const [billingErrors, setBillingErrors] = useState({})

  const [academicForm, setAcademicForm] = useState({ firstName: '', lastName: '', email: '', university: '' })
  const [academicErrors, setAcademicErrors] = useState({})

  // ── Step 1 CTA ───────────────────────────────────────────────────────────────
  function handleProceed() {
    if (!form.agreed) { setAgreementError(true); return }
    setAgreementError(false)
    if (form.licenseTo === 'academic') setStep('academic-form')
    else setStep('billing')
  }

  // ── Academic form submit ─────────────────────────────────────────────────────
  function handleAcademicSubmit() {
    const errs = {}
    if (!academicForm.firstName.trim()) errs.firstName = 'Required'
    if (!academicForm.lastName.trim()) errs.lastName = 'Required'
    if (!academicForm.email.trim()) errs.email = 'Required'
    else if (!/\S+@\S+\.\S+/.test(academicForm.email)) errs.email = 'Invalid email'
    if (Object.keys(errs).length) { setAcademicErrors(errs); return }
    setAcademicErrors({})
    setStep('academic-success')
  }

  // ── Billing submit ───────────────────────────────────────────────────────────
  function handlePlaceOrder() {
    const errs = {}
    const isCompany = form.licenseTo === 'company'
    if (isCompany) {
      if (!billing.companyName.trim()) errs.companyName = 'Required'
      if (!billing.contactName.trim()) errs.contactName = 'Required'
    } else {
      if (!billing.firstName.trim()) errs.firstName = 'Required'
      if (!billing.lastName.trim()) errs.lastName = 'Required'
    }
    if (!billing.email.trim()) errs.email = 'Required'
    else if (!/\S+@\S+\.\S+/.test(billing.email)) errs.email = 'Invalid email'
    if (!billing.country.trim()) errs.country = 'Required'
    if (!billing.state.trim()) errs.state = 'Required'
    if (!billing.city.trim()) errs.city = 'Required'
    if (!billing.address.trim()) errs.address = 'Required'
    if (billing.paymentMethod === 'online') {
      if (!billing.cardNumber.trim()) errs.cardNumber = 'Required'
      if (!billing.cardExpiry.trim()) errs.cardExpiry = 'Required'
      if (!billing.cardCvv.trim()) errs.cardCvv = 'Required'
    }
    setBillingErrors(errs)
    if (Object.keys(errs).length) return
    setStep('success')
  }

  // ── CTA labels ───────────────────────────────────────────────────────────────
  const step1CtaLabel = form.licenseTo === 'individual' ? 'Get individual license' : 'Proceed to billing info'
  const step2CtaLabel = billing.paymentMethod === 'offline' ? 'Place order' : 'Pay now'

  // ── Render ───────────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800 flex flex-col">
      <main className="max-w-5xl mx-auto px-6 py-8 flex-1 w-full">
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
          <Link to="/store" className="text-indigo-600 hover:underline">Store</Link>
          <span className="text-gray-400">/</span>
        </div>
        <h1 className="text-xl font-semibold text-gray-900 mb-6">New Jmix Subscription</h1>

        {step === 'success' && <SuccessScreen email={billing.email} onGoToAccount={() => navigate('/account')} />}
        {step === 'academic-success' && <AcademicSuccessScreen onGoToAccount={() => navigate('/account')} />}

        {(step === 'step1' || step === 'billing' || step === 'academic-form') && (
          <div className="bg-white border border-gray-200 rounded-sm">
            <div className="flex flex-col lg:flex-row">

              {/* Left */}
              {step === 'step1' && (
                <Step1 form={form} setForm={setForm} onSubmit={handleProceed}
                  agreementError={agreementError} setAgreementError={setAgreementError} />
              )}
              {step === 'academic-form' && (
                <AcademicFormStep form={academicForm} setForm={setAcademicForm}
                  errors={academicErrors} onBack={() => setStep('step1')} onSubmit={handleAcademicSubmit} />
              )}
              {step === 'billing' && (
                <BillingForm licenseTo={form.licenseTo} billing={billing} setBilling={setBilling}
                  errors={billingErrors} onBack={() => setStep('step1')} stepLabel={step2CtaLabel} />
              )}

              {/* Right */}
              {step === 'step1' && form.licenseTo === 'academic' && (
                <AcademicPanel onSubmit={handleProceed} />
              )}
              {step === 'step1' && form.licenseTo !== 'academic' && (
                <OrderSummary
                  licenseTo={form.licenseTo} plan={form.plan} users={form.users} period={form.period}
                  promoState={promoState} setPromoState={setPromoState}
                  onCta={handleProceed} ctaLabel={step1CtaLabel}
                />
              )}
              {step === 'academic-form' && (
                <div className="lg:w-80 shrink-0 px-6 py-7 flex flex-col gap-4 bg-gray-50 border-l border-gray-200">
                  <p className="text-sm font-semibold text-gray-800">Academic licenses are free</p>
                  <p className="text-xs text-gray-500 leading-relaxed">
                    Fill in your details and we will review your application and contact you shortly by email.
                  </p>
                </div>
              )}
              {step === 'billing' && (
                <OrderSummary
                  licenseTo={form.licenseTo} plan={form.plan} users={form.users} period={form.period}
                  promoState={promoState} setPromoState={setPromoState}
                  onCta={handlePlaceOrder} ctaLabel={step2CtaLabel}
                  showPromo={false}
                />
              )}
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  )
}
