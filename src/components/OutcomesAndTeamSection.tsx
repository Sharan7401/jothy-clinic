import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { CLINICIANS, PATIENT_STORIES } from '../data/clinicData';

export function OutcomesAndTeamSection() {
  const [storyId, setStoryId] = useState(PATIENT_STORIES[0].id);
  const [clinicianId, setClinicianId] = useState(CLINICIANS[0].id);

  const story = PATIENT_STORIES.find((s) => s.id === storyId) ?? PATIENT_STORIES[0];
  const clinician = CLINICIANS.find((c) => c.id === clinicianId) ?? CLINICIANS[0];
  const maxVal = Math.max(...story.chartValues);

  return (
    <>
      {/* Patient Outcomes */}
      <section id="stories" className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 sm:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-display text-3xl font-semibold text-[#0b2e26] sm:text-4xl">
            Progress you can feel, measured at every visit.
          </h2>
          <div className="flex gap-2">
            {PATIENT_STORIES.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setStoryId(p.id)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  p.id === story.id
                    ? 'bg-[#0b4a3b] text-white'
                    : 'border border-[#dce3d6] bg-white text-[#0b2e26] hover:bg-[#eaefe6]'
                }`}
              >
                {p.name}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid overflow-hidden rounded-3xl border border-[#dce3d6] bg-white shadow-sm lg:grid-cols-12">
          {/* Metric Chart Side */}
          <div className="flex flex-col justify-between bg-[#0b2e26] p-7 text-white lg:col-span-6 sm:p-9">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#9bc35a]">
                  {story.metricTitle}
                </span>
                <span className="text-xs text-white/70">{story.metricSource}</span>
              </div>
              <p className="mt-1 text-sm text-white/80">{story.metricSubtitle}</p>

              <div className="mt-6 flex items-baseline gap-4">
                <div>
                  <p className="text-xs text-white/60">{story.startLabel}</p>
                  <p className="font-display text-2xl font-semibold text-white/80">
                    {story.startValue}
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 text-[#4bd08a]" />
                <div>
                  <p className="text-xs text-[#9bc35a]">{story.endLabel}</p>
                  <p className="font-display text-3xl font-semibold text-[#4bd08a]">
                    {story.endValue}
                  </p>
                </div>
              </div>
            </div>

            {/* Clean Bar Progression */}
            <div className="mt-8">
              <div className="grid h-36 grid-cols-5 items-end gap-3">
                {story.chartValues.map((val, idx) => {
                  const pct = Math.max(16, Math.round((val / maxVal) * 100));
                  const isLast = idx === story.chartValues.length - 1;
                  return (
                    <div key={story.timelineLabels[idx]} className="flex h-full flex-col justify-end">
                      <div
                        style={{ height: `${pct}%` }}
                        className={`w-full rounded-t-xl transition-all duration-300 ${
                          isLast ? 'bg-[#4bd08a]' : 'bg-white/20'
                        }`}
                      />
                    </div>
                  );
                })}
              </div>
              <div className="mt-2.5 grid grid-cols-5 gap-3 text-center text-[11px] text-white/70">
                {story.timelineLabels.map((lbl) => (
                  <span key={lbl}>{lbl}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Patient Story Side */}
          <div className="flex flex-col justify-between p-7 lg:col-span-6 sm:p-9">
            <div>
              <div className="overflow-hidden rounded-2xl bg-[#eef1eb]">
                <img
                  src={story.photo}
                  alt={story.photoAlt}
                  className="h-56 w-full object-cover"
                />
              </div>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-semibold text-[#0b2e26]">
                  {story.name}, {story.age} · {story.clinic}
                </p>
                <span className="rounded-full bg-[#eaf6cf] px-3 py-1 text-xs font-medium text-[#0b4a3b]">
                  {story.diagnosis}
                </span>
              </div>
              <blockquote className="mt-4 font-display text-xl font-medium leading-snug text-[#0b2e26]">
                {story.quote}
              </blockquote>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#eef1eb] pt-4">
              <a
                href="#book"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0b4a3b] hover:underline"
              >
                Book your first evaluation
                <ArrowRight className="h-4 w-4" />
              </a>
              <span className="text-xs text-[#3d4f48]">Shared with permission. Results vary.</span>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="border-t border-[#dce3d6] bg-[#eef1eb] py-16 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-semibold text-[#0b2e26] sm:text-4xl">
              The people who’ll treat you.
            </h2>
            <p className="mt-3 text-base text-[#3d4f48]">
              Every clinician here is a Doctor of Physical Therapy with a specialty. Pick someone
              to see who they are.
            </p>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            {/* Clinician Picker */}
            <div className="space-y-3 lg:col-span-5">
              {CLINICIANS.map((c) => {
                const active = c.id === clinician.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setClinicianId(c.id)}
                    className={`flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition ${
                      active
                        ? 'border-[#0b4a3b] bg-[#0b4a3b] text-white shadow-sm'
                        : 'border-[#dce3d6] bg-white text-[#0b2e26] hover:border-[#5e9c7e]'
                    }`}
                  >
                    <img
                      src={c.avatar}
                      alt={c.name}
                      className="h-12 w-12 shrink-0 rounded-full object-cover"
                    />
                    <div>
                      <p className="text-sm font-semibold">{c.name}</p>
                      <p
                        className={`text-xs ${
                          active ? 'text-[#9bc35a]' : 'text-[#3d4f48]'
                        }`}
                      >
                        {c.specialty}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Clinician Spotlight */}
            <div className="lg:col-span-7">
              <div className="grid h-full overflow-hidden rounded-3xl border border-[#dce3d6] bg-white shadow-sm sm:grid-cols-12">
                <div className="sm:col-span-6">
                  <img
                    src={clinician.photo}
                    alt={clinician.photoAlt}
                    className="h-64 w-full object-cover sm:h-full"
                  />
                </div>
                <div className="flex flex-col justify-between p-7 sm:col-span-6">
                  <div>
                    <span className="rounded-full bg-[#eaefe6] px-3 py-1 text-xs font-medium text-[#0b4a3b]">
                      {clinician.location}
                    </span>
                    <h3 className="mt-4 font-display text-2xl font-semibold text-[#0b2e26]">
                      {clinician.name}
                    </h3>
                    <p className="text-xs font-medium text-[#5e9c7e]">{clinician.credentials}</p>
                    <blockquote className="mt-4 text-base leading-relaxed text-[#3d4f48]">
                      “{clinician.quote}”
                    </blockquote>
                    <div className="mt-5">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#5e9c7e]">
                        Ask me about
                      </p>
                      <p className="mt-1 text-sm font-medium text-[#0b2e26]">
                        {clinician.specialty}
                      </p>
                    </div>
                  </div>
                  <a
                    href="#book"
                    className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-[#0b4a3b] px-5 py-3 text-xs font-semibold text-white transition hover:bg-[#0a4033]"
                  >
                    Book with {clinician.name.split(' ')[1]}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
