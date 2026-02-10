import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Smartphone,
  Battery,
  Plug,
  Camera,
  Droplets,
  Cpu,
  ArrowRight,
} from 'lucide-react'

const services = [
  {
    icon: Smartphone,
    title: 'Display-Reparatur',
    description: 'Gesprungenes oder defektes Display? Wir tauschen es schnell und professionell aus.',
    price: 'ab 49 €',
  },
  {
    icon: Battery,
    title: 'Akku-Tausch',
    description: 'Akku hält nicht mehr? Neuer Original-Akku mit voller Kapazität.',
    price: 'ab 39 €',
  },
  {
    icon: Plug,
    title: 'Ladebuchse',
    description: 'Handy lädt nicht mehr? Wir reparieren oder tauschen die Ladebuchse.',
    price: 'ab 39 €',
  },
  {
    icon: Camera,
    title: 'Kamera-Reparatur',
    description: 'Unscharfe Bilder oder defekte Kamera? Wir bringen sie wieder in Ordnung.',
    price: 'ab 49 €',
  },
  {
    icon: Droplets,
    title: 'Wasserschaden',
    description: 'Handy ins Wasser gefallen? Schnelle Hilfe erhöht die Rettungschancen.',
    price: 'ab 59 €',
  },
  {
    icon: Cpu,
    title: 'Software-Probleme',
    description: 'Abstürze, langsames System oder Viren? Wir lösen Software-Probleme.',
    price: 'ab 29 €',
  },
]

export default function Services() {
  return (
    <section className="bg-gray-50 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="section-heading">Unsere Reparatur-Services</h2>
          <p className="section-subheading mx-auto">
            Professionelle Reparatur für alle gängigen Smartphone-Modelle. 
            Schnell, zuverlässig und mit Garantie.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="card group"
              >
                <div className="mb-4 inline-flex rounded-lg bg-primary-50 p-3">
                  <Icon className="h-6 w-6 text-primary-500" />
                </div>
                <h3 className="mb-2 text-xl font-semibold text-gray-900">{service.title}</h3>
                <p className="mb-4 text-gray-600">{service.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-accent-600">{service.price}</span>
                  <Link
                    to="/preise"
                    className="flex items-center gap-1 text-sm font-medium text-primary-500 transition-colors hover:text-primary-600"
                  >
                    Alle Preise
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
