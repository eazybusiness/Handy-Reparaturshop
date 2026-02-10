import { FileText } from 'lucide-react'

export default function Imprint() {
  return (
    <div className="py-12 md:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex items-center gap-3">
          <FileText className="h-8 w-8 text-primary-500" />
          <h1 className="text-3xl font-bold text-primary-500">Impressum</h1>
        </div>

        <div className="prose prose-gray max-w-none space-y-8">
          <section>
            <h2 className="text-xl font-semibold text-gray-900">Angaben gemäß § 5 TMG</h2>
            <div className="rounded-lg bg-gray-50 p-4 text-gray-600">
              <p className="font-semibold">HandyFix Reparaturservice</p>
              <p>Max Mustermann</p>
              <p>Musterstraße 1</p>
              <p>12345 Musterstadt</p>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900">Kontakt</h2>
            <div className="rounded-lg bg-gray-50 p-4 text-gray-600">
              <p>Telefon: +49 123 456 78</p>
              <p>E-Mail: info@handyfix.de</p>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900">Umsatzsteuer-ID</h2>
            <p className="text-gray-600">
              Umsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz:<br />
              DE 123 456 789
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900">Berufsbezeichnung und berufsrechtliche Regelungen</h2>
            <p className="text-gray-600">
              Berufsbezeichnung: Elektronik-Reparaturservice<br />
              Zuständige Kammer: Handwerkskammer Musterstadt
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900">EU-Streitschlichtung</h2>
            <p className="text-gray-600">
              Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit:{' '}
              <a
                href="https://ec.europa.eu/consumers/odr/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-500 underline hover:text-primary-600"
              >
                https://ec.europa.eu/consumers/odr/
              </a>
            </p>
            <p className="text-gray-600">
              Unsere E-Mail-Adresse finden Sie oben im Impressum.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900">Verbraucherstreitbeilegung / Universalschlichtungsstelle</h2>
            <p className="text-gray-600">
              Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer 
              Verbraucherschlichtungsstelle teilzunehmen.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900">Haftung für Inhalte</h2>
            <p className="text-gray-600">
              Als Diensteanbieter sind wir gemäß § 7 Abs.1 TMG für eigene Inhalte auf diesen Seiten 
              nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind wir als 
              Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde 
              Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige 
              Tätigkeit hinweisen.
            </p>
          </section>

          <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
            <p className="font-medium">Hinweis:</p>
            <p>
              Dies ist ein Muster-Impressum für Demonstrationszwecke. 
              Für den produktiven Einsatz müssen die Angaben durch Ihre tatsächlichen 
              Unternehmensdaten ersetzt werden.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
