import { useState } from 'react';
import { Check, Phone, ArrowRight } from 'lucide-react';
import { IMAGES } from '../data/clinicData';

type BookTab = 'free-call' | 'evaluation' | 'message';

export function BookingAndFooter() {
  const [tab, setTab] = useState<BookTab>('free-call');
  const [bestTime, setBestTime] = useState<'Morning' | 'Afternoon' | 'Evening'>('Morning');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <>
      {/* Conversion Section */}
      <section id="book" className="bg-[#0b2e26] py-16 text-white sm:py-24">
        <div className="mx-auto grid max-w-[1280px] items-center gap-10 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="font-display text-3xl font-semibold leading-tight sm:text-4xl">
              Start with a conversation.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/80">
              A free 15-minute call, no commitment. We’ll tell you honestly if we’re the right fit.
            </p>
            <p className="mt-3 text-sm text-[#9bc35a]">
              You’ll talk to Sam, our patient coordinator.
            </p>

            <div className="mt-8 rounded-2xl border border-white/15 bg-white/5 p-5">
              <p className="text-xs text-white/70">Prefer the phone?</p>
              <a
                href="tel:8015550142"
                className="mt-1 inline-flex items-center gap-2 font-display text-xl font-semibold text-white hover:text-[#4bd08a]"
              >
                <Phone className="h-4 w-4 text-[#4bd08a]" />
                (801) 555-0142
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-white p-7 text-[#0b2e26] shadow-xl sm:p-9">
              {/* Tabs */}
              <div className="inline-flex rounded-full bg-[#eef1eb] p-1">
                {(
                  [
                    ['free-call', 'Free call'],
                    ['evaluation', 'Evaluation'],
                    ['message', 'Message'],
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => {
                      setTab(key);
                      setSubmitted(false);
                    }}
                    className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                      tab === key
                        ? 'bg-[#0b4a3b] text-white'
                        : 'text-[#3d4f48] hover:text-[#0b2e26]'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <h3 className="mt-5 font-display text-2xl font-semibold">
                {tab === 'free-call' && 'Book a free 15‑min video call'}
                {tab === 'evaluation' && 'Book your 60‑min evaluation'}
                {tab === 'message' && 'Send a message to Sam'}
              </h3>
              <p className="mt-1 text-sm text-[#3d4f48]">
                We’ll email you available times and the video link
              </p>

              {submitted ? (
                <div className="mt-6 rounded-2xl bg-[#eaf6cf] p-6">
                  <p className="font-display text-lg font-semibold text-[#0b2e26]">
                    Thanks, {name} — we’ve received your request.
                  </p>
                  <p className="mt-1 text-sm text-[#3d4f48]">
                    We’ll email <strong>{email}</strong> with {bestTime.toLowerCase()} availability
                    within one business day.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div>
                    <p className="text-xs font-semibold text-[#0b2e26]">Best time for a call</p>
                    <div className="mt-2 grid grid-cols-3 gap-2">
                      {(['Morning', 'Afternoon', 'Evening'] as const).map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setBestTime(t)}
                          className={`rounded-xl border py-2 text-xs font-medium transition ${
                            bestTime === t
                              ? 'border-[#0b4a3b] bg-[#eaf6cf] text-[#0b2e26]'
                              : 'border-[#dce3d6] bg-[#f7f8f5] text-[#3d4f48]'
                          }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold text-[#0b2e26]">Name</label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="mt-1.5 w-full rounded-xl border border-[#dce3d6] bg-[#f7f8f5] px-3.5 py-2.5 text-sm focus:border-[#0b4a3b] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#0b2e26]">Email</label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="mt-1.5 w-full rounded-xl border border-[#dce3d6] bg-[#f7f8f5] px-3.5 py-2.5 text-sm focus:border-[#0b4a3b] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="rounded-2xl bg-[#f7f8f5] p-4">
                    <p className="text-xs font-semibold text-[#0b2e26]">On the call</p>
                    <ul className="mt-2 space-y-1.5 text-xs text-[#3d4f48]">
                      {[
                        'Whether we treat what you’re dealing with',
                        'Which clinician and clinic fit you best',
                        'What it costs, and what insurance covers',
                      ].map((pt) => (
                        <li key={pt} className="flex items-center gap-2">
                          <Check className="h-3.5 w-3.5 text-[#1a7a61]" />
                          {pt}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0b4a3b] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#0a4033]"
                  >
                    {tab === 'free-call' && 'Request my free call'}
                    {tab === 'evaluation' && 'Request an evaluation'}
                    {tab === 'message' && 'Send message'}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[#0b2e26] pb-10 pt-12 text-white">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid gap-10 border-b border-white/10 pb-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <img
                src={IMAGES.logoLight}
                alt="Kindsley Physical Therapy"
                className="h-7 w-auto"
              />
              <p className="mt-4 text-sm text-white/70">
                Sam, our patient coordinator, can help with insurance, scheduling or anything else.
                Replies within one business day.
              </p>
              <p className="mt-3 text-sm font-medium text-[#4bd08a]">(801) 555-0142</p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:col-span-4">
              <div>
                <p className="text-sm font-semibold">Park City</p>
                <p className="mt-1 text-xs text-white/70">1820 Prospector Ave, Suite 200</p>
                <p className="mt-1 text-xs text-white/70">Mon to Fri 7am–7pm, Sat 8am–1pm</p>
              </div>
              <div>
                <p className="text-sm font-semibold">Salt Lake City</p>
                <p className="mt-1 text-xs text-white/70">2140 S 1100 E, Suite 310</p>
                <p className="mt-1 text-xs text-white/70">Mon to Fri 7am–7pm, Sat 8am–1pm</p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 text-xs lg:col-span-4">
              <div className="space-y-2">
                <p className="font-semibold text-white/90">Care</p>
                <a href="#conditions" className="block text-white/70 hover:text-white">
                  Complex care
                </a>
                <a href="#conditions" className="block text-white/70 hover:text-white">
                  Sports rehab
                </a>
                <a href="#conditions" className="block text-white/70 hover:text-white">
                  Conditions
                </a>
                <a href="#clinics" className="block text-white/70 hover:text-white">
                  Virtual care
                </a>
              </div>
              <div className="space-y-2">
                <p className="font-semibold text-white/90">Practice</p>
                <a href="#team" className="block text-white/70 hover:text-white">
                  Team
                </a>
                <a href="#stories" className="block text-white/70 hover:text-white">
                  Patient stories
                </a>
                <a href="#clinics" className="block text-white/70 hover:text-white">
                  Clinics
                </a>
                <a href="#cost" className="block text-white/70 hover:text-white">
                  Cost and insurance
                </a>
              </div>
              <div className="space-y-2">
                <p className="font-semibold text-white/90">Contact</p>
                <a href="mailto:hello@kindsleypt.com" className="block text-white/70 hover:text-white">
                  hello@kindsleypt.com
                </a>
                <a href="#book" className="block text-white/70 hover:text-white">
                  Book an evaluation
                </a>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-white/60">
            <p>© 2026 Kindsley Physical Therapy</p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-white">
                Privacy
              </a>
              <a href="#" className="hover:text-white">
                Accessibility
              </a>
              <a href="#" className="hover:text-white">
                Patient rights
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
