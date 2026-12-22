import { useState } from 'react';
import { MapPin, Clock, Globe, ChevronDown, ArrowRight, Phone } from 'lucide-react';
import { FAQS, IMAGES } from '../data/clinicData';

export function ClinicsCostFaqSection() {
  const [payMode, setPayMode] = useState<'insurance' | 'selfpay'>('insurance');
  const [insurer, setInsurer] = useState('');
  const [benefitsEmail, setBenefitsEmail] = useState('');
  const [benefitsSent, setBenefitsSent] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleBenefitsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!benefitsEmail.trim()) return;
    setBenefitsSent(true);
  };

  return (
    <>
      {/* Clinics Section */}
      <section id="clinics" className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 sm:py-24">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-semibold text-[#0b2e26] sm:text-4xl">
            Built to feel calm, before you even start.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#3d4f48]">
            Step-free entrances, quiet rooms and somewhere to sit everywhere. If getting here is
            hard, or you live far away, most sessions can happen virtually, from anywhere.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {/* Park City */}
          <div className="overflow-hidden rounded-3xl border border-[#dce3d6] bg-white">
            <img
              src={IMAGES.parkCityClinic}
              alt="The Park City clinic: a green front door with Kindsley lettering in a red-brick building"
              className="h-56 w-full object-cover"
            />
            <div className="p-7">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-2xl font-semibold text-[#0b2e26]">Park City</h3>
                  <p className="text-sm text-[#5e9c7e]">Prospector Square</p>
                </div>
                <a
                  href="#book"
                  className="rounded-full bg-[#0b4a3b] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0a4033]"
                >
                  Book in Park City
                </a>
              </div>
              <div className="mt-5 grid gap-4 border-t border-[#eef1eb] pt-5 sm:grid-cols-2">
                <div className="flex items-start gap-2.5 text-sm text-[#3d4f48]">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#1a7a61]" />
                  <div>
                    <p className="font-medium text-[#0b2e26]">1820 Prospector Ave, Suite 200</p>
                    <p>Park City, UT 84060</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5 text-sm text-[#3d4f48]">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#1a7a61]" />
                  <div>
                    <p>Mon to Fri, 7am to 7pm</p>
                    <p>Saturday, 8am to 1pm</p>
                  </div>
                </div>
              </div>
              <p className="mt-4 text-xs text-[#3d4f48]">
                Free lot behind the building. Step-free entrance, elevator.
              </p>
            </div>
          </div>

          {/* Salt Lake City */}
          <div className="overflow-hidden rounded-3xl border border-[#dce3d6] bg-white">
            <img
              src={IMAGES.saltLakeClinic}
              alt="The Salt Lake City clinic: an oak door with Kindsley lettering in a honey-brick building"
              className="h-56 w-full object-cover"
            />
            <div className="p-7">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-2xl font-semibold text-[#0b2e26]">
                    Salt Lake City
                  </h3>
                  <p className="text-sm text-[#5e9c7e]">Sugar House</p>
                </div>
                <a
                  href="#book"
                  className="rounded-full bg-[#0b4a3b] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0a4033]"
                >
                  Book in Salt Lake City
                </a>
              </div>
              <div className="mt-5 grid gap-4 border-t border-[#eef1eb] pt-5 sm:grid-cols-2">
                <div className="flex items-start gap-2.5 text-sm text-[#3d4f48]">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#1a7a61]" />
                  <div>
                    <p className="font-medium text-[#0b2e26]">2140 S 1100 E, Suite 310</p>
                    <p>Salt Lake City, UT 84106</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5 text-sm text-[#3d4f48]">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#1a7a61]" />
                  <div>
                    <p>Mon to Fri, 7am to 7pm</p>
                    <p>Saturday, 8am to 1pm</p>
                  </div>
                </div>
              </div>
              <p className="mt-4 text-xs text-[#3d4f48]">
                Validated garage parking. Quiet recovery room on site.
              </p>
            </div>
          </div>
        </div>

        {/* Virtual Care Banner */}
        <div className="mt-6 flex flex-col justify-between gap-6 rounded-3xl bg-[#eaf6cf] p-7 sm:flex-row sm:items-center sm:p-8">
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#0b4a3b] text-white">
              <Globe className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-xl font-semibold text-[#0b2e26]">
                Can’t make it in? Come virtually.
              </h3>
              <p className="mt-1 max-w-2xl text-sm text-[#3d4f48]">
                Virtual consultations for anyone, anywhere in the world, including your first
                evaluation. Same clinicians, same plan, from wherever you are.
              </p>
            </div>
          </div>
          <a
            href="#book"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#0b4a3b] px-5 py-3 text-xs font-semibold text-white hover:bg-[#0a4033]"
          >
            How virtual care works
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </section>

      {/* Cost & Insurance */}
      <section id="cost" className="border-y border-[#dce3d6] bg-[#eef1eb] py-16 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-semibold text-[#0b2e26] sm:text-4xl">
              Know your costs before your first visit.
            </h2>
            <p className="mt-3 text-base text-[#3d4f48]">
              Every insurance plan is different, so we check your benefits for you and give you a
              clear estimate before you book.
            </p>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            {/* Free Benefits Check Card */}
            <div className="rounded-3xl border border-[#dce3d6] bg-white p-7 lg:col-span-6 sm:p-8">
              <span className="rounded-full bg-[#eaf6cf] px-3 py-1 text-xs font-semibold text-[#0b4a3b]">
                Free benefits check
              </span>
              <h3 className="mt-4 font-display text-2xl font-semibold text-[#0b2e26]">
                Find out what you’ll pay.
              </h3>
              <p className="mt-2 text-sm text-[#3d4f48]">
                Tell us your plan and we’ll reply within one business day with your likely cost per
                visit.
              </p>

              <div className="mt-5 inline-flex rounded-full bg-[#eef1eb] p-1">
                <button
                  type="button"
                  onClick={() => setPayMode('insurance')}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                    payMode === 'insurance'
                      ? 'bg-[#0b4a3b] text-white'
                      : 'text-[#3d4f48] hover:text-[#0b2e26]'
                  }`}
                >
                  With insurance
                </button>
                <button
                  type="button"
                  onClick={() => setPayMode('selfpay')}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                    payMode === 'selfpay'
                      ? 'bg-[#0b4a3b] text-white'
                      : 'text-[#3d4f48] hover:text-[#0b2e26]'
                  }`}
                >
                  Paying myself
                </button>
              </div>

              {benefitsSent ? (
                <div className="mt-6 rounded-2xl bg-[#eaf6cf] p-5 text-sm text-[#0b2e26]">
                  <p className="font-semibold">Benefits request received.</p>
                  <p className="mt-1 text-xs text-[#3d4f48]">
                    Sam will email {benefitsEmail} within one business day with your estimated cost
                    per visit.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleBenefitsSubmit} className="mt-6 space-y-4">
                  {payMode === 'insurance' && (
                    <div>
                      <label className="block text-xs font-semibold text-[#0b2e26]">
                        Insurance provider
                      </label>
                      <select
                        value={insurer}
                        onChange={(e) => setInsurer(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#dce3d6] bg-[#f7f8f5] px-3.5 py-2.5 text-sm text-[#0b2e26] focus:border-[#0b4a3b] focus:outline-none"
                      >
                        <option value="">Choose your insurer</option>
                        <option value="SelectHealth">SelectHealth</option>
                        <option value="BlueCross BlueShield">BlueCross BlueShield</option>
                        <option value="Aetna / UnitedHealthcare">Aetna / UnitedHealthcare</option>
                        <option value="Other">Other or not sure</option>
                      </select>
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-semibold text-[#0b2e26]">Email</label>
                    <input
                      type="email"
                      required
                      value={benefitsEmail}
                      onChange={(e) => setBenefitsEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="mt-1.5 w-full rounded-xl border border-[#dce3d6] bg-[#f7f8f5] px-3.5 py-2.5 text-sm text-[#0b2e26] focus:border-[#0b4a3b] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-full bg-[#0b4a3b] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0a4033]"
                  >
                    {payMode === 'insurance' ? 'Check my coverage' : 'Send self-pay rates'}
                  </button>
                </form>
              )}
            </div>

            {/* How paying works */}
            <div className="rounded-3xl border border-[#dce3d6] bg-white p-7 lg:col-span-6 sm:p-8">
              <h3 className="font-display text-xl font-semibold text-[#0b2e26]">How paying works</h3>
              <div className="mt-5 divide-y divide-[#eef1eb]">
                {[
                  {
                    title: 'Your benefits, checked for you',
                    desc: 'We call your insurer and tell you what’s covered before you book.',
                  },
                  {
                    title: 'A superbill after every visit',
                    desc: 'We’re out of network, so you claim reimbursement directly from your insurer.',
                  },
                  {
                    title: 'HSA and FSA accepted',
                    desc: 'Use your health savings or flexible spending card, in clinic or virtually.',
                  },
                  {
                    title: 'Plans for longer care',
                    desc: 'Packages and ongoing plans for complex care, talked through on your free call.',
                  },
                  {
                    title: 'No surprise bills',
                    desc: 'You’ll know what a visit costs before it happens. Always.',
                  },
                ].map((item) => (
                  <div key={item.title} className="py-3.5 first:pt-0 last:pb-0">
                    <p className="text-sm font-semibold text-[#0b2e26]">{item.title}</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#3d4f48]">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="font-display text-3xl font-semibold text-[#0b2e26] sm:text-4xl">
              Asked before almost every first visit.
            </h2>

            <div className="mt-8 rounded-3xl border border-[#dce3d6] bg-[#eef1eb] p-6">
              <div className="flex items-center gap-3.5">
                <img
                  src={IMAGES.samCoordinator}
                  alt="Sam, patient coordinator"
                  className="h-14 w-14 rounded-2xl object-cover"
                />
                <div>
                  <span className="inline-block rounded-full bg-[#eaf6cf] px-2.5 py-0.5 text-[11px] font-medium text-[#0b4a3b]">
                    Usually replies within an hour
                  </span>
                  <p className="mt-1 text-sm font-semibold text-[#0b2e26]">
                    Sam, patient coordinator
                  </p>
                </div>
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold text-[#0b2e26]">
                Still not sure? Talk to Sam.
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#3d4f48]">
                Sam can check your insurance, walk you through the first visit and match you with
                the right clinician.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <a
                  href="#book"
                  className="rounded-full bg-[#0b4a3b] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0a4033]"
                >
                  Book a free call
                </a>
                <a
                  href="tel:8015550142"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0b2e26]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#1a7a61]" />
                  (801) 555-0142
                </a>
              </div>
            </div>
          </div>

          <div className="space-y-3 lg:col-span-7">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.question}
                  className="rounded-2xl border border-[#dce3d6] bg-white transition"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left"
                  >
                    <span className="text-sm font-semibold text-[#0b2e26] sm:text-base">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#5e9c7e] transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-[#eef1eb] px-6 py-4 text-sm leading-relaxed text-[#3d4f48]">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
