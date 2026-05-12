'use client'

import { useState } from 'react'
import Link from 'next/link'

const navItems = [
  { label: 'Beranda', href: '/' },
  { label: 'Tentang', href: '/about' },
  { label: 'Jadwal', href: '/schedule' },
  { label: 'Pelayanan', href: '/ministry' },
  { label: 'Live', href: '/live' },
  { label: 'Event', href: '/events' },
  { label: 'Khotbah', href: '/sermons' },
  { label: 'Blog', href: '/blog' },
  { label: 'Donasi', href: '/donate' },
  { label: 'Kontak', href: '/contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/95 backdrop-blur-xl">
      <div className="container flex flex-wrap items-center justify-between gap-4 py-4">
        <Link href="/" className="flex items-center gap-4 text-white">
          <div className="flex h-12 w-12 items-center justify-center rounded-full border border-gold bg-slate-900 text-gold">
            G
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-gold">GBI GOD&apos;S GRACE</p>
            <p className="text-sm font-semibold">Gereja Bethel Indonesia</p>
          </div>
        </Link>

        <nav className="hidden flex-1 items-center justify-center gap-4 md:flex lg:gap-5">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm font-medium text-slate-200 transition hover:text-gold">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a href="https://wa.me/6281234567890" className="btn btn-primary hidden md:inline-flex">
            Hubungi WA
          </a>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="inline-flex items-center justify-center rounded-full border border-slate-700 bg-slate-900/80 px-4 py-2 text-sm font-semibold text-white transition hover:border-slate-500 md:hidden"
            aria-label="Buka menu"
          >
            Menu
          </button>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm md:hidden">
          <div className="absolute right-0 top-0 h-full w-4/5 max-w-sm bg-slate-950 px-6 py-8 shadow-2xl">
            <div className="flex items-center justify-between">
              <p className="text-lg font-semibold text-white">Menu</p>
              <button
                type="button"
                className="text-sm font-semibold text-slate-300"
                onClick={() => setOpen(false)}
                aria-label="Tutup menu"
              >
                Tutup
              </button>
            </div>
            <nav className="mt-8 flex flex-col gap-4">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-full border border-slate-700 bg-slate-900 px-4 py-3 text-sm font-medium text-white transition hover:border-gold hover:text-gold"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <a
              href="https://wa.me/6281234567890"
              className="mt-8 inline-flex w-full items-center justify-center rounded-full bg-gold px-5 py-3 text-sm font-semibold text-slate-950 shadow-sm"
            >
              Hubungi WA
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
