import { Outlet } from 'react-router'
import BottomNavigation from '../components/ui/BottomNavigation'
import Footer from '../components/ui/Footer'
import Header from '../components/ui/Header'

export default function MainLayout() {
  return (
    <div className="app-shell">
      <Header />
      <main className="main-content">
        <Outlet />
      </main>
      <Footer />
      <BottomNavigation />
    </div>
  )
}
