export default function LivePage() {
  return (
    <section className="container">
      <div className="space-y-8">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-accent">Live Streaming</p>
          <h1 className="mt-4 text-4xl font-bold text-primary">Tonton Ibadah Online</h1>
          <p className="mt-4 text-slate-600">Saksikan live ibadah melalui Facebook Live, dengan preview streaming dan jadwal yang mudah diikuti.</p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.4fr_0.8fr]">
          <div className="rounded-[2rem] border border-slate-200 bg-black shadow-lg shadow-slate-900/10">
            <div className="relative overflow-hidden rounded-[2rem]">
              <div className="absolute left-6 top-6 flex items-center gap-2 rounded-full bg-rose-600 px-3 py-1 text-xs font-semibold uppercase tracking-[0.15em] text-white shadow-sm">
                <span className="h-2.5 w-2.5 rounded-full bg-white animate-pulse" />
                Live Sekarang
              </div>
              <div className="aspect-video h-full">
                <iframe
                  title="Facebook Live Preview"
                  src="https://www.facebook.com/plugins/video.php?href=https://www.facebook.com/church.grace.940/videos/"
                  className="h-full w-full"
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
            </div>
            <div className="p-6 bg-slate-950/95 text-white">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-300">Live Preview</p>
              <p className="mt-3 text-xl font-semibold">Saksikan sambutan jemaat dan ibadah secara langsung.</p>
              <p className="mt-3 text-sm leading-6 text-slate-300">Jika preview tidak muncul, silakan buka langsung di Facebook.</p>
              <a href="https://www.facebook.com/church.grace.940" target="_blank" rel="noreferrer" className="mt-5 inline-flex rounded-full bg-white px-5 py-3 text-sm font-semibold text-primary shadow-sm transition hover:bg-slate-100">
                Buka di Facebook
              </a>
            </div>
          </div>

          <div className="space-y-6">
            <div className="card animate-float">
              <p className="text-lg font-semibold text-primary">Jadwal Live</p>
              <p className="mt-3 text-slate-600">Minggu - 09:00 WIB, 18:30 WIB</p>
            </div>
            <div className="card">
              <p className="text-lg font-semibold text-primary">Streaming Lokal</p>
              <p className="mt-3 text-slate-600">Gunakan Facebook Live untuk menjangkau jemaat yang tidak dapat hadir secara langsung.</p>
            </div>
            <div className="card">
              <p className="text-lg font-semibold text-primary">Akses Arsip</p>
              <p className="mt-3 text-slate-600">Video ibadah sebelumnya tersedia sebagai materi penguatan rohani.</p>
            </div>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="card">
            <p className="text-lg font-semibold text-primary">Jadwal Live</p>
            <p className="mt-3 text-slate-600">Minggu - 09:00 WIB, 18:30 WIB</p>
          </div>
          <div className="card">
            <p className="text-lg font-semibold text-primary">Arsip Ibadah</p>
            <p className="mt-3 text-slate-600">Video ibadah sebelumnya akan tersedia untuk jemaat yang ingin menonton ulang.</p>
          </div>
          <div className="card">
            <p className="text-lg font-semibold text-primary">Facebook Live</p>
            <a href="https://www.facebook.com/church.grace.940" className="mt-3 text-slate-700 underline">
              church.grace.940
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
