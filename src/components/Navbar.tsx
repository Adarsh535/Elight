import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenEnquiry: (prefill?: { destination?: string; serviceType?: string }) => void;
}

const DESTINATION_LINKS = [
  { label: 'Ayodhya Tour Packages', to: '/ayodhya-tour-packages' },
  { label: 'Varanasi Tour Packages', to: '/varanasi-tour-packages' },
  { label: 'Prayagraj Tour Packages', to: '/prayagraj-tour-packages' },
  { label: 'Chitrakoot Tour Packages', to: '/chitrakoot-tour-packages' },
  { label: 'Lucknow Tour Packages', to: '/lucknow-tour-packages' },
];

const HOLIDAY_LINKS = [
  { label: 'India Holiday Packages', to: '/india-holiday-packages' },
  { label: 'International Tour Packages', to: '/international-tour-packages' },
  { label: 'Group Tours', to: '/group-tours' },
  { label: 'Customized Tour Packages', to: '/customized-tour-packages' },
];

const SERVICE_LINKS = [
  { label: 'Taxi & Car Rental', to: '/taxi-car-rental' },
  { label: 'Hotel Booking', to: '/hotel-booking' },
  { label: 'B2B Travel Partnership', to: '/b2b-travel-partnership' },
];

export default function Navbar({ onOpenEnquiry }: NavbarProps) {
  const [openMenu, setOpenMenu] = useState<'destinations' | 'holidays' | 'services' | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const location = useLocation();

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <Link
          to="/"
          className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#0B192C] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#C59B27]"
        >
          ELITE HOLIDAYS
        </Link>

        {/* Zone 2: 5 Concise Single-Line Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#0B192C]/80"
        >
          <div className="relative">
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === 'destinations' ? null : 'destinations')}
              className="flex items-center gap-1 py-2 hover:text-[#0B192C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              aria-expanded={openMenu === 'destinations'}
            >
              <span>Destinations</span>
              <ChevronDown className="w-3.5 h-3.5 text-[#9A7410]" />
            </button>
            {openMenu === 'destinations' && (
              <div className="absolute left-0 top-full mt-1 w-64 bg-white border border-slate-200 rounded-lg shadow-lg py-2 z-50">
                {DESTINATION_LINKS.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="block px-4 py-2.5 text-sm text-[#0B192C] hover:bg-slate-50 hover:text-[#9A7410] transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === 'holidays' ? null : 'holidays')}
              className="flex items-center gap-1 py-2 hover:text-[#0B192C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              aria-expanded={openMenu === 'holidays'}
            >
              <span>Holidays</span>
              <ChevronDown className="w-3.5 h-3.5 text-[#9A7410]" />
            </button>
            {openMenu === 'holidays' && (
              <div className="absolute left-0 top-full mt-1 w-64 bg-white border border-slate-200 rounded-lg shadow-lg py-2 z-50">
                {HOLIDAY_LINKS.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="block px-4 py-2.5 text-sm text-[#0B192C] hover:bg-slate-50 hover:text-[#9A7410] transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === 'services' ? null : 'services')}
              className="flex items-center gap-1 py-2 hover:text-[#0B192C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              aria-expanded={openMenu === 'services'}
            >
              <span>Taxi &amp; Hotels</span>
              <ChevronDown className="w-3.5 h-3.5 text-[#9A7410]" />
            </button>
            {openMenu === 'services' && (
              <div className="absolute left-0 top-full mt-1 w-60 bg-white border border-slate-200 rounded-lg shadow-lg py-2 z-50">
                {SERVICE_LINKS.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="block px-4 py-2.5 text-sm text-[#0B192C] hover:bg-slate-50 hover:text-[#9A7410] transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            to="/about-us"
            className="py-2 hover:text-[#0B192C] hover:underline underline-offset-4 decoration-[#C59B27] transition-colors whitespace-nowrap shrink-0"
          >
            About Us
          </Link>

          <Link
            to="/blog"
            className="py-2 hover:text-[#0B192C] hover:underline underline-offset-4 decoration-[#C59B27] transition-colors whitespace-nowrap shrink-0"
          >
            Travel Guides
          </Link>
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Drawer Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onOpenEnquiry()}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#0B192C] hover:bg-[#142B47] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C59B27]"
          >
            Plan Your Trip
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-slate-200 text-[#0B192C] hover:bg-slate-50 cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white max-h-[80vh] overflow-y-auto px-4 py-5 space-y-5">
          <div>
            <p className="text-xs font-semibold text-[#9A7410] mb-2">Spiritual &amp; UP Circuits</p>
            <div className="grid grid-cols-1 gap-1">
              {DESTINATION_LINKS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="py-2 text-sm font-medium text-[#0B192C] hover:text-[#9A7410]"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="border-t border-slate-100 pt-4">
            <p className="text-xs font-semibold text-[#9A7410] mb-2">Holidays &amp; Tours</p>
            <div className="grid grid-cols-1 gap-1">
              {HOLIDAY_LINKS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="py-2 text-sm font-medium text-[#0B192C] hover:text-[#9A7410]"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="border-t border-slate-100 pt-4">
            <p className="text-xs font-semibold text-[#9A7410] mb-2">Services &amp; Company</p>
            <div className="grid grid-cols-1 gap-1">
              {SERVICE_LINKS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="py-2 text-sm font-medium text-[#0B192C] hover:text-[#9A7410]"
                >
                  {item.label}
                </Link>
              ))}
              <Link to="/about-us" className="py-2 text-sm font-medium text-[#0B192C]">
                About Us
              </Link>
              <Link to="/blog" className="py-2 text-sm font-medium text-[#0B192C]">
                Blog &amp; Travel Guides
              </Link>
              <Link to="/contact-us" className="py-2 text-sm font-medium text-[#0B192C]">
                Contact Us
              </Link>
            </div>
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenEnquiry();
              }}
              className="w-full py-3 px-5 text-sm font-semibold text-white bg-[#0B192C] rounded-md"
            >
              Plan Your Trip
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
