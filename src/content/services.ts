import type { CanonicalPageId } from '@/config/navigation';
import type { ApproachStep } from '@/types/content';

export const SERVICE_DIVISIONS = [
  {
    id: 'ship-management',
    title: 'Ship Management',
    description: 'Ongoing management of vessel operations, maintenance, and compliance.',
    capabilities: [
      'Technical and machinery oversight',
      'Safety, compliance, and crew readiness',
      'Maintenance budgets and operational coordination',
    ],
  },
  {
    id: 'maritime-trading',
    title: 'Maritime Trading',
    description: 'Sourcing and supplying marine equipment, spare parts, and vessel stores.',
    capabilities: [
      'Marine equipment and machinery parts',
      'Deck, safety, and technical supplies',
      'Procurement and delivery coordination',
    ],
  },
  {
    id: 'marine-services',
    title: 'Marine Services',
    description:
      'Standalone inspections, consultancy, and technical support for a specific project.',
    capabilities: [
      'Inspections and condition assessments',
      'Technical consultancy and troubleshooting',
      'Repair, port, and project support',
    ],
  },
] satisfies { id: CanonicalPageId; title: string; description: string; capabilities: string[] }[];



export const SHIP_MANAGEMENT_SERVICES = [
  {
    id: 'technical-management',
    title: 'Technical & Machinery Management',
    description: 'Ongoing engineering oversight and condition monitoring for the managed vessel.',
    keyPoints: [
      'Machinery condition monitoring',
      'Technical issue follow-up',
      'Maintenance coordination',
    ],
  },
  {
    id: 'safety-compliance',
    title: 'Safety & Compliance Oversight',
    description:
      'Management of class, flag, and regulatory requirements as part of vessel operations.',
    keyPoints: [
      'Class and flag compliance',
      'Safety and audit preparation',
      'Corrective action tracking',
    ],
  },
  {
    id: 'crew-operations',
    title: 'Vessel Operations & Crew Readiness',
    description:
      'Coordination of voyage support and crew readiness within the vessel management plan.',
    keyPoints: ['Voyage and port coordination', 'Crew readiness support', 'Operational reporting'],
  },
  {
    id: 'maintenance-planning',
    title: 'Maintenance & Dry-Dock Planning',
    description:
      'Planned maintenance and dry-dock oversight with attention to schedule, cost, and vessel availability.',
    keyPoints: [
      'Maintenance scheduling',
      'Dry-dock scope and oversight',
      'Budget and procurement coordination',
    ],
  },
];

export const APPROACH_STEPS: ApproachStep[] = [
  {
    step: '01',
    title: 'Assess',
    description:
      'Comprehensive physical and technical appraisal of vessel operational status, machinery history, compliance records, and commercial demands.',
    deliverable: 'Baseline Technical & Risk Audit',
  },
  {
    step: '02',
    title: 'Plan',
    description:
      'Formulating structured operational plans, preventative maintenance schedules, OPEX/CAPEX projections, and procurement timelines.',
    deliverable: 'Tailored Operational & Maintenance Blueprint',
  },
  {
    step: '03',
    title: 'Execute',
    description:
      'Rigorous execution of maintenance, supply coordination, inspections, and voyages managed by sea-experienced superintendents.',
    deliverable: 'Disciplined Field & Technical Execution',
  },
  {
    step: '04',
    title: 'Monitor',
    description:
      'Continuous performance tracking, running hours verification, fuel efficiency analysis, and scheduled safety audits.',
    deliverable: 'Performance & Compliance Analytics',
  },
  {
    step: '05',
    title: 'Improve',
    description:
      'Iterative optimization based on operational feedback, condition trends, regulatory evolutions, and cost-saving insights.',
    deliverable: 'Asset Value & Reliability Enhancement',
  },
];

export const MARITIME_TRADING_ITEMS = [
  {
    title: 'Marine Equipment',
    description:
      'Wholesale supply, import, and export of marine machinery, pumps, valves, compressors, heat exchangers, separators, and auxiliary systems.',
    tag: 'Systems & Auxiliaries',
  },
  {
    title: 'Ship Spare Parts',
    description:
      'Genuine and OEM-equivalent spare parts for 2-stroke and 4-stroke marine diesel propulsion and auxiliary power generation plants.',
    tag: 'Main & Auxiliary',
  },
  {
    title: 'Engine & Machinery Components',
    description:
      'Pistons, cylinder liners, fuel injection systems, bearings, turbochargers, gaskets, and precision-engineered mechanical assemblies.',
    tag: 'Machinery Space',
  },
  {
    title: 'Deck & Safety Equipment',
    description:
      'SOLAS-compliant life-saving appliances, firefighting equipment, mooring ropes, pilot ladders, anchor chains, and safety gears.',
    tag: 'SOLAS & Deck',
  },
  {
    title: 'Marine Consumables',
    description:
      'Specialty marine chemicals, tank cleaning detergents, testing kits, greases, hydraulic fluids, and technical maintenance consumables.',
    tag: 'Chemicals & Fluids',
  },
  {
    title: 'Technical Supplies',
    description:
      'Electrical consumables, automation sensors, instrumentation, pneumatic actuators, valves, and precision workshop tooling.',
    tag: 'Electrical & Tooling',
  },
  {
    title: 'Ship Stores',
    description:
      'Complete IMPA / ISSA categorized deck, engine, electrical, and cabin store packages tailored for prompt vessel turnaround.',
    tag: 'IMPA / ISSA Catalog',
  },
  {
    title: 'Procurement & Supply Coordination',
    description:
      'End-to-end supply chain coordination, consolidating requisitions, customs clearance, and prompt berth/anchorage delivery.',
    tag: 'End-to-End Logistics',
  },
];

export const MARINE_SERVICES_ITEMS = [
  {
    title: 'Marine Consultancy',
    description:
      'Strategic advisory for ship owners, operators, and maritime financiers on operational governance, risk management, and regulatory compliance.',
    iconName: 'Compass',
  },
  {
    title: 'Technical Consultancy',
    description:
      'Engineering problem analysis, retrofitting feasibility studies, energy efficiency optimization, and machinery failure assessments.',
    iconName: 'Cpu',
  },
  {
    title: 'Vessel Condition Assessment',
    description:
      'Unbiased physical evaluations of hull integrity, machinery health, coating status, and maintenance history for transparent asset valuation.',
    iconName: 'ClipboardCheck',
  },
  {
    title: 'Pre-Purchase Vessel Inspection',
    description:
      'Comprehensive pre-acquisition technical audits identifying deferred maintenance, class notation defects, and realistic CAPEX requirements.',
    iconName: 'Search',
  },
  {
    title: 'Repair & Maintenance Coordination',
    description:
      'Coordination of an agreed repair assignment, from scope definition and contractor liaison to progress and completion checks.',
    iconName: 'Tool',
  },
  {
    title: 'Troubleshooting & Technical Support',
    description:
      'Hands-on root-cause diagnosis of complex propulsion, auxiliary, electrical, and control system malfunctions by veteran Chief Engineers.',
    iconName: 'Activity',
  },
  {
    title: 'Port Services Coordination',
    description:
      'Technical representation for a specific port visit, survey, or maintenance task, without an ongoing ship management agreement.',
    iconName: 'Anchor',
  },
  {
    title: 'Marine Project Support',
    description:
      'Project management for vessel lay-up, re-activation, conversions, major equipment overhauls, and specialized offshore marine operations.',
    iconName: 'Layers',
  },
];
