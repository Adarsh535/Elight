import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { useData } from '../context/DataContext';
import { IMAGES } from '../data/seedData';
import { usePageSEO } from '../utils/seo';
import { buildTelUrl, buildWhatsAppUrl } from '../utils/whatsapp';

export default function AboutPage() {
  const { settings } = useData();

  usePageSEO({
    title: 'About Us | Travel Agency in Ayodhya – ELITE HOLIDAYS',
    description:
      'Learn about Elite Holidays, headquartered on Ram Path Road, Sai Nagar, Ayodhya. Crafting personalized Indian & international journeys with integrity.',
    path: '/about-us',
  });

  return (
    <div>
      <section className="relative bg-[#0B192C] text-white py-20 sm:py-24 overflow-hidden">
        <img
          src={IMAGES.ayodhya}
          alt="Ayodhya Saryu River heritage view"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B192C]/95 via-[#0B192C]/80 to-[#0B192C]/55" />
        <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#E5C158]">
              From Ayodhya, India
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-white">
              About {settings.businessName}
            </h1>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
              {settings.tagline} Based on Ram Path Road in Sai Nagar, Ayodhya, we serve Indian and international travellers with transparent planning, dependable transport, and warm local hospitality.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="font-display text-3xl font-bold text-[#0B192C]">
              Grounded in Ayodhya, Connected Across India &amp; Beyond
            </h2>
            <p className="text-slate-700 leading-relaxed">
              Travelling through sacred and heritage destinations requires more than automated bookings—it calls for local awareness, punctual coordination, and clear communication. From our operations office in Sai Nagar, Ayodhya, Elite Holidays plans every itinerary personally.
            </p>
            <p className="text-slate-700 leading-relaxed">
              Whether assisting a family visiting Shri Ram Janmabhoomi for the first time, arranging a multi-city Ayodhya–Prayagraj–Varanasi–Chitrakoot circuit, coordinating a pan-India holiday in Kashmir, Rajasthan, or Kerala, or managing B2B ground logistics for fellow travel agencies, our focus remains unchanged: clarity, comfort, and dependability.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
              <div className="border-t border-slate-200 pt-4 space-y-1.5">
                <span className="font-mono text-xs font-semibold text-[#9A7410]">01.</span>
                <h3 className="font-display text-lg font-bold text-[#0B192C]">
                  Honest, Written Quotes
                </h3>
                <p className="text-sm text-slate-600">
                  We confirm real-time hotel availability and transparent vehicle pricing before taking any booking commitment.
                </p>
              </div>
              <div className="border-t border-slate-200 pt-4 space-y-1.5">
                <span className="font-mono text-xs font-semibold text-[#9A7410]">02.</span>
                <h3 className="font-display text-lg font-bold text-[#0B192C]">
                  Direct Human Support
                </h3>
                <p className="text-sm text-slate-600">
                  Speak directly with our Ayodhya team on phone or WhatsApp throughout your journey—no impersonal call centers.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 border border-slate-200 rounded-lg p-6 sm:p-8 bg-slate-50 space-y-5">
            <h3 className="font-display text-2xl font-bold text-[#0B192C]">
              Registered Office Details
            </h3>
            <div className="space-y-3 text-sm text-slate-700">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#9A7410] shrink-0 mt-1" />
                <span>{settings.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#9A7410] shrink-0" />
                <a href={buildTelUrl(settings.phone)} className="font-semibold text-[#0B192C] tabular-nums">
                  {settings.phone}
                </a>
              </div>
              <p className="text-xs text-slate-600">Email: {settings.email}</p>
              <p className="text-xs text-slate-600">Website: {settings.website}</p>
            </div>

            <div className="pt-4 border-t border-slate-200 flex flex-col gap-3">
              <a
                href={buildWhatsAppUrl(
                  settings.whatsappNumber,
                  'Hello Elite Holidays, I would like to connect with your travel desk.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-md"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Message Us on WhatsApp</span>
              </a>
              <Link
                to="/contact-us"
                className="inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-[#0B192C] border border-slate-300 hover:border-[#0B192C] rounded-md"
              >
                Contact &amp; Directions
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
