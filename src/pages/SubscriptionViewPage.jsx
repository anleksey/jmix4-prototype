import { useState } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import Footer from '../components/Footer'
import Modal from '../components/Modal'

const SUBSCRIPTION_DATA = {
  1: {
    title: 'Jmix Commercial Subscription (Users: 3)',
    plan: 'Basic – 1 year',
    start: '10 Oct 2019',
    nextPayment: '10 Oct 2022',
    amount: '$1167',
    autoRenewal: 'Active',
    active: true,
  },
  2: {
    title: 'Jmix Commercial Subscription (Users: 3)',
    plan: 'Basic – 1 year',
    start: '10 Oct 2019',
    end: '10 Oct 2021',
    nextPayment: null,
    amount: '$1167',
    autoRenewal: 'Cancelled',
    active: false,
  },
}

const initialLicenses = [
  { id: '181227002282-XXXXXXXX', email: 'c.peterson@ge.com', name: 'Chris Peterson', assigned: true },
  { id: '210429022432-XXXXXXXX', email: 'p.jackson@ge.com', name: 'Peter Jackson', assigned: true },
  { id: '181227002283-XXXXXXXX', email: null, name: null, assigned: false },
]

const invoices = [
  { id: 'CP-10001', date: '10 Oct 2021', amount: '$1167', status: 'Paid' },
  { id: 'CP-10002', date: '10 Oct 2020', amount: '$1167', status: 'Paid' },
  { id: 'CP-10003', date: '10 Oct 2019', amount: '$1167', status: 'Paid' },
]

const TEAM_MEMBERS = [
  { email: 'm.ash@ge.com', name: 'Mary Ash' },
  { email: 'a.ferdinand@ge.com', name: 'Ann Ferdinand' },
  { email: 'a.turing@ge.com', name: 'Alan Turing' },
  { email: 'p.jackson@ge.com', name: 'Peter Jackson' },
]

/* ─── Assign License Modal ─── */
function AssignLicenseModal({ licenseId, onClose, onAssign }) {
  const [selectedEmail, setSelectedEmail] = useState('')
  const [sendEmail, setSendEmail] = useState(true)

  return (
    <Modal
      title="Assign License"
      onClose={onClose}
      footer={
        <>
          <button
            onClick={() => { if (selectedEmail) { onAssign(licenseId, selectedEmail, sendEmail); onClose() } }}
            disabled={!selectedEmail}
            className="bg-indigo-700 hover:bg-indigo-800 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-medium px-6 py-2.5 rounded transition-colors"
          >
            Assign
          </button>
          <button onClick={onClose} className="border border-gray-300 text-gray-600 text-sm font-medium px-6 py-2.5 rounded hover:bg-gray-50 transition-colors">
            Cancel
          </button>
        </>
      }
    >
      <div className="space-y-5">
        <div>
          <p className="text-xs text-gray-500 mb-1">License Key</p>
          <p className="text-sm font-mono text-gray-700">{licenseId}</p>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-800 mb-2">Assign to team member</label>
          <select
            className="w-full border border-gray-300 rounded px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-300 bg-white"
            value={selectedEmail}
            onChange={e => setSelectedEmail(e.target.value)}
          >
            <option value="">Select user</option>
            {TEAM_MEMBERS.map(m => (
              <option key={m.email} value={m.email}>{m.name} ({m.email})</option>
            ))}
          </select>
        </div>
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={sendEmail}
            onChange={e => setSendEmail(e.target.checked)}
            className="accent-indigo-600 w-4 h-4"
          />
          <span className="text-sm text-gray-700">Send license key by email</span>
        </label>
      </div>
    </Modal>
  )
}

