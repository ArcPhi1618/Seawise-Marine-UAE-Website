import { sectionAnimation } from '@/config/animation';
import type { PageId } from '@/config/navigation';
import { COMPANY_STRENGTHS } from '@/content/company';
import { MARITIME_IMAGES } from '@/content/images';
import { SERVICE_DIVISIONS } from '@/content/services';
import { ArrowRight, CircleCheck } from 'lucide-react';
import { motion } from 'motion/react';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onRequestConsultation: (service?: string) => void;
}

function HeroSection() {
  return (
    <motion.section
      {...sectionAnimation}
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden maritime-grid"
    >
      {/* Cinematic Maritime Background Image with Multi-layer Matte Gradients */}
      <div className="absolute inset-0 z-0">
        <img
          src={MARITIME_IMAGES.heroShip}
          alt="Commercial container vessel at sea"
          className="w-full h-full object-cover object-center scale-105 transform motion-safe:transition-transform motion-safe:duration-10000 motion-safe:hover:scale-100 filter brightness-90"
          loading="eager"
        />
        {/* Multi-layered dark matte overlays */}
        <div className="absolute inset-0 bg-linear-to-r from-marine-canvas via-marine-canvas/90 to-marine-panel/80" />
        <div className="absolute inset-0 bg-linear-to-t from-marine-canvas via-transparent to-marine-canvas/85" />
        <div className="absolute inset-0 bg-marine-canvas/40" />
      </div>

      {/* Technical Linework Accents */}
      <div className="absolute inset-0 z-10 pointer-events-none border-x border-neutral-800/50 max-w-7xl mx-auto" />

      {/* Hero Content Box */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-3xl">
          {/* Primary Headline */}
          <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-[0.04em] uppercase leading-[1.12] mb-6">
            Professional &amp; Solutions-Focused Options
          </h1>

          {/* Supporting Text */}
          <p className="text-base sm:text-xl text-neutral-300 leading-relaxed font-semibold mb-8 max-w-2xl">
            Professional ship management, maritime trading, and marine services built on practical
            sea-going experience, technical expertise, and operational discipline.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
            <a
              href="#core-services"
              className="inline-flex items-center justify-center gap-3 px-8 py-3.5 bg-white hover:bg-neutral-200 text-neutral-950 text-xs font-display font-bold uppercase tracking-[0.2em] rounded-none shadow-xl transition-all hover:translate-y-px cursor-pointer border border-neutral-300"
            >
              <span>Explore Our Services</span>
            </a>
          </div>
        </div>
      </div>
    </motion.section>
  );
}

function IntroductionSection({ onNavigate }: { onNavigate: (page: PageId) => void }) {
  return (
    <motion.section
      {...sectionAnimation}
      className="py-20 lg:py-28 bg-marine-section border-y border-neutral-800 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-2">
              <span className="w-6 h-px bg-neutral-500"></span>
              <span className="text-xs font-tech font-bold uppercase tracking-widest text-neutral-300">
                SEAWISE MARINE
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white uppercase tracking-wider leading-tight">
              Practical Maritime Expertise.{' '}
              <span className="text-neutral-400 block">Reliable Solutions.</span>
            </h2>
            <div className="h-0.5 w-16 bg-neutral-400 mt-2"></div>
          </div>

          <div className="lg:col-span-7 space-y-6 text-neutral-300 text-xl">
            <p>
              <strong className="text-white font-semibold">Seawise Marine</strong> is a professional
              maritime company specializing in Ship Management, Maritime Trading, and Marine
              Services.
            </p>
            <p>
              Led and supported by experienced Marine Engineers, Captains, and maritime
              professionals, we provide practical, reliable, and cost-effective solutions to ship
              owners, operators, and maritime businesses.
            </p>
            <p>
              We combine practical sea-going experience, technical knowledge, operational
              discipline, and modern management practices to help our clients protect their vessels,
              optimize performance, control costs, and achieve long-term success.
            </p>

            <div className="pt-2">
              <button
                onClick={() => onNavigate('about')}
                className="inline-flex items-center gap-2 text-xs font-display font-bold uppercase tracking-[0.18em] text-white hover:text-neutral-200 border-b border-neutral-400 pb-1 hover:border-white transition-all cursor-pointer"
              >
                <span>Discover Seawise Marine</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}

function CoreServicesSection({ onNavigate }: { onNavigate: (page: PageId) => void }) {
  return (
    <motion.section
      {...sectionAnimation}
      id="core-services"
      className="py-20 lg:py-24 bg-marine-canvas"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-4">
          OUR SERVICES
        </h2>
        <p className="text-xl text-neutral-300 mb-10 max-w-2xl">
          Choose ongoing vessel management, equipment supply, or support for a specific technical
          assignment.
        </p>
        <div className="grid md:grid-cols-3 gap-8">
          {SERVICE_DIVISIONS.map((service) => (
            <article
              key={service.id}
              className="bg-marine-panel border border-neutral-800 p-7 flex flex-col hover:border-white"
            >
              <h3 className="font-display text-xl font-bold text-white mb-4 pb-3 border-b-2 capitalize">
                {service.title}
              </h3>
              <p className="text-base text-neutral-300 leading-relaxed mb-6 min-h-20">
                {service.description}
              </p>
              <ul className="list-disc pl-5 space-y-2 text-sm text-neutral-300 mb-6 pb-4 border-b-2 flex-1">
                {service.capabilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <button
                onClick={() => onNavigate(service.id)}
                className="mt-auto w-full px-4 py-3 border border-neutral-700 bg-linear-to-r from-neutral-800 to-neutral-900 hover:bg-neutral-800 text-white text-sm font-semibold cursor-pointer"
              >
                Explore {service.title}
              </button>
            </article>
          ))}
        </div>
      </div>
    </motion.section>
  );
}

function WhyChooseSection({ onNavigate }: { onNavigate: (page: PageId) => void }) {
  return (
    <motion.section
      {...sectionAnimation}
      className="py-20 lg:py-24 bg-marine-section border-y border-neutral-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-2xl pb-8">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-6">
            WHY CHOOSE SEAWISE MARINE?
          </h2>
        </div>

        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="space-y-8">
            <h3 className="font-display text-lg font-semibold italic leading-relaxed text-white">
              "Seawise Marine is not simply a service provider, but a dependable maritime partner
              combining technical knowledge, sea-going experience, and commercial understanding."
            </h3>

            {COMPANY_STRENGTHS.map((item) => {
              const splitAt = Math.ceil(item.brandpersonality.length / 2);
              const personalityColumns = [
                item.brandpersonality.slice(0, splitAt),
                item.brandpersonality.slice(splitAt),
              ];

              return (
                <article key={item.title}>
                  <div className="mb-8 flex min-h-32 w-full flex-col justify-center border border-neutral-700 bg-neutral-900 p-5">
                    <h3 className="font-display text-lg font-bold leading-snug text-neutral-300 sm:text-xl">
                      WHAT SEAWISE MARINE STANDS FOR:
                    </h3>
                    <p className="font-display text-lg font-semibold italic leading-snug text-neutral-300">
                      "PROFESSIONAL MARITIME EXPERTISE"
                    </p>
                  </div>

                  <h3 className="mb-4 font-display text-lg font-bold leading-snug text-neutral-300 sm:text-xl border-t-2 pt-8">
                    Our Brand Personality:
                  </h3>
                  <div className="grid grid-cols-1 gap-x-8 sm:grid-cols-2">
                    {personalityColumns.map((column, columnIndex) => (
                      <ul key={columnIndex} className="space-y-3">
                        {column.map((brandpersonality) => (
                          <li
                            key={brandpersonality}
                            className="flex items-start gap-3 text-neutral-300"
                          >
                            <CircleCheck
                              className="mt-0.5 h-4 w-4 shrink-0 text-neutral-400 text-lg"
                              aria-hidden="true"
                            />
                            <span>{brandpersonality}</span>
                          </li>
                        ))}
                      </ul>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>

          <div className="flex h-full items-center justify-center m-8">
            <div className="relative aspect-4/3 w-full overflow-hidden border-8 border-neutral-700">
              <img
                src={MARITIME_IMAGES.whySeawise}
                alt="Marine support vessel alongside at harbor"
                className="h-full w-full object-cover object-center brightness-90 transition-transform duration-1000 motion-safe:hover:scale-105"
                loading="lazy"
              />
            </div>
          </div>
        </div>

        <button
          onClick={() => onNavigate('why-seawise')}
          className="mt-10 text-sm font-semibold text-white underline underline-offset-4 hover:text-neutral-300 cursor-pointer"
        >
          Learn about our approach
        </button>
      </div>
    </motion.section>
  );
}

function ContactSection({
  onRequestConsultation,
}: {
  onRequestConsultation: (service?: string) => void;
}) {
  return (
    <motion.section
      {...sectionAnimation}
      className="py-16 bg-marine-footer border-t border-neutral-800 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-marine-panel border border-neutral-700 p-8 lg:p-12 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="max-w-2xl space-y-3 text-left">
            <span className="text-[10px] font-tech font-bold uppercase tracking-widest text-neutral-300">
              Partner with Seawise Marine
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-wider text-white">
              Discuss Your Maritime Requirements
            </h3>
            <p className="text-sm text-neutral-400">
              Tell us about your vessel, equipment needs, or technical project.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 w-full lg:w-auto">
            <button
              onClick={() => onRequestConsultation()}
              className="w-full sm:w-auto px-6 py-3.5 bg-white hover:bg-neutral-200 text-neutral-950 text-xs font-display font-bold uppercase tracking-[0.18em] transition-all cursor-pointer text-center border border-neutral-300"
            >
              Request a Consultation
            </button>
          </div>
        </div>
      </div>
    </motion.section>
  );
}

export function HomePage({ onNavigate, onRequestConsultation }: HomePageProps) {
  return (
    <div className="bg-marine-canvas text-neutral-100 selection:bg-neutral-700 selection:text-white overflow-x-hidden">
      <HeroSection />
      <IntroductionSection onNavigate={onNavigate} />
      <CoreServicesSection onNavigate={onNavigate} />
      <WhyChooseSection onNavigate={onNavigate} />
      <ContactSection onRequestConsultation={onRequestConsultation} />
    </div>
  );
}
