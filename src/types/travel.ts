export type PackageCategory =
  | 'Ayodhya'
  | 'Varanasi'
  | 'Prayagraj'
  | 'Chitrakoot'
  | 'Lucknow'
  | 'India Holiday'
  | 'International'
  | 'Group Tour'
  | 'Customized';

export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
}

export interface TourPackage {
  id: string;
  title: string;
  slug: string;
  category: PackageCategory;
  destination: string;
  duration: string;
  startingPrice: string;
  priceNote?: string;
  offerBadge?: string;
  summary: string;
  imageUrl: string;
  hotelDetails?: string;
  mealsAndTransport?: string;
  itinerary: ItineraryDay[];
  inclusions: string[];
  exclusions: string[];
  featured: boolean;
  active: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface SpecialOffer {
  id: string;
  title: string;
  subtitle?: string;
  destination?: string;
  discountLabel: string;
  validUntil?: string;
  code?: string;
  active: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface BlogArticle {
  id: string;
  title: string;
  slug: string;
  category: string;
  excerpt: string;
  content: string;
  imageUrl?: string;
  author?: string;
  readTime?: string;
  publishedDate?: string;
  active: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export type EnquiryStatus = 'New' | 'Contacted' | 'Quoted' | 'Confirmed' | 'Archived';

export interface CustomerEnquiry {
  id: string;
  customerName: string;
  mobile: string;
  whatsapp: string;
  destination: string;
  travelDate?: string;
  travellers?: string;
  days?: string;
  hotelRequirement?: string;
  budget?: string;
  notes?: string;
  serviceType?: string;
  packageId?: string;
  packageTitle?: string;
  status: EnquiryStatus;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface SiteSettings {
  businessName: string;
  tagline: string;
  address: string;
  phone: string;
  whatsappNumber: string;
  email: string;
  website: string;
  googleBusinessUrl: string;
  gaMeasurementId?: string;
  updatedAt?: unknown;
}

export interface TaxiServiceItem {
  id: string;
  title: string;
  category: string;
  vehicles: string;
  description: string;
  highlights: string[];
}
