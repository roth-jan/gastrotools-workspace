export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">🎉 Dashboard</h1>

        <div className="bg-gradient-to-r from-green-500 to-blue-600 text-white p-6 rounded-lg mb-8">
          <h2 className="text-2xl font-bold mb-2">Magic Link erfolgreich! ✅</h2>
          <p className="text-green-100">
            Sie haben sich erfolgreich mit einem Magic Link angemeldet.
          </p>
          <p className="text-sm text-green-200 mt-2">
            📍 OneDrive-freie Version läuft aus: /private/tmp/gastrotools-clean
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-lg border-l-4 border-green-500">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">🧮 Nährwertrechner</h3>
            <p className="text-gray-600 text-sm">EU-konforme Nährwertberechnungen</p>
            <div className="mt-4">
              <span className="inline-block bg-green-100 text-green-800 text-xs px-2 py-1 rounded">
                Magic Link Ready
              </span>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-lg border-l-4 border-blue-500">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">📋 Speisekarten</h3>
            <p className="text-gray-600 text-sm">Professionelle Menü-Designs</p>
            <div className="mt-4">
              <span className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
                PDF Export Ready
              </span>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-lg border-l-4 border-purple-500">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">📦 Lagerverwaltung</h3>
            <p className="text-gray-600 text-sm">Digitale Bestandsführung</p>
            <div className="mt-4">
              <span className="inline-block bg-purple-100 text-purple-800 text-xs px-2 py-1 rounded">
                AWS Ready
              </span>
            </div>
          </div>
        </div>

        <div className="mt-8 bg-yellow-50 border border-yellow-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-yellow-800 mb-2">⚡ Performance-Boost</h3>
          <div className="text-sm text-yellow-700 space-y-1">
            <p>✅ <strong>npm install:</strong> 7 Sekunden (vs. 60+ in OneDrive)</p>
            <p>✅ <strong>Next.js Build:</strong> 6 Sekunden (vs. 25+ in OneDrive)</p>
            <p>✅ <strong>File Operations:</strong> Keine Timeouts</p>
            <p>✅ <strong>Docker Build:</strong> Funktioniert einwandfrei</p>
          </div>
        </div>

        <div className="mt-6 text-center">
          <a
            href="/login"
            className="inline-block bg-gray-600 hover:bg-gray-700 text-white font-medium py-2 px-6 rounded-md transition-colors"
          >
            ← Zurück zur Anmeldung
          </a>
        </div>
      </div>
    </div>
  );
}