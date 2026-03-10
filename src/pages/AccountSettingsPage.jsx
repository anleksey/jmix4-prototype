import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Footer from '../components/Footer'
import Modal from '../components/Modal'

function FormField({ label, required, children, error, hint }) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-sm text-gray-700">
        {required && <span className="text-red-500 mr-1">*</span>}
        {label}
      </label>
      {children}
      {hint && !error && <p className="text-xs text-gray-400">{hint}</p>}
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  )
}

function inputCls(err) {
  return `border rounded px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-300 transition ${err ? 'border-red-400 bg-red-50' : 'border-gray-300'}`
}

function SaveRow({ saved, savedText = 'Saved', onCancel }) {
  return (
    <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
      {saved && (
        <span className="text-sm text-green-600 flex items-center gap-1 mr-2">
          <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 8l3 3 7-7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {savedText}
        </span>
      )}
      <button type="submit" className="bg-indigo-700 hover:bg-indigo-800 text-white text-sm font-medium px-6 py-2 rounded transition-colors">Save changes</button>
      <button type="button" onClick={onCancel} className="border border-gray-300 text-gray-600 text-sm font-medium px-6 py-2 rounded hover:bg-gray-50 transition-colors">Cancel</button>
    </div>
  )
}

// ─── Contact Info tab ──────────────────────────────────────────────────────────
function ContactInfoTab() {
  const [form, setForm] = useState({
    firstName: 'Mary', lastName: 'Ash', email: 'm.ash@ge.com', company: 'General Electric', newsletter: false,
  })
  const [errors, setErrors] = useState({})
  const [saved, setSaved] = useState(false)

  function update(k, v) { setForm(f => ({ ...f, [k]: v })); setErrors(e => ({ ...e, [k]: '' })); setSaved(false) }

  function handleSave(e) {
    e.preventDefault()
    const errs = {}
    if (!form.firstName.trim()) errs.firstName = 'Required'
    if (!form.lastName.trim()) errs.lastName = 'Required'
    if (!form.email.trim()) errs.email = 'Required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Invalid email'
    if (Object.keys(errs).length) { setErrors(errs); return }
    setSaved(true)
  }

  return (
    <form onSubmit={handleSave} noValidate className="p-6 space-y-5">
      <div className="grid grid-cols-2 gap-4">
        <FormField label="First name" required error={errors.firstName}>
          <input className={inputCls(errors.firstName)} value={form.firstName} onChange={e => update('firstName', e.target.value)} />
        </FormField>
        <FormField label="Last name" required error={errors.lastName}>
          <input className={inputCls(errors.lastName)} value={form.lastName} onChange={e => update('lastName', e.target.value)} />
        </FormField>
      </div>
      <FormField label="Email" required error={errors.email}>
        <input type="email" className={inputCls(errors.email)} value={form.email} onChange={e => update('email', e.target.value)} />
      </FormField>
      <FormField label="Company">
        <input className={inputCls(false)} value={form.company} onChange={e => update('company', e.target.value)} placeholder="Your company" />
      </FormField>

      {/* Newsletter */}
      <label className="flex items-start gap-3 cursor-pointer">
        <input type="checkbox" checked={form.newsletter}
          onChange={e => { setForm(f => ({ ...f, newsletter: e.target.checked })); setSaved(false) }}
          className="mt-0.5 accent-indigo-600 w-4 h-4 shrink-0" />
        <div>
          <p className="text-sm text-gray-700 font-medium">Subscribe to Jmix newsletter</p>
          <p className="text-xs text-gray-400 mt-0.5">Once a week we will send the most interesting news about the product</p>
        </div>
      </label>

      <SaveRow saved={saved} onCancel={() => setErrors({})} />
    </form>
  )
}

// ─── Connect Accounts tab ──────────────────────────────────────────────────────
function ConnectAccountsTab() {
  const [connections, setConnections] = useState({ facebook: false, github: true, google: false })
  const [saved, setSaved] = useState(false)

  function toggle(key) {
    setConnections(c => ({ ...c, [key]: !c[key] }))
    setSaved(false)
  }

  const services = [
    {
      id: 'facebook', label: 'Facebook',
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
          <path d="M24 12.073C24 5.40501 18.627 0 12 0 5.37302 0 0 5.40501 0 12.073c0 6.022 4.388 11.013 10.125 11.927v-8.434H7.078v-3.493h3.047V9.43c0-3.007 1.792-4.668 4.533-4.668 1.312 0 2.686.234 2.686.234v2.953h-1.514c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.493h-2.796v8.434C19.612 23.086 24 18.095 24 12.073z"/>
        </svg>
      ),
    },
    {
      id: 'github', label: 'GitHub',
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
        </svg>
      ),
    },
    {
      id: 'google', label: 'Google',
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
          <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
          <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
          <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
          <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
        </svg>
      ),
    },
  ]

  return (
    <div className="p-6 space-y-5">
      <p className="text-sm text-gray-500">Connect your accounts to sign in with a single click.</p>
      <div className="space-y-3">
        {services.map(svc => (
          <div key={svc.id} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-b-0">
            <div className="flex items-center gap-3">
              <span className="text-gray-600">{svc.icon}</span>
              <span className="text-sm font-medium text-gray-800">{svc.label}</span>
              {connections[svc.id] && <span className="text-xs text-green-600 bg-green-50 px-2 py-0.5 rounded-full">Connected</span>}
            </div>
            <button type="button" onClick={() => toggle(svc.id)}
              className={`text-sm font-medium px-4 py-1.5 rounded border transition-colors ${
                connections[svc.id]
                  ? 'border-gray-300 text-gray-600 hover:bg-red-50 hover:text-red-600 hover:border-red-300'
                  : 'border-indigo-600 text-indigo-700 hover:bg-indigo-50'
              }`}>
              {connections[svc.id] ? 'Disconnect' : 'Connect'}
            </button>
          </div>
        ))}
      </div>
      {saved && <p className="text-sm text-green-600">Saved</p>}
    </div>
  )
}

