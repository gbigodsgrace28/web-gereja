export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white py-10">
      <div className="container grid gap-6 md:grid-cols-2">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">GBI God&apos;s Grace</p>
          <p className="mt-3 max-w-xl text-sm leading-7 text-slate-600">
            Website gereja modern dengan fokus informasi cepat, live streaming, acara, dan doa online untuk jemaat GBI God&apos;s Grace.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <p className="text-sm font-semibold text-slate-900">Alamat</p>
            <p className="mt-3 text-sm text-slate-600">Jl. DR Setia Budi No. 42, Ambon</p>
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-900">Kontak</p>
            <p className="mt-3 text-sm text-slate-600">WA: +62 812-3456-7890</p>
            <p className="mt-2 text-sm text-slate-600">Email: info@gbigodsgrace.or.id</p>
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-900">Sosial</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <a href="https://www.facebook.com/church.grace.940" target="_blank" rel="noreferrer" className="text-sm text-slate-600 underline">
                Facebook
              </a>
              <a href="https://www.instagram.com/gbigodsgrace" target="_blank" rel="noreferrer" className="text-sm text-slate-600 underline">
                Instagram
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
