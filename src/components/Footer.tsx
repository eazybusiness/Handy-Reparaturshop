import { Link } from 'react-router-dom'
import { Smartphone, Phone, Mail, MapPin, Clock } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-primary-500 text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10">
                <Smartphone className="h-6 w-6" />
              </div>
              <span className="text-xl font-bold">HandyFix</span>
            </div>
            <p className="text-sm text-gray-300">
              Professionelle Handy-Reparatur mit Garantie. Schnell, zuverlässig und fair.
            </p>
          </div>

          <div>
            <h3 className="mb-4 font-semibold">Quick Links</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><Link to="/" className="transition-colors hover:text-white">Startseite</Link></li>
              <li><Link to="/termin" className="transition-colors hover:text-white">Termin buchen</Link></li>
              <li><Link to="/einsendung" className="transition-colors hover:text-white">Gerät einsenden</Link></li>
              <li><Link to="/preise" className="transition-colors hover:text-white">Preisliste</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-semibold">Kontakt</h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <a href="tel:+4912345678" className="transition-colors hover:text-white">+49 123 456 78</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <a href="mailto:info@handyfix.de" className="transition-colors hover:text-white">info@handyfix.de</a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                <span>Musterstraße 1<br />12345 Musterstadt</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-semibold">Öffnungszeiten</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                <span>Mo–Fr: 9:00–18:00</span>
              </li>
              <li className="pl-6">Sa: 10:00–14:00</li>
              <li className="pl-6">So: Geschlossen</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-sm text-gray-400 md:flex-row">
          <p>&copy; {new Date().getFullYear()} HandyFix. Alle Rechte vorbehalten.</p>
          <div className="flex gap-4">
            <Link to="/datenschutz" className="transition-colors hover:text-white">Datenschutz</Link>
            <Link to="/impressum" className="transition-colors hover:text-white">Impressum</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
