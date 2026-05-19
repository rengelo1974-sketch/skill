import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import useCartStore from '@/store/cartStore'
import MobileMenu from './MobileMenu'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { toggleCart, items } = useCartStore()
  const location = useLocation()
  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0)
  const isHome = location.pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setMobileOpen(false) }, [location.pathname])

  const navLinks = [
    { to: '/shop', label: 'Shop' },
    { to: '/about', label: 'About' },
  ]

  const navBg = scrolled || !isHome
    ? 'bg-brand-white border-b border-brand-grey'
    : 'bg-transparent border-b border-transparent'

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${navBg}`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <div className="max-w-screen-xl mx-auto px-5 md:px-8">
          <div className="flex items-center justify-between h-14 md:h-16">
            {/* Left nav links */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map(link => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    `font-display text-xs tracking-widest uppercase transition-opacity duration-200 ${isActive ? 'opacity-100' : 'opacity-50 hover:opacity-100'}`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>

            {/* Logo — centered */}
            <div className="absolute left-1/2 -translate-x-1/2">
              <Link to="/" className="font-display font-700 text-lg tracking-widest uppercase hover:opacity-70 transition-opacity">
                ArSs
              </Link>
            </div>

            {/* Right actions */}
            <div className="flex items-center gap-5 ml-auto">
              <button
                onClick={toggleCart}
                className="relative font-display text-xs tracking-widest uppercase opacity-70 hover:opacity-100 transition-opacity hidden md:block"
              >
                Cart
                {itemCount > 0 && (
                  <motion.span
                    key={itemCount}
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="ml-1.5 inline-flex items-center justify-center w-4 h-4 text-[9px] bg-brand-black text-brand-white rounded-full"
                  >
                    {itemCount}
                  </motion.span>
                )}
              </button>

              {/* Mobile: cart + hamburger */}
              <button
                onClick={toggleCart}
                className="relative md:hidden"
                aria-label="Cart"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
                  <line x1="3" y1="6" x2="21" y2="6"/>
                  <path d="M16 10a4 4 0 01-8 0"/>
                </svg>
                {itemCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 w-4 h-4 flex items-center justify-center text-[9px] bg-brand-black text-brand-white rounded-full">
                    {itemCount}
                  </span>
                )}
              </button>

              <button
                onClick={() => setMobileOpen(true)}
                className="md:hidden"
                aria-label="Menu"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <line x1="3" y1="6" x2="21" y2="6"/>
                  <line x1="3" y1="12" x2="21" y2="12"/>
                  <line x1="3" y1="18" x2="21" y2="18"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  )
}
