import { useState } from 'react'
import { motion } from 'framer-motion'
import { Calendar, Clock, ChevronLeft, ChevronRight, Check, Phone, Mail, User } from 'lucide-react'

const services = [
  { id: 'display', name: 'Display-Reparatur', duration: '45–60 Min', price: 'ab 49 €' },
  { id: 'akku', name: 'Akku-Tausch', duration: '30–45 Min', price: 'ab 39 €' },
  { id: 'ladebuchse', name: 'Ladebuchse-Reparatur', duration: '30–45 Min', price: 'ab 39 €' },
  { id: 'kamera', name: 'Kamera-Reparatur', duration: '45–60 Min', price: 'ab 49 €' },
  { id: 'wasserschaden', name: 'Wasserschaden-Behandlung', duration: '60–120 Min', price: 'ab 59 €' },
  { id: 'software', name: 'Software-Reparatur', duration: '30–60 Min', price: 'ab 29 €' },
  { id: 'diagnose', name: 'Kostenlose Diagnose', duration: '15 Min', price: 'Kostenlos' },
]

const timeSlots = [
  '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
  '12:00', '12:30', '13:00', '13:30', '14:00', '14:30',
  '15:00', '15:30', '16:00', '16:30', '17:00', '17:30',
]

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate()
}

function getFirstDayOfMonth(year: number, month: number) {
  const day = new Date(year, month, 1).getDay()
  return day === 0 ? 6 : day - 1
}

const monthNames = [
  'Januar', 'Februar', 'März', 'April', 'Mai', 'Juni',
  'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember',
]

const dayNames = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So']

