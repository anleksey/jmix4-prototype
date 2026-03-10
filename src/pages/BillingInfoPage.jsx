import { useState } from 'react'
import Footer from '../components/Footer'

const COUNTRIES = ['United States', 'United Kingdom', 'Germany', 'France', 'Canada', 'Australia', 'Russia', 'Other']

function FormField({ label, required, children, error }) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-sm text-gray-700">
        {required && <span className="text-red-500 mr-1">*</span>}
        {label}
      </label>
      {children}
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  )
}

export default function BillingInfoPage() {
  const [tab, setTab] = useState('company')
  const [saved, setSaved] = useState(false)
  const [errors, setErrors] = useState({})
  const [form, setForm] = useState({
    company: 'Haulmont',
    addressLine1: '',
    addressLine2: '',
    city: '',
    state: '',
    zip: '',
    country: '',
    vatId: '',
    firstName: '',
    lastName: '',
    email: '',
  })

  function update(key, val) {
    setForm(f => ({ ...f, [key]: val }))
    setErrors(e => ({ ...e, [key]: undefined }))
    setSaved(false)
  }

  function validate() {
    const e = {}
    if (tab === 'company' && !form.company.trim()) e.company = 'Required field'
    if (!form.addressLine1.trim()) e.addressLine1 = 'Required field'
    if (!form.city.trim()) e.city = 'Required field'
    if (!form.country) e.country = 'Required field'
    return e
  }

  function handleSave(ev) {
    ev.preventDefault()
    const e = validate()
    if (Object.keys(e).length) { setErrors(e); return }
    setSaved(true)
  }

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800 flex flex-col">
      <main className="max-w-5xl mx-auto px-6 py-8 flex-1 w-full">
        <h1 className="text-xl font-semibold text-gray-900 mb-6">Billing Info</h1>

        <div className="bg-white border border-gray-200 rounded-sm">
          {/* Payment card */}
          <div className="px-6 py-5 border-b border-gray-100">
            <h2 className="text-base font-semibold text-gray-800 mb-3">Payment card <span className="text-gray-400 font-normal text-sm">(optional)</span></h2>
            <div className="border border-gray-200 rounded divide-y divide-gray-100">
              <div className="flex items-center justify-between px-4 py-3">
                <div className="flex items-center gap-2 text-sm text-gray-700">
                  <svg className="w-5 h-5 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <rect x="2" y="5" width="20" height="14" rx="2" />
                    <path d="M2 10h20" />
                  </svg>
                  MasterCard *1357
                </div>
                <button className="text-sm text-indigo-600 hover:text-indigo-800 flex items-center gap-1">
                  <svg className="w-3.5 h-3.5" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M11.5 2.5l2 2L5 13H3v-2L11.5 2.5z" strokeLinejoin="round" />
                  </svg>
                  Edit
                </button>
              </div>
            </div>
          </div>

          {/* Billing Information */}
          <div className="px-6 py-5">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-base font-semibold text-gray-800">Billing Information</h2>
              {/* License to: toggle */}
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-500">License to:</span>
                <div className="flex border border-gray-300 rounded overflow-hidden text-sm">
                  {['company', 'individual'].map(t => (
                    <button
                      key={t}
                      onClick={() => { setTab(t); setSaved(false) }}
                      className={`px-4 py-1.5 transition-colors ${tab === t ? 'bg-indigo-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-50'}`}
                    >
                      {t === 'company' ? 'Company' : 'Individual'}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <form onSubmit={handleSave} noValidate>
              <div className="space-y-5">
                {tab === 'company' ? (
                  <FormField label="Company name" required error={errors.company}>
                    <input
                      className={`border rounded px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400 transition ${errors.company ? 'border-red-400' : 'border-gray-300'}`}
                      value={form.company}
                      onChange={e => update('company', e.target.value)}
                      placeholder="Haulmont"
                    />
                  </FormField>
                ) : (
                  <div className="grid grid-cols-2 gap-4">
                    <FormField label="First name" required error={errors.firstName}>
                      <input
                        className="border border-gray-300 rounded px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400 transition"
                        value={form.firstName}
                        onChange={e => update('firstName', e.target.value)}
                        placeholder="Mary"
                      />
                    </FormField>
                    <FormField label="Last name" required error={errors.lastName}>
                      <input
                        className="border border-gray-300 rounded px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400 transition"
                        value={form.lastName}
                        onChange={e => update('lastName', e.target.value)}
                        placeholder="Ash"
                      />
                    </FormField>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-4">
                  <FormField label="Address line 1" required error={errors.addressLine1}>
                    <input
                      className={`border rounded px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400 transition ${errors.addressLine1 ? 'border-red-400' : 'border-gray-300'}`}
                      value={form.addressLine1}
                      onChange={e => update('addressLine1', e.target.value)}
                      placeholder="123 Main St"
                    />
                  </FormField>
                  <FormField label="Address line 2">
                    <input
                      className="border border-gray-300 rounded px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400 transition"
                      value={form.addressLine2}
                      onChange={e => update('addressLine2', e.target.value)}
                      placeholder="Apt 4B"
                    />
                  </FormField>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <FormField label="City" required error={errors.city}>
                    <input
                      className={`border rounded px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400 transition ${errors.city ? 'border-red-400' : 'border-gray-300'}`}
                      value={form.city}
                      onChange={e => update('city', e.target.value)}
                      placeholder="New York"
                    />
                  </FormField>
                  <FormField label="State / Province">
                    <input
                      className="border border-gray-300 rounded px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400 transition"
                      value={form.state}
                      onChange={e => update('state', e.target.value)}
                      placeholder="NY"
                    />
                  </FormField>
                  <FormField label="ZIP / Postal code">
                    <input
                      className="border border-gray-300 rounded px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400 transition"
                      value={form.zip}
                      onChange={e => update('zip', e.target.value)}
                      placeholder="10001"
                    />
                  </FormField>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <FormField label="Country" required error={errors.country}>
                    <select
                      className={`border rounded px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400 transition bg-white ${errors.country ? 'border-red-400' : 'border-gray-300'}`}
                      value={form.country}
                      onChange={e => update('country', e.target.value)}
                    >
                      <option value="">Select country</option>
                      {COUNTRIES.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </FormField>
                  <FormField label="VAT ID">
                    <input
                      className="border border-gray-300 rounded px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400 transition"
                      value={form.vatId}
                      onChange={e => update('vatId', e.target.value)}
                      placeholder="EU123456789"
                    />
                  </FormField>
                </div>
              </div>

              <div className="flex items-center gap-3 mt-6 pt-5 border-t border-gray-100">
                {saved && (
                  <span className="text-sm text-green-600 flex items-center gap-1 mr-2">
                    <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M3 8l3 3 7-7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    Saved
                  </span>
                )}
                <button
                  type="submit"
                  className="bg-indigo-700 hover:bg-indigo-800 text-white text-sm font-medium px-6 py-2 rounded transition-colors"
                >
                  Save changes
                </button>
                <button
                  type="button"
                  onClick={() => { setSaved(false); setErrors({}) }}
                  className="border border-gray-300 text-gray-600 hover:bg-gray-50 text-sm font-medium px-6 py-2 rounded transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
