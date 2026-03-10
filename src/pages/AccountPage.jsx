import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import Footer from '../components/Footer'
import Modal from '../components/Modal'

const INVOICES_PER_PAGE = 5
const TOTAL_INVOICES = 50
const allInvoices = Array.from({ length: TOTAL_INVOICES }, (_, i) => ({
  id: `CP-1000${i + 1}`,
  date: '10 Oct 2019',
  amount: '$1167',
}))

const ROLES = ['Admin', 'Manager', 'Developer']

const initialMembers = [
  { email: 'm.ash@ge.com', name: 'Mary Ash', role: 'Admin', pending: false },
  { email: 'a.ferdinand@ge.com', name: 'Ann Ferdinand', role: 'Admin', pending: false },
  { email: 'c.peterson@ge.com', name: null, role: 'Developer', pending: true },
  { email: 'p.jackson@ge.com', name: 'Peter Jackson', role: 'Manager', pending: false },
  { email: 'a.turing@ge.com', name: 'Alan Turing', role: 'Developer', pending: false },
]

const subscriptions = [
  { title: 'Jmix Commercial Subscription (Users: 3)', start: '10 Oct 2019', nextPayment: '10 Oct 2022', paymentAmount: '$1167', autoRenewal: 'Active', active: true },
  { title: 'Jmix Commercial Subscription (Users: 3)', start: '10 Oct 2019', end: '10 Oct 2021', autoRenewal: 'Cancelled', active: false },
]

/* ─── icons ─── */
function SortIcon() {
  return (
    <svg className="inline-block ml-1 w-3 h-3 text-gray-400" viewBox="0 0 10 14" fill="currentColor">
      <path d="M5 0L9.33 5H0.67L5 0Z" /><path d="M5 14L0.67 9H9.33L5 14Z" />
    </svg>
  )
}

