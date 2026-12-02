import React, { useState } from 'react';
import { Compass, MessageCircle, ArrowRight } from 'lucide-react';
import { TourPackage } from '../types/travel';
import { useData } from '../context/DataContext';
import { buildWhatsAppUrl } from '../utils/whatsapp';

interface PackageCardProps {
  pkg: TourPackage;
  onSelect: (pkg: TourPackage) => void;
  onEnquire: (pkg: TourPackage) => void;
}

export default function PackageCard({ pkg, onSelect, onEnquire }: PackageCardProps) {
  const { settings } = useData();
  const [imgError, setImgError] = useState(false);

  const whatsappHref = buildWhatsAppUrl(
    settings.whatsappNumber,
    `Hello Elite Holidays, I am interested in the "${pkg.title}" (${pkg.duration}) tour package. Please share availability and pricing.`
  );

  return (
    <article className="group bg-white border border-slate-200 rounded-lg overflow-hidden flex flex-col transition-shadow duration-200 hover:shadow-md">
      {/* 4:3 Image Frame with Zero-Broken-Image CSS Fallback */}
      <button
        type="button"
        onClick={() => onSelect(pkg)}
        className="relative aspect-[4/3] w-full overflow-hidden bg-[#0B192C] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C59B27]"
        aria-label={`View itinerary for ${pkg.title}`}
      >
        {!imgError && pkg.imageUrl ? (
          <img
            src={pkg.imageUrl}
            alt={`${pkg.title} — ${pkg.destination} tour package by Elite Holidays`}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#0B192C] via-[#142B47] to-[#1D3557] flex flex-col items-center justify-center p-6 text-center">
            <Compass className="w-8 h-8 text-[#D4AF37] mb-2" />
            <span className="font-display text-lg text-white font-semibold">{pkg.destination}</span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
        <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between gap-2 text-white">
          <div className="text-xs font-medium text-slate-200 tracking-wide">
            <span>{pkg.category}</span>
            <span aria-hidden="true" className="mx-1.5 text-[#D4AF37]">·</span>
            <span className="tabular-nums">{pkg.duration}</span>
          </div>
          {pkg.offerBadge && (
            <span className="text-xs font-semibold text-[#E5C158] shrink-0">
              {pkg.offerBadge}
            </span>
          )}
        </div>
      </button>

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-2">
          <p className="text-xs font-medium text-[#9A7410]">{pkg.destination}</p>
          <h3 className="font-display text-lg font-bold text-[#0B192C] leading-snug">
            <button
              type="button"
              onClick={() => onSelect(pkg)}
              className="text-left hover:text-[#9A7410] transition-colors cursor-pointer"
            >
              {pkg.title}
            </button>
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">{pkg.summary}</p>
        </div>

        <div className="pt-4 border-t border-slate-100 space-y-3">
          <div className="flex items-baseline justify-between gap-3">
            <div>
              <span className="block text-[11px] uppercase tracking-wider text-slate-500">
                Starting Tariffs
              </span>
              <span className="text-base font-bold text-[#0B192C] tabular-nums">
                {pkg.startingPrice}
              </span>
            </div>
            <button
              type="button"
              onClick={() => onSelect(pkg)}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B192C] hover:text-[#9A7410] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>View Itinerary</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => onEnquire(pkg)}
              className="py-2.5 px-3 text-xs font-semibold text-white bg-[#0B192C] hover:bg-[#142B47] rounded-md transition-colors whitespace-nowrap cursor-pointer"
            >
              Enquire Now
            </button>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 text-xs font-semibold text-[#0B192C] border border-slate-300 hover:border-[#0B192C] rounded-md transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#15803D]" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
