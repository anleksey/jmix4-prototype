import { useNavigate } from 'react-router-dom'
import Footer from '../components/Footer'

function SubscriptionIcon() {
  return (
    <svg viewBox="0 0 120 80" className="w-full h-full" fill="none">
      <rect x="10" y="15" width="100" height="55" rx="6" fill="#f3f4f6" stroke="#e5e7eb" strokeWidth="1.5" />
      <rect x="10" y="28" width="100" height="12" fill="#e5e7eb" />
      <rect x="20" y="48" width="30" height="6" rx="2" fill="#d1d5db" />
      <rect x="80" y="45" width="20" height="12" rx="3" fill="#6366f1" />
      <circle cx="95" cy="18" r="12" fill="#f97316" />
      <path d="M90 18l3 3 6-6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function ConsultingIcon() {
  return (
    <svg viewBox="0 0 120 80" className="w-full h-full" fill="none">
      <circle cx="40" cy="35" r="18" fill="#ede9fe" stroke="#6366f1" strokeWidth="1.5" />
      <circle cx="40" cy="35" r="9" fill="#6366f1" opacity="0.4" />
      <circle cx="40" cy="35" r="4" fill="#6366f1" />
      <circle cx="80" cy="35" r="18" fill="#fce7f3" stroke="#ec4899" strokeWidth="1.5" />
      <path d="M72 35h16M80 27v16" stroke="#ec4899" strokeWidth="2" strokeLinecap="round" />
      <path d="M55 55c0-8 8-15 15-15" stroke="#9ca3af" strokeWidth="1.5" strokeDasharray="3 2" />
    </svg>
  )
}

const products = [
  {
    id: 'subscription',
    title: 'Jmix Subscription',
    description: 'A specialized RAD tool and advanced business components for rapid enterprise application development.',
    price: '$1080 / year',
    badge: 'Most Popular',
    buyLabel: 'Buy',
    href: '/store/buy-subscription',
    icon: <SubscriptionIcon />,
  },
  {
    id: 'consulting',
    title: 'Consulting & Development',
    description: 'From architecture design and code review to full scale project development.',
    price: 'from $120 / hour',
    badge: null,
    buyLabel: 'Purchase',
    href: '/store/buy-consultancy',
    icon: <ConsultingIcon />,
  },
]

export default function StorePage() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800 flex flex-col">
      <main className="max-w-5xl mx-auto px-6 py-8 flex-1 w-full">
        <h1 className="text-xl font-semibold text-gray-900 mb-6">Store</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {products.map((p) => (
            <div
              key={p.id}
              onClick={() => navigate(p.href)}
              className="bg-white border border-gray-200 rounded-sm overflow-hidden hover:shadow-md hover:border-indigo-200 transition-all cursor-pointer group"
            >
              {/* Illustration */}
              <div className="h-36 bg-gray-50 border-b border-gray-100 flex items-center justify-center px-8 py-4">
                {p.icon}
              </div>

              {/* Body */}
              <div className="p-6 flex flex-col gap-4">
                <div className="flex items-start justify-between gap-2">
                  <h2 className="font-semibold text-gray-900 text-base group-hover:text-indigo-700 transition-colors">{p.title}</h2>
                  {p.badge && (
                    <span className="text-xs bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full shrink-0">{p.badge}</span>
                  )}
                </div>
                <p className="text-sm text-gray-500 leading-relaxed">{p.description}</p>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-sm text-gray-400">{p.price}</span>
                  <button
                    type="button"
                    onClick={e => { e.stopPropagation(); navigate(p.href) }}
                    className="bg-indigo-700 hover:bg-indigo-800 text-white text-sm font-medium px-6 py-2 rounded transition-colors"
                  >
                    {p.buyLabel}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  )
}