function RoleDropdown({ value, onChange, error }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="relative">
      <button type="button" onClick={() => setOpen(o => !o)}
        className={`w-full border rounded px-3 py-2.5 text-sm flex items-center justify-between outline-none focus:ring-2 focus:ring-indigo-300 transition ${error ? 'border-red-400' : 'border-gray-300'} ${value ? 'text-gray-800' : 'text-gray-400'}`}>
        <span>{value || 'Select role'}</span>
        <svg className={`w-4 h-4 text-gray-500 transition-transform ${open ? 'rotate-180' : ''}`} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M4 6l4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
      {open && (
        <ul className="absolute z-10 mt-1 w-full bg-white border border-gray-200 rounded shadow-lg overflow-hidden">
          {ROLES.map(r => (
            <li key={r}>
              <button type="button" className={`w-full text-left px-4 py-2.5 text-sm hover:bg-indigo-50 transition-colors ${value === r ? 'text-indigo-600 font-medium' : 'text-gray-700'}`}
                onClick={() => { onChange(r); setOpen(false) }}>{r}</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

/* ─── Add User modal ─── */
function AddUserModal({ onClose, onSubmit }) {
  const [email, setEmail] = useState('')
  const [role, setRole] = useState('')
  const [errors, setErrors] = useState({})

  function handleSubmit(e) {
    e.preventDefault()
    const errs = {}
    if (!email.trim()) errs.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.email = 'Enter a valid email'
    if (!role) errs.role = 'Role is required'
    if (Object.keys(errs).length) { setErrors(errs); return }
    onSubmit({ email, role })
    onClose()
  }

  return (
    <Modal title="Add User" onClose={onClose}
      footer={
        <>
          <button type="submit" form="add-user-form" className="bg-indigo-700 hover:bg-indigo-800 text-white text-sm font-medium px-6 py-2.5 rounded transition-colors">Submit</button>
          <button type="button" onClick={onClose} className="border border-indigo-700 text-indigo-700 hover:bg-indigo-50 text-sm font-medium px-6 py-2.5 rounded transition-colors">Cancel</button>
        </>
      }
    >
      <form id="add-user-form" onSubmit={handleSubmit} noValidate className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-gray-800 mb-2">Email</label>
          <input type="email" autoFocus value={email}
            onChange={e => { setEmail(e.target.value); setErrors(p => ({ ...p, email: '' })) }}
            className={`w-full border rounded px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-300 transition ${errors.email ? 'border-red-400' : 'border-gray-300'}`} />
          {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-800 mb-2">
            Role{' '}
            <span className="inline-flex items-center justify-center w-4 h-4 rounded-full border border-gray-400 text-gray-400 text-xs cursor-help" title="The role defines what the user can access">?</span>
          </label>
          <RoleDropdown value={role} onChange={r => { setRole(r); setErrors(p => ({ ...p, role: '' })) }} error={errors.role} />
        </div>
      </form>
    </Modal>
  )
}

/* ─── Edit User modal ─── */
function EditUserModal({ member, onClose, onSave }) {
  const [role, setRole] = useState(member.role)
  const [errors, setErrors] = useState({})

  function handleSubmit(e) {
    e.preventDefault()
    if (!role) { setErrors({ role: 'Role is required' }); return }
    onSave({ ...member, role })
    onClose()
  }

  return (
    <Modal title="Edit User" onClose={onClose}
      footer={
        <>
          <button type="submit" form="edit-user-form" className="bg-indigo-700 hover:bg-indigo-800 text-white text-sm font-medium px-6 py-2.5 rounded transition-colors">Save</button>
          <button type="button" onClick={onClose} className="border border-indigo-700 text-indigo-700 hover:bg-indigo-50 text-sm font-medium px-6 py-2.5 rounded transition-colors">Cancel</button>
        </>
      }
    >
      <form id="edit-user-form" onSubmit={handleSubmit} noValidate className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-gray-800 mb-2">Email</label>
          <div className="border border-gray-200 bg-gray-50 rounded px-3 py-2.5 text-sm text-gray-500">{member.email}</div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-800 mb-2">Role</label>
          <RoleDropdown value={role} onChange={r => { setRole(r); setErrors({}) }} error={errors.role} />
        </div>
      </form>
    </Modal>
  )
}

/* ─── Delete User confirm modal ─── */
function DeleteUserModal({ member, onClose, onConfirm }) {
  return (
    <Modal title="Delete User" onClose={onClose}
      footer={
        <>
          <button onClick={() => { onConfirm(member); onClose() }} className="bg-red-600 hover:bg-red-700 text-white text-sm font-medium px-6 py-2.5 rounded transition-colors">Delete</button>
          <button onClick={onClose} className="border border-gray-300 text-gray-600 text-sm font-medium px-6 py-2.5 rounded hover:bg-gray-50 transition-colors">Cancel</button>
        </>
      }
    >
      <div className="flex items-start gap-3 p-3 bg-orange-50 rounded border border-orange-200">
        <svg className="w-5 h-5 text-orange-500 mt-0.5 shrink-0" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
        </svg>
        <p className="text-sm text-orange-700">
          Are you sure you want to delete <strong>{member.name || member.email}</strong>? This action cannot be undone.
        </p>
      </div>
    </Modal>
  )
}

/* ─── Cancel Renewal confirm modal ─── */
function CancelRenewalModal({ onClose, onConfirm }) {
  return (
    <Modal title="Cancel Renewal" onClose={onClose}
      footer={
        <>
          <button onClick={() => { onConfirm(); onClose() }} className="bg-red-600 hover:bg-red-700 text-white text-sm font-medium px-6 py-2.5 rounded transition-colors">Confirm cancellation</button>
          <button onClick={onClose} className="border border-gray-300 text-gray-600 text-sm font-medium px-6 py-2.5 rounded hover:bg-gray-50 transition-colors">Keep subscription</button>
        </>
      }
    >
      <p className="text-sm text-gray-600">Auto-renewal will be disabled. Your subscription will remain active until the current billing period ends on <strong>10 Oct 2022</strong>.</p>
    </Modal>
  )
}

/* ─── Pagination ─── */
function Pagination({ current, total, onChange }) {
  const show = new Set()
  for (let i = 1; i <= Math.min(5, total); i++) show.add(i)
  show.add(total)
  for (let i = current - 1; i <= current + 1; i++) if (i >= 1 && i <= total) show.add(i)
  const sorted = [...show].sort((a, b) => a - b)

  return (
    <div className="flex items-center gap-1">
      <button disabled={current === 1} onClick={() => onChange(current - 1)}
        className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded text-gray-500 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors">
        <svg className="w-3 h-3" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M8 2L4 6l4 4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {sorted.reduce((acc, page, i) => {
        if (i > 0 && page - sorted[i - 1] > 1) {
          acc.push(<span key={`e${page}`} className="w-8 h-8 flex items-center justify-center text-gray-400 text-sm">···</span>)
        }
        acc.push(
          <button key={page} onClick={() => onChange(page)}
            className={`w-8 h-8 flex items-center justify-center border rounded text-sm transition-colors ${current === page ? 'border-indigo-500 text-indigo-700 font-medium' : 'border-gray-300 text-gray-600 hover:bg-gray-50'}`}>
            {page}
          </button>
        )
        return acc
      }, [])}
      <button disabled={current === total} onClick={() => onChange(current + 1)}
        className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded text-gray-500 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors">
        <svg className="w-3 h-3" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M4 2l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </div>
  )
}

/* ─── Main page ─── */
export default function AccountPage() {
  const navigate = useNavigate()
  const [members, setMembers] = useState(initialMembers)
  const [hoveredRow, setHoveredRow] = useState(null)
  const [modal, setModal] = useState(null) // null | { type, data }

  const [invoicesOpen, setInvoicesOpen] = useState(false)
  const [invoicePage, setInvoicePage] = useState(1)
  const pageInvoices = allInvoices.slice((invoicePage - 1) * INVOICES_PER_PAGE, invoicePage * INVOICES_PER_PAGE)
  const totalPages = Math.ceil(TOTAL_INVOICES / INVOICES_PER_PAGE)

  const [subs, setSubs] = useState(subscriptions)

  function closeModal() { setModal(null) }

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800 flex flex-col">
      <main className="max-w-5xl mx-auto px-6 py-8 space-y-6 flex-1 w-full">
        <h1 className="text-xl font-semibold text-gray-900">General Electric</h1>

        {/* ── Team Members ── */}
        <section className="bg-white border border-gray-200 rounded-sm">
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
            <h2 className="font-semibold text-gray-800">Team Members ({members.length})</h2>
            <button onClick={() => setModal({ type: 'add' })}
              className="flex items-center gap-1.5 text-sm text-indigo-600 border border-indigo-300 rounded px-3 py-1.5 hover:bg-indigo-50 transition-colors">
              <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="6" cy="5" r="3" /><path d="M1 14c0-3 2.5-5 5-5" /><path d="M12 10v4M10 12h4" strokeLinecap="round" />
              </svg>
              Add
            </button>
          </div>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50">
                <th className="text-left font-medium text-gray-600 px-6 py-2.5 w-1/3">Email <SortIcon /></th>
                <th className="text-left font-medium text-gray-600 px-6 py-2.5 w-1/3">Name <SortIcon /></th>
                <th className="text-left font-medium text-gray-600 px-6 py-2.5">Role <SortIcon /></th>
                <th className="w-32" />
              </tr>
            </thead>
            <tbody>
              {members.map((m, i) => (
                <tr key={i} className="border-b border-gray-100 last:border-b-0 hover:bg-gray-50 transition-colors"
                  onMouseEnter={() => setHoveredRow(i)} onMouseLeave={() => setHoveredRow(null)}>
                  <td className="px-6 py-3 text-gray-700">{m.email}</td>
                  <td className="px-6 py-3">
                    {m.pending ? <span className="text-gray-400 italic">Pending</span> : <span className="text-gray-700">{m.name}</span>}
                  </td>
                  <td className="px-6 py-3 text-gray-700">{m.role}</td>
                  <td className="px-6 py-3">
                    <div className={`flex items-center gap-3 justify-end transition-opacity duration-150 ${hoveredRow === i ? 'opacity-100' : 'opacity-0'}`}>
                      <button onClick={() => setModal({ type: 'edit', data: m })}
                        className="flex items-center gap-1 text-indigo-500 hover:text-indigo-700 text-sm">
                        <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
                          <path d="M11.5 2.5l2 2L5 13H3v-2L11.5 2.5z" strokeLinejoin="round" />
                        </svg>
                        Edit
                      </button>
                      <button onClick={() => setModal({ type: 'delete', data: m })}
                        className="flex items-center gap-1 text-red-400 hover:text-red-600 text-sm">
                        <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
                          <path d="M3 4h10M6 4V3h4v1M5 4v8h6V4H5z" strokeLinejoin="round" />
                        </svg>
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        {/* ── Subscriptions ── */}
        <section className="bg-white border border-gray-200 rounded-sm">
          <div className="px-6 py-4 border-b border-gray-100">
            <h2 className="font-semibold text-gray-800">Subscriptions</h2>
          </div>
          <div className="divide-y divide-gray-100">
            {subs.map((sub, i) => (
              <div key={i} className="px-6 py-5 flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-800 mb-3">{sub.title}</p>
                  <div className="flex flex-wrap gap-x-8 gap-y-1 text-sm">
                    <div><span className="text-gray-400 block text-xs">Start</span><span className="text-gray-700">{sub.start}</span></div>
                    {sub.nextPayment && <div><span className="text-gray-400 block text-xs">Next payment</span><span className="text-gray-700">{sub.nextPayment}</span></div>}
                    {sub.end && <div><span className="text-gray-400 block text-xs">End</span><span className="text-gray-700">{sub.end}</span></div>}
                    {sub.paymentAmount && <div><span className="text-gray-400 block text-xs">Payment amount</span><span className="text-gray-700">{sub.paymentAmount}</span></div>}
                    <div>
                      <span className="text-gray-400 block text-xs">Auto renewal</span>
                      <span className={sub.autoRenewal === 'Active' ? 'text-green-500' : 'text-gray-700'}>{sub.autoRenewal}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 mt-1 shrink-0">
                  <button onClick={() => navigate(`/subscription/${i + 1}`)} className="text-sm border border-gray-300 rounded px-4 py-1.5 hover:bg-gray-50 transition-colors text-gray-700">Manage</button>
                  {sub.active && sub.autoRenewal === 'Active' && (
                    <button onClick={() => setModal({ type: 'cancelRenewal', data: i })}
                      className="text-sm border border-gray-300 rounded px-4 py-1.5 hover:bg-gray-50 transition-colors text-gray-700">Cancel renewal</button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Balance ── */}
        <section className="bg-white border border-gray-200 rounded-sm">
          <div className="px-6 py-4 border-b border-gray-100">
            <h2 className="font-semibold text-gray-800">Balance of hours and incidents</h2>
          </div>
          <div className="px-6 py-5 space-y-6">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">Consultancy</span>
                <div className="flex gap-2">
                  <Link to="/store/buy-consultancy" className="text-xs bg-indigo-600 text-white px-3 py-1.5 rounded hover:bg-indigo-700 transition-colors">Top up the balance</Link>
                  <Link to="/consultancy-hours" className="text-xs border border-gray-300 text-gray-600 px-3 py-1.5 rounded hover:bg-gray-50 transition-colors">View details</Link>
                </div>
              </div>
              <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-indigo-300 rounded-full" style={{ width: '95%' }} />
              </div>
              <div className="flex justify-between mt-1.5 text-sm">
                <span className="text-gray-500">37.9 hours used</span>
                <span className="text-green-500">2.1 hours available</span>
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">Incidents</span>
                <button className="text-xs border border-gray-300 text-gray-600 px-3 py-1.5 rounded hover:bg-gray-50 transition-colors">View details</button>
              </div>
              <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-indigo-300 rounded-full" style={{ width: '47%' }} />
              </div>
              <div className="flex justify-between mt-1.5 text-sm">
                <span className="text-gray-500">9 used</span>
                <span className="text-green-500">10 available</span>
              </div>
            </div>
          </div>
        </section>

        {/* ── Paid Invoices ── */}
        <section className="bg-white border border-gray-200 rounded-sm">
          <button className="w-full flex items-center gap-3 px-6 py-4 text-left hover:bg-gray-50 transition-colors"
            onClick={() => { setInvoicesOpen(o => !o); setInvoicePage(1) }}>
            <span className={`transition-transform duration-200 ${invoicesOpen ? 'rotate-90' : ''}`}>
              <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <span className="font-semibold text-gray-800">Paid Invoices</span>
          </button>
          {invoicesOpen && (
            <>
              <div className="divide-y divide-gray-100 border-t border-gray-100">
                {pageInvoices.map((inv, i) => (
                  <div key={i} className="px-6 py-4 flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-800 text-sm mb-2">{inv.id}</p>
                      <div className="flex gap-8 text-sm">
                        <div><span className="text-gray-400 block text-xs">Date</span><span className="text-gray-700">{inv.date}</span></div>
                        <div><span className="text-gray-400 block text-xs">Amount</span><span className="text-gray-700">{inv.amount}</span></div>
                      </div>
                    </div>
                    <button className="text-sm border border-gray-300 rounded px-4 py-1.5 hover:bg-gray-50 transition-colors text-gray-700 shrink-0">Download PDF</button>
                  </div>
                ))}
              </div>
              <div className="px-6 py-4 border-t border-gray-100">
                <Pagination current={invoicePage} total={totalPages} onChange={setInvoicePage} />
              </div>
            </>
          )}
        </section>
      </main>

      <Footer />

      {/* ── Modals ── */}
      {modal?.type === 'add' && (
        <AddUserModal onClose={closeModal} onSubmit={({ email, role }) =>
          setMembers(p => [...p, { email, name: null, role, pending: true }])} />
      )}
      {modal?.type === 'edit' && (
        <EditUserModal member={modal.data} onClose={closeModal}
          onSave={updated => setMembers(p => p.map(m => m.email === updated.email ? updated : m))} />
      )}
      {modal?.type === 'delete' && (
        <DeleteUserModal member={modal.data} onClose={closeModal}
          onConfirm={target => setMembers(p => p.filter(m => m.email !== target.email))} />
      )}
      {modal?.type === 'cancelRenewal' && (
        <CancelRenewalModal onClose={closeModal}
          onConfirm={() => setSubs(p => p.map((s, i) => i === modal.data ? { ...s, autoRenewal: 'Cancelled', active: false } : s))} />
      )}
    </div>
  )
}
