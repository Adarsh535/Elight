import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, ExternalLink } from 'lucide-react';
import { useData } from '../context/DataContext';
import { buildTelUrl, buildWhatsAppUrl } from '../utils/whatsapp';

export default function Footer() {
  const { settings } = useData();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0B192C] text-slate-200 border-t border-[#1D3557]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Brand & Address */}
          <div className="space-y-4">
            <Link to="/" className="font-display text-2xl font-bold tracking-tight text-white block">
              {settings.businessName}
            </Link>
            <p className="text-sm text-[#E5C158] font-medium">{settings.tagline}</p>
            <p className="text-sm text-slate-300 leading-relaxed">
              Ayodhya’s dedicated travel partner crafting private spiritual circuits, pan-India holidays, chauffeur-driven taxis, hotel bookings, and B2B ground handling.
            </p>
            <div className="space-y-2.5 pt-2 text-sm text-slate-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C59B27] shrink-0 mt-1" />
                <span>{settings.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#C59B27] shrink-0" />
                <a href={buildTelUrl(settings.phone)} className="hover:text-white transition-colors tabular-nums">
                  {settings.phone}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#C59B27] shrink-0" />
                <a href={`mailto:${settings.email}`} className="hover:text-white transition-colors">
                  {settings.email}
                </a>
              </div>
            </div>
          </div>

          {/* Regional Tour Packages */}
          <div>
            <h3 className="font-sans text-sm font-semibold text-white mb-4">Regional &amp; Heritage Tours</h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <Link to="/ayodhya-tour-packages" className="hover:text-[#E5C158] transition-colors">
                  Ayodhya Tour Packages
                </Link>
              </li>
              <li>
                <Link to="/varanasi-tour-packages" className="hover:text-[#E5C158] transition-colors">
                  Varanasi Tour Packages
                </Link>
              </li>
              <li>
                <Link to="/prayagraj-tour-packages" className="hover:text-[#E5C158] transition-colors">
                  Prayagraj Tour Packages
                </Link>
              </li>
              <li>
                <Link to="/chitrakoot-tour-packages" className="hover:text-[#E5C158] transition-colors">
                  Chitrakoot Tour Packages
                </Link>
              </li>
              <li>
                <Link to="/lucknow-tour-packages" className="hover:text-[#E5C158] transition-colors">
                  Lucknow Tour Packages
                </Link>
              </li>
              <li>
                <Link to="/india-holiday-packages" className="hover:text-[#E5C158] transition-colors">
                  India Holiday Packages
                </Link>
              </li>
              <li>
                <Link to="/international-tour-packages" className="hover:text-[#E5C158] transition-colors">
                  International Tour Packages
                </Link>
              </li>
            </ul>
          </div>

          {/* Mobility, Stays & Partnerships */}
          <div>
            <h3 className="font-sans text-sm font-semibold text-white mb-4">Travel Services</h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <Link to="/taxi-car-rental" className="hover:text-[#E5C158] transition-colors">
                  Taxi &amp; Car Rental
                </Link>
              </li>
              <li>
                <Link to="/hotel-booking" className="hover:text-[#E5C158] transition-colors">
                  Hotel Booking
                </Link>
              </li>
              <li>
                <Link to="/group-tours" className="hover:text-[#E5C158] transition-colors">
                  Group Tours
                </Link>
              </li>
              <li>
                <Link to="/customized-tour-packages" className="hover:text-[#E5C158] transition-colors">
                  Customized Tour Packages
                </Link>
              </li>
              <li>
                <Link to="/b2b-travel-partnership" className="hover:text-[#E5C158] transition-colors">
                  B2B Travel Partnership
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-[#E5C158] transition-colors">
                  Blog &amp; Travel Guides
                </Link>
              </li>
            </ul>
          </div>

          {/* Company, Legal & Direct Actions */}
          <div>
            <h3 className="font-sans text-sm font-semibold text-white mb-4">Company &amp; Policies</h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <Link to="/about-us" className="hover:text-[#E5C158] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact-us" className="hover:text-[#E5C158] transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="hover:text-[#E5C158] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms-and-conditions" className="hover:text-[#E5C158] transition-colors">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link to="/cancellation-policy" className="hover:text-[#E5C158] transition-colors">
                  Cancellation Policy
                </Link>
              </li>
              <li>
                <a
                  href={settings.googleBusinessUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#E5C158] hover:text-white transition-colors"
                >
                  <span>Google Business Profile</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </li>
            </ul>

            <div className="mt-6 pt-5 border-t border-white/10">
              <a
                href={buildWhatsAppUrl(
                  settings.whatsappNumber,
                  'Hello Elite Holidays, I would like to plan a trip from Ayodhya.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-full py-2.5 px-4 text-sm font-semibold text-[#0B192C] bg-[#D4AF37] hover:bg-[#E5C158] rounded-md transition-colors"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {year} {settings.businessName} · {settings.website} · Ayodhya, Uttar Pradesh, India.
          </p>
          <div className="flex items-center gap-5">
            <a href="/sitemap.xml" className="hover:text-slate-200 transition-colors">
              Sitemap
            </a>
            <Link to="/admin" className="hover:text-[#E5C158] transition-colors">
              Admin Dashboard
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
