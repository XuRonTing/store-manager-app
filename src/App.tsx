import { useState, useCallback, useRef } from 'react'
import './App.css'
import BottomNav from './components/BottomNav'
import { AuthProvider, useAuth } from './contexts/AuthContext'
import LoginPage from './pages/LoginPage'
import HomePage from './pages/HomePage'
import LivePage from './pages/LivePage'
import LiveDetailPage from './pages/LiveDetailPage'
import OrderPage from './pages/OrderPage'
import VerifyPage from './pages/VerifyPage'
import ProfilePage from './pages/ProfilePage'
import UserPage from './pages/UserPage'
import UserDetailPage from './pages/UserDetailPage'
import OrderDetailPage from './pages/OrderDetailPage'
import LearningPage from './pages/LearningPage'
import StaffPage from './pages/StaffPage'
import PromotePage from './pages/PromotePage'
import InventoryPage from './pages/InventoryPage'
import ShopPage from './pages/ShopPage'
import ProductDetailPage from './pages/ProductDetailPage'
import CommissionPage from './pages/CommissionPage'
import WithdrawPage from './pages/WithdrawPage'
import AfterSalesPage from './pages/AfterSalesPage'
import AfterSalesFormPage from './pages/AfterSalesFormPage'
import InboundLogisticsPage from './pages/InboundLogisticsPage'
import InventoryOrdersPage from './pages/InventoryOrdersPage'
import VerifyRecordsPage from './pages/VerifyRecordsPage'
import RegisterListPage from './pages/RegisterListPage'
import StatisticsPage from './pages/StatisticsPage'
import NotificationPage from './pages/NotificationPage'

export type PageKey =
  | 'home' | 'live' | 'order' | 'verify' | 'profile'
  | 'user' | 'user-detail' | 'order-detail'
  | 'learning' | 'staff' | 'promote' | 'inventory'
  | 'shop' | 'product-detail'
  | 'live-detail'
  | 'commission' | 'withdraw'
  | 'after-sales' | 'after-sales-form' | 'inbound-logistics'
  | 'inventory-orders' | 'verify-records' | 'register-list'
  | 'statistics' | 'notification'

interface NavState {
  page: PageKey
  params?: Record<string, unknown>
}

function AppContent() {
  const { isLoggedIn } = useAuth()
  const [nav, setNav] = useState<NavState>({ page: 'home' })
  const historyRef = useRef<NavState[]>([])

  const tabPages: PageKey[] = ['home', 'live', 'order', 'verify', 'profile']

  const navigateTab = useCallback((page: PageKey) => {
    historyRef.current = []
    setNav({ page })
  }, [])

  const navigate = useCallback((page: PageKey, params?: Record<string, unknown>) => {
    historyRef.current.push(nav)
    setNav({ page, params })
  }, [nav])

  const goBack = useCallback(() => {
    const prev = historyRef.current.pop()
    if (prev) {
      setNav(prev)
    } else {
      setNav({ page: 'home' })
    }
  }, [])

  if (!isLoggedIn) {
    return (
      <div className="max-w-lg mx-auto bg-background min-h-screen relative shadow-2xl">
        <div className="fade-in" key="login">
          <LoginPage onLoginSuccess={() => setNav({ page: 'home' })} />
        </div>
      </div>
    )
  }

  const renderPage = () => {
    switch (nav.page) {
      case 'home': return <HomePage navigate={navigate} />
      case 'live': return <LivePage navigate={navigate} />
      case 'order': return <OrderPage navigate={navigate} initialTab={nav.params?.tab as number} />
      case 'verify': return <VerifyPage navigate={navigate} />
      case 'profile': return <ProfilePage navigate={navigate} />
      case 'user': return <UserPage goBack={goBack} navigate={navigate} />
      case 'user-detail': return <UserDetailPage goBack={goBack} userId={nav.params?.userId as string} />
      case 'order-detail': return <OrderDetailPage goBack={goBack} navigate={navigate} orderId={nav.params?.orderId as string} />
      case 'learning': return <LearningPage goBack={goBack} />
      case 'staff': return <StaffPage goBack={goBack} />
      case 'promote': return <PromotePage goBack={goBack} navigate={navigate} />
      case 'inventory': return <InventoryPage goBack={goBack} navigate={navigate} />
      case 'inventory-orders': return <InventoryOrdersPage goBack={goBack} productId={nav.params?.productId as string} productName={nav.params?.productName as string} verifyStatus={nav.params?.verifyStatus as string} />
      case 'shop': return <ShopPage goBack={goBack} navigate={navigate} />
      case 'product-detail': return <ProductDetailPage goBack={goBack} productId={nav.params?.productId as string} source={nav.params?.source as string} />
      case 'live-detail': return <LiveDetailPage goBack={goBack} roomId={nav.params?.roomId as string} />
      case 'commission': return <CommissionPage goBack={goBack} navigate={navigate} />
      case 'withdraw': return <WithdrawPage goBack={goBack} />
      case 'after-sales': return <AfterSalesPage goBack={goBack} navigate={navigate} />
      case 'after-sales-form': return <AfterSalesFormPage goBack={goBack} orderId={nav.params?.orderId as string} logisticsNo={nav.params?.logisticsNo as string} product={nav.params?.product as string} afterSaleType={nav.params?.afterSaleType as string} userName={nav.params?.userName as string} />
      case 'inbound-logistics': return <InboundLogisticsPage goBack={goBack} navigate={navigate} />
      case 'verify-records': return <VerifyRecordsPage goBack={goBack} initialStatus={nav.params?.status as string} />
      case 'register-list': return <RegisterListPage goBack={goBack} />
      case 'statistics': return <StatisticsPage goBack={goBack} />
      case 'notification': return <NotificationPage goBack={goBack} navigate={navigate} />
      default: return <HomePage navigate={navigate} />
    }
  }

  return (
    <div className="max-w-lg mx-auto bg-background min-h-screen relative shadow-2xl">
      <div className="fade-in" key={nav.page}>
        {renderPage()}
      </div>
      {tabPages.includes(nav.page) && (
        <BottomNav current={nav.page} onNavigate={navigateTab} />
      )}
    </div>
  )
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  )
}

export default App