export default function Booking() {
  const today = new Date()
  const [step, setStep] = useState(1)
  const [selectedService, setSelectedService] = useState('')
  const [currentMonth, setCurrentMonth] = useState(today.getMonth())
  const [currentYear, setCurrentYear] = useState(today.getFullYear())
  const [selectedDate, setSelectedDate] = useState<number | null>(null)
  const [selectedTime, setSelectedTime] = useState('')
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', notes: '' })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const daysInMonth = getDaysInMonth(currentYear, currentMonth)
  const firstDay = getFirstDayOfMonth(currentYear, currentMonth)

  const isDateAvailable = (day: number) => {
    const date = new Date(currentYear, currentMonth, day)
    const dayOfWeek = date.getDay()
    if (dayOfWeek === 0) return false
    if (date < new Date(today.getFullYear(), today.getMonth(), today.getDate())) return false
    return true
  }

  const isTimeAvailable = (time: string) => {
    const hour = parseInt(time.split(':')[0])
    const dayOfWeek = new Date(currentYear, currentMonth, selectedDate || 1).getDay()
    if (dayOfWeek === 6 && hour >= 14) return false
    // Reason: Simulate some slots being taken to make the demo realistic
    const hash = ((selectedDate || 0) * 7 + hour) % 5
    return hash !== 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitted(true)
  }

  const prevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11)
      setCurrentYear(currentYear - 1)
    } else {
      setCurrentMonth(currentMonth - 1)
    }
    setSelectedDate(null)
    setSelectedTime('')
  }

  const nextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0)
      setCurrentYear(currentYear + 1)
    } else {
      setCurrentMonth(currentMonth + 1)
    }
    setSelectedDate(null)
    setSelectedTime('')
  }

  if (isSubmitted) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center px-4 py-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md text-center"
        >
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-accent-100">
            <Check className="h-10 w-10 text-accent-600" />
          </div>
          <h2 className="mb-4 text-2xl font-bold text-gray-900">Termin bestätigt!</h2>
          <p className="mb-2 text-gray-600">
            Vielen Dank, {formData.name}! Ihr Termin wurde erfolgreich gebucht.
          </p>
          <div className="mb-6 rounded-lg bg-gray-50 p-4 text-left">
            <p className="text-sm text-gray-600">
              <strong>Service:</strong> {services.find(s => s.id === selectedService)?.name}<br />
              <strong>Datum:</strong> {selectedDate}. {monthNames[currentMonth]} {currentYear}<br />
              <strong>Uhrzeit:</strong> {selectedTime} Uhr<br />
              <strong>E-Mail:</strong> {formData.email}
            </p>
          </div>
          <p className="text-sm text-gray-500">
            Eine Bestätigungs-E-Mail wurde an {formData.email} gesendet.
          </p>
          <p className="mt-4 text-xs text-gray-400 italic">
            (Demo – keine echte E-Mail versendet)
          </p>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="py-12 md:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <h1 className="section-heading">Termin buchen</h1>
          <p className="section-subheading mx-auto">
            Wählen Sie Ihren gewünschten Service, ein Datum und eine Uhrzeit.
          </p>
        </div>

        <div className="mb-8 flex items-center justify-center gap-2">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center gap-2">
              <div
                className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-semibold ${
                  step >= s ? 'bg-primary-500 text-white' : 'bg-gray-200 text-gray-500'
                }`}
              >
                {step > s ? <Check className="h-4 w-4" /> : s}
              </div>
              <span className={`hidden text-sm sm:inline ${step >= s ? 'font-medium text-gray-900' : 'text-gray-500'}`}>
                {s === 1 ? 'Service' : s === 2 ? 'Datum & Zeit' : 'Kontaktdaten'}
              </span>
              {s < 3 && <div className={`mx-2 h-px w-8 ${step > s ? 'bg-primary-500' : 'bg-gray-200'}`} />}
            </div>
          ))}
        </div>

        {step === 1 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h2 className="mb-4 text-xl font-semibold text-gray-900">Welchen Service benötigen Sie?</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {services.map((service) => (
                <button
                  key={service.id}
                  onClick={() => { setSelectedService(service.id); setStep(2) }}
                  className={`card cursor-pointer text-left transition-all ${
                    selectedService === service.id ? 'border-primary-500 ring-2 ring-primary-200' : ''
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold text-gray-900">{service.name}</h3>
                      <p className="text-sm text-gray-500">{service.duration}</p>
                    </div>
                    <span className="font-bold text-accent-600">{service.price}</span>
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <button onClick={() => setStep(1)} className="mb-4 flex items-center gap-1 text-sm text-primary-500 hover:text-primary-600">
              <ChevronLeft className="h-4 w-4" /> Zurück zur Service-Auswahl
            </button>

            <div className="grid gap-8 lg:grid-cols-2">
              <div className="card">
                <div className="mb-4 flex items-center justify-between">
                  <button onClick={prevMonth} className="rounded-lg p-2 hover:bg-gray-100">
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <h3 className="font-semibold text-gray-900">
                    {monthNames[currentMonth]} {currentYear}
                  </h3>
                  <button onClick={nextMonth} className="rounded-lg p-2 hover:bg-gray-100">
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>

                <div className="grid grid-cols-7 gap-1">
                  {dayNames.map((day) => (
                    <div key={day} className="py-2 text-center text-xs font-medium text-gray-500">
                      {day}
                    </div>
                  ))}
                  {Array.from({ length: firstDay }).map((_, i) => (
                    <div key={`empty-${i}`} />
                  ))}
                  {Array.from({ length: daysInMonth }).map((_, i) => {
                    const day = i + 1
                    const available = isDateAvailable(day)
                    const isSelected = selectedDate === day
                    return (
                      <button
                        key={day}
                        onClick={() => available && setSelectedDate(day)}
                        disabled={!available}
                        className={`rounded-lg py-2 text-sm transition-all ${
                          isSelected
                            ? 'bg-primary-500 font-semibold text-white'
                            : available
                            ? 'hover:bg-primary-50 hover:text-primary-500'
                            : 'cursor-not-allowed text-gray-300'
                        }`}
                      >
                        {day}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div>
                {selectedDate ? (
                  <div className="card">
                    <h3 className="mb-4 flex items-center gap-2 font-semibold text-gray-900">
                      <Clock className="h-5 w-5 text-primary-500" />
                      Verfügbare Zeiten am {selectedDate}. {monthNames[currentMonth]}
                    </h3>
                    <div className="grid grid-cols-3 gap-2">
                      {timeSlots.map((time) => {
                        const available = isTimeAvailable(time)
                        const isSelected = selectedTime === time
                        return (
                          <button
                            key={time}
                            onClick={() => available && setSelectedTime(time)}
                            disabled={!available}
                            className={`rounded-lg border px-3 py-2 text-sm font-medium transition-all ${
                              isSelected
                                ? 'border-primary-500 bg-primary-500 text-white'
                                : available
                                ? 'border-gray-200 hover:border-primary-300 hover:bg-primary-50'
                                : 'cursor-not-allowed border-gray-100 bg-gray-50 text-gray-300 line-through'
                            }`}
                          >
                            {time}
                          </button>
                        )
                      })}
                    </div>
                    {selectedTime && (
                      <button
                        onClick={() => setStep(3)}
                        className="btn-primary mt-6 w-full justify-center"
                      >
                        Weiter zu Kontaktdaten
                      </button>
                    )}
                  </div>
                ) : (
                  <div className="flex h-full items-center justify-center rounded-xl border-2 border-dashed border-gray-200 p-8">
                    <div className="text-center text-gray-400">
                      <Calendar className="mx-auto mb-3 h-12 w-12" />
                      <p>Bitte wählen Sie ein Datum</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <button onClick={() => setStep(2)} className="mb-4 flex items-center gap-1 text-sm text-primary-500 hover:text-primary-600">
              <ChevronLeft className="h-4 w-4" /> Zurück zur Terminauswahl
            </button>

            <div className="grid gap-8 lg:grid-cols-3">
              <div className="lg:col-span-2">
                <div className="card">
                  <h3 className="mb-6 text-xl font-semibold text-gray-900">Ihre Kontaktdaten</h3>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="mb-1 block text-sm font-medium text-gray-700">Name *</label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full rounded-lg border border-gray-300 py-3 pl-10 pr-4 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-200"
                          placeholder="Max Mustermann"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="mb-1 block text-sm font-medium text-gray-700">E-Mail *</label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full rounded-lg border border-gray-300 py-3 pl-10 pr-4 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-200"
                          placeholder="max@beispiel.de"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="mb-1 block text-sm font-medium text-gray-700">Telefon</label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                        <input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full rounded-lg border border-gray-300 py-3 pl-10 pr-4 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-200"
                          placeholder="+49 123 456 78"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="mb-1 block text-sm font-medium text-gray-700">Anmerkungen</label>
                      <textarea
                        value={formData.notes}
                        onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                        rows={3}
                        className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-200"
                        placeholder="z.B. Gerätemodell, Fehlerbeschreibung..."
                      />
                    </div>
                    <div className="flex items-start gap-2">
                      <input type="checkbox" required id="privacy" className="mt-1 h-4 w-4 rounded border-gray-300" />
                      <label htmlFor="privacy" className="text-xs text-gray-600">
                        Ich stimme der Verarbeitung meiner Daten gemäß der Datenschutzerklärung zu. *
                      </label>
                    </div>
                    <button type="submit" className="btn-primary w-full justify-center text-base">
                      <Check className="h-5 w-5" />
                      Termin verbindlich buchen
                    </button>
                  </form>
                </div>
              </div>

              <div className="card h-fit">
                <h3 className="mb-4 font-semibold text-gray-900">Zusammenfassung</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Service</span>
                    <span className="font-medium">{services.find(s => s.id === selectedService)?.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Datum</span>
                    <span className="font-medium">{selectedDate}. {monthNames[currentMonth]} {currentYear}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Uhrzeit</span>
                    <span className="font-medium">{selectedTime} Uhr</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Dauer</span>
                    <span className="font-medium">{services.find(s => s.id === selectedService)?.duration}</span>
                  </div>
                  <hr />
                  <div className="flex justify-between">
                    <span className="text-gray-500">Preis</span>
                    <span className="font-bold text-accent-600">{services.find(s => s.id === selectedService)?.price}</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}
