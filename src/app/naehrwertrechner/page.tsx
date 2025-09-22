export default function Naehrwertrechner() {
  return (
    <div style={{padding: '2rem', maxWidth: '800px', margin: '0 auto'}}>
      <h1 style={{fontSize: '2rem', marginBottom: '1rem', color: '#1f2937'}}>
        🧮 Nährwertrechner
      </h1>

      <div style={{background: 'white', padding: '2rem', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)'}}>
        <h2 style={{fontSize: '1.5rem', marginBottom: '1rem', color: '#059669'}}>
          EU-konforme Nährwertberechnung
        </h2>

        <div style={{background: '#f0fdf4', padding: '1rem', borderRadius: '6px', border: '1px solid #bbf7d0'}}>
          <p style={{margin: 0, color: '#166534'}}>
            ✅ Magic Link System integriert<br/>
            ✅ OneDrive-freie Version<br/>
            ✅ Blitzschnelle Performance<br/>
            ✅ AWS SES ready
          </p>
        </div>

        <div style={{marginTop: '2rem'}}>
          <label style={{display: 'block', marginBottom: '0.5rem', fontWeight: 'bold'}}>
            Zutat hinzufügen:
          </label>
          <input
            type="text"
            placeholder="z.B. Tomaten, 100g"
            style={{
              width: '100%',
              padding: '0.75rem',
              border: '1px solid #d1d5db',
              borderRadius: '6px',
              fontSize: '1rem'
            }}
          />
          <button
            style={{
              marginTop: '1rem',
              background: '#059669',
              color: 'white',
              padding: '0.75rem 1.5rem',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
              fontWeight: 'bold'
            }}
          >
            ➕ Hinzufügen
          </button>
        </div>

        <div style={{marginTop: '2rem', textAlign: 'center'}}>
          <a href="/" style={{color: '#2563eb', textDecoration: 'none'}}>
            ← Zurück zur Startseite
          </a>
        </div>
      </div>
    </div>
  );
}