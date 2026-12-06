import { useLocation } from 'react-router-dom'
import ScrollToTop from '@/components/common/ScrollToTop'
import Navbar from '@/components/layout/Navbar'
import TopBar from '@/components/layout/TopBar'
import AppRouter from '@/router/AppRouter'

export default function App() {
  const { pathname, search } = useLocation()

  return (
    <div className="min-h-svh bg-crema text-carbon">
      <ScrollToTop />
      <TopBar />
      <Navbar key={`${pathname}${search}`} />
      <AppRouter />
    </div>
  )
}
