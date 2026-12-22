import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { CONDITIONS } from '../data/clinicData';

export function ConditionsSection() {
  const [selectedId, setSelectedId] = useState<string>(CONDITIONS[0].id);
  const selected = CONDITIONS.find((c) => c.id === selectedId) ?? CONDITIONS[0];

  const complexList = CONDITIONS.filter((c) => c.category === 'complex');
  const sportsList = CONDITIONS.filter((c) => c.category === 'sports');

  return (
    <>
      {/* Empathy / Validation Band */}
      <section className="border-y border-[#dce3d6] bg-[#eef1eb] py-16 sm:py-20">
        <div className="mx-auto grid max-w-[1280px] items-center gap-10 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-display text-3xl font-semibold leading-tight text-[#0b2e26] sm:text-4xl lg:text-[42px]">
              You were not <span className="text-[#1a7a61]">imagining it.</span>
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#3d4f48] sm:text-lg">
              Most people who find us have spent years hearing it’s anxiety, deconditioning, or that
              they’re “just flexible.” We start by believing you, then build a plan around how your
              body actually behaves.
            </p>
            <a
              href="#stories"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#0b4a3b] hover:underline"
            >
              Read patient stories
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-[#dce3d6] bg-white p-7 shadow-sm sm:p-8">
              <span className="font-display text-4xl leading-none text-[#4bd08a]">“</span>
              <blockquote className="mt-2 font-display text-lg font-medium leading-relaxed text-[#0b2e26] sm:text-xl">
                Four specialists told me it was in my head. Here, the first session was just
                listening.
              </blockquote>
              <div className="mt-5 border-t border-[#eef1eb] pt-4">
                <p className="text-sm font-semibold text-[#0b2e26]">Maya, 31</p>
                <p className="text-xs text-[#3d4f48]">hEDS and POTS, Park City clinic</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Conditions Explorer */}
      <section id="conditions" className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 sm:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-3xl font-semibold text-[#0b2e26] sm:text-4xl">
              Conditions we know inside out.
            </h2>
          </div>
          <a
            href="#book"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0b4a3b] hover:underline"
          >
            Book a free call to ask about yours
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Left selector list */}
          <div className="space-y-6 lg:col-span-6">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#5e9c7e]">
                Complex and chronic care
              </p>
              <div className="grid gap-2 sm:grid-cols-2">
                {complexList.map((item) => {
                  const active = item.id === selected.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedId(item.id)}
                      className={`flex items-center justify-between rounded-2xl border px-4 py-3.5 text-left transition ${
                        active
                          ? 'border-[#0b4a3b] bg-[#0b4a3b] text-white shadow-sm'
                          : 'border-[#dce3d6] bg-white text-[#0b2e26] hover:border-[#5e9c7e] hover:bg-[#eef1eb]'
                      }`}
                    >
                      <span className="text-sm font-medium">{item.name}</span>
                      <span
                        className={`text-xs font-mono ${
                          active ? 'text-[#9bc35a]' : 'text-[#5e9c7e]'
                        }`}
                      >
                        {item.num}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#5e9c7e]">
                Sports rehab and prevention
              </p>
              <div className="grid gap-2 sm:grid-cols-2">
                {sportsList.map((item) => {
                  const active = item.id === selected.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedId(item.id)}
                      className={`flex items-center justify-between rounded-2xl border px-4 py-3.5 text-left transition ${
                        active
                          ? 'border-[#0b4a3b] bg-[#0b4a3b] text-white shadow-sm'
                          : 'border-[#dce3d6] bg-white text-[#0b2e26] hover:border-[#5e9c7e] hover:bg-[#eef1eb]'
                      }`}
                    >
                      <span className="text-sm font-medium">{item.name}</span>
                      <span
                        className={`text-xs font-mono ${
                          active ? 'text-[#9bc35a]' : 'text-[#5e9c7e]'
                        }`}
                      >
                        {item.num}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right detail card */}
          <div className="lg:col-span-6">
            <div className="flex h-full flex-col justify-between rounded-3xl border border-[#dce3d6] bg-white p-7 shadow-sm sm:p-9">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-[#eaf6cf] px-3 py-1 text-xs font-semibold text-[#0b4a3b]">
                    {selected.num} · {selected.name}
                  </span>
                  <span className="text-xs font-medium text-[#3d4f48]">
                    Typical plan: <strong className="text-[#0b2e26]">{selected.typicalPlan}</strong>
                  </span>
                </div>

                <h3 className="mt-5 font-display text-2xl font-semibold leading-snug text-[#0b2e26]">
                  {selected.headline}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#3d4f48] sm:text-base">
                  {selected.description}
                </p>

                <div className="mt-6 border-t border-[#eef1eb] pt-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#5e9c7e]">
                    How we help
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {selected.howWeHelp.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-sm text-[#0b2e26]">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#eaf6cf] text-[#0b4a3b]">
                          <Check className="h-3 w-3" />
                        </span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#eef1eb] pt-5">
                <div>
                  <p className="text-xs text-[#3d4f48]">Usually seen by</p>
                  <p className="text-sm font-semibold text-[#0b2e26]">{selected.clinician}</p>
                </div>
                <a
                  href="#book"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0b4a3b] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#0a4033]"
                >
                  {selected.ctaLabel}
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
