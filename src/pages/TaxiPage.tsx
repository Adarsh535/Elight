import React from 'react';
import { Car, Check, MessageCircle, Phone } from 'lucide-react';
import { useData } from '../context/DataContext';
import { FLEET_OPTIONS, IMAGES, TAXI_SERVICES } from '../data/seedData';
import { usePageSEO } from '../utils/seo';
import { buildTelUrl, buildWhatsAppUrl } from '../utils/whatsapp';
import EnquiryForm from '../components/EnquiryForm';

export default function TaxiPage() {
  const { settings } = useData();

  usePageSEO({
    title: 'Ayodhya Taxi Service & Car Rental | Sedan, Innova, Tempo Traveller – ELITE HOLIDAYS',
    description:
      'Book reliable Ayodhya taxi service for airport pickup, railway station drop, local sightseeing, outstation round-trips, corporate travel & Tempo Travellers.',
    path: '/taxi-car-rental',
  });

  return (
    <div>
      {/* Hero */}
      <section className="relative bg-[#0B192C] text-white py-20 sm:py-24 overflow-hidden">
        <img
          src={IMAGES.fleet}
          alt="Elite Holidays Ayodhya chauffeur-driven taxi fleet"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B192C]/95 via-[#0B192C]/80 to-[#0B192C]/45" />
        <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#E5C158]">
              Taxi Service in Ayodhya &amp; Outstation Fleet
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-white leading-tight">
              Taxi &amp; Car Rental Services
            </h1>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
              From Maharishi Valmiki International Airport pickups and Ayodhya Dham railway transfers to multi-city Innova Crysta and Tempo Traveller journeys across Uttar Pradesh and North India.
            </p>
            <div className="pt-3 flex flex-wrap gap-3">
              <a
                href="#taxi-booking"
                className="px-6 py-3 text-sm font-semibold text-[#0B192C] bg-[#D4AF37] hover:bg-[#E5C158] rounded-md transition-colors"
              >
                Book a Taxi
              </a>
              <a
                href={buildWhatsAppUrl(
                  settings.whatsappNumber,
                  'Hello Elite Holidays, I need a taxi quote (Airport / Local / Outstation).'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-md transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Instant WhatsApp Dispatch</span>
              </a>
              <a
                href={buildTelUrl(settings.phone)}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white border border-white/30 hover:border-white rounded-md transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#E5C158]" />
                <span>{settings.phone}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#9A7410]">
              Mobility Solutions
            </p>
            <h2 className="font-display text-3xl font-bold text-[#0B192C] mt-1">
              Complete Chauffeur-Driven Services
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TAXI_SERVICES.map((svc) => (
              <div
                key={svc.id}
                className="border border-slate-200 rounded-lg p-6 flex flex-col justify-between gap-4 bg-white"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-semibold text-[#9A7410]">
                    <span>{svc.category}</span>
                    <Car className="w-4 h-4" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#0B192C]">{svc.title}</h3>
                  <p className="text-xs font-medium text-slate-500">{svc.vehicles}</p>
                  <p className="text-sm text-slate-600 leading-relaxed">{svc.description}</p>
                </div>

                <ul className="pt-4 border-t border-slate-100 space-y-1.5">
                  {svc.highlights.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-xs text-[#0B192C]">
                      <Check className="w-3.5 h-3.5 text-[#15803D] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fleet Lineup */}
      <section className="py-16 bg-slate-50 border-b border-slate-200">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <h2 className="font-display text-3xl font-bold text-[#0B192C]">
              Our Fleet: Sedan, SUV, Innova, Kia &amp; Tempo Traveller
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              All vehicles are maintained for long-distance highway comfort, clean interiors, and punctual arrivals.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FLEET_OPTIONS.map((veh) => (
              <div key={veh.name} className="bg-white border border-slate-200 rounded-lg p-6 space-y-3">
                <h3 className="font-display text-lg font-bold text-[#0B192C]">{veh.name}</h3>
                <p className="text-xs font-semibold text-[#9A7410]">{veh.models}</p>
                <p className="text-xs font-mono text-slate-700 bg-slate-50 px-2.5 py-1.5 rounded">
                  {veh.capacity}
                </p>
                <p className="text-xs text-slate-600 leading-relaxed">{veh.idealFor}</p>
                <a
                  href={buildWhatsAppUrl(
                    settings.whatsappNumber,
                    `Hello Elite Holidays, I want to enquire about hiring a ${veh.name} (${veh.models}).`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B192C] hover:text-[#9A7410] pt-1"
                >
                  <span>Check Availability on WhatsApp →</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Taxi Enquiry Form */}
      <section id="taxi-booking" className="py-16 bg-white">
        <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2 className="font-display text-3xl font-bold text-[#0B192C]">
              Book Your Taxi or Airport Transfer
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Mention your pickup point, drop location, and preferred vehicle model (Sedan, Kia Carens, Innova Crysta, or Tempo Traveller).
            </p>
          </div>
          <div className="border border-slate-200 rounded-xl p-6 sm:p-8">
            <EnquiryForm
              defaultDestination="Ayodhya Taxi / Outstation Cab"
              defaultServiceType="Taxi & Car Rental"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
