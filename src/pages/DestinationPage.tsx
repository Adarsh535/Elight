import React, { useMemo } from 'react';
import { MessageCircle } from 'lucide-react';
import { useData } from '../context/DataContext';
import { IMAGES } from '../data/seedData';
import { PackageCategory, TourPackage } from '../types/travel';
import { usePageSEO } from '../utils/seo';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import PackageCard from '../components/PackageCard';
import EnquiryForm from '../components/EnquiryForm';

export interface DestinationConfig {
  slug: string;
  category: PackageCategory;
  seoTitle: string;
  seoDescription: string;
  kicker: string;
  heading: string;
  intro: string;
  heroImage: string;
  highlights: string[];
  defaultDestination: string;
}

export const DESTINATION_CONFIGS: Record<string, DestinationConfig> = {
  ayodhya: {
    slug: '/ayodhya-tour-packages',
    category: 'Ayodhya',
    seoTitle: 'Ayodhya Tour Packages | Best Travel Agency in Ayodhya – ELITE HOLIDAYS',
    seoDescription:
      'Book curated Ayodhya tour packages covering Shri Ram Janmabhoomi, Hanuman Garhi, Kanak Bhawan & Saryu Aarti with private AC taxis and verified hotels.',
    kicker: 'Ayodhya Dham · Uttar Pradesh',
    heading: 'Ayodhya Tour Packages',
    intro:
      'As an Ayodhya-headquartered travel agency on Ram Path Road, Elite Holidays crafts seamless darshan, heritage walks, airport pickups from Maharishi Valmiki International Airport, and comfortable family stays.',
    heroImage: IMAGES.ayodhya,
    highlights: [
      'Private AC transfers from Ayodhya Airport & Ayodhya Dham Railway Station',
      'Coordinated visits to Shri Ram Janmabhoomi, Hanuman Garhi, Kanak Bhawan & Guptar Ghat',
      'Clean family & senior-citizen-friendly hotels near Ram Path and Saryu Riverfront',
      'Seamless onward extensions to Prayagraj, Varanasi, Chitrakoot & Lucknow',
    ],
    defaultDestination: 'Ayodhya Tour Package',
  },
  varanasi: {
    slug: '/varanasi-tour-packages',
    category: 'Varanasi',
    seoTitle: 'Varanasi Tour Packages | Kashi Vishwanath & Ganga Aarti – ELITE HOLIDAYS',
    seoDescription:
      'Explore Varanasi tour packages with Kashi Vishwanath Corridor darshan, evening Ganga Aarti, sunrise boat rides, Sarnath, and Ayodhya–Prayagraj circuit options.',
    kicker: 'Kashi & Sarnath · Sacred Heritage',
    heading: 'Varanasi Tour Packages',
    intro:
      'Experience the spiritual heartbeat of Kashi with sunrise river cruises, Shri Kashi Vishwanath Dham visits, Dashashwamedh Ghat Ganga Aarti, and peaceful excursions to Buddhist Sarnath.',
    heroImage: IMAGES.varanasi,
    highlights: [
      'Lal Bahadur Shastri Airport & Varanasi Cantt Railway Station pickups',
      'Curated ghat-side heritage hotels and luxury city properties',
      'Private boat coordination for Subah-e-Banaras and Evening Ganga Aarti',
      'Combined Ayodhya–Prayagraj–Varanasi road circuits by Innova Crysta & Tempo Traveller',
    ],
    defaultDestination: 'Varanasi Tour Package',
  },
  prayagraj: {
    slug: '/prayagraj-tour-packages',
    category: 'Prayagraj',
    seoTitle: 'Prayagraj Tour Packages | Triveni Sangam & Heritage – ELITE HOLIDAYS',
    seoDescription:
      'Book Prayagraj tour packages for Triveni Sangam, Bade Hanuman Ji Temple, Akshayavat, Anand Bhawan & Ayodhya–Varanasi spiritual circuits.',
    kicker: 'Triveni Sangam · Prayagraj',
    heading: 'Prayagraj Tour Packages',
    intro:
      'Visit the sacred confluence of Ganga, Yamuna, and mythical Saraswati at Triveni Sangam alongside historic Civil Lines landmarks, Akshayavat, and Anand Bhawan.',
    heroImage: IMAGES.ayodhya,
    highlights: [
      'Private transfers from Prayagraj Airport, Prayagraj Junction & Ayodhya',
      'Coordinated Sangam boat visits and Bade Hanuman Mandir darshan',
      'Verified 3-Star & 4-Star accommodations in Civil Lines',
      'Easy 1-to-2 day additions to Ayodhya and Varanasi itineraries',
    ],
    defaultDestination: 'Prayagraj Sangam Tour',
  },
  chitrakoot: {
    slug: '/chitrakoot-tour-packages',
    category: 'Chitrakoot',
    seoTitle: 'Chitrakoot Tour Packages | Ramayana Circuit Tours – ELITE HOLIDAYS',
    seoDescription:
      'Plan your Chitrakoot pilgrimage covering Kamadgiri Parikrama, Mandakini Ramghat, Gupt Godavari & Hanuman Dhara with private cabs from Ayodhya or Prayagraj.',
    kicker: 'Ramayana Circuit · Chitrakoot Dham',
    heading: 'Chitrakoot Tour Packages',
    intro:
      'Discover the serene Vindhya hills and Mandakini ghats of Chitrakoot—covering Kamadgiri, Ramghat, Gupt Godavari caves, Hanuman Dhara, and Sati Anusuya Ashram.',
    heroImage: IMAGES.ayodhya,
    highlights: [
      'Private SUVs and Innova Crystas ideal for Chitrakoot hill routes',
      'Complete Ramayana Vanvas circuit linking Ayodhya, Shringverpur, Prayagraj & Chitrakoot',
      'Flexible pacing designed for families and senior citizens',
    ],
    defaultDestination: 'Chitrakoot Pilgrimage Package',
  },
  lucknow: {
    slug: '/lucknow-tour-packages',
    category: 'Lucknow',
    seoTitle: 'Lucknow Tour Packages | Heritage, Culture & Ayodhya Transfers – ELITE HOLIDAYS',
    seoDescription:
      'Book Lucknow tour packages featuring Bara Imambara, Rumi Darwaza, Awadhi culinary trails, and express chauffeur transfers to Ayodhya.',
    kicker: 'Awadh Heritage · Lucknow',
    heading: 'Lucknow Tour Packages',
    intro:
      'Immerse in Lucknow’s Nawabi architecture, Chikankari heritage, and Awadhi hospitality—or pair Lucknow International Airport arrivals with a smooth 2-hour expressway drive to Ayodhya.',
    heroImage: IMAGES.jaipur,
    highlights: [
      'Chaudhary Charan Singh International Airport (LKO) meet & greet',
      'Guided architectural walks covering Bara Imambara, Chota Imambara & Residency',
      'Seamless Lucknow–Ayodhya–Varanasi highway packages',
    ],
    defaultDestination: 'Lucknow Heritage / Ayodhya Transfer',
  },
  india: {
    slug: '/india-holiday-packages',
    category: 'India Holiday',
    seoTitle: 'India Holiday Packages | Kashmir, Rajasthan, Kerala & Goa – ELITE HOLIDAYS',
    seoDescription:
      'Discover customized India holiday packages including Kashmir, Himachal, Delhi-Agra-Jaipur Golden Triangle, Mathura-Vrindavan, Kerala backwaters & Goa.',
    kicker: 'Pan-India Luxury & Leisure',
    heading: 'India Holiday Packages',
    intro:
      'Explore India’s finest heritage cities, Himalayan valleys, tropical backwaters, and coastal retreats—from Kashmir and Himachal to Rajasthan, Mathura–Vrindavan, Kerala, and Goa.',
    heroImage: IMAGES.kashmir,
    highlights: [
      'Curated domestic itineraries across North, West, and South India',
      'Handpicked 3-Star, 4-Star, 5-Star, and Heritage Palace accommodations',
      'Reliable chauffeur-driven vehicles and domestic airport transfers',
      'Ideal for Indian families, honeymooners, NRIs & international visitors',
    ],
    defaultDestination: 'India Holiday Package',
  },
  international: {
    slug: '/international-tour-packages',
    category: 'International',
    seoTitle: 'International Tour Packages | Dubai, Nepal, Bali & Asia – ELITE HOLIDAYS',
    seoDescription:
      'Book customized international holiday packages from India including Dubai, Nepal Pashupatinath Yatra, Thailand, Bali, and Singapore with visa & hotel support.',
    kicker: 'Global Escapes',
    heading: 'International Tour Packages',
    intro:
      'Travel seamlessly beyond borders with bespoke international holidays—including Dubai luxury escapes, Nepal & Pashupatinath yatras, Thailand, Bali, and Singapore.',
    heroImage: IMAGES.jaipur,
    highlights: [
      'Private airport transfers, curated overseas hotels, and guided excursions',
      'Dedicated Nepal cross-border & Kathmandu–Pokhara–Janakpur specialists',
      'Transparent itemized quotes with visa guidance and concierge support',
    ],
    defaultDestination: 'International Tour Package',
  },
  group: {
    slug: '/group-tours',
    category: 'Group Tour',
    seoTitle: 'Group Tours & Family Yatras | Tempo Traveller & Coach Tours – ELITE HOLIDAYS',
    seoDescription:
      'Organize spiritual group tours, joint-family yatras, senior citizen pilgrimages, and corporate offsites across Ayodhya, Kashi & India.',
    kicker: 'Group Travel & Yatras',
    heading: 'Group Tours & Family Yatras',
    intro:
      'Purpose-built group itineraries for joint families, temple groups, senior citizen clubs, and alumni associations—with unified room blocks, vegetarian catering options, and luxury Tempo Travellers or coaches.',
    heroImage: IMAGES.fleet,
    highlights: [
      '12, 17 & 26-seater AC Tempo Travellers and 35–45-seater luxury coaches',
      'Elevator-equipped group hotels with coordinated dining',
      'Dedicated on-ground tour manager from Elite Holidays',
    ],
    defaultDestination: 'Group Tour Package',
  },
  customized: {
    slug: '/customized-tour-packages',
    category: 'Customized',
    seoTitle: 'Customized India Tour Packages | Tailor-Made Trips – ELITE HOLIDAYS',
    seoDescription:
      'Design your customized India tour package with Elite Holidays. Choose your dates, destinations, hotel tier, and private car for a 100% bespoke journey.',
    kicker: 'Bespoke Trip Design',
    heading: 'Customized Tour Packages',
    intro:
      'Every traveller has a unique rhythm. Whether combining Ayodhya and Varanasi with Rajasthan palaces or planning an unhurried senior-friendly pilgrimage, we design every route around your exact preferences.',
    heroImage: IMAGES.kerala,
    highlights: [
      '100% flexible travel dates, pace, and hotel tier selection',
      'Multi-city custom combinations across Uttar Pradesh, India & abroad',
      'Direct WhatsApp & phone access to a dedicated trip planner in Ayodhya',
    ],
    defaultDestination: 'Customized India Tour',
  },
};

