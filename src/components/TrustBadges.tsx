import { motion } from 'framer-motion'
import { Shield, Clock, ThumbsUp, Award, Star } from 'lucide-react'

const badges = [
  { icon: Shield, label: '12 Monate Garantie', description: 'Auf alle Reparaturen' },
  { icon: Clock, label: 'Express-Service', description: 'Viele Reparaturen in 30 Min' },
  { icon: ThumbsUp, label: 'Original-Ersatzteile', description: 'Höchste Qualität' },
  { icon: Award, label: '10.000+ Reparaturen', description: 'Erfahrung zählt' },
]

const reviews = [
  {
    name: 'Maria S.',
    rating: 5,
    text: 'Super schneller Service! Display in 45 Minuten getauscht. Sieht aus wie neu.',
    device: 'iPhone 14 Pro',
  },
  {
    name: 'Thomas K.',
    rating: 5,
    text: 'Akku-Tausch zum fairen Preis. Freundliche Beratung und top Qualität.',
    device: 'Samsung Galaxy S23',
  },
  {
    name: 'Lisa M.',
    rating: 5,
    text: 'Gerät eingeschickt, nach 2 Tagen war es repariert zurück. Perfekter Service!',
    device: 'Google Pixel 7',
  },
]

export default function TrustBadges() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {badges.map((badge, index) => {
            const Icon = badge.icon
            return (
              <motion.div
                key={badge.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="flex items-center gap-4 rounded-xl border border-gray-100 bg-white p-5 shadow-sm"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-accent-50">
                  <Icon className="h-6 w-6 text-accent-600" />
                </div>
                <div>
                  <div className="font-semibold text-gray-900">{badge.label}</div>
                  <div className="text-sm text-gray-500">{badge.description}</div>
                </div>
              </motion.div>
            )
          })}
        </div>

        <div className="text-center">
          <h2 className="section-heading">Das sagen unsere Kunden</h2>
          <p className="section-subheading mx-auto">
            Über 10.000 zufriedene Kunden vertrauen uns ihre Geräte an.
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {reviews.map((review, index) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="card"
            >
              <div className="mb-3 flex gap-1">
                {Array.from({ length: review.rating }).map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="mb-4 text-gray-600">"{review.text}"</p>
              <div className="flex items-center justify-between border-t border-gray-100 pt-4">
                <span className="font-semibold text-gray-900">{review.name}</span>
                <span className="text-sm text-gray-500">{review.device}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
