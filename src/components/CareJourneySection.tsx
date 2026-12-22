import { useState } from 'react';
import { Video, CheckCircle2, Mail, ArrowRight } from 'lucide-react';

type MoodKey = 'good' | 'okay' | 'flare';

const MOOD_PLANS: Record<
  MoodKey,
  {
    label: string;
    subtitle: string;
    items: { name: string; duration: string }[];
  }
> = {
  good: {
    label: 'Progressive loading, 45 min',
    subtitle: 'Full standing & stability session at target tempo',
    items: [
      { name: 'Dynamic joint warm-up', duration: '10 min' },
      { name: 'Standing balance & control', duration: '15 min' },
      { name: 'Progressive strength work', duration: '20 min' },
    ],
  },
  okay: {
    label: 'Balanced pacing, 40 min',
    subtitle: 'Split seated and supported standing with rest intervals',
    items: [
      { name: 'Mobility & gentle activation', duration: '10 min' },
      { name: 'Supported stability work', duration: '15 min' },
      { name: 'Breathing & cool-down', duration: '15 min' },
    ],
  },
  flare: {
    label: 'Seated program, 30 min, lower intensity',
    subtitle: 'Today’s session adjusted for your nervous system',
    items: [
      { name: 'Seated warm-up', duration: '10 min' },
      { name: 'Breathing and pacing', duration: '5 min' },
      { name: 'Gentle strength, lying down', duration: '15 min' },
    ],
  },
};

