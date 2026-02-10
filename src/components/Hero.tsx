import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Calendar, Send, Shield, Clock, Award } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary-500 via-primary-600 to-primary-800 py-20 text-white md:py-32">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute left-1/4 top-1/4 h-64 w-64 rounded-full bg-white blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-accent-500 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm backdrop-blur-sm">
              <Shield className="h-4 w-4 text-accent-400" />
              <span>Zertifizierte Reparatur mit Garantie</span>
            </div>

            <h1 className="mb-6 text-4xl font-extrabold leading-tight md:text-5xl lg:text-6xl">
              Handy kaputt?
              <br />
              <span className="text-accent-400">Wir reparieren es.</span>
            </h1>

            <p className="mb-8 max-w-lg text-lg text-gray-200 md:text-xl">
              Schnell, professionell und fair. Display-Reparatur, Akku-Tausch und mehr – 
              mit Termin vor Ort oder bequem per Einsendung.
            </p>

            <div className="flex flex-col gap-4 sm:flex-row">
              <Link to="/termin" className="btn-primary text-base">
                <Calendar className="h-5 w-5" />
                Termin buchen
              </Link>
              <Link to="/einsendung" className="inline-flex items-center gap-2 rounded-lg border-2 border-white/30 px-6 py-3 font-semibold text-white transition-all hover:border-white hover:bg-white/10">
                <Send className="h-5 w-5" />
                Gerät einsenden
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="hidden lg:block"
          >
            <div className="relative">
              <div className="rounded-2xl bg-white/10 p-8 backdrop-blur-sm">
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { icon: Clock, label: 'Express-Reparatur', value: 'ab 30 Min' },
                    { icon: Shield, label: 'Garantie', value: '12 Monate' },
                    { icon: Award, label: 'Reparaturen', value: '10.000+' },
                    { icon: Calendar, label: 'Termine', value: 'Online buchbar' },
                  ].map((stat, i) => (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.4 + i * 0.1 }}
                      className="rounded-xl bg-white/10 p-4 text-center backdrop-blur-sm"
                    >
                      <stat.icon className="mx-auto mb-2 h-8 w-8 text-accent-400" />
                      <div className="text-xl font-bold">{stat.value}</div>
                      <div className="text-sm text-gray-300">{stat.label}</div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
