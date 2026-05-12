export default function EventsPage() {
  const events = [
    { title: 'Retreat Rohani', date: '25 Juni 2026', location: 'Gunung Santai' },
    { title: 'Natal Bersama', date: '24 Desember 2026', location: 'Gedung Serbaguna' },
    { title: 'Youth Camp', date: '15 Agustus 2026', location: 'Pantai Sejahtera' },
  ]

  return (
    <section className="container">
      <div className="space-y-8">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-accent">Event Gereja</p>
          <h1 className="mt-4 text-4xl font-bold text-primary">Acara & Kegiatan Rohani</h1>
          <p className="mt-4 text-slate-600">Informasi event resmi gereja untuk jemaat, keluarga, dan komunitas pemuda.</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {events.map((item) => (
            <div key={item.title} className="card">
              <p className="text-xl font-semibold text-primary">{item.title}</p>
              <p className="mt-2 text-slate-600">{item.date}</p>
              <p className="mt-1 text-sm text-slate-500">{item.location}</p>
            </div>
          ))}
        </div>

        <div className="card">
          <p className="text-lg font-semibold text-primary">Fitur Event</p>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-600">
            <li>Countdown acara</li>
            <li>Form pendaftaran</li>
            <li>Upload poster acara</li>
            <li>Reminder via WhatsApp / email</li>
          </ul>
        </div>
      </div>
    </section>
  )
}