// ─── Password tab ──────────────────────────────────────────────────────────────
function PasswordTab() {
  return (
    <div className="p-6 space-y-4">
      <p className="text-sm text-gray-600 leading-relaxed">
        Password is managed through your identity provider.
        To update your password, click the button below — the page will be opened in a new browser tab.
      </p>
      <a href="#" target="_blank" rel="noreferrer"
        className="inline-flex items-center gap-2 bg-indigo-700 hover:bg-indigo-800 text-white text-sm font-medium px-5 py-2.5 rounded transition-colors">
        Update password
        <svg className="w-3.5 h-3.5" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </a>
    </div>
  )
}

// ─── Additional Actions tab ────────────────────────────────────────────────────
function DangerZoneTab() {
  const navigate = useNavigate()
  const [deleteModal, setDeleteModal] = useState(false)
  const [confirmText, setConfirmText] = useState('')
  const [deleted, setDeleted] = useState(false)

  function handleDelete() {
    if (confirmText === 'DELETE') { setDeleted(true); setDeleteModal(false); setTimeout(() => navigate('/account'), 1500) }
  }

  if (deleted) {
    return (
      <div className="p-6 flex flex-col items-center gap-3 py-12 text-center">
        <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
          <svg className="w-6 h-6 text-green-600" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 8l3 3 7-7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <p className="text-sm text-gray-600">Account successfully deleted. Redirecting…</p>
      </div>
    )
  }

  return (
    <div className="p-6 space-y-4">
      <div className="border border-red-200 rounded bg-red-50 p-5 flex items-start justify-between gap-4">
        <div>
          <h3 className="text-sm font-semibold text-red-700 mb-1">Delete Account</h3>
          <p className="text-sm text-red-600">This will permanently delete your account and all associated data. This action cannot be undone.</p>
        </div>
        <button onClick={() => setDeleteModal(true)}
          className="shrink-0 border border-red-400 text-red-600 hover:bg-red-100 text-sm font-medium px-4 py-2 rounded transition-colors">
          Delete account
        </button>
      </div>

      {deleteModal && (
        <Modal title="Delete Account" onClose={() => { setDeleteModal(false); setConfirmText('') }}
          footer={
            <>
              <button onClick={handleDelete} disabled={confirmText !== 'DELETE'}
                className="bg-red-600 hover:bg-red-700 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-medium px-6 py-2.5 rounded transition-colors">Delete</button>
              <button onClick={() => { setDeleteModal(false); setConfirmText('') }}
                className="border border-gray-300 text-gray-600 text-sm font-medium px-6 py-2.5 rounded hover:bg-gray-50 transition-colors">Cancel</button>
            </>
          }>
          <div className="space-y-4">
            <div className="flex items-start gap-3 p-3 bg-red-50 rounded border border-red-200">
              <svg className="w-5 h-5 text-red-500 mt-0.5 shrink-0" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              <p className="text-sm text-red-700">Are you sure? This action <strong>cannot be undone</strong>. All your data will be permanently deleted.</p>
            </div>
            <FormField label='Type "DELETE" to confirm' required>
              <input className="border border-gray-300 rounded px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-red-300 font-mono"
                value={confirmText} onChange={e => setConfirmText(e.target.value)} placeholder="DELETE" />
            </FormField>
          </div>
        </Modal>
      )}
    </div>
  )
}

// ─── Settings nav ──────────────────────────────────────────────────────────────
const TABS = [
  { id: 'contact', label: 'Contact Info' },
  { id: 'connect', label: 'Connect Accounts' },
  { id: 'password', label: 'Password' },
  { id: 'danger', label: 'Additional Actions' },
]

export default function AccountSettingsPage() {
  const [tab, setTab] = useState('contact')

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800 flex flex-col">
      <main className="max-w-5xl mx-auto px-6 py-8 flex-1 w-full">
        <h1 className="text-xl font-semibold text-gray-900 mb-6">Account Settings</h1>

        <div className="bg-white border border-gray-200 rounded-sm">
          <div className="border-b border-gray-100 flex gap-0">
            {TABS.map(item => (
              <button key={item.id} onClick={() => setTab(item.id)}
                className={`px-5 py-3 text-sm border-b-2 transition-colors ${
                  tab === item.id
                    ? 'border-indigo-600 text-indigo-700 font-medium'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}>
                {item.label}
              </button>
            ))}
          </div>
          {tab === 'contact' && <ContactInfoTab />}
          {tab === 'connect' && <ConnectAccountsTab />}
          {tab === 'password' && <PasswordTab />}
          {tab === 'danger' && <DangerZoneTab />}
        </div>
      </main>
      <Footer />
    </div>
  )
}
