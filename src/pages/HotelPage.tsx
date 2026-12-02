import React from 'react';
import { Building2, MessageCircle } from 'lucide-react';
import { useData } from '../context/DataContext';
import { HOTEL_CATEGORIES, IMAGES } from '../data/seedData';
import { usePageSEO } from '../utils/seo';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import EnquiryForm from '../components/EnquiryForm';

export default function HotelPage() {
  const { settings } = useData();

  usePageSEO({
    title: 'Hotel Booking in Ayodhya, Varanasi & India | Verified Stays – ELITE HOLIDAYS',
    description:
      'Reserve verified hotels near Shri Ram Janmabhoomi in Ayodhya, riverfront properties in Varanasi, and luxury resorts across India with Elite Holidays.',
    path: '/hotel-booking',
  });

  return (
    <div>
      <section className="relative bg-[#0B192C] text-white py-20 sm:py-24 overflow-hidden">
        <img
          src={IMAGES.jaipur}
          alt="Luxury heritage hotel courtyard"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B192C]/95 via-[#0B192C]/80 to-[#0B192C]/50" />
        <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#E5C158]">
              Verified Hospitality Network
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-white">
              Hotel Booking Services
            </h1>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
              Clean, well-located accommodations carefully vetted by our Ayodhya team—from temple-proximity boutique stays along Ram Path to 5-Star luxury hotels and heritage palaces across India.
            </p>
            <div className="pt-3 flex flex-wrap gap-3">
              <a
                href="#hotel-enquiry"
                className="px-6 py-3 text-sm font-semibold text-[#0B192C] bg-[#D4AF37] hover:bg-[#E5C158] rounded-md transition-colors"
              >
                Request Room Availability
              </a>
              <a
                href={buildWhatsAppUrl(
                  settings.whatsappNumber,
                  'Hello Elite Holidays, I would like hotel booking rates and availability.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-md transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Hotel Desk</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {HOTEL_CATEGORIES.map((cat) => (
              <div key={cat.title} className="border border-slate-200 rounded-lg p-7 space-y-3">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#9A7410]">
                  <Building2 className="w-4 h-4" />
                  <span>{cat.tier}</span>
                </div>
                <h2 className="font-display text-2xl font-bold text-[#0B192C]">{cat.title}</h2>
                <p className="text-sm text-slate-600 leading-relaxed">{cat.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="hotel-enquiry" className="py-16 bg-slate-50">
        <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2 className="font-display text-3xl font-bold text-[#0B192C]">
              Check Live Hotel Availability &amp; Corporate/Family Rates
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Share your check-in dates, number of rooms, and preferred city. We confirm live availability before locking in bookings.
            </p>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
            <EnquiryForm
              defaultDestination="Ayodhya Hotel Booking"
              defaultServiceType="Hotel Booking"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
