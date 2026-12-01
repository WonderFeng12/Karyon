
import React from 'react';
import { COMPANY_CONTACT } from '../constants';

const WhatsAppFab: React.FC = () => {
  return (
    <a
      href={COMPANY_CONTACT.WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="md:hidden fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom,0px))] end-4 z-[70] inline-flex items-center justify-center gap-2 min-h-12 min-w-12 bg-green-600 hover:bg-green-500 text-white font-semibold px-4 py-3 rounded-full shadow-xl"
      aria-label="WhatsApp"
    >
      <span className="material-symbols-outlined text-2xl">chat</span>
      <span>WhatsApp</span>
    </a>
  );
};

export default WhatsAppFab;
