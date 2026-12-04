export const SERVICE_OPTIONS = [
  'Ship Management',
  'Maritime Trading',
  'Marine Services',
  'Marine Consultancy',
  'Vessel Inspection',
  'Spare Parts / Equipment',
  'Other',
];

// Keep exact item requests visible when opened from a contextual service button.
export function getServiceOptions(initialService: string): string[] {
  return SERVICE_OPTIONS.includes(initialService)
    ? [...SERVICE_OPTIONS]
    : [initialService, ...SERVICE_OPTIONS];
}