/* ─── View Key Modal ─── */
function ViewKeyModal({ licenseId, onClose }) {
  const [copied, setCopied] = useState(false)
  const fullKey = licenseId.replace('XXXXXXXX', 'A3F8-C291-2B47-E1D9')

  function copy() {
    navigator.clipboard?.writeText(fullKey).catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <Modal title="License Key" onClose={onClose}
      footer={<button onClick={onClose} className="border border-gray-300 text-gray-600 text-sm font-medium px-6 py-2.5 rounded hover:bg-gray-50 transition-colors">Close</button>}
    >
      <div className="space-y-4">
        <p className="text-sm text-gray-500">Your license key for Jmix IDE Plugin:</p>
        <div className="flex items-center gap-2">
          <code className="flex-1 bg-gray-50 border border-gray-200 rounded px-3 py-2 text-sm font-mono text-gray-800 break-all">
            {fullKey}
          </code>
          <button onClick={copy} className="shrink-0 border border-gray-300 text-gray-600 text-sm px-3 py-2 rounded hover:bg-gray-50 transition-colors flex items-center gap-1.5">
            {copied ? (
              <>
                <svg className="w-4 h-4 text-green-500" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 8l3 3 7-7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Copied
              </>
            ) : (
              <>
                <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="5" y="5" width="8" height="9" rx="1" />
                  <path d="M3 11V3a1 1 0 011-1h8" strokeLinecap="round" />
                </svg>
                Copy
              </>
            )}
          </button>
        </div>
      </div>
    </Modal>
  )
}

/* ─── Send Email Modal ─── */
function SendEmailModal({ license, onClose }) {
  const [sent, setSent] = useState(false)

  if (sent) {
    return (
      <Modal title="Email Sent" onClose={onClose}
        footer={<button onClick={onClose} className="bg-indigo-700 text-white text-sm font-medium px-6 py-2.5 rounded hover:bg-indigo-800 transition-colors">OK</button>}
      >
        <div className="flex items-center gap-3 py-2">
          <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center shrink-0">
            <svg className="w-5 h-5 text-green-600" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 8l3 3 7-7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <p className="text-sm text-gray-700">License key successfully sent to <strong>{license.email}</strong></p>
        </div>
      </Modal>
    )
  }

  return (
    <Modal title="Send License Key by Email" onClose={onClose}
      footer={
        <>
          <button onClick={() => setSent(true)} className="bg-indigo-700 hover:bg-indigo-800 text-white text-sm font-medium px-6 py-2.5 rounded transition-colors">Send</button>
          <button onClick={onClose} className="border border-gray-300 text-gray-600 text-sm font-medium px-6 py-2.5 rounded hover:bg-gray-50 transition-colors">Cancel</button>
        </>
      }
    >
      <div className="space-y-3">
        <p className="text-sm text-gray-600">
          Send license key <code className="bg-gray-50 border border-gray-200 rounded px-1.5 py-0.5 text-xs font-mono">{license.id}</code> to:
        </p>
        <div className="border border-gray-200 rounded px-3 py-2.5 bg-gray-50 text-sm text-gray-700">
          {license.name} — {license.email}
        </div>
      </div>
    </Modal>
  )
}

