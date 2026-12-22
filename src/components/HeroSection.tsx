import { Star, CheckCircle2, ArrowRight, Calendar } from 'lucide-react';
import { IMAGES } from '../data/clinicData';

export function HeroSection() {
  return (
    <section className="mx-auto max-w-[1280px] px-5 pb-16 pt-10 sm:px-8 lg:pt-14">
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left column */}
        <div className="lg:col-span-6">
          <h1 className="font-display text-4xl font-semibold leading-[1.08] tracking-tight text-[#0b2e26] sm:text-5xl lg:text-[54px]">
            Physical therapy for hypermobility, POTS and sports injuries.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#3d4f48] sm:text-lg">
            Two specialist clinics in Utah, plus virtual care wherever you are in the world. We
            measure progress in what your body can do, not in how hard you pushed.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#book"
              className="inline-flex items-center gap-2 rounded-full bg-[#0b4a3b] px-6 py-3.5 text-sm font-medium text-white transition hover:bg-[#0a4033]"
            >
              Book a free call
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#book"
              className="inline-flex items-center gap-2 rounded-full border border-[#b9c6b3] bg-white px-6 py-3.5 text-sm font-medium text-[#0b2e26] transition hover:border-[#0b4a3b] hover:bg-[#eef1eb]"
            >
              Book an evaluation
            </a>
          </div>

          {/* Trust bar */}
          <div className="mt-8 border-t border-[#dce3d6] pt-6">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-0.5 text-[#1a7a61]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <span className="text-sm font-semibold text-[#0b2e26]">4.9</span>
                <span className="text-xs text-[#3d4f48]">from 300+ patient reviews</span>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {['Superbills for insurance', 'HSA and FSA accepted', 'Self-pay rates on request'].map(
                (badge) => (
                  <span
                    key={badge}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#eaefe6] px-3 py-1 text-xs font-medium text-[#0b4a3b]"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#1a7a61]" />
                    {badge}
                  </span>
                ),
              )}
            </div>
          </div>
        </div>

        {/* Right column visual */}
        <div className="relative lg:col-span-6">
          <div className="relative overflow-hidden rounded-3xl bg-[#dce3d6] shadow-xl">
            <img
              src={IMAGES.heroTreatment}
              alt="Dr. Hannah Cho supports a patient’s elbow as she slowly raises her arm overhead in a bright treatment room"
              className="h-[420px] w-full object-cover sm:h-[480px]"
            />

            {/* Top-left floating pill */}
            <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-white/95 px-3.5 py-2 text-xs font-medium text-[#0b2e26] shadow-md backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-[#4bd08a]" />
              <Calendar className="h-3.5 w-3.5 text-[#1a7a61]" />
              Next opening Thu 9:30 AM, Park City
            </div>

            {/* Bottom-right floating session card */}
            <div className="absolute bottom-4 left-4 right-4 rounded-2xl border border-white/20 bg-[#0b2e26]/90 p-4 text-white shadow-2xl backdrop-blur-md sm:left-auto sm:w-[320px]">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#1a7a61] text-xs font-semibold text-white">
                  HC
                </div>
                <div>
                  <p className="text-xs font-medium text-[#9bc35a]">Today’s session</p>
                  <p className="text-xs text-white/80">with Dr. Hannah Cho, 45 min</p>
                </div>
              </div>
              <div className="mt-3 rounded-xl bg-white/10 px-3 py-2.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-white">Overhead reach, slow tempo</span>
                  <span className="text-[#4bd08a]">Set 3 of 4</span>
                </div>
                <p className="mt-1 text-[11px] text-white/70">Paced for how you feel today</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Two-card specialty split */}
      <div className="mt-14 grid gap-6 md:grid-cols-2">
        <a
          href="#conditions"
          className="group relative overflow-hidden rounded-3xl bg-[#0b2e26] p-7 text-white transition hover:bg-[#0a4033] sm:p-8"
        >
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div className="max-w-md">
              <span className="inline-block rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-[#9bc35a]">
                Complex and chronic
              </span>
              <h2 className="mt-4 font-display text-2xl font-semibold sm:text-3xl">
                EDS, hypermobility or POTS
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-white/80">
                Paced, specialist care for joints that won’t stay put and bodies that crash after
                effort.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {['hEDS', 'HSD', 'POTS', 'Dysautonomia'].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-white/90"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-[#4bd08a] group-hover:underline">
                Explore complex care
                <ArrowRight className="h-4 w-4" />
              </span>
            </div>
          </div>
        </a>

        <a
          href="#conditions"
          className="group relative overflow-hidden rounded-3xl border border-[#dce3d6] bg-[#eef1eb] transition hover:border-[#5e9c7e]"
        >
          <div className="grid h-full sm:grid-cols-12">
            <div className="flex flex-col justify-between p-7 sm:col-span-7 sm:p-8">
              <div>
                <span className="inline-block rounded-full bg-[#eaf6cf] px-3 py-1 text-xs font-medium text-[#0b4a3b]">
                  Sports rehab
                </span>
                <h2 className="mt-4 font-display text-2xl font-semibold text-[#0b2e26] sm:text-3xl">
                  Long run: 25 km, pain-free
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#3d4f48]">
                  Week 12 of Ana’s return-to-run plan. Evidence-led strength, gait, and return-to-sport
                  milestones.
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-[#0b4a3b] group-hover:underline">
                Explore sports rehab
                <ArrowRight className="h-4 w-4" />
              </span>
            </div>
            <div className="sm:col-span-5">
              <img
                src={IMAGES.sportsRunner}
                alt="Ana runs mid-stride along a dirt trail in the Wasatch foothills"
                className="h-56 w-full object-cover sm:h-full"
              />
            </div>
          </div>
        </a>
      </div>
    </section>
  );
}
