import React, { useEffect } from 'react';
import { X, Building2, Utensils, Check, Minus, MessageCircle } from 'lucide-react';
import { TourPackage } from '../types/travel';
import { useData } from '../context/DataContext';
import { buildWhatsAppUrl } from '../utils/whatsapp';

interface PackageModalProps {
  pkg: TourPackage | null;
  onClose: () => void;
  onEnquire: (pkg: TourPackage) => void;
}

export default function PackageModal({ pkg, onClose, onEnquire }: PackageModalProps) {
  const { settings } = useData();

  useEffect(() => {
    if (!pkg) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [pkg, onClose]);

  if (!pkg) return null;

  const whatsappHref = buildWhatsAppUrl(
    settings.whatsappNumber,
    `Hello Elite Holidays, please share a customized quote and availability for "${pkg.title}" (${pkg.duration}).`
  );

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="package-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Hero Image */}
        <div className="relative h-56 sm:h-72 w-full bg-[#0B192C]">
          {pkg.imageUrl && (
            <img
              src={pkg.imageUrl}
              alt={pkg.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B192C]/90 via-[#0B192C]/40 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close itinerary details"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 text-[#0B192C] flex items-center justify-center hover:bg-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="absolute bottom-5 left-6 right-6 text-white">
            <p className="text-xs font-medium text-[#E5C158]">
              {pkg.category} · {pkg.destination} · {pkg.duration}
            </p>
            <h2 id="package-modal-title" className="font-display text-2xl sm:text-3xl font-bold mt-1">
              {pkg.title}
            </h2>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-8">
          {/* Pricing & Quick Summary */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
            <div>
              <p className="text-xs uppercase tracking-wider text-slate-500">Package Tariff</p>
              <p className="text-2xl font-bold text-[#0B192C] tabular-nums">{pkg.startingPrice}</p>
              {pkg.priceNote && <p className="text-xs text-slate-600 mt-0.5">{pkg.priceNote}</p>}
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onEnquire(pkg);
                }}
                className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0B192C] hover:bg-[#142B47] rounded-md transition-colors cursor-pointer"
              >
                Request Custom Quote
              </button>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-md transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Book via WhatsApp</span>
              </a>
            </div>
          </div>

          <p className="text-slate-700 leading-relaxed">{pkg.summary}</p>

          {/* Hotel, Meals & Transport */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border border-slate-200 rounded-lg p-4 space-y-1.5">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#0B192C]">
                <Building2 className="w-4 h-4 text-[#9A7410]" />
                <span>Hotel Accommodation</span>
              </div>
              <p className="text-sm text-slate-600">
                {pkg.hotelDetails || 'Curated 3-Star, 4-Star, or 5-Star hotels tailored to preference.'}
              </p>
            </div>
            <div className="border border-slate-200 rounded-lg p-4 space-y-1.5">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#0B192C]">
                <Utensils className="w-4 h-4 text-[#9A7410]" />
                <span>Meals &amp; Transportation</span>
              </div>
              <p className="text-sm text-slate-600">
                {pkg.mealsAndTransport || 'Breakfast included · Private AC Sedan / SUV / Tempo Traveller.'}
              </p>
            </div>
          </div>

          {/* Day-wise Itinerary */}
          {pkg.itinerary && pkg.itinerary.length > 0 && (
            <div className="space-y-4">
              <h3 className="font-display text-xl font-bold text-[#0B192C]">Day-Wise Itinerary</h3>
              <div className="divide-y divide-slate-200 border border-slate-200 rounded-lg">
                {pkg.itinerary.map((item) => (
                  <div key={item.day} className="p-4 sm:p-5 flex flex-col sm:flex-row gap-3 sm:gap-6">
                    <span className="text-xs font-mono font-semibold text-[#9A7410] shrink-0 sm:w-20 pt-0.5 tabular-nums">
                      DAY {String(item.day).padStart(2, '0')}
                    </span>
                    <div className="space-y-1">
                      <h4 className="font-semibold text-[#0B192C] text-base">{item.title}</h4>
                      <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Inclusions & Exclusions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-2">
            <div>
              <h3 className="font-display text-lg font-bold text-[#0B192C] mb-3">Tour Inclusions</h3>
              <ul className="space-y-2">
                {pkg.inclusions.map((inc, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <Check className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5" />
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-display text-lg font-bold text-[#0B192C] mb-3">Tour Exclusions</h3>
              <ul className="space-y-2">
                {pkg.exclusions.map((exc, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-600">
                    <Minus className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                    <span>{exc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
