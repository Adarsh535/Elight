import React from 'react';
import { Briefcase, MessageCircle, Phone } from 'lucide-react';
import { useData } from '../context/DataContext';
import { IMAGES } from '../data/seedData';
import { usePageSEO } from '../utils/seo';
import { buildTelUrl, buildWhatsAppUrl } from '../utils/whatsapp';
import EnquiryForm from '../components/EnquiryForm';

const B2B_CAPABILITIES = [
  {
    num: '01.',
    title: 'White-Label Ground Handling in Ayodhya & UP',
    desc: 'We execute Ayodhya, Varanasi, Prayagraj, Chitrakoot, and Lucknow tours smoothly under your agency’s brand with zero client poaching.',
  },
  {
    num: '02.',
    title: 'Dedicated B2B Fleet Dispatch',
    desc: 'Direct fleet access to Sedans, Kia Carens, Toyota Innova Crystas, and 12/17/26-seater Tempo Travellers with uniform chauffeur protocols.',
  },
  {
    num: '03.',
    title: 'Contracted Hotel Inventory & Group Blocks',
    desc: 'Fast confirmations on 3-Star, 4-Star, and 5-Star properties near Ram Janmabhoomi and Varanasi ghats during peak pilgrimage windows.',
  },
  {
    num: '04.',
    title: 'Rapid Trade Quotations & GST Billing',
    desc: 'Quick WhatsApp & email net tariff sheets for domestic tour operators, corporate travel managers, and international inbound agencies.',
  },
];

export default function B2BPage() {
  const { settings } = useData();

  usePageSEO({
    title: 'B2B Travel Partnership & Ayodhya DMC | Trade Rates – ELITE HOLIDAYS',
    description:
      'Partner with Elite Holidays as your Ayodhya & Uttar Pradesh DMC. White-label ground handling, B2B hotel inventory, and fleet support for travel agencies.',
    path: '/b2b-travel-partnership',
  });

  return (
    <div>
      <section className="relative bg-[#0B192C] text-white py-20 sm:py-24 overflow-hidden">
        <img
          src={IMAGES.fleet}
          alt="Elite Holidays B2B travel operations fleet"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B192C]/95 via-[#0B192C]/85 to-[#0B192C]/55" />
        <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#E5C158]">
              <Briefcase className="w-4 h-4" />
              <span>B2B Travel Trade &amp; DMC Desk</span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-white leading-tight">
              B2B Travel Partnership
            </h1>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
              Your trusted on-ground Destination Management partner in Ayodhya, Varanasi, Prayagraj, Chitrakoot, and Lucknow for domestic &amp; international travel agencies.
            </p>
            <div className="pt-3 flex flex-wrap gap-3">
              <a
                href="#b2b-enquiry"
                className="px-6 py-3 text-sm font-semibold text-[#0B192C] bg-[#D4AF37] hover:bg-[#E5C158] rounded-md transition-colors"
              >
                Request B2B Tariff Sheet
              </a>
              <a
                href={buildWhatsAppUrl(
                  settings.whatsappNumber,
                  'Hello Elite Holidays B2B Desk, I represent a travel agency and would like to discuss B2B rates for Ayodhya & UP circuits.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-md transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Trade Desk</span>
              </a>
              <a
                href={buildTelUrl(settings.phone)}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white border border-white/30 rounded-md tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#E5C158]" />
                <span>{settings.phone}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {B2B_CAPABILITIES.map((cap) => (
              <div key={cap.num} className="border-t border-slate-200 pt-5 space-y-2">
                <span className="font-mono text-sm font-semibold text-[#9A7410]">{cap.num}</span>
                <h2 className="font-display text-xl font-bold text-[#0B192C]">{cap.title}</h2>
                <p className="text-sm text-slate-600 leading-relaxed">{cap.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="b2b-enquiry" className="py-16 bg-slate-50">
        <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2 className="font-display text-3xl font-bold text-[#0B192C]">
              Register a B2B Partner Enquiry
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Include your travel agency name, city, and group/FIT requirements in the notes field below.
            </p>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
            <EnquiryForm
              defaultDestination="B2B Ayodhya / UP Ground Handling"
              defaultServiceType="B2B Travel Partnership"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
