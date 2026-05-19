import { Link, NavLink } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

export default function MobileMenu({ isOpen, onClose }) {
  const links = [
    { to: '/', label: 'Home' },
    { to: '/shop', label: 'Shop' },
    { to: '/about', label: 'About' },
  ]

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black/40 z-50 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-xs bg-brand-white z-50 flex flex-col"
          >
            <div className="flex items-center justify-between p-6 border-b border-brand-grey">
              <Link to="/" onClick={onClose} className="font-display font-700 text-base tracking-widest uppercase">
                ArSs
              </Link>
              <button onClick={onClose} aria-label="Close menu">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>

            <nav className="flex-1 flex flex-col justify-center px-8">
              {links.map((link, i) => (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.07, duration: 0.4 }}
                >
                  <NavLink
                    to={link.to}
                    onClick={onClose}
                    className={({ isActive }) =>
                      `block py-4 font-display font-600 text-3xl tracking-tight transition-opacity ${isActive ? 'opacity-100' : 'opacity-30 hover:opacity-100'}`
                    }
                  >
                    {link.label}
                  </NavLink>
                </motion.div>
              ))}
            </nav>

            <div className="p-8 border-t border-brand-grey">
              <p className="font-display text-[10px] tracking-ultrawide uppercase text-brand-midgrey">
                Drop 01 — Now Live
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
