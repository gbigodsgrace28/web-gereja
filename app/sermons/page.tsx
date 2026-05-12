export default function SermonsPage() {
  const topics = ['Iman', 'Keluarga', 'Pemuda', 'Kesembuhan', 'Kepemimpinan']

  return (
    <section className="container">
      <div className="space-y-8">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-accent">Khotbah</p>
          <h1 className="mt-4 text-4xl font-bold text-primary">Kumpulan Khotbah & Renungan</h1>
          <p className="mt-4 text-slate-600">Temukan video khotbah, ringkasan, dan tema untuk pertumbuhan rohani jemaat.</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {topics.map((topic) => (
            <div key={topic} className="card">
              <p className="text-lg font-semibold text-primary">{topic}</p>
              <p className="mt-2 text-slate-600">Tema khotbah yang didedikasikan untuk penguatan iman dalam hidup sehari-hari.</p>
            </div>
          ))}
        </div>

        <div className="card">
          <p className="text-lg font-semibold text-primary">Fitur Khotbah</p>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-600">
            <li>Video khotbah</li>
            <li>Ringkasan singkat</li>
            <li>Filter speaker dan tanggal</li>
            <li>Pencarian tema rohani</li>
          </ul>
        </div>
      </div>
    </section>
  )
}