export function CareJourneySection() {
  const [mood, setMood] = useState<MoodKey>('flare');
  const activePlan = MOOD_PLANS[mood];

  return (
    <section className="border-y border-[#dce3d6] bg-[#eef1eb] py-16 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-semibold text-[#0b2e26] sm:text-4xl">
            Booking can feel like a big step.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#3d4f48] sm:text-lg">
            So here is exactly what happens, start to finish. Nothing that pushes your body past
            what it can handle that day.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {/* Step 1 */}
          <div className="flex flex-col justify-between rounded-3xl border border-[#dce3d6] bg-white p-7 sm:p-8">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-semibold text-[#5e9c7e]">01</span>
                <span className="rounded-full bg-[#eaefe6] px-3 py-1 text-xs font-medium text-[#0b4a3b]">
                  Step 1 · 15 min video call
                </span>
              </div>
              <h3 className="mt-4 font-display text-2xl font-semibold text-[#0b2e26]">
                A free call to get to know you
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#3d4f48]">
                Tell us what’s going on. We’ll be honest about whether we’re the right fit.
              </p>
            </div>

            <div className="mt-6 rounded-2xl bg-[#0b2e26] p-4 text-white">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1a7a61] text-xs font-semibold">
                    HC
                  </div>
                  <div>
                    <p className="text-xs font-semibold">Dr. Hannah Cho</p>
                    <p className="text-[11px] text-white/70">Private call · You</p>
                  </div>
                </div>
                <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-xs text-[#4bd08a]">
                  <Video className="h-3.5 w-3.5" />
                  14:32
                </div>
              </div>
            </div>
          </div>

          {/* Step 2 */}
          <div className="flex flex-col justify-between rounded-3xl border border-[#dce3d6] bg-white p-7 sm:p-8">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-semibold text-[#5e9c7e]">02</span>
                <span className="rounded-full bg-[#eaefe6] px-3 py-1 text-xs font-medium text-[#0b4a3b]">
                  Step 2 · 60 min in clinic or virtual
                </span>
              </div>
              <h3 className="mt-4 font-display text-2xl font-semibold text-[#0b2e26]">
                An evaluation at your pace
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#3d4f48]">
                A full assessment, with seated breaks whenever you need them.
              </p>
            </div>

            <div className="mt-6 rounded-2xl border border-[#dce3d6] bg-[#f7f8f5] p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#5e9c7e]">
                Today’s assessment
              </p>
              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {[
                  'History and goals',
                  'Joint stability check',
                  'Standing heart rate test',
                  'Strength and balance',
                  'Your goals, written down together',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-xs text-[#0b2e26]">
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#1a7a61]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Step 3 */}
          <div className="flex flex-col justify-between rounded-3xl border border-[#dce3d6] bg-white p-7 sm:p-8">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-semibold text-[#5e9c7e]">03</span>
                <span className="rounded-full bg-[#eaefe6] px-3 py-1 text-xs font-medium text-[#0b4a3b]">
                  Step 3 · Within 48 hours
                </span>
              </div>
              <h3 className="mt-4 font-display text-2xl font-semibold text-[#0b2e26]">
                A written plan you can follow
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#3d4f48]">
                Clear goals, a realistic timeline, and exercises you can still do on a bad day.
              </p>
            </div>

            <div className="mt-6 rounded-2xl border border-[#dce3d6] bg-[#f7f8f5] p-4">
              <div className="flex items-center justify-between border-b border-[#dce3d6] pb-2.5">
                <span className="text-xs font-semibold text-[#0b2e26]">Your plan, Maya</span>
                <span className="inline-flex items-center gap-1 text-[11px] text-[#1a7a61]">
                  <Mail className="h-3 w-3" />
                  Sent by email
                </span>
              </div>
              <div className="mt-3 space-y-2">
                {[
                  { goal: 'Stand for 30 minutes', time: 'Week 6' },
                  { goal: 'Walk to school and back', time: 'Month 4' },
                  { goal: 'Back to weekend hikes', time: 'Month 6' },
                ].map((row) => (
                  <div key={row.goal} className="flex items-center justify-between text-xs">
                    <span className="text-[#0b2e26]">{row.goal}</span>
                    <span className="rounded-full bg-[#eaf6cf] px-2.5 py-0.5 font-medium text-[#0b4a3b]">
                      {row.time}
                    </span>
                  </div>
                ))}
              </div>
              <p className="mt-3 border-t border-[#dce3d6] pt-2.5 text-[11px] text-[#3d4f48]">
                <strong>4 home exercises</strong> · 10 minutes a day, with a gentler version for bad
                days
              </p>
            </div>
          </div>

          {/* Step 4 Interactive */}
          <div className="flex flex-col justify-between rounded-3xl border border-[#dce3d6] bg-white p-7 sm:p-8">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-semibold text-[#5e9c7e]">04</span>
                <span className="rounded-full bg-[#eaefe6] px-3 py-1 text-xs font-medium text-[#0b4a3b]">
                  Step 4 · Weekly or as needed
                </span>
              </div>
              <h3 className="mt-4 font-display text-2xl font-semibold text-[#0b2e26]">
                Sessions that adapt to your week
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#3d4f48]">
                Every visit starts with how you feel today, flare or no flare, and the session
                changes to match.
              </p>
            </div>

            <div className="mt-6 rounded-2xl bg-[#0b2e26] p-4 text-white">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-medium text-white/80">How are you feeling today?</span>
                <div className="flex gap-1.5">
                  {(
                    [
                      ['good', 'Good day'],
                      ['okay', 'Okay'],
                      ['flare', 'Flare'],
                    ] as const
                  ).map(([key, label]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setMood(key)}
                      className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                        mood === key
                          ? 'bg-[#4bd08a] text-[#0b2e26]'
                          : 'bg-white/10 text-white/80 hover:bg-white/20'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-4 rounded-xl bg-white/10 p-3.5">
                <p className="text-xs font-semibold text-[#9bc35a]">{activePlan.label}</p>
                <p className="mt-0.5 text-[11px] text-white/70">{activePlan.subtitle}</p>
                <div className="mt-3 space-y-1.5 border-t border-white/10 pt-2.5">
                  {activePlan.items.map((ex) => (
                    <div key={ex.name} className="flex items-center justify-between text-xs">
                      <span>{ex.name}</span>
                      <span className="text-white/70">{ex.duration}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 text-center">
          <a
            href="#book"
            className="inline-flex items-center gap-2 rounded-full bg-[#0b4a3b] px-6 py-3.5 text-sm font-medium text-white transition hover:bg-[#0a4033]"
          >
            Book a free call
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
