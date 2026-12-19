import { useLocation } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import QuickResponse from '../feedback/QuickResponse'
import FloatingNotchNav from './FloatingNotchNav'

export default function Layout({ children }) {
  const { pathname } = useLocation()
  const isAdminRoute = pathname.startsWith('/admin')

  return (
    <>
      {!isAdminRoute && <Navbar />}
      <main className="page-enter">{children}</main>
      {!isAdminRoute && <QuickResponse />}
      {!isAdminRoute && <FloatingNotchNav />}
      {!isAdminRoute && <Footer />}
    </>
  )
}
