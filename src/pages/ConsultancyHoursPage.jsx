import { useState } from 'react'
import { Link } from 'react-router-dom'
import Footer from '../components/Footer'

const TOTAL_HOURS = 40
const USED_HOURS = 37.9
const AVAILABLE_HOURS = parseFloat((TOTAL_HOURS - USED_HOURS).toFixed(1))

const transactions = [
  { date: '02 Feb 2022', hours: +20,  type: 'topup',   report: null },
  { date: '01 Sep 2021', hours: -0.5, type: 'usage',   report: 'report-2021-09.xls' },
  { date: '01 Oct 2020', hours: -4.8, type: 'usage',   report: 'report-2020-10.xls' },
  { date: '01 Sep 2020', hours: +10,  type: 'topup',   report: null },
  { date: '03 Aug 2020', hours: -0.5, type: 'usage',   report: 'report-2020-08-03.xls' },
  { date: '02 Aug 2020', hours: -0.5, type: 'usage',   report: 'report-2020-08-02.xls' },
  { date: '01 Aug 2020', hours: -5.7, type: 'usage',   report: 'report-2020-08-01.xls' },
  { date: '01 Jul 2020', hours: -5.0, type: 'usage',   report: 'report-2020-07.xls' },
  { date: '15 Jun 2020', hours: +20,  type: 'topup',   report: null },
]

const usedPercent = Math.min(100, (USED_HOURS / TOTAL_HOURS) * 100)
const isLow = AVAILABLE_HOURS < 5

