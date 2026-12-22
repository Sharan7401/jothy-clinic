import { useState } from 'react';
import { ChevronDown, Menu, X, ArrowUpRight } from 'lucide-react';
import { CONDITIONS, IMAGES } from '../data/clinicData';

export function Navbar() {
  const [openMenu, setOpenMenu] = useState<'conditions' | 'clinics' | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-50 border-b border-[#dce3d6]/80 bg-[#f7f8f5]/90 backdrop-blur-md"
      onMouseLeave={() => setOpenMenu(null)}
    >
      <div className="mx-auto flex h-[72px] max-w-[1280px] items-center justify-between px-5 sm:px-8">
        <a href="#" className="flex items-center gap-2.5">
          <img
            src={IMAGES.logoDark}
            alt="Kindsley Physical Therapy"
            className="h-7 w-auto"
          />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex">
          <button
            type="button"
            onMouseEnter={() => setOpenMenu('conditions')}
            onClick={() => setOpenMenu(openMenu === 'conditions' ? null : 'conditions')}
            className="flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-medium text-[#0b2e26] transition hover:bg-[#eaefe6]"
          >
            Conditions
            <ChevronDown className="h-3.5 w-3.5 text-[#3d4f48]" />
          </button>

          <a
            href="#team"
            onMouseEnter={() => setOpenMenu(null)}
            className="rounded-full px-3.5 py-2 text-sm font-medium text-[#0b2e26] transition hover:bg-[#eaefe6]"
          >
            Team
          </a>

          <button
            type="button"
            onMouseEnter={() => setOpenMenu('clinics')}
            onClick={() => setOpenMenu(openMenu === 'clinics' ? null : 'clinics')}
            className="flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-medium text-[#0b2e26] transition hover:bg-[#eaefe6]"
          >
            Clinics
            <ChevronDown className="h-3.5 w-3.5 text-[#3d4f48]" />
          </button>

          <a
            href="#stories"
            onMouseEnter={() => setOpenMenu(null)}
            className="rounded-full px-3.5 py-2 text-sm font-medium text-[#0b2e26] transition hover:bg-[#eaefe6]"
          >
            Stories
          </a>

          <a
            href="#cost"
            onMouseEnter={() => setOpenMenu(null)}
            className="rounded-full px-3.5 py-2 text-sm font-medium text-[#0b2e26] transition hover:bg-[#eaefe6]"
          >
            Cost
          </a>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href="#book"
            className="inline-flex items-center gap-2 rounded-full bg-[#0b4a3b] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#0a4033]"
          >
            Book a free call
          </a>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#dce3d6] bg-white text-[#0b2e26] md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Desktop Mega Dropdown */}
      {openMenu === 'conditions' && (
        <div className="hidden border-t border-[#dce3d6] bg-[#f7f8f5] shadow-lg md:block">
          <div className="mx-auto grid max-w-[1280px] grid-cols-12 gap-6 px-8 py-6">
            <div className="col-span-8 grid grid-cols-2 gap-3">
              {CONDITIONS.map((c) => (
                <a
                  key={c.id}
                  href="#conditions"
                  onClick={() => setOpenMenu(null)}
                  className="group rounded-xl border border-transparent p-3 transition hover:border-[#dce3d6] hover:bg-white"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-[#0b2e26] group-hover:text-[#1a7a61]">
                      {c.name}
                    </span>
                    <span className="text-xs text-[#5e9c7e]">{c.num}</span>
                  </div>
                  <p className="mt-0.5 text-xs text-[#3d4f48]">{c.shortDesc}</p>
                </a>
              ))}
            </div>
            <div className="col-span-4 flex flex-col justify-between rounded-2xl bg-[#0b2e26] p-5 text-white">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-[#9bc35a]">
                  Ready when you are
                </p>
                <p className="mt-2 font-display text-lg font-medium leading-snug">
                  Start with a free 15-minute call, or book your first evaluation.
                </p>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <a
                  href="#book"
                  onClick={() => setOpenMenu(null)}
                  className="rounded-full bg-[#4bd08a] px-4 py-2 text-xs font-semibold text-[#0b2e26] transition hover:bg-[#9bc35a]"
                >
                  Book a free call
                </a>
                <a
                  href="#conditions"
                  onClick={() => setOpenMenu(null)}
                  className="inline-flex items-center gap-1 rounded-full border border-white/20 px-4 py-2 text-xs font-medium text-white hover:bg-white/10"
                >
                  See all conditions
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {openMenu === 'clinics' && (
        <div className="hidden border-t border-[#dce3d6] bg-[#f7f8f5] shadow-lg md:block">
          <div className="mx-auto grid max-w-[1280px] grid-cols-3 gap-4 px-8 py-6">
            <a
              href="#clinics"
              onClick={() => setOpenMenu(null)}
              className="rounded-2xl border border-[#dce3d6] bg-white p-4 transition hover:border-[#5e9c7e]"
            >
              <p className="text-sm font-semibold text-[#0b2e26]">Park City</p>
              <p className="mt-0.5 text-xs text-[#3d4f48]">Prospector Square · 1820 Prospector Ave</p>
            </a>
            <a
              href="#clinics"
              onClick={() => setOpenMenu(null)}
              className="rounded-2xl border border-[#dce3d6] bg-white p-4 transition hover:border-[#5e9c7e]"
            >
              <p className="text-sm font-semibold text-[#0b2e26]">Salt Lake City</p>
              <p className="mt-0.5 text-xs text-[#3d4f48]">Sugar House · 2140 S 1100 E</p>
            </a>
            <a
              href="#clinics"
              onClick={() => setOpenMenu(null)}
              className="rounded-2xl border border-[#dce3d6] bg-[#eaf6cf] p-4 transition hover:border-[#5e9c7e]"
            >
              <p className="text-sm font-semibold text-[#0b2e26]">Virtual care</p>
              <p className="mt-0.5 text-xs text-[#3d4f48]">Anywhere in the world · Video evals</p>
            </a>
          </div>
        </div>
      )}

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#dce3d6] bg-[#f7f8f5] px-5 py-5 md:hidden">
          <div className="flex flex-col gap-3">
            <a href="#conditions" onClick={() => setMobileOpen(false)} className="text-base font-medium text-[#0b2e26]">
              Conditions
            </a>
            <a href="#team" onClick={() => setMobileOpen(false)} className="text-base font-medium text-[#0b2e26]">
              Team
            </a>
            <a href="#clinics" onClick={() => setMobileOpen(false)} className="text-base font-medium text-[#0b2e26]">
              Clinics
            </a>
            <a href="#stories" onClick={() => setMobileOpen(false)} className="text-base font-medium text-[#0b2e26]">
              Stories
            </a>
            <a href="#cost" onClick={() => setMobileOpen(false)} className="text-base font-medium text-[#0b2e26]">
              Cost
            </a>
            <a
              href="#book"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex justify-center rounded-full bg-[#0b4a3b] px-5 py-3 text-sm font-medium text-white"
            >
              Book a free call
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
