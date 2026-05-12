import Image from 'next/image'

const photos = Array.from({ length: 49 }, (_, index) => `/photos/photo${String(index + 1).padStart(3, '0')}.jpeg`)

export default function GalleryPage() {
  return (
    <section className="container py-16">
      <div className="space-y-8">
        <div className="text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-accent">Galeri</p>
          <h1 className="mt-4 text-4xl font-bold text-primary">Foto Kegiatan & Ibadah</h1>
          <p className="mt-4 text-slate-600">Dokumentasi asli dari berbagai pelayanan gereja, ibadah raya, doa syafaat, dan persekutuan jemaat.</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {photos.map((src) => (
            <div key={src} className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm transition duration-500 hover:-translate-y-1 hover:shadow-lg">
              <div className="relative aspect-[4/3] w-full">
                <Image src={src} fill alt="Galeri Gereja" className="object-cover" />
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-[2rem] bg-primary/5 p-8 text-slate-700 shadow-sm">
          <h2 className="text-2xl font-bold text-primary">Galeri Gereja</h2>
          <p className="mt-4 leading-7">Semua foto ini berasal dari dokumentasi kegiatan ibadah, pujian, doa, dan pelayanan komunitas di GBI God&apos;s Grace. Gunakan halaman ini untuk menampilkan peristiwa terbaru secara visual.</p>
        </div>
      </div>
    </section>
  )
}
