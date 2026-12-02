import React from 'react';
import { MessageCircle } from 'lucide-react';
import { useData } from '../context/DataContext';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export default function FloatingWhatsApp() {
  const { settings } = useData();

  const href = buildWhatsAppUrl(
    settings.whatsappNumber,
    'Hello Elite Holidays, I would like to enquire about a tour package or taxi booking.'
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Elite Holidays on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#15803D] hover:bg-[#166534] text-white shadow-lg transition-transform duration-150 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C59B27]"
    >
      <MessageCircle className="w-5 h-5 shrink-0" />
      <span className="hidden sm:inline text-sm font-semibold whitespace-nowrap">WhatsApp Us</span>
    </a>
  );
}
