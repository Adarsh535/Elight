import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  Car,
  ChevronDown,
  MessageCircle,
  Phone,
  Search,
  Sparkles,
} from 'lucide-react';
import { useData } from '../context/DataContext';
import { FAQS, FLEET_OPTIONS, HOTEL_CATEGORIES, IMAGES } from '../data/seedData';
import { TourPackage } from '../types/travel';
import { usePageSEO } from '../utils/seo';
import { buildTelUrl, buildWhatsAppUrl } from '../utils/whatsapp';
import PackageCard from '../components/PackageCard';
import EnquiryForm from '../components/EnquiryForm';
import GoogleMapSection from '../components/GoogleMapSection';

interface HomePageProps {
  onSelectPackage: (pkg: TourPackage) => void;
  onEnquirePackage: (pkg: TourPackage) => void;
  onOpenEnquiry: (prefill?: { destination?: string; serviceType?: string }) => void;
}

const DESTINATION_CATEGORIES = [
  { name: 'Ayodhya Tour Packages', subtitle: 'Ram Janmabhoomi & Saryu', to: '/ayodhya-tour-packages' },
  { name: 'Varanasi Tour Packages', subtitle: 'Kashi Vishwanath & Ghats', to: '/varanasi-tour-packages' },
  { name: 'Prayagraj Tour Packages', subtitle: 'Triveni Sangam Heritage', to: '/prayagraj-tour-packages' },
  { name: 'Chitrakoot Tour Packages', subtitle: 'Ramayana Forest Circuit', to: '/chitrakoot-tour-packages' },
  { name: 'Lucknow Tour Packages', subtitle: 'Awadhi Heritage & Food', to: '/lucknow-tour-packages' },
  { name: 'India Holiday Packages', subtitle: 'Kashmir, Rajasthan, Kerala', to: '/india-holiday-packages' },
  { name: 'International Tours', subtitle: 'Dubai, Nepal, Bali & Asia', to: '/international-tour-packages' },
  { name: 'Customized & Group Tours', subtitle: 'Family & Corporate Yatras', to: '/customized-tour-packages' },
];

const WHY_CHOOSE = [
  {
    num: '01.',
    title: 'Ayodhya Ground Expertise',
    text: 'Headquartered on Ram Path Road in Sai Nagar, our team coordinates darshan routes, temple access timings, and verified nearby accommodations directly on the ground.',
  },
  {
    num: '02.',
    title: 'Modern Private Fleet',
    text: 'Travel in clean, air-conditioned Sedans, Kia Carens, Toyota Innova Crystas, and 12-to-26-seater Tempo Travellers driven by courteous, route-experienced chauffeurs.',
  },
  {
    num: '03.',
    title: 'Transparent Custom Quotations',
    text: 'Every itinerary is quoted clearly in writing according to your exact dates, hotel category, and group size—without hidden charges or misleading static fares.',
  },
  {
    num: '04.',
    title: 'End-to-End Domestic, International & B2B Desk',
    text: 'From single airport pickups in Ayodhya to Kashmir family holidays, Dubai escapes, and B2B agent ground handling, one dedicated contact manages your entire journey.',
  },
];

