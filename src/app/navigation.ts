import { PAGE_IDS, type CanonicalPageId } from '@/config/navigation';

export function resolveHash(hash: string): { page: CanonicalPageId; anchor?: string } {
  const value = hash.replace(/^#/, '');
  if (value === 'why-seawise') return { page: 'about', anchor: 'why-seawise' };
  if (value === 'core-services') return { page: 'home', anchor: 'core-services' };
  return { page: PAGE_IDS.find((page) => page === value) ?? 'home' };
}

export function scrollToTop() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: 0, behavior: reducedMotion ? 'instant' : 'smooth' });
}

export function resetPageScroll() {
  // Immediate reset prevents intermediate sections from triggering their entrance animation.
  const previous = document.documentElement.style.scrollBehavior;
  document.documentElement.style.scrollBehavior = 'auto';
  window.scrollTo(0, 0);
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
  requestAnimationFrame(() => {
    document.documentElement.style.scrollBehavior = previous;
  });
}
