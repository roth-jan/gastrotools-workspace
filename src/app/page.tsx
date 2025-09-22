import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 flex items-center justify-center p-8">
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8 text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">🍽️ GastroTools</h1>
        <p className="text-gray-600 mb-8">Ihr digitaler Küchenpartner</p>

        <div className="space-y-4">
          <Link
            href="/login"
            className="block w-full bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-4 rounded-md transition-colors"
          >
            🔗 Magic Link Anmeldung
          </Link>

          <Link
            href="/dashboard"
            className="block w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-md transition-colors"
          >
            📊 Dashboard (Demo)
          </Link>
        </div>

        <div className="mt-8 p-4 bg-green-50 border border-green-200 rounded-md">
          <h3 className="text-sm font-semibold text-green-800 mb-2">✨ OneDrive-frei!</h3>
          <p className="text-sm text-green-700">
            Diese Version läuft deutlich schneller außerhalb von OneDrive.
          </p>
        </div>

        <div className="mt-4 text-xs text-gray-500">
          <p>📍 Arbeitsverzeichnis: /private/tmp/gastrotools-clean</p>
          <p>⚡ Blitzschnelle Performance</p>
        </div>
      </div>
    </div>
  );
}