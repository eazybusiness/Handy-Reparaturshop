import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, Package, Check, AlertCircle, Download, Smartphone, MapPin } from 'lucide-react'

const commonIssues = [
  'Display gesprungen/defekt',
  'Akku hält nicht mehr',
  'Lädt nicht mehr',
  'Kamera defekt',
  'Wasserschaden',
  'Lautsprecher/Mikrofon defekt',
  'Tasten funktionieren nicht',
  'Software-Probleme',
]

const manufacturers = ['Apple', 'Samsung', 'Google', 'Huawei', 'Xiaomi', 'OnePlus', 'Sony', 'Andere']

export default function DeviceSubmission() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [selectedIssues, setSelectedIssues] = useState<string[]>([])
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', street: '', zip: '', city: '',
    manufacturer: '', model: '', imei: '', condition: '',
    description: '', consent: false,
  })

  const toggleIssue = (issue: string) => {
    setSelectedIssues(prev =>
      prev.includes(issue) ? prev.filter(i => i !== issue) : [...prev, issue]
    )
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitted(true)
  }

  if (isSubmitted) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center px-4 py-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-lg text-center"
        >
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-accent-100">
            <Check className="h-10 w-10 text-accent-600" />
          </div>
          <h2 className="mb-4 text-2xl font-bold text-gray-900">Einsendung registriert!</h2>
          <p className="mb-6 text-gray-600">
            Vielen Dank, {formData.name}! Ihre Einsendung wurde erfolgreich registriert.
            Sie erhalten in Kürze eine Bestätigungs-E-Mail mit allen Details.
          </p>

          <div className="mb-6 rounded-lg bg-gray-50 p-6 text-left">
            <h3 className="mb-3 flex items-center gap-2 font-semibold text-gray-900">
              <Package className="h-5 w-5 text-primary-500" />
              Versandhinweise
            </h3>
            <div className="space-y-2 text-sm text-gray-600">
              <p><strong>Versandadresse:</strong></p>
              <p className="rounded bg-white p-3 font-mono text-xs">
                HandyFix Reparaturservice<br />
                Musterstraße 1<br />
                12345 Musterstadt<br />
                Deutschland
              </p>
              <div className="mt-4 space-y-1">
                <p className="flex items-start gap-2">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                  Bitte verpacken Sie Ihr Gerät sicher (Luftpolsterfolie empfohlen).
                </p>
                <p className="flex items-start gap-2">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                  Legen Sie einen Ausdruck dieser Bestätigung bei.
                </p>
                <p className="flex items-start gap-2">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                  Entfernen Sie SIM-Karte und Speicherkarte vor dem Versand.
                </p>
              </div>
            </div>
          </div>

          <button className="btn-primary mx-auto">
            <Download className="h-5 w-5" />
            Versandlabel herunterladen (PDF)
          </button>
          <p className="mt-4 text-xs text-gray-400 italic">
            (Demo – kein echtes Label verfügbar)
          </p>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="py-12 md:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <h1 className="section-heading">Gerät einsenden</h1>
          <p className="section-subheading mx-auto">
            Sie können Ihr Gerät bequem per Post an uns senden. Füllen Sie das Formular aus 
            und erhalten Sie Versandhinweise und ein Versandlabel.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="space-y-6 lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="card"
              >
                <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-gray-900">
                  <MapPin className="h-5 w-5 text-primary-500" />
                  Ihre Adresse
                </h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label className="mb-1 block text-sm font-medium text-gray-700">Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-200"
                      placeholder="Max Mustermann"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-sm font-medium text-gray-700">E-Mail *</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-200"
                      placeholder="max@beispiel.de"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-sm font-medium text-gray-700">Telefon</label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-200"
                      placeholder="+49 123 456 78"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="mb-1 block text-sm font-medium text-gray-700">Straße & Hausnummer *</label>
                    <input
                      type="text"
                      required
                      value={formData.street}
                      onChange={(e) => setFormData({ ...formData, street: e.target.value })}
                      className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-200"
                      placeholder="Musterstraße 1"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-sm font-medium text-gray-700">PLZ *</label>
                    <input
                      type="text"
                      required
                      value={formData.zip}
                      onChange={(e) => setFormData({ ...formData, zip: e.target.value })}
                      className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-200"
                      placeholder="12345"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-sm font-medium text-gray-700">Ort *</label>
                    <input
                      type="text"
                      required
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-200"
                      placeholder="Musterstadt"
                    />
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="card"
              >
                <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-gray-900">
                  <Smartphone className="h-5 w-5 text-primary-500" />
                  Gerätedaten
                </h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-sm font-medium text-gray-700">Hersteller *</label>
                    <select
                      required
                      value={formData.manufacturer}
                      onChange={(e) => setFormData({ ...formData, manufacturer: e.target.value })}
                      className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-200"
                    >
                      <option value="">Bitte wählen...</option>
                      {manufacturers.map((m) => (
                        <option key={m} value={m}>{m}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="mb-1 block text-sm font-medium text-gray-700">Modell *</label>
                    <input
                      type="text"
                      required
                      value={formData.model}
                      onChange={(e) => setFormData({ ...formData, model: e.target.value })}
                      className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-200"
                      placeholder="z.B. iPhone 14 Pro"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-sm font-medium text-gray-700">IMEI (optional)</label>
                    <input
                      type="text"
                      value={formData.imei}
                      onChange={(e) => setFormData({ ...formData, imei: e.target.value })}
                      className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-200"
                      placeholder="15-stellige Nummer (*#06#)"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-sm font-medium text-gray-700">Zustand</label>
                    <select
                      value={formData.condition}
                      onChange={(e) => setFormData({ ...formData, condition: e.target.value })}
                      className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-200"
                    >
                      <option value="">Bitte wählen...</option>
                      <option value="gut">Gut (nur der gemeldete Defekt)</option>
                      <option value="mittel">Mittel (leichte Gebrauchsspuren)</option>
                      <option value="schlecht">Schlecht (mehrere Defekte)</option>
                    </select>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="card"
              >
                <h2 className="mb-4 text-lg font-semibold text-gray-900">Fehlerbeschreibung</h2>
                <div className="mb-4">
                  <label className="mb-2 block text-sm font-medium text-gray-700">Häufige Probleme (Mehrfachauswahl möglich)</label>
                  <div className="flex flex-wrap gap-2">
                    {commonIssues.map((issue) => (
                      <button
                        key={issue}
                        type="button"
                        onClick={() => toggleIssue(issue)}
                        className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-all ${
                          selectedIssues.includes(issue)
                            ? 'border-primary-500 bg-primary-50 text-primary-600'
                            : 'border-gray-200 text-gray-600 hover:border-gray-300'
                        }`}
                      >
                        {selectedIssues.includes(issue) && <Check className="mr-1 inline h-3 w-3" />}
                        {issue}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">Detaillierte Beschreibung *</label>
                  <textarea
                    required
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows={4}
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-200"
                    placeholder="Beschreiben Sie den Defekt so genau wie möglich..."
                  />
                </div>
              </motion.div>
            </div>

            <div className="space-y-6">
              <div className="card sticky top-24">
                <h3 className="mb-4 font-semibold text-gray-900">So funktioniert's</h3>
                <div className="space-y-4">
                  {[
                    { step: '1', title: 'Formular ausfüllen', desc: 'Geben Sie Ihre Daten und den Defekt ein.' },
                    { step: '2', title: 'Versandlabel drucken', desc: 'Laden Sie das kostenlose Versandlabel herunter.' },
                    { step: '3', title: 'Gerät versenden', desc: 'Verpacken Sie Ihr Gerät sicher und senden Sie es ab.' },
                    { step: '4', title: 'Reparatur & Rückversand', desc: 'Wir reparieren und senden es zurück.' },
                  ].map((item) => (
                    <div key={item.step} className="flex gap-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-500 text-sm font-bold text-white">
                        {item.step}
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-gray-900">{item.title}</div>
                        <div className="text-xs text-gray-500">{item.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>

                <hr className="my-4" />

                <div className="flex items-start gap-2">
                  <input
                    type="checkbox"
                    required
                    id="consent"
                    checked={formData.consent}
                    onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
                    className="mt-1 h-4 w-4 rounded border-gray-300"
                  />
                  <label htmlFor="consent" className="text-xs text-gray-600">
                    Ich stimme der Verarbeitung meiner Daten gemäß der Datenschutzerklärung zu und akzeptiere die AGB. *
                  </label>
                </div>

                <button type="submit" className="btn-primary mt-4 w-full justify-center">
                  <Send className="h-5 w-5" />
                  Einsendung absenden
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}