export default function ConsultancyHoursPage() {
  const [page, setPage] = useState(1)
  const perPage = 7
  const totalPages = Math.ceil(transactions.length / perPage)
  const pageTx = transactions.slice((page - 1) * perPage, page * perPage)

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800 flex flex-col">
      <main className="max-w-4xl mx-auto px-6 py-8 flex-1 w-full">

        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
          <Link to="/account" className="text-indigo-600 hover:underline">Account</Link>
          <span className="text-gray-400">/</span>
          <span className="text-gray-700">Consultancy Hours</span>
        </div>

        {/* Page header */}
        <div className="bg-white border border-gray-200 rounded-sm mb-5">
          <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between">
            <h1 className="text-xl font-semibold text-gray-900">Consultancy Hours</h1>
            <Link
              to="/store/buy-consultancy"
              className="bg-indigo-700 hover:bg-indigo-800 text-white text-sm font-medium px-4 py-2 rounded transition-colors flex items-center gap-2"
            >
              <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="8" cy="8" r="6" />
                <path d="M8 5v6M5 8h6" strokeLinecap="round" />
              </svg>
              Top up the balance
            </Link>
          </div>

          {/* Stats bar */}
          <div className="px-6 py-5">
            <div className="flex items-center gap-10 mb-4">
              {/* Hours used */}
              <div>
                <span className="text-xs text-gray-400 block mb-0.5">Hours used</span>
                <span className="text-2xl font-semibold text-gray-900">{USED_HOURS}</span>
              </div>
              <div className="h-8 w-px bg-gray-200" />
              {/* Hours available */}
              <div>
                <span className="text-xs text-gray-400 block mb-0.5">Hours available</span>
                <span className={`text-2xl font-semibold ${isLow ? 'text-red-500' : 'text-green-500'}`}>
                  {AVAILABLE_HOURS}
                </span>
              </div>
              <div className="h-8 w-px bg-gray-200" />
              {/* Total */}
              <div>
                <span className="text-xs text-gray-400 block mb-0.5">Total purchased</span>
                <span className="text-2xl font-semibold text-gray-900">{TOTAL_HOURS}</span>
              </div>
            </div>

            {/* Progress bar */}
            <div className="w-full bg-gray-100 rounded-full h-2">
              <div
                className={`h-2 rounded-full transition-all duration-500 ${isLow ? 'bg-red-400' : 'bg-indigo-500'}`}
                style={{ width: `${usedPercent}%` }}
              />
            </div>
            {isLow && (
              <p className="text-xs text-red-500 mt-1.5 flex items-center gap-1">
                <svg className="w-3.5 h-3.5" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M8 1L1 14h14L8 1zm0 3l4.5 8.5h-9L8 4zm0 3v3m0 1.5h.01" />
                </svg>
                Running low — consider topping up your balance
              </p>
            )}
          </div>
        </div>

        {/* Transactions table */}
        <div className="bg-white border border-gray-200 rounded-sm">
          <div className="px-6 py-4 border-b border-gray-100">
            <h2 className="font-semibold text-gray-800">Transaction History</h2>
          </div>

          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50">
                <th className="text-left font-medium text-gray-600 px-6 py-2.5">
                  Date
                  <svg className="inline-block ml-1 w-3 h-3 text-gray-400" viewBox="0 0 10 14" fill="currentColor">
                    <path d="M5 0L9.33 5H0.67L5 0Z" /><path d="M5 14L0.67 9H9.33L5 14Z" />
                  </svg>
                </th>
                <th className="text-left font-medium text-gray-600 px-6 py-2.5">
                  Hours
                  <svg className="inline-block ml-1 w-3 h-3 text-gray-400" viewBox="0 0 10 14" fill="currentColor">
                    <path d="M5 0L9.33 5H0.67L5 0Z" /><path d="M5 14L0.67 9H9.33L5 14Z" />
                  </svg>
                </th>
                <th className="text-left font-medium text-gray-600 px-6 py-2.5">Type</th>
                <th className="text-left font-medium text-gray-600 px-6 py-2.5">Report</th>
              </tr>
            </thead>
            <tbody>
              {pageTx.map((tx, i) => (
                <tr key={i} className="border-b border-gray-100 last:border-b-0 hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-3 text-gray-700">{tx.date}</td>
                  <td className="px-6 py-3">
                    <span className={`font-medium ${tx.hours > 0 ? 'text-green-500' : 'text-red-500'}`}>
                      {tx.hours > 0 ? '+' : ''}{tx.hours}
                    </span>
                  </td>
                  <td className="px-6 py-3">
                    <span className={`inline-flex items-center gap-1.5 text-xs font-medium px-2 py-0.5 rounded-full ${
                      tx.type === 'topup'
                        ? 'bg-green-50 text-green-700'
                        : 'bg-gray-100 text-gray-600'
                    }`}>
                      {tx.type === 'topup' ? (
                        <>
                          <svg className="w-3 h-3" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <circle cx="6" cy="6" r="5" /><path d="M6 3.5v5M3.5 6h5" strokeLinecap="round" />
                          </svg>
                          Top-up
                        </>
                      ) : (
                        <>
                          <svg className="w-3 h-3" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <circle cx="6" cy="6" r="5" /><path d="M3.5 6h5" strokeLinecap="round" />
                          </svg>
                          Usage
                        </>
                      )}
                    </span>
                  </td>
                  <td className="px-6 py-3">
                    {tx.report ? (
                      <button className="text-indigo-600 hover:text-indigo-800 text-xs flex items-center gap-1.5 whitespace-nowrap">
                        <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
                          <rect x="2" y="1" width="10" height="13" rx="1" />
                          <path d="M5 5h4M5 8h4M5 11h2" strokeLinecap="round" />
                          <path d="M10 1v4h4" /><path d="M10 1l4 4" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        XLS
                      </button>
                    ) : (
                      <span className="text-gray-300 text-xs">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between">
              <span className="text-xs text-gray-400">
                {(page - 1) * perPage + 1}–{Math.min(page * perPage, transactions.length)} of {transactions.length}
              </span>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setPage(p => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="w-8 h-8 flex items-center justify-center rounded border border-gray-200 text-gray-500 disabled:opacity-30 hover:border-indigo-400 transition-colors text-xs"
                >
                  ‹
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(n => (
                  <button
                    key={n}
                    onClick={() => setPage(n)}
                    className={`w-8 h-8 flex items-center justify-center rounded border text-xs transition-colors ${
                      page === n
                        ? 'bg-indigo-700 border-indigo-700 text-white'
                        : 'border-gray-200 text-gray-600 hover:border-indigo-400'
                    }`}
                  >
                    {n}
                  </button>
                ))}
                <button
                  onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  className="w-8 h-8 flex items-center justify-center rounded border border-gray-200 text-gray-500 disabled:opacity-30 hover:border-indigo-400 transition-colors text-xs"
                >
                  ›
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  )
}
