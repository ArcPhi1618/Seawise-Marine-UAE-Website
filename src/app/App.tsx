import { useScrollThreshold } from '@/hooks/useScrollThreshold';
import { scrollToTop } from './navigation';
import { PageContent } from './PageContent';
import { useHashNavigation } from './useHashNavigation';
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { ConsultationModal } from '@/features/inquiries/ConsultationModal';
import { useState } from 'react';

import { ArrowUp } from 'lucide-react';

export default function App() {
  const { currentPage, navResetKey, navigateTo } = useHashNavigation();
  const [isConsultationModalOpen, setIsConsultationModalOpen] = useState(false);
  const [modalDefaultService, setModalDefaultService] = useState('Ship Management');
  const showBackToTop = useScrollThreshold(400);

  const openConsultationModal = (service?: string) => {
    setModalDefaultService(service ?? 'Ship Management');
    setIsConsultationModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-marine-canvas text-neutral-100 antialiased font-sans overflow-x-hidden">
      {/* Sticky Header */}
      <Header
        currentPage={currentPage}
        onNavigate={navigateTo}
        onRequestConsultation={() => openConsultationModal()}
      />

      {/* Main Page Content */}
      <main className="flex-grow overflow-x-hidden">
        <PageContent
          key={navResetKey}
          currentPage={currentPage}
          onNavigate={navigateTo}
          onRequestConsultation={openConsultationModal}
        />
      </main>

      {/* Corporate Dark Footer */}
      <Footer onNavigate={navigateTo} onRequestConsultation={() => openConsultationModal()} />

      {/* Request a Consultation Dialog */}
      <ConsultationModal
        isOpen={isConsultationModalOpen}
        onClose={() => setIsConsultationModalOpen(false)}
        defaultService={modalDefaultService}
      />

      {/* Back to Top Floating Action Button */}
      {showBackToTop && (
        <button
          id="back-to-top-btn"
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-40 p-3 bg-marine-panel/95 hover:bg-neutral-800 text-neutral-300 hover:text-white border border-neutral-700 shadow-2xl backdrop-blur-md transition-all cursor-pointer focus:outline-none focus:ring-1 focus:ring-neutral-400"
          aria-label="Scroll to top of page"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
