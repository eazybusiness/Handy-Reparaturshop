import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Smartphone, Calendar, Send, Euro } from 'lucide-react'

const navLinks = [
  { to: '/', label: 'Startseite', icon: Smartphone },
  { to: '/termin', label: 'Termin buchen', icon: Calendar },
  { to: '/einsendung', label: 'Gerät einsenden', icon: Send },
  { to: '/preise', label: 'Preisliste', icon: Euro },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const location = useLocation()

  return (
    <nav className="sticky top-0 z-50 border-b border-gray-100 bg-white/95 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between md:h-20">
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-500">
              <Smartphone className="h-6 w-6 text-white" />
            </div>
            <div>
              <span className="text-lg font-bold text-primary-500 md:text-xl">HandyFix</span>
              <span className="hidden text-xs text-gray-500 sm:block">Professionelle Reparatur</span>
            </div>
          </Link>

          <div className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                  location.pathname === link.to
                    ? 'bg-primary-50 text-primary-500'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-primary-500'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link to="/termin" className="btn-primary ml-2 text-sm">
              <Calendar className="h-4 w-4" />
              Jetzt Termin
            </Link>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="rounded-lg p-2 text-gray-600 hover:bg-gray-50 md:hidden"
            aria-label="Menü öffnen"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-gray-100 bg-white md:hidden"
          >
            <div className="space-y-1 px-4 py-3">
              {navLinks.map((link) => {
                const Icon = link.icon
                return (
                  <Link
                    key={link.to}
                    to={link.to}
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                      location.pathname === link.to
                        ? 'bg-primary-50 text-primary-500'
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    {link.label}
                  </Link>
                )
              })}
              <Link
                to="/termin"
                onClick={() => setIsOpen(false)}
                className="btn-primary mt-2 w-full justify-center text-sm"
              >
                <Calendar className="h-4 w-4" />
                Jetzt Termin buchen
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
