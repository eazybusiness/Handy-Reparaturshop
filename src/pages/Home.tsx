import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Calendar, Send, ArrowRight } from 'lucide-react'
import Hero from '../components/Hero'
import Services from '../components/Services'
import TrustBadges from '../components/TrustBadges'

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <TrustBadges />

      <section className="bg-primary-500 py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">
              Bereit für die Reparatur?
            </h2>
            <p className="mx-auto mb-8 max-w-2xl text-lg text-gray-200">
              Wählen Sie den für Sie bequemsten Weg: Kommen Sie persönlich vorbei 
              oder senden Sie Ihr Gerät ein.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link to="/termin" className="btn-primary text-base">
                <Calendar className="h-5 w-5" />
                Termin buchen
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/einsendung"
                className="inline-flex items-center gap-2 rounded-lg border-2 border-white/30 px-6 py-3 font-semibold text-white transition-all hover:border-white hover:bg-white/10"
              >
                <Send className="h-5 w-5" />
                Gerät einsenden
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}