/* ─── Main page ─── */
export default function SubscriptionViewPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const sub = SUBSCRIPTION_DATA[id] || SUBSCRIPTION_DATA[1]

  const [licenses, setLicenses] = useState(initialLicenses)
  const [hoveredRow, setHoveredRow] = useState(null)
  const [modal, setModal] = useState(null) // { type, data }
  const [renewalCancelled, setRenewalCancelled] = useState(!sub.active)

  const stats = [
    { label: 'Plan', value: sub.plan },
    { label: 'Start', value: sub.start },
    sub.nextPayment ? { label: 'Next Payment', value: sub.nextPayment } : { label: 'End', value: sub.end },
    { label: 'Payment Amount', value: sub.amount },
    { label: 'Auto renewal', value: renewalCancelled ? 'Cancelled' : 'Active', green: !renewalCancelled },
  ]

  function assignLicense(licenseId, email, sendEmail) {
    const member = TEAM_MEMBERS.find(m => m.email === email)
    setLicenses(prev => prev.map(l => l.id === licenseId
      ? { ...l, email, name: member?.name || email, assigned: true }
      : l
    ))
  }

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800 flex flex-col">
      <main className="max-w-5xl mx-auto px-6 py-8 flex-1 w-full">

        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
          <Link to="/account" className="text-indigo-600 hover:underline">Account</Link>
          <span className="text-gray-400">/</span>
          <span className="text-gray-700 truncate max-w-xs">{sub.title}</span>
        </div>

        {/* Page header */}
        <div className="bg-white border border-gray-200 rounded-sm mb-6">
          <div className="px-6 py-5">
            <h1 className="text-xl font-semibold text-gray-900 mb-5">{sub.title}</h1>

            {/* Stats strip */}
            <div className="flex flex-wrap gap-8 pb-5 border-b border-gray-100 mb-5">
              {stats.map(s => (
                <div key={s.label}>
                  <span className="text-xs text-gray-400 block mb-0.5">{s.label}</span>
                  <span className={`text-sm font-medium ${s.green ? 'text-green-500' : 'text-gray-800'}`}>{s.value}</span>
                </div>
              ))}
            </div>

            {/* Action buttons */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => navigate(`/subscription/${id}/edit`)}
                className="bg-indigo-700 hover:bg-indigo-800 text-white text-sm font-medium px-4 py-2 rounded transition-colors"
              >
                Change number of users or plan
              </button>
              <button className="border border-gray-300 text-gray-700 text-sm px-4 py-2 rounded hover:bg-gray-50 transition-colors">
                Make next payment
              </button>
              {!renewalCancelled && (
                <button
                  onClick={() => setModal({ type: 'cancelRenewal' })}
                  className="border border-gray-300 text-gray-700 text-sm px-4 py-2 rounded hover:bg-gray-50 transition-colors"
                >
                  Cancel renewal
                </button>
              )}
            </div>
          </div>
        </div>

        {/* License Keys table */}
        <div className="bg-white border border-gray-200 rounded-sm mb-6">
          <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
            <h2 className="font-semibold text-gray-800">License Keys</h2>
            <span className="text-sm text-gray-400">{licenses.filter(l => l.assigned).length} / {licenses.length} assigned</span>
          </div>

          <table className="w-full text-sm table-fixed">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50">
                <th className="text-left font-medium text-gray-600 px-6 py-2.5 w-64">
                  Key ID
                  <svg className="inline-block ml-1 w-3 h-3 text-gray-400" viewBox="0 0 10 14" fill="currentColor">
                    <path d="M5 0L9.33 5H0.67L5 0Z" /><path d="M5 14L0.67 9H9.33L5 14Z" />
                  </svg>
                </th>
                <th className="text-left font-medium text-gray-600 px-6 py-2.5">
                  User
                  <svg className="inline-block ml-1 w-3 h-3 text-gray-400" viewBox="0 0 10 14" fill="currentColor">
                    <path d="M5 0L9.33 5H0.67L5 0Z" /><path d="M5 14L0.67 9H9.33L5 14Z" />
                  </svg>
                </th>
                <th className="w-72" />
              </tr>
            </thead>
            <tbody>
              {licenses.map((lic, i) => (
                <tr
                  key={lic.id + i}
                  className="border-b border-gray-100 last:border-b-0 hover:bg-gray-50 transition-colors"
                  onMouseEnter={() => setHoveredRow(i)}
                  onMouseLeave={() => setHoveredRow(null)}
                >
                  <td className="px-6 py-3 font-mono text-gray-700 text-xs">{lic.id}</td>
                  <td className="px-6 py-3">
                    {lic.assigned ? (
                      <div>
                        <p className="text-gray-700 text-sm">{lic.email}</p>
                        {lic.name && <p className="text-gray-400 text-xs">{lic.name}</p>}
                      </div>
                    ) : (
                      <span className="text-gray-400 italic text-sm">Not assigned</span>
                    )}
                  </td>
                  <td className="px-6 py-3">
                    <div className={`flex items-center gap-4 justify-end transition-opacity duration-150 ${hoveredRow === i ? 'opacity-100' : 'opacity-0'}`}>
                      {lic.assigned ? (
                        <>
                          <button onClick={() => setModal({ type: 'assign', data: lic })}
                            className="text-indigo-600 hover:text-indigo-800 text-xs flex items-center gap-1 whitespace-nowrap">
                            <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
                              <circle cx="6" cy="5" r="3" /><path d="M1 14c0-3 2.5-5 5-5" />
                              <path d="M11 8l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            Re-assign
                          </button>
                          <button onClick={() => setModal({ type: 'sendEmail', data: lic })}
                            className="text-indigo-600 hover:text-indigo-800 text-xs flex items-center gap-1 whitespace-nowrap">
                            <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
                              <rect x="1" y="3" width="14" height="10" rx="1" />
                              <path d="M1 4l7 5 7-5" />
                            </svg>
                            Send by email
                          </button>
                          <button onClick={() => setModal({ type: 'viewKey', data: lic })}
                            className="text-indigo-600 hover:text-indigo-800 text-xs flex items-center gap-1 whitespace-nowrap">
                            <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
                              <circle cx="8" cy="8" r="3" />
                              <path d="M1 8s2.5-5 7-5 7 5 7 5-2.5 5-7 5-7-5-7-5z" />
                            </svg>
                            View key
                          </button>
                        </>
                      ) : (
                        <button onClick={() => setModal({ type: 'assign', data: lic })}
                          className="text-indigo-600 hover:text-indigo-800 text-xs flex items-center gap-1 whitespace-nowrap">
                          <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <circle cx="6" cy="5" r="3" /><path d="M1 14c0-3 2.5-5 5-5" />
                            <path d="M12 10v4M10 12h4" strokeLinecap="round" />
                          </svg>
                          Assign
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Posted Invoices */}
        <div className="bg-white border border-gray-200 rounded-sm">
          <div className="px-6 py-4 border-b border-gray-100">
            <h2 className="font-semibold text-gray-800">Posted Invoices</h2>
          </div>
          <div className="divide-y divide-gray-100">
            {invoices.map((inv, i) => (
              <div key={i} className="px-6 py-4 flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-800 text-sm mb-2">{inv.id}</p>
                  <div className="flex gap-8 text-sm">
                    <div><span className="text-gray-400 block text-xs">Date</span><span className="text-gray-700">{inv.date}</span></div>
                    <div><span className="text-gray-400 block text-xs">Amount</span><span className="text-gray-700">{inv.amount}</span></div>
                    <div><span className="text-gray-400 block text-xs">Status</span><span className="text-green-600">{inv.status}</span></div>
                  </div>
                </div>
                <button className="text-sm border border-gray-300 rounded px-4 py-1.5 hover:bg-gray-50 transition-colors text-gray-700">
                  Download PDF
                </button>
              </div>
            ))}
          </div>
        </div>
      </main>

      <Footer />

      {/* Modals */}
      {modal?.type === 'assign' && (
        <AssignLicenseModal
          licenseId={modal.data.id}
          onClose={() => setModal(null)}
          onAssign={assignLicense}
        />
      )}
      {modal?.type === 'viewKey' && (
        <ViewKeyModal licenseId={modal.data.id} onClose={() => setModal(null)} />
      )}
      {modal?.type === 'sendEmail' && (
        <SendEmailModal license={modal.data} onClose={() => setModal(null)} />
      )}
      {modal?.type === 'cancelRenewal' && (
        <Modal title="Cancel Renewal" onClose={() => setModal(null)}
          footer={
            <>
              <button onClick={() => { setRenewalCancelled(true); setModal(null) }}
                className="bg-red-600 hover:bg-red-700 text-white text-sm font-medium px-6 py-2.5 rounded transition-colors">
                Confirm cancellation
              </button>
              <button onClick={() => setModal(null)}
                className="border border-gray-300 text-gray-600 text-sm font-medium px-6 py-2.5 rounded hover:bg-gray-50 transition-colors">
                Keep subscription
              </button>
            </>
          }
        >
          <p className="text-sm text-gray-600">
            Auto-renewal will be disabled. Your subscription will remain active until <strong>{sub.nextPayment}</strong>.
          </p>
        </Modal>
      )}
    </div>
  )
}
