import { Shield } from 'lucide-react'

export default function Privacy() {
  return (
    <div className="py-12 md:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex items-center gap-3">
          <Shield className="h-8 w-8 text-primary-500" />
          <h1 className="text-3xl font-bold text-primary-500">Datenschutzerklärung</h1>
        </div>

        <div className="prose prose-gray max-w-none space-y-8">
          <section>
            <h2 className="text-xl font-semibold text-gray-900">1. Datenschutz auf einen Blick</h2>
            <h3 className="mt-4 text-lg font-medium text-gray-800">Allgemeine Hinweise</h3>
            <p className="text-gray-600">
              Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren personenbezogenen 
              Daten passiert, wenn Sie diese Website besuchen. Personenbezogene Daten sind alle Daten, mit denen 
              Sie persönlich identifiziert werden können.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900">2. Verantwortliche Stelle</h2>
            <div className="rounded-lg bg-gray-50 p-4 text-sm text-gray-600">
              <p>HandyFix Reparaturservice</p>
              <p>Musterstraße 1</p>
              <p>12345 Musterstadt</p>
              <p className="mt-2">Telefon: +49 123 456 78</p>
              <p>E-Mail: info@handyfix.de</p>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900">3. Datenerfassung auf dieser Website</h2>
            <h3 className="mt-4 text-lg font-medium text-gray-800">Cookies</h3>
            <p className="text-gray-600">
              Diese Website verwendet Cookies. Cookies sind kleine Textdateien, die auf Ihrem Rechner abgelegt 
              werden und die Ihr Browser speichert. Sie können Ihren Browser so einstellen, dass Sie über das 
              Setzen von Cookies informiert werden und Cookies nur im Einzelfall erlauben.
            </p>
            <p className="text-gray-600">
              Beim Besuch dieser Website werden Sie über ein Cookie-Banner über die Verwendung von Cookies 
              informiert und können Ihre Einwilligung erteilen oder ablehnen.
            </p>

            <h3 className="mt-4 text-lg font-medium text-gray-800">Kontaktformular / Terminbuchung</h3>
            <p className="text-gray-600">
              Wenn Sie uns per Kontaktformular oder Terminbuchung Anfragen zukommen lassen, werden Ihre Angaben 
              aus dem Formular inklusive der von Ihnen dort angegebenen Kontaktdaten zwecks Bearbeitung der 
              Anfrage und für den Fall von Anschlussfragen bei uns gespeichert. Diese Daten geben wir nicht 
              ohne Ihre Einwilligung weiter.
            </p>

            <h3 className="mt-4 text-lg font-medium text-gray-800">Geräteeinsendung</h3>
            <p className="text-gray-600">
              Bei der Nutzung unseres Einsendungsformulars werden folgende Daten erhoben: Name, Adresse, 
              E-Mail-Adresse, Telefonnummer, Gerätedaten (Hersteller, Modell, IMEI) und Fehlerbeschreibung. 
              Diese Daten werden ausschließlich zur Bearbeitung Ihres Reparaturauftrags verwendet und nach 
              Abschluss der Reparatur gemäß den gesetzlichen Aufbewahrungsfristen gespeichert.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900">4. Hosting</h2>
            <p className="text-gray-600">
              Diese Website wird bei einem externen Dienstleister gehostet (Hoster). Die personenbezogenen 
              Daten, die auf dieser Website erfasst werden, werden auf den Servern des Hosters gespeichert. 
              Hierbei kann es sich v. a. um IP-Adressen, Kontaktanfragen, Meta- und Kommunikationsdaten, 
              Vertragsdaten, Kontaktdaten, Namen, Websitezugriffe und sonstige Daten, die über eine Website 
              generiert werden, handeln.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900">5. Ihre Rechte</h2>
            <p className="text-gray-600">Sie haben jederzeit das Recht:</p>
            <ul className="mt-2 list-disc space-y-1 pl-6 text-gray-600">
              <li>Auskunft über Ihre bei uns gespeicherten Daten zu erhalten (Art. 15 DSGVO)</li>
              <li>Die Berichtigung unrichtiger Daten zu verlangen (Art. 16 DSGVO)</li>
              <li>Die Löschung Ihrer Daten zu verlangen (Art. 17 DSGVO)</li>
              <li>Die Einschränkung der Verarbeitung zu verlangen (Art. 18 DSGVO)</li>
              <li>Der Verarbeitung zu widersprechen (Art. 21 DSGVO)</li>
              <li>Datenübertragbarkeit zu verlangen (Art. 20 DSGVO)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900">6. SSL-Verschlüsselung</h2>
            <p className="text-gray-600">
              Diese Seite nutzt aus Sicherheitsgründen und zum Schutz der Übertragung vertraulicher Inhalte 
              eine SSL-Verschlüsselung. Eine verschlüsselte Verbindung erkennen Sie daran, dass die 
              Adresszeile des Browsers von "http://" auf "https://" wechselt und an dem Schloss-Symbol 
              in Ihrer Browserzeile.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900">7. Google Fonts (lokal)</h2>
            <p className="text-gray-600">
              Diese Website nutzt Google Fonts, die lokal eingebunden sind. Es findet keine Verbindung 
              zu Servern von Google statt. Ihre Daten werden nicht an Google übertragen.
            </p>
          </section>

          <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
            <p className="font-medium">Hinweis:</p>
            <p>
              Dies ist eine Muster-Datenschutzerklärung für Demonstrationszwecke. 
              Für den produktiven Einsatz sollte eine auf Ihr Unternehmen zugeschnittene 
              Datenschutzerklärung von einem Rechtsanwalt erstellt werden.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
