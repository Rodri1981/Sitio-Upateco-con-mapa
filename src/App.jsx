import './App.css'

export default function App() {
  return (
    <main className="page">
      <h1>UPATECO - Ubicación</h1>
      <div className="map-wrapper">
        <iframe
          title="Mapa UPATECO"
          src="https://www.google.com/maps?q=UPATECO%20Salta&output=embed"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
    </main>
  )
}
