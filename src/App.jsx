import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Header from './components/Header'
import AccountPage from './pages/AccountPage'
import StorePage from './pages/StorePage'
import BillingInfoPage from './pages/BillingInfoPage'
import AccountSettingsPage from './pages/AccountSettingsPage'
import BuySubscriptionPage from './pages/BuySubscriptionPage'
import SubscriptionViewPage from './pages/SubscriptionViewPage'
import SubscriptionEditPage from './pages/SubscriptionEditPage'
import ConsultancyHoursPage from './pages/ConsultancyHoursPage'
import BuyConsultancyPage from './pages/BuyConsultancyPage'

function Layout({ children }) {
  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      <Header />
      {children}
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Navigate to="/account" replace />} />
          <Route path="/account" element={<AccountPage />} />
          <Route path="/store" element={<StorePage />} />
          <Route path="/store/buy-subscription" element={<BuySubscriptionPage />} />
          <Route path="/billing" element={<BillingInfoPage />} />
          <Route path="/settings" element={<AccountSettingsPage />} />
          <Route path="/subscription/:id" element={<SubscriptionViewPage />} />
          <Route path="/subscription/:id/edit" element={<SubscriptionEditPage />} />
          <Route path="/consultancy-hours" element={<ConsultancyHoursPage />} />
          <Route path="/store/buy-consultancy" element={<BuyConsultancyPage />} />
          <Route path="*" element={<Navigate to="/account" replace />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}
