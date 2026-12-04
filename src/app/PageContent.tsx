import type { CanonicalPageId, PageId } from '@/config/navigation';
import { AboutPage } from '@/pages/AboutPage';
import { ContactPage } from '@/pages/ContactPage';
import { HomePage } from '@/pages/HomePage';
import { MarineServicesPage } from '@/pages/MarineServicesPage';
import { MaritimeTradingPage } from '@/pages/MaritimeTradingPage';
import { ShipManagementPage } from '@/pages/ShipManagementPage';
import type { ReactNode } from 'react';
interface Props {
  currentPage: CanonicalPageId;
  onNavigate: (page: PageId) => void;
  onRequestConsultation: (service?: string) => void;
}
export function PageContent({ currentPage, onNavigate, onRequestConsultation }: Props) {
  const pages: Record<CanonicalPageId, ReactNode> = {
    home: <HomePage onNavigate={onNavigate} onRequestConsultation={onRequestConsultation} />,
    about: <AboutPage onNavigate={onNavigate} onRequestConsultation={onRequestConsultation} />,
    'ship-management': (
      <ShipManagementPage onNavigate={onNavigate} onRequestConsultation={onRequestConsultation} />
    ),
    'maritime-trading': (
      <MaritimeTradingPage onNavigate={onNavigate} onRequestConsultation={onRequestConsultation} />
    ),
    'marine-services': (
      <MarineServicesPage onNavigate={onNavigate} onRequestConsultation={onRequestConsultation} />
    ),
    contact: <ContactPage onNavigate={onNavigate} />,
  };
  return pages[currentPage];
}