export default function HomePage({
  onSelectPackage,
  onEnquirePackage,
  onOpenEnquiry,
}: HomePageProps) {
  const { packages, offers, settings } = useData();
  const navigate = useNavigate();

  usePageSEO({
    title: 'ELITE HOLIDAYS | Best Travel Agency & Tour Packages in Ayodhya',
    description:
      'Discover India with Elite Holidays, Ayodhya’s trusted travel agency. Book Ayodhya, Varanasi, Prayagraj & India tour packages, taxis, and luxury hotels.',
    path: '/',
  });

  const [searchDestination, setSearchDestination] = useState('');
  const [searchCategory, setSearchCategory] = useState('All');
  const [activeFilter, setActiveFilter] = useState('All');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const activePackages = useMemo(() => packages.filter((p) => p.active !== false), [packages]);
  const activeOffers = useMemo(() => offers.filter((o) => o.active !== false), [offers]);

  const filteredPackages = useMemo(() => {
    const queryText = searchDestination.trim().toLowerCase();
    return activePackages.filter((pkg) => {
      const catMatch =
        activeFilter === 'All' ||
        pkg.category === activeFilter ||
        (activeFilter === 'Spiritual UP' &&
          ['Ayodhya', 'Varanasi', 'Prayagraj', 'Chitrakoot', 'Lucknow'].includes(pkg.category));
      const textMatch =
        !queryText ||
        pkg.title.toLowerCase().includes(queryText) ||
        pkg.destination.toLowerCase().includes(queryText) ||
        pkg.category.toLowerCase().includes(queryText);
      return catMatch && textMatch;
    });
  }, [activePackages, activeFilter, searchDestination]);

  const displayedPackages = filteredPackages.slice(0, 6);

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchDestination.trim().toLowerCase();
    if (searchCategory === 'Taxi') {
      navigate('/taxi-car-rental');
      return;
    }
    if (searchCategory === 'Hotel') {
      navigate('/hotel-booking');
      return;
    }
    if (q.includes('ayodhya') && searchCategory === 'All') {
      navigate('/ayodhya-tour-packages');
      return;
    }
    if (q.includes('varanasi') || q.includes('kashi')) {
      navigate('/varanasi-tour-packages');
      return;
    }
    if (q.includes('prayagraj')) {
      navigate('/prayagraj-tour-packages');
      return;
    }
    if (q.includes('chitrakoot')) {
      navigate('/chitrakoot-tour-packages');
      return;
    }
    if (q.includes('lucknow')) {
      navigate('/lucknow-tour-packages');
      return;
    }
    setActiveFilter(searchCategory === 'All' ? 'All' : searchCategory);
    document.getElementById('popular-packages')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div>
      {/* 1. Full-Screen Luxury Hero Section */}
      <section className="relative min-h-[84vh] flex items-center bg-[#0B192C] overflow-hidden">
        <img
          src={IMAGES.ayodhya}
          alt="Sacred Ayodhya Saryu River ghats and sandstone temple spires at golden hour"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B192C]/92 via-[#0B192C]/72 to-[#0B192C]/35" />

        <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 w-full">
          <div className="max-w-3xl space-y-6">
            <p className="text-xs sm:text-sm font-semibold tracking-widest uppercase text-[#E5C158]">
              ELITE HOLIDAYS · Ayodhya, Uttar Pradesh, India
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.12] tracking-tight">
              Discover India, Experience the Extraordinary.
            </h1>
            <p className="text-base sm:text-xl text-slate-200 max-w-2xl leading-relaxed">
              Your Trusted Travel Partner for Every Journey. Curated spiritual circuits in Ayodhya, Varanasi &amp; Prayagraj, luxury Indian holidays, executive taxi fleets, and bespoke international escapes.
            </p>

            {/* Primary Hero CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => onOpenEnquiry()}
                className="px-6 py-3.5 text-sm font-semibold text-[#0B192C] bg-[#D4AF37] hover:bg-[#E5C158] rounded-md transition-colors cursor-pointer"
              >
                Book Now / Plan Trip
              </button>
              <a
                href={buildWhatsAppUrl(
                  settings.whatsappNumber,
                  'Hello Elite Holidays, I would like to plan a journey with your team.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-md transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Instant Quote</span>
              </a>
              <a
                href={buildTelUrl(settings.phone)}
                className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold text-white border border-white/30 hover:border-white rounded-md transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#E5C158]" />
                <span>{settings.phone}</span>
              </a>
            </div>
          </div>

          {/* Search Your Trip Bar */}
          <form
            onSubmit={handleHeroSearch}
            className="mt-10 bg-white rounded-lg p-3 sm:p-4 shadow-xl border border-slate-200 max-w-4xl grid grid-cols-1 sm:grid-cols-12 gap-3 items-center"
          >
            <div className="sm:col-span-5">
              <label htmlFor="hero-search-dest" className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-1">
                Search Your Trip
              </label>
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  id="hero-search-dest"
                  type="text"
                  value={searchDestination}
                  onChange={(e) => setSearchDestination(e.target.value)}
                  placeholder="Ayodhya, Varanasi, Kashmir, Dubai..."
                  className="w-full pl-9 pr-3 py-2 text-sm text-[#0B192C] border border-slate-200 rounded-md focus:outline-none focus:border-[#0B192C]"
                />
              </div>
            </div>

            <div className="sm:col-span-4">
              <label htmlFor="hero-search-cat" className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-1">
                Travel Category
              </label>
              <select
                id="hero-search-cat"
                value={searchCategory}
                onChange={(e) => setSearchCategory(e.target.value)}
                className="w-full px-3 py-2 text-sm text-[#0B192C] border border-slate-200 rounded-md bg-white focus:outline-none focus:border-[#0B192C]"
              >
                <option value="All">All Tour Packages</option>
                <option value="Ayodhya">Ayodhya Tours</option>
                <option value="Varanasi">Varanasi &amp; Kashi</option>
                <option value="India Holiday">India Holidays</option>
                <option value="International">International Tours</option>
                <option value="Group Tour">Group Tours</option>
                <option value="Taxi">Taxi &amp; Car Rental</option>
                <option value="Hotel">Hotel Booking</option>
              </select>
            </div>

            <div className="sm:col-span-3 sm:self-end">
              <button
                type="submit"
                className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-[#0B192C] hover:bg-[#142B47] rounded-md transition-colors cursor-pointer"
              >
                Explore Trips
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* 2. Destination Categories Strip */}
      <section className="py-14 bg-slate-50 border-b border-slate-200">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#9A7410]">
                Curated Circuits &amp; Regions
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B192C] mt-1">
                Destination Categories
              </h2>
            </div>
            <Link
              to="/customized-tour-packages"
              className="text-sm font-semibold text-[#0B192C] hover:text-[#9A7410] inline-flex items-center gap-1.5"
            >
              <span>Request Custom Itinerary</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {DESTINATION_CATEGORIES.map((cat) => (
              <Link
                key={cat.to}
                to={cat.to}
                className="group bg-white border border-slate-200 hover:border-[#C59B27] rounded-lg p-5 flex items-center justify-between gap-4 transition-colors"
              >
                <div>
                  <h3 className="font-sans text-sm font-bold text-[#0B192C] group-hover:text-[#9A7410] transition-colors">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">{cat.subtitle}</p>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#9A7410] shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Popular Tour Packages */}
      <section id="popular-packages" className="py-16 sm:py-20 bg-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#9A7410]">
                Handcrafted Itineraries
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0B192C] mt-1">
                Popular Tour Packages
              </h2>
              <p className="text-sm text-slate-600 mt-2 max-w-2xl">
                Explore complete day-wise itineraries across Ayodhya, Varanasi, Prayagraj, Rajasthan, Kashmir, Kerala, and international destinations. Final tariffs are tailored to your travel dates and hotel tier.
              </p>
            </div>

            {/* Interactive Filter Tabs */}
            <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg self-start">
              {['All', 'Spiritual UP', 'India Holiday', 'International', 'Group Tour'].map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveFilter(tab)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    activeFilter === tab
                      ? 'bg-white text-[#0B192C] shadow-xs'
                      : 'text-slate-600 hover:text-[#0B192C]'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {displayedPackages.length === 0 ? (
            <div className="border border-slate-200 rounded-lg p-10 text-center space-y-3">
              <p className="font-display text-xl font-bold text-[#0B192C]">
                No matching packages found
              </p>
              <p className="text-sm text-slate-600">
                Try clearing your search filter or ask our Ayodhya specialists to craft a custom itinerary.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchDestination('');
                  setActiveFilter('All');
                }}
                className="px-4 py-2 text-xs font-semibold text-white bg-[#0B192C] rounded-md cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {displayedPackages.map((pkg) => (
                <PackageCard
                  key={pkg.id}
                  pkg={pkg}
                  onSelect={onSelectPackage}
                  onEnquire={onEnquirePackage}
                />
              ))}
            </div>
          )}

          <div className="mt-10 text-center">
            <Link
              to="/india-holiday-packages"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#0B192C] border border-[#0B192C] hover:bg-[#0B192C] hover:text-white rounded-md transition-colors"
            >
              <span>View All India &amp; Spiritual Packages</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Featured Destinations Editorial Showcase */}
      <section className="py-16 sm:py-20 bg-[#0B192C] text-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#E5C158]">
                Signature Journeys
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mt-1">
                Featured Destinations
              </h2>
            </div>
            <p className="text-sm text-slate-300 max-w-md">
              From sacred riverfront evenings in Kashi and Ayodhya to Himalayan lakes and royal palaces.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <Link
              to="/varanasi-tour-packages"
              className="group md:col-span-7 relative h-72 sm:h-96 rounded-lg overflow-hidden border border-white/10"
            >
              <img
                src={IMAGES.varanasi}
                alt="Varanasi Ganga Aarti on Dashashwamedh Ghat"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <p className="text-xs font-semibold text-[#E5C158]">Uttar Pradesh · Sacred Circuit</p>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1">
                  Varanasi &amp; Kashi Vishwanath
                </h3>
                <p className="text-sm text-slate-200 mt-1">
                  Dawn boat rides, Ganga Aarti, Sarnath &amp; seamless road extensions from Ayodhya.
                </p>
              </div>
            </Link>

            <Link
              to="/india-holiday-packages"
              className="group md:col-span-5 relative h-72 sm:h-96 rounded-lg overflow-hidden border border-white/10"
            >
              <img
                src={IMAGES.kashmir}
                alt="Kashmir Dal Lake Shikara at sunrise"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <p className="text-xs font-semibold text-[#E5C158]">Himalayas · Leisure</p>
                <h3 className="font-display text-2xl font-bold text-white mt-1">
                  Kashmir &amp; Himachal
                </h3>
                <p className="text-sm text-slate-200 mt-1">
                  Dal Lake houseboats, Gulmarg meadows &amp; alpine retreats.
                </p>
              </div>
            </Link>

            <Link
              to="/india-holiday-packages"
              className="group md:col-span-5 relative h-72 sm:h-80 rounded-lg overflow-hidden border border-white/10"
            >
              <img
                src={IMAGES.jaipur}
                alt="Jaipur Rajasthan royal palace courtyard"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <p className="text-xs font-semibold text-[#E5C158]">Golden Triangle · Heritage</p>
                <h3 className="font-display text-2xl font-bold text-white mt-1">
                  Delhi, Agra &amp; Jaipur
                </h3>
                <p className="text-sm text-slate-200 mt-1">
                  Taj Mahal sunrise, Rajputana palaces &amp; heritage hotels.
                </p>
              </div>
            </Link>

            <Link
              to="/india-holiday-packages"
              className="group md:col-span-7 relative h-72 sm:h-80 rounded-lg overflow-hidden border border-white/10"
            >
              <img
                src={IMAGES.kerala}
                alt="Kerala backwaters luxury teakwood houseboat"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <p className="text-xs font-semibold text-[#E5C158]">South India · Backwaters &amp; Hills</p>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1">
                  Kerala Backwaters &amp; Goa Coast
                </h3>
                <p className="text-sm text-slate-200 mt-1">
                  Private Alleppey houseboats, Munnar tea estates &amp; coastal sanctuary resorts.
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Taxi & Car Rental + Hotel Booking Dual Spotlight */}
      <section className="py-16 sm:py-20 bg-white border-b border-slate-200">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Taxi & Car Rental */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-6 relative rounded-lg overflow-hidden min-h-[320px] bg-[#0B192C]">
              <img
                src={IMAGES.fleet}
                alt="Elite Holidays executive SUV and luxury sedan taxi fleet"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#9A7410]">
                  <Car className="w-4 h-4" />
                  <span>Ayodhya Taxi &amp; Outstation Fleet</span>
                </div>
                <h2 className="font-display text-3xl font-bold text-[#0B192C]">
                  Chauffeur-Driven Taxi &amp; Car Rental
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Punctual Ayodhya Airport &amp; Railway Station pickups, local temple sightseeing, one-way/round-trip outstation taxis, corporate delegations, and group Tempo Travellers.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {FLEET_OPTIONS.map((veh) => (
                  <div key={veh.name} className="border border-slate-200 rounded-lg p-4 space-y-1">
                    <h3 className="font-semibold text-sm text-[#0B192C]">{veh.name}</h3>
                    <p className="text-xs font-medium text-[#9A7410]">{veh.models}</p>
                    <p className="text-xs text-slate-600">{veh.capacity}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3">
                <Link
                  to="/taxi-car-rental"
                  className="px-5 py-3 text-sm font-semibold text-white bg-[#0B192C] hover:bg-[#142B47] rounded-md transition-colors"
                >
                  Explore Taxi Services
                </Link>
                <button
                  type="button"
                  onClick={() => onOpenEnquiry({ destination: 'Ayodhya Taxi / Transfer', serviceType: 'Taxi & Car Rental' })}
                  className="px-5 py-3 text-sm font-semibold text-[#0B192C] border border-slate-300 hover:border-[#0B192C] rounded-md transition-colors cursor-pointer"
                >
                  Book a Cab
                </button>
              </div>
            </div>
          </div>

          {/* Hotel Booking Services */}
          <div className="pt-12 border-t border-slate-200">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#9A7410]">
                  <Building2 className="w-4 h-4" />
                  <span>Verified Hospitality Network</span>
                </div>
                <h2 className="font-display text-3xl font-bold text-[#0B192C] mt-1">
                  Curated Hotel Booking Services
                </h2>
              </div>
              <Link
                to="/hotel-booking"
                className="text-sm font-semibold text-[#0B192C] hover:text-[#9A7410] inline-flex items-center gap-1.5"
              >
                <span>View Hotel Categories</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {HOTEL_CATEGORIES.map((hotel) => (
                <div key={hotel.title} className="border border-slate-200 rounded-lg p-5 space-y-2">
                  <p className="text-xs font-semibold text-[#9A7410]">{hotel.tier}</p>
                  <h3 className="font-display text-lg font-bold text-[#0B192C]">{hotel.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{hotel.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Special Offers & Seasonal Deals (Admin Managed) */}
      {activeOffers.length > 0 && (
        <section className="py-16 bg-slate-50 border-b border-slate-200">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#9A7410]">
                  <Sparkles className="w-4 h-4" />
                  <span>Seasonal Deals &amp; Desk Highlights</span>
                </div>
                <h2 className="font-display text-3xl font-bold text-[#0B192C] mt-1">
                  Special Offers &amp; Trade Programs
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {activeOffers.map((offer) => (
                <div
                  key={offer.id}
                  className="bg-white border border-slate-200 rounded-lg p-6 flex flex-col justify-between gap-5"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[#9A7410]">
                      <span>{offer.discountLabel}</span>
                      {offer.validUntil && <span className="text-slate-500">{offer.validUntil}</span>}
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#0B192C]">{offer.title}</h3>
                    {offer.subtitle && (
                      <p className="text-sm text-slate-600 leading-relaxed">{offer.subtitle}</p>
                    )}
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                    {offer.code ? (
                      <span className="font-mono text-xs font-semibold text-[#0B192C] bg-slate-100 px-2.5 py-1 rounded">
                        {offer.code}
                      </span>
                    ) : (
                      <span className="text-xs text-slate-500">{offer.destination || 'Limited Period'}</span>
                    )}
                    <button
                      type="button"
                      onClick={() =>
                        onOpenEnquiry({
                          destination: offer.destination || offer.title,
                          serviceType: 'Seasonal Offer Enquiry',
                        })
                      }
                      className="text-xs font-semibold text-[#0B192C] hover:text-[#9A7410] inline-flex items-center gap-1 cursor-pointer"
                    >
                      <span>Claim Offer</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 7. Why Choose Elite Holidays? */}
      <section className="py-16 sm:py-20 bg-white border-b border-slate-200">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#9A7410]">
              Our Commitment
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0B192C] mt-1">
              Why Choose Elite Holidays?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {WHY_CHOOSE.map((item) => (
              <div key={item.num} className="space-y-2.5 pt-4 border-t border-slate-200">
                <span className="font-mono text-sm font-semibold text-[#9A7410]">{item.num}</span>
                <h3 className="font-display text-xl font-bold text-[#0B192C]">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Google Business Profile Reviews & Ayodhya Location Map */}
      <section className="py-16 sm:py-20 bg-white border-b border-slate-200">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <GoogleMapSection showReviews />
        </div>
      </section>

      {/* 9. Frequently Asked Questions */}
      <section className="py-16 bg-slate-50 border-b border-slate-200">
        <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#9A7410]">
              Traveler Information
            </p>
            <h2 className="font-display text-3xl font-bold text-[#0B192C] mt-1">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="divide-y divide-slate-200 border border-slate-200 rounded-lg bg-white">
            {FAQS.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div key={faq.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span className="font-semibold text-sm sm:text-base text-[#0B192C]">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#9A7410] shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-slate-600 leading-relaxed">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10. Direct Booking & Enquiry Form */}
      <section id="enquiry-section" className="py-16 sm:py-20 bg-white">
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#9A7410]">
              Instant Trip Planning
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0B192C] mt-1">
              Start Your Journey With Elite Holidays
            </h2>
            <p className="text-sm text-slate-600 mt-2">
              Share your travel dates, destination, and preferences. Our Ayodhya travel desk will respond with a tailored quote and WhatsApp itinerary.
            </p>
          </div>

          <div className="border border-slate-200 rounded-xl p-6 sm:p-8 bg-white shadow-xs">
            <EnquiryForm />
          </div>
        </div>
      </section>
    </div>
  );
}
