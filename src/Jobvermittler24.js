export default function Jobvermittler24() {
  return (
    <main className="min-h-screen bg-white text-gray-800 p-4">
      <header className="bg-gray-900 text-white p-6 rounded-2xl shadow-md">
        <h1 className="text-3xl font-bold">Jobvermittler24</h1>
        <p className="text-lg mt-2">Ihr Partner für Fachkräfte im Bau- und Elektrobereich</p>
      </header>

      <section className="mt-8">
        <h2 className="text-xl font-semibold mb-2">Für Hausverwaltungen & Bauleiter</h2>
        <p className="mb-4">Wir vermitteln qualifizierte Elektriker und Baustellenpersonal innerhalb von 48 Stunden – direkt aus der Region.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-gray-100 p-4 rounded-xl shadow">
            <h3 className="font-semibold text-lg">Ich suche Personal</h3>
            <form className="flex flex-col gap-2 mt-2">
              <input className="border p-2 rounded" type="text" placeholder="Firmenname" />
              <input className="border p-2 rounded" type="text" placeholder="Ansprechpartner" />
              <input className="border p-2 rounded" type="tel" placeholder="Telefonnummer" />
              <textarea className="border p-2 rounded" placeholder="Welche Fachkraft suchen Sie?"></textarea>
              <button className="bg-gray-900 text-white py-2 px-4 rounded mt-2">Anfrage senden</button>
            </form>
          </div>

          <div className="bg-gray-100 p-4 rounded-xl shadow">
            <h3 className="font-semibold text-lg">Ich biete mich an</h3>
            <form className="flex flex-col gap-2 mt-2">
              <input className="border p-2 rounded" type="text" placeholder="Name" />
              <input className="border p-2 rounded" type="text" placeholder="Qualifikation / Beruf" />
              <input className="border p-2 rounded" type="tel" placeholder="Telefonnummer" />
              <textarea className="border p-2 rounded" placeholder="Erfahrung oder Wunsch-Projekt"></textarea>
              <button className="bg-gray-900 text-white py-2 px-4 rounded mt-2">Kontakt senden</button>
            </form>
          </div>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-semibold mb-2">Warum Jobvermittler24?</h2>
        <ul className="list-disc list-inside text-gray-700">
          <li>Regionale Fachkräfte mit Erfahrung auf deutschen Baustellen</li>
          <li>Unkomplizierte Vermittlung & transparente Abwicklung</li>
          <li>Schnelle Verfügbarkeit, auch kurzfristig</li>
          <li>Persönlicher Kontakt – keine Callcenter</li>
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-semibold mb-4">Beispielprofil: Elektriker</h2>
        <div className="bg-gray-50 border border-gray-200 p-4 rounded-xl shadow-sm">
          <p><strong>Name:</strong> Marek S.</p>
          <p><strong>Beruf:</strong> Elektriker (Geselle)</p>
          <p><strong>Erfahrung:</strong> 7 Jahre, Schwerpunkt Rohbau, Kabelzug, Schaltschrank</p>
          <p><strong>Sprachen:</strong> Deutsch, Polnisch</p>
          <p><strong>Verfügbar ab:</strong> sofort (Vollzeit, kurzfristige Projekte möglich)</p>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-semibold mb-4">Kontakt</h2>
        <p className="mb-2">Telefon: <a href="tel:+491234567890" className="text-blue-600">+49 123 456 7890</a></p>
        <p className="mb-2">E-Mail: <a href="mailto:info@jobvermittler24.de" className="text-blue-600">info@jobvermittler24.de</a></p>
        <p className="mb-2">WhatsApp: <a href="https://wa.me/491234567890" className="text-blue-600">Chat starten</a></p>
      </section>

      <footer className="mt-16 text-center text-sm text-gray-500">
        <p>© 2025 Jobvermittler24 · Impressum & Datenschutz auf Anfrage</p>
      </footer>
    </main>
  );
}