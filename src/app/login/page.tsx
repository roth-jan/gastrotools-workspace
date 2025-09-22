'use client';

import { useState } from 'react';
import { useSearchParams } from 'next/navigation';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [linkSent, setLinkSent] = useState(false);
  const [demoLink, setDemoLink] = useState('');
  const [error, setError] = useState('');

  const searchParams = useSearchParams();
  const urlError = searchParams.get('error');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const response = await fetch('/api/auth/magic-link/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (data.success) {
        setLinkSent(true);
        if (data.demoLink) setDemoLink(data.demoLink);
      } else {
        setError(data.error);
      }
    } catch (error) {
      setError('Verbindungsfehler');
    } finally {
      setIsLoading(false);
    }
  };

  const errorMessages = {
    'missing-token': 'Magic Link Token fehlt',
    'invalid-token': 'Ungültiger Magic Link',
    'expired': 'Magic Link ist abgelaufen',
    'failed': 'Anmeldung fehlgeschlagen'
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-8">
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">🔗 Magic Link</h1>
          <p className="text-gray-600 mt-2">OneDrive-freie Version</p>
        </div>

        {(error || urlError) && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md">
            <p className="text-sm text-red-600">
              {error || errorMessages[urlError as keyof typeof errorMessages] || 'Fehler'}
            </p>
          </div>
        )}

        {linkSent && (
          <div className="mb-4 p-4 bg-green-50 border border-green-200 rounded-md">
            <h3 className="text-sm font-semibold text-green-800 mb-2">✅ Magic Link gesendet!</h3>
            <p className="text-sm text-green-700 mb-3">
              Prüfen Sie Ihr E-Mail-Postfach oder nutzen Sie den Demo-Link:
            </p>
            {demoLink && (
              <a
                href={demoLink}
                className="block w-full bg-green-600 hover:bg-green-700 text-white text-center py-2 px-4 rounded-md text-sm font-medium transition-colors"
              >
                🔗 Demo: Sofort anmelden
              </a>
            )}
          </div>
        )}

        {!linkSent && (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                E-Mail-Adresse
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
                placeholder="test@example.com"
              />
              <p className="mt-2 text-sm text-gray-500">
                Wir senden Ihnen einen sicheren Link (Demo: wird in Console angezeigt)
              </p>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white font-medium py-2 px-4 rounded-md transition-colors"
            >
              {isLoading ? '🔄 Wird gesendet...' : '🔗 Magic Link senden'}
            </button>
          </form>
        )}

        <div className="mt-6 text-center">
          <a href="/" className="text-sm text-blue-600 hover:text-blue-500">
            ← Zurück zur Startseite
          </a>
        </div>
      </div>
    </div>
  );
}