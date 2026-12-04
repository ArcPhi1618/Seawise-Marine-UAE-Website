import { sectionAnimation } from '@/config/animation';
import type { PageId } from '@/config/navigation';
import { ADDITIONAL_ACTIVITIES, COMPANY_STRENGTHS } from '@/content/company';
import { MARITIME_IMAGES } from '@/content/images';
import { motion } from 'motion/react';
import { Anchor, Compass, ShieldCheck } from 'lucide-react';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
  onRequestConsultation: (service?: string) => void;
}

function HeroSection() {
  return (
    <motion.section
      {...sectionAnimation}
      className="relative isolate overflow-visible border-b border-neutral-800 bg-linear-to-br from-gray-800 via-marine-canvas to-marine-canvas text-white"
    >
      <div className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 sm:pt-20 lg:px-8">
        <div className="grid items-start gap-10 pb-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h1 className="font-display text-4xl font-bold uppercase leading-tight sm:text-5xl lg:text-6xl">
              Maritime Experience.
              <span className="block text-neutral-400">Professional Management.</span>
            </h1>
          </div>

          <div className="max-w-xl pt-2">
            <div className="mb-5 flex gap-3 text-neutral-300" aria-hidden="true">
              <Anchor className="h-6 w-6" />
              <Compass className="h-6 w-6" />
              <ShieldCheck className="h-6 w-6" />
            </div>
            <p className="text-base leading-relaxed text-neutral-300 sm:text-lg">
              A UAE-based maritime enterprise specializing in Ship Management, Maritime Trading,
              and Marine Services. Led and supported by experienced Marine Engineers, Captains,
              and maritime professionals.
            </p>
            <a
              href="#why-seawise"
              className="mt-6 inline-flex border border-neutral-300 bg-white px-5 py-3 text-sm font-display font-bold uppercase tracking-[0.18em] text-neutral-950 transition hover:bg-neutral-200"
            >
              Our Expertise
            </a>
          </div>
        </div>

        <div className="relative z-10 mx-auto -mb-20 w-full max-w-6xl flex justify-center">
          <img
            src={MARITIME_IMAGES.cargoVessel}
            alt="Cargo vessel underway"
            className="aspect-16/7 w-4/5 border-8 border-neutral-700 object-cover shadow-2xl"
          />
        </div>
      </div>
    </motion.section> 
  );
}

function IntroductionSection() {
  return (
    <motion.section {...sectionAnimation} className="pt-40 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="font-display text-3xl font-bold text-white mb-6">Our Purpose</h2>
          <p className="text-base text-neutral-300 leading-relaxed mb-5">
            We help ship owners and operators protect their vessels and keep operations running
            safely and efficiently. Our work brings together marine engineering, sea-going
            experience, and an understanding of the commercial demands of vessel ownership.
          </p>
          <p className="text-base text-neutral-300 leading-relaxed">
            From machinery condition and maintenance schedules to operating budgets and vessel
            availability, we consider the technical and commercial consequences of each decision.
            Clear recommendations and coordinated support are the basis of our long-term client
            relationships.
          </p>
        </div>
        <img
          src={MARITIME_IMAGES.tankerSea}
          alt="Cargo vessel operating at sea"
          className="w-full h-80 object-cover border border-neutral-700"
          loading="lazy"
        />
      </div>
    </motion.section>
  );
}

function WhySeawiseSection() {
  return (
    <motion.section
      {...sectionAnimation}
      id="why-seawise"
      className="py-20 bg-marine-section border-y border-neutral-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl font-bold text-white mb-10">
          Our Experience &amp; Approach
        </h2>
        <div className="space-y-10">
          {COMPANY_STRENGTHS.map((item) => (
            <article
              key={item.title}
              className="grid lg:grid-cols-3 gap-5 border-t border-neutral-700 pt-8"
            >
              <h3 className="font-display text-2xl font-semibold text-white">{item.title}</h3>
              <div className="lg:col-span-2">
                <p className="text-base text-neutral-300 leading-relaxed mb-4">
                  {item.description}
                </p>
                <ul className="list-disc pl-5 space-y-2 text-sm text-neutral-300">
                  {item.practices.map((practice) => (
                    <li key={practice}>{practice}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
        <details className="mt-12 border-t border-neutral-700 pt-6">
          <summary className="text-lg font-semibold text-white cursor-pointer">
            Additional Business Activities
          </summary>
          {/* <p className="text-sm text-neutral-400 mt-4">
            Our wider commercial activities are separate from the three maritime service divisions.
          </p> */}
          <div className="grid md:grid-cols-2 gap-6 mt-8">
            {ADDITIONAL_ACTIVITIES.map((item) => (
              <article key={item.id}>
                <h3 className="text-base font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-sm text-neutral-300 leading-relaxed">{item.description}</p>
                <ul className="list-disc pl-5 text-sm text-neutral-400 mt-3 space-y-1">
                  {item.keyPoints.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </details>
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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <h3 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-wider text-white">
            Speak Directly with Our Maritime Leadership
          </h3>
          <p className="text-xs sm:text-sm text-neutral-400 mt-1">
            Connect with experienced Marine Engineers and Master Mariners to discuss your fleet
            requirements.
          </p>
        </div>
        <button
          onClick={() => onRequestConsultation()}
          className="px-6 py-3 bg-white hover:bg-neutral-200 text-neutral-950 text-xs font-display font-bold uppercase tracking-[0.18em] transition-all cursor-pointer whitespace-nowrap border border-neutral-300"
        >
          Request a Consultation
        </button>
      </div>
    </motion.section>
  );
}

export function AboutPage({ onRequestConsultation }: AboutPageProps) {
  return (
    <div className="bg-marine-canvas text-neutral-100 min-h-screen pt-24 pb-20 overflow-x-hidden">
      <HeroSection />
      <IntroductionSection />
      <WhySeawiseSection />
      <ContactSection onRequestConsultation={onRequestConsultation} />
    </div>
  );
}
