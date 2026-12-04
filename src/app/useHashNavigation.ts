import type { PageId } from '@/config/navigation';
import { useEffect, useState } from 'react';
import { resetPageScroll, resolveHash } from './navigation';

export function useHashNavigation() {
  const [navigation, setNavigation] = useState(() => ({
    ...resolveHash(window.location.hash),
    revision: 0,
  }));
  useEffect(() => {
    const sync = () =>
      setNavigation((previous) => ({
        ...resolveHash(window.location.hash),
        revision: previous.revision + 1,
      }));
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);
  useEffect(() => {
    if (!navigation.anchor) return;
    const timer = window.setTimeout(() => {
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      document
        .getElementById(navigation.anchor!)
        ?.scrollIntoView({ behavior: reducedMotion ? 'instant' : 'smooth' });
    }, 100);
    return () => window.clearTimeout(timer);
  }, [navigation]);
  const navigateTo = (page: PageId) => {
    resetPageScroll();
    if (window.location.hash === '#' + page) {
      setNavigation((previous) => ({
        ...resolveHash('#' + page),
        revision: previous.revision + 1,
      }));
    } else {
      window.location.hash = page;
    }
  };
  return { currentPage: navigation.page, navResetKey: navigation.revision, navigateTo };
}