interface DestinationPageProps {
  configKey: keyof typeof DESTINATION_CONFIGS;
  onSelectPackage: (pkg: TourPackage) => void;
  onEnquirePackage: (pkg: TourPackage) => void;
}

export default function DestinationPage({
  configKey,
  onSelectPackage,
  onEnquirePackage,
}: DestinationPageProps) {
  const cfg = DESTINATION_CONFIGS[configKey];
  const { packages, settings } = useData();

  usePageSEO({
    title: cfg.seoTitle,
    description: cfg.seoDescription,
    path: cfg.slug,
  });

  const matchingPackages = useMemo(() => {
    const active = packages.filter((p) => p.active !== false);
    const exact = active.filter(
      (p) =>
        p.category === cfg.category ||
        p.destination.toLowerCase().includes(cfg.category.toLowerCase())
    );
    return exact.length > 0 ? exact : active.slice(0, 3);
  }, [packages, cfg.category]);

  return (
    <div>
      {/* Hero Banner */}
      <section className="relative bg-[#0B192C] text-white py-20 sm:py-28 overflow-hidden">
        <img
          src={cfg.heroImage}
          alt={cfg.heading}
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B192C]/95 via-[#0B192C]/80 to-[#0B192C]/50" />
        <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#E5C158]">
              {cfg.kicker}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-white leading-tight">
              {cfg.heading}
            </h1>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed">{cfg.intro}</p>
            <div className="pt-3 flex flex-wrap gap-3">
              <a
                href="#destination-enquiry"
                className="px-6 py-3 text-sm font-semibold text-[#0B192C] bg-[#D4AF37] hover:bg-[#E5C158] rounded-md transition-colors"
              >
                Request Custom Quote
              </a>
              <a
                href={buildWhatsAppUrl(
                  settings.whatsappNumber,
                  `Hello Elite Holidays, I would like details on ${cfg.heading}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-md transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Specialist</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Key Highlights */}
      <section className="py-12 bg-slate-50 border-b border-slate-200">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {cfg.highlights.map((h, i) => (
              <div key={i} className="bg-white border border-slate-200 rounded-lg p-5 space-y-2">
                <span className="font-mono text-xs font-semibold text-[#9A7410]">
                  {String(i + 1).padStart(2, '0')}.
                </span>
                <p className="text-sm text-[#0B192C] font-medium leading-relaxed">{h}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Packages Grid */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <h2 className="font-display text-3xl font-bold text-[#0B192C]">
              Available {cfg.heading}
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Click any package to review the full day-wise itinerary, hotel inclusions, and request live pricing for your dates.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {matchingPackages.map((pkg) => (
              <PackageCard
                key={pkg.id}
                pkg={pkg}
                onSelect={onSelectPackage}
                onEnquire={onEnquirePackage}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Destination Enquiry Form */}
      <section id="destination-enquiry" className="py-16 bg-slate-50">
        <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#9A7410]">
              Tailored Itinerary &amp; Live Tariff
            </p>
            <h2 className="font-display text-3xl font-bold text-[#0B192C] mt-1">
              Customize Your {cfg.heading}
            </h2>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
            <EnquiryForm
              defaultDestination={cfg.defaultDestination}
              defaultServiceType={cfg.heading}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
