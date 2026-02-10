import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Search, Filter, Calendar, Send } from 'lucide-react'
import { Link } from 'react-router-dom'
import { priceData, repairTypes } from '../data/prices'

export default function PriceList() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedBrand, setSelectedBrand] = useState<string>('all')
  const [selectedRepair, setSelectedRepair] = useState<string>('all')

  const filteredData = useMemo(() => {
    return priceData
      .filter(brand => selectedBrand === 'all' || brand.brand === selectedBrand)
      .map(brand => ({
        ...brand,
        devices: brand.devices.filter(device =>
          device.model.toLowerCase().includes(searchTerm.toLowerCase())
        ),
      }))
      .filter(brand => brand.devices.length > 0)
  }, [searchTerm, selectedBrand])

  const formatPrice = (price: number | null) => {
    if (price === null) return '–'
    return `${price} €`
  }

  return (
    <div className="py-12 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <h1 className="section-heading">Preisliste</h1>
          <p className="section-subheading mx-auto">
            Transparente Preise für alle gängigen Reparaturen. Alle Preise inkl. MwSt. und Einbau.
          </p>
        </div>

        <div className="mb-8 flex flex-col gap-4 sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full rounded-lg border border-gray-300 py-3 pl-10 pr-4 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-200"
              placeholder="Modell suchen (z.B. iPhone 14, Galaxy S23...)"
            />
          </div>
          <div className="flex gap-2">
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <select
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="rounded-lg border border-gray-300 py-3 pl-9 pr-8 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-200"
              >
                <option value="all">Alle Hersteller</option>
                {priceData.map((brand) => (
                  <option key={brand.brand} value={brand.brand}>{brand.brand}</option>
                ))}
              </select>
            </div>
            <select
              value={selectedRepair}
              onChange={(e) => setSelectedRepair(e.target.value)}
              className="rounded-lg border border-gray-300 px-4 py-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-200"
            >
              <option value="all">Alle Reparaturen</option>
              {repairTypes.map((type) => (
                <option key={type.key} value={type.key}>{type.icon} {type.label}</option>
              ))}
            </select>
          </div>
        </div>

        {filteredData.length === 0 ? (
          <div className="py-16 text-center">
            <Search className="mx-auto mb-4 h-12 w-12 text-gray-300" />
            <p className="text-lg text-gray-500">Kein Modell gefunden für "{searchTerm}"</p>
            <p className="text-sm text-gray-400">Versuchen Sie einen anderen Suchbegriff oder kontaktieren Sie uns.</p>
          </div>
        ) : (
          <div className="space-y-8">
            {filteredData.map((brand, brandIndex) => (
              <motion.div
                key={brand.brand}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: brandIndex * 0.1 }}
              >
                <h2 className="mb-4 flex items-center gap-2 text-xl font-bold text-gray-900">
                  <span className="text-2xl">{brand.logo}</span>
                  {brand.brand}
                  <span className="text-sm font-normal text-gray-400">({brand.devices.length} Modelle)</span>
                </h2>

                <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
                  <table className="w-full min-w-[640px]">
                    <thead>
                      <tr className="border-b border-gray-100 bg-gray-50">
                        <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Modell</th>
                        {repairTypes
                          .filter(t => selectedRepair === 'all' || t.key === selectedRepair)
                          .map((type) => (
                            <th key={type.key} className="px-3 py-3 text-center text-sm font-semibold text-gray-700">
                              <span className="hidden sm:inline">{type.icon} </span>
                              {type.label}
                            </th>
                          ))}
                      </tr>
                    </thead>
                    <tbody>
                      {brand.devices.map((device, i) => (
                        <tr
                          key={device.model}
                          className={`border-b border-gray-50 transition-colors hover:bg-primary-50/50 ${
                            i % 2 === 0 ? 'bg-white' : 'bg-gray-50/30'
                          }`}
                        >
                          <td className="px-4 py-3 text-sm font-medium text-gray-900">{device.model}</td>
                          {repairTypes
                            .filter(t => selectedRepair === 'all' || t.key === selectedRepair)
                            .map((type) => (
                              <td key={type.key} className="px-3 py-3 text-center text-sm">
                                <span className={device[type.key] ? 'font-medium text-gray-900' : 'text-gray-300'}>
                                  {formatPrice(device[type.key])}
                                </span>
                              </td>
                            ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        <div className="mt-12 rounded-xl bg-primary-50 p-6 md:p-8">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <div>
              <h3 className="text-lg font-semibold text-primary-500">Ihr Modell nicht dabei?</h3>
              <p className="text-sm text-gray-600">
                Wir reparieren auch weitere Modelle. Kontaktieren Sie uns für ein individuelles Angebot.
              </p>
            </div>
            <div className="flex gap-3">
              <Link to="/termin" className="btn-primary text-sm">
                <Calendar className="h-4 w-4" />
                Termin buchen
              </Link>
              <Link to="/einsendung" className="btn-secondary text-sm">
                <Send className="h-4 w-4" />
                Gerät einsenden
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-8 text-center text-xs text-gray-400">
          <p>Alle Preise inkl. MwSt. und Einbau. Preisänderungen vorbehalten. Stand: Februar 2026.</p>
          <p>Die genauen Kosten werden nach einer kostenlosen Diagnose festgelegt.</p>
        </div>
      </div>
    </div>
  )
}
