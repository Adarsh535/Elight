import React from 'react';
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { useData } from '../context/DataContext';
import { usePageSEO } from '../utils/seo';
import { buildTelUrl, buildWhatsAppUrl } from '../utils/whatsapp';
import EnquiryForm from '../components/EnquiryForm';
import GoogleMapSection from '../components/GoogleMapSection';

export default function ContactPage() {
  const { settings } = useData();

  usePageSEO({
    title: 'Contact Us | ELITE HOLIDAYS – Ayodhya Travel Agency (+91 9305691415)',
    description:
      'Contact Elite Holidays at Ram Path Road, Sai Nagar, Ayodhya. Call or WhatsApp +91 9305691415 or email eliteholidays94@gmail.com for bookings.',
    path: '/contact-us',
  });

  return (
    <div>
      <section className="bg-[#0B192C] text-white py-16 sm:py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#E5C158]">
              24/7 Trip Support · Ayodhya Office
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-white">
              Contact {settings.businessName}
            </h1>
            <p className="text-base text-slate-300">
              Speak with our Ayodhya specialists for tour packages, taxi reservations, hotel availability, or B2B partnerships.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="py-12 bg-slate-50 border-b border-slate-200">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-2">
            <MapPin className="w-5 h-5 text-[#9A7410]" />
            <h2 className="font-display text-lg font-bold text-[#0B192C]">Office Address</h2>
            <p className="text-sm text-slate-600 leading-relaxed">{settings.address}</p>
          </div>

          <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-2">
            <Phone className="w-5 h-5 text-[#9A7410]" />
            <h2 className="font-display text-lg font-bold text-[#0B192C]">Phone &amp; WhatsApp</h2>
            <p className="text-sm font-semibold text-[#0B192C] tabular-nums">
              <a href={buildTelUrl(settings.phone)} className="hover:underline">
                {settings.phone}
              </a>
            </p>
            <a
              href={buildWhatsAppUrl(
                settings.whatsappNumber,
                'Hello Elite Holidays, I would like to speak with your travel desk.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#15803D] hover:underline pt-1"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>Start WhatsApp Chat →</span>
            </a>
          </div>

          <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-2">
            <Mail className="w-5 h-5 text-[#9A7410]" />
            <h2 className="font-display text-lg font-bold text-[#0B192C]">Email &amp; Web</h2>
            <p className="text-sm text-[#0B192C]">
              <a href={`mailto:${settings.email}`} className="hover:underline">
                {settings.email}
              </a>
            </p>
            <p className="text-xs text-slate-500">{settings.website}</p>
          </div>
        </div>
      </section>

      {/* Enquiry Form */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2 className="font-display text-3xl font-bold text-[#0B192C]">Send Us an Enquiry</h2>
            <p className="text-sm text-slate-600 mt-1">
              Submit your travel details below and continue straight to WhatsApp if you prefer instant chat.
            </p>
          </div>
          <div className="border border-slate-200 rounded-xl p-6 sm:p-8 bg-white">
            <EnquiryForm />
          </div>
        </div>
      </section>

      {/* Google Map & Business Profile Reviews */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <GoogleMapSection showReviews />
        </div>
      </section>
    </div>
  );
}
