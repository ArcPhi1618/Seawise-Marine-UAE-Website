import { sectionAnimation } from '@/config/animation';
import type { PageId } from '@/config/navigation';
import { ADDITIONAL_ACTIVITIES, COMPANY_VISION_MISSION, CORE_VALUES } from '@/content/company';
import { MARITIME_IMAGES } from '@/content/images';
import { motion } from 'motion/react';
import { Anchor, Compass, Gauge, Scale, ShieldCheck, Waves, Wrench } from 'lucide-react';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
  onRequestConsultation: (service?: string) => void;
}

const CORE_VALUE_ICONS = {
  safety: ShieldCheck,
  technicalExcellence: Wrench,
  professionalism: Compass,
  integrity: Scale,
  reliability: Anchor,
  efficiency: Gauge,
  maritimeExperience: Waves,
} as const;

const VISION_MISSION_ICONS = {
  vision: Compass,
  mission: ShieldCheck,
} as const;

const VISION_MISSION_IMAGES = {
  vision: MARITIME_IMAGES.visionBackground,
  mission: MARITIME_IMAGES.missionBackground,
} as const;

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
            <p className="text-base leading-relaxed text-neutral-300 sm:text-xl font-semibold">
              A UAE-based maritime enterprise specializing in Ship Management, Maritime Trading, and
              Marine Services. Led and supported by experienced Marine Engineers, Captains, and
              maritime professionals.
            </p>
            <a
              href="#why-seawise"
              className="mt-6 inline-flex border border-neutral-300 bg-white px-5 py-3 text-sm font-display font-bold uppercase tracking-[0.18em] text-neutral-950 transition hover:bg-neutral-200"
            >
              Our Core Values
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
    <motion.section
      {...sectionAnimation}
      className="pt-40 pb-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
    >
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="font-display text-4xl font-bold text-white mb-4">
            OUR PROFESSIONAL PROMISE
          </h2>
          <h3 className="font-display text-lg italic font-semibold text-white mb-6 pb-2 border-b-2">
            "Experienced at Sea, Professional Ashore."
          </h3>
          <p className="text-lg text-neutral-300 mb-5">
            At Seawise Marine, we believe effective ship management starts with people who understand vessels from the inside out.
          </p>
          <p className="text-lg text-neutral-300 mb-5">
            Our foundation is built on the knowledge and experience of Marine Engineers, Captains, and maritime professionals who 
            understand the realities of vessel operations, machinery, maintenance, safety, crew, ports, and commercial pressures.
          </p>
          <p className="text-lg text-neutral-300 mb-5">
            We bring that experience ashore to make better decisions, respond faster, and provide practical solutions to our clients.
          </p>
        </div>
        <img
          src={MARITIME_IMAGES.tankerSea}
          alt="Cargo vessel operating at sea"
          className="w-full h-80 object-cover border-4 border-neutral-700 ml-4 "
          loading="lazy"
        />
      </div>
    </motion.section>
  );
}

function VisionMissionSection() {
  return (
    <motion.section
      {...sectionAnimation}
      className="bg-marine-canvas pt-20 pb-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2">
          {COMPANY_VISION_MISSION.map((statement) => {
            const Icon = VISION_MISSION_ICONS[statement.icon];
            const image = VISION_MISSION_IMAGES[statement.id];

            return (
              <article
                key={statement.id}
                className="flex min-h-80 flex-col border border-neutral-800 bg-marine-panel p-6 sm:p-8"
              >
                <div className="w-full flex flex-row items-center justify-start border-b-2 pb-4">
                  <div className="grid h-10 w-10 place-items-center border border-neutral-700 text-neutral-300">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="ml-4 font-display text-2xl font-bold uppercase text-white sm:text-3xl">
                    {statement.title}
                  </h2>
                </div>
                
                <div className="relative mt-6 flex-1 overflow-hidden border border-neutral-800 p-5 sm:p-6">
                  <img
                    src={image}
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 h-full w-full object-cover opacity-20"
                    loading="lazy"
                  />
                  <div
                    className="absolute inset-0 bg-linear-to-r from-marine-panel via-marine-panel/60 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="relative z-10 space-y-3">
                    {statement.paragraphs.map((paragraph) => (
                      <p key={paragraph} className="text-sm leading-relaxed text-neutral-300 sm:text-lg">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </motion.section>
  );
}

function CoreValuesSection() {
  return (
    <motion.section
      {...sectionAnimation}
      id="why-seawise"
      className="py-20 bg-marine-canvas border-y border-neutral-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase text-white">
          OUR CORE VALUES
        </h2>
        <p className="mt-3 text-base text-neutral-400">
          The principles that guide every decision, service, and client relationship.
        </p>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {CORE_VALUES.map((value) => {
            const Icon = CORE_VALUE_ICONS[value.icon];

            return (
              <article
                key={value.id}
                className="min-h-56 border border-neutral-800 bg-marine-panel p-6 hover:border-white"
              >
                <div className="mb-5 grid h-10 w-10 place-items-center border border-neutral-700 text-neutral-100">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mb-3 font-display text-base font-bold uppercase text-white border-b pb-1">
                  {value.title}
                </h3>
                <p className="text-sm leading-relaxed text-neutral-100">{value.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </motion.section>
  );
}

function AdditionalActivitiesSection() {
  return (
    <motion.section {...sectionAnimation} className="bg-marine-section pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <details className="border-t border-neutral-700 pt-6">
          <summary className="text-lg font-semibold text-white cursor-pointer">
            Additional Business Activities
          </summary>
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
    <div className="bg-marine-section text-neutral-100 min-h-screen pt-24 pb-20 overflow-x-hidden">
      <HeroSection />
      <IntroductionSection />
      <VisionMissionSection />
      <CoreValuesSection />
      <AdditionalActivitiesSection />
      <ContactSection onRequestConsultation={onRequestConsultation} />
    </div>
  );
}
