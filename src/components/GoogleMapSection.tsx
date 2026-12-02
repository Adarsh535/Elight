import React, { useEffect, useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { ExternalLink, MapPin, Star, Navigation } from 'lucide-react';
import { useData } from '../context/DataContext';

const AYODHYA_OFFICE_COORDS = { lat: 26.7922, lng: 82.1998 };

interface PlaceReviewItem {
  authorName: string;
  authorUri?: string;
  authorPhoto?: string;
  rating?: number;
  relativeTime?: string;
  text?: string;
}

interface PlaceProfileData {
  displayName?: string;
  formattedAddress?: string;
  rating?: number;
  userRatingCount?: number;
  googleMapsURI?: string;
  location?: { lat: number; lng: number };
  reviews: PlaceReviewItem[];
}

function OfficeMapInner({
  officeCoords,
  officeName,
  officeAddress,
  onPlaceLoaded,
}: {
  officeCoords: { lat: number; lng: number };
  officeName: string;
  officeAddress: string;
  onPlaceLoaded: (data: PlaceProfileData | null) => void;
}) {
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);
  const placesLib = useMapsLibrary('places');

  useEffect(() => {
    let cancelled = false;
    async function loadGoogleBusinessProfile() {
      if (!placesLib || !placesLib.Place) return;
      try {
        const result = await placesLib.Place.searchByText({
          textQuery: 'Elite Holidays Ram Path Road Sai Nagar Ayodhya',
          fields: [
            'id',
            'displayName',
            'formattedAddress',
            'location',
            'rating',
            'userRatingCount',
            'reviews',
            'googleMapsURI',
          ],
          maxResultCount: 1,
        });
        const place = result.places?.[0];
        if (!place || cancelled) return;

        interface RawPlaceReview {
          authorAttribution?: {
            displayName?: string | null;
            uri?: string | null;
            photoURI?: string | null;
          } | null;
          rating?: number | null;
          relativePublishTimeDescription?: string | null;
          text?: string | null;
        }

        const rawReviews = (place.reviews || []) as RawPlaceReview[];
        const reviews: PlaceReviewItem[] = rawReviews.map((r) => ({
          authorName: r.authorAttribution?.displayName || 'Google Reviewer',
          authorUri: r.authorAttribution?.uri || undefined,
          authorPhoto: r.authorAttribution?.photoURI || undefined,
          rating: r.rating ?? undefined,
          relativeTime: r.relativePublishTimeDescription || undefined,
          text: r.text || undefined,
        }));

        const loc = place.location
          ? { lat: place.location.lat(), lng: place.location.lng() }
          : undefined;

        onPlaceLoaded({
          displayName: place.displayName || undefined,
          formattedAddress: place.formattedAddress || undefined,
          rating: place.rating ?? undefined,
          userRatingCount: place.userRatingCount ?? undefined,
          googleMapsURI: place.googleMapsURI || undefined,
          location: loc,
          reviews,
        });
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        if (msg.includes('RESOURCE_EXHAUSTED') || msg.includes('OVER_QUERY_LIMIT') || msg.includes('429')) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        if (!cancelled) onPlaceLoaded(null);
      }
    }
    void loadGoogleBusinessProfile();
    return () => {
      cancelled = true;
    };
  }, [placesLib, onPlaceLoaded]);

  return (
    <GoogleMap
      mapId="DEMO_MAP_ID"
      defaultCenter={officeCoords}
      center={officeCoords}
      defaultZoom={14}
      gestureHandling="cooperative"
      internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
      style={{ width: '100%', height: '100%' }}
    >
      <AdvancedMarker
        ref={markerRef}
        position={officeCoords}
        onClick={() => setInfoOpen((prev) => !prev)}
        title={officeName}
      >
        <Pin background="#0B192C" borderColor="#C59B27" glyphColor="#E5C158" />
      </AdvancedMarker>

      {infoOpen && marker && (
        <InfoWindow anchor={marker} onCloseClick={() => setInfoOpen(false)} maxWidth={260}>
          <div className="p-1 space-y-1 text-[#0B192C]">
            <p className="font-bold text-sm">{officeName}</p>
            <p className="text-xs text-slate-600 leading-snug">{officeAddress}</p>
          </div>
        </InfoWindow>
      )}
    </GoogleMap>
  );
}

export default function GoogleMapSection({ showReviews = true }: { showReviews?: boolean }) {
  const { settings } = useData();
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;
  const [placeData, setPlaceData] = useState<PlaceProfileData | null>(null);

  const coords = placeData?.location || AYODHYA_OFFICE_COORDS;
  const directionsUrl =
    placeData?.googleMapsURI ||
    settings.googleBusinessUrl ||
    'https://www.google.com/maps/search/?api=1&query=Ram+Path+Road+Sai+Nagar+Ayodhya+224123';

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left: Office Details & Google Business Profile Verification */}
        <div className="lg:col-span-5 border border-slate-200 rounded-lg p-6 sm:p-8 flex flex-col justify-between bg-white">
          <div className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#9A7410]">
              Ayodhya Headquarters
            </p>
            <h3 className="font-display text-2xl font-bold text-[#0B192C]">
              Visit {settings.businessName}
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Located directly along Ram Path Road in Sai Nagar, our Ayodhya operations office coordinates private temple darshan logistics, fleet dispatches, and custom pan-India holidays.
            </p>

            <div className="pt-2 space-y-3 text-sm text-[#0B192C]">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#9A7410] shrink-0 mt-1" />
                <span>{placeData?.formattedAddress || settings.address}</span>
              </div>
              {placeData?.rating && (
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <Star className="w-4 h-4 text-[#C59B27] fill-[#C59B27]" />
                  <span className="tabular-nums">{placeData.rating.toFixed(1)} Google Rating</span>
                  {placeData.userRatingCount ? (
                    <span className="text-slate-500 font-normal tabular-nums">
                      ({placeData.userRatingCount} Google reviews)
                    </span>
                  ) : null}
                </div>
              )}
            </div>
          </div>

          <div className="pt-6 mt-6 border-t border-slate-100 flex flex-wrap gap-3">
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#0B192C] hover:bg-[#142B47] rounded-md transition-colors"
            >
              <Navigation className="w-3.5 h-3.5" />
              <span>Open in Google Maps</span>
            </a>
            <a
              href={settings.googleBusinessUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#0B192C] border border-slate-300 hover:border-[#0B192C] rounded-md transition-colors"
            >
              <span>Google Business Profile</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Right: Interactive Google Map */}
        <div className="lg:col-span-7 h-[360px] sm:h-[420px] rounded-lg overflow-hidden border border-slate-200 bg-slate-100">
          {apiKey ? (
            <APIProvider apiKey={apiKey} language="en" region="IN">
              <OfficeMapInner
                officeCoords={coords}
                officeName={settings.businessName}
                officeAddress={settings.address}
                onPlaceLoaded={setPlaceData}
              />
            </APIProvider>
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center space-y-3 bg-[#0B192C] text-white">
              <MapPin className="w-8 h-8 text-[#D4AF37]" />
              <p className="font-display text-xl font-bold">{settings.businessName} — Ayodhya</p>
              <p className="text-sm text-slate-300 max-w-md">{settings.address}</p>
              <a
                href={settings.googleBusinessUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#0B192C] bg-[#D4AF37] rounded-md"
              >
                <span>View on Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          )}
        </div>
      </div>

      {/* Genuine Google Business Profile Reviews Section (Never Fabricated) */}
      {showReviews && (
        <div className="border border-slate-200 rounded-lg p-6 sm:p-8 bg-slate-50/70">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h3 className="font-display text-2xl font-bold text-[#0B192C]">
                Verified Google Business Profile &amp; Guest Reviews
              </h3>
              <p className="text-sm text-slate-600 mt-1">
                {placeData?.reviews && placeData.reviews.length > 0
                  ? 'Live customer reviews loaded directly from Google Maps Platform.'
                  : 'Read genuine traveller feedback and verified guest experiences directly on our official Google Business Profile.'}
              </p>
            </div>
            <a
              href={settings.googleBusinessUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#0B192C] hover:bg-[#142B47] rounded-md whitespace-nowrap shrink-0"
            >
              <span>View / Write Review on Google</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {placeData?.reviews && placeData.reviews.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {placeData.reviews.slice(0, 3).map((rev, idx) => (
                <div key={idx} className="bg-white border border-slate-200 rounded-lg p-5 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      {rev.authorPhoto ? (
                        <img
                          src={rev.authorPhoto}
                          alt={rev.authorName}
                          referrerPolicy="no-referrer"
                          className="w-8 h-8 rounded-full object-cover shrink-0"
                        />
                      ) : (
                        <div className="w-8 h-8 rounded-full bg-[#0B192C] text-white text-xs font-bold flex items-center justify-center shrink-0">
                          {rev.authorName.slice(0, 1).toUpperCase()}
                        </div>
                      )}
                      <div className="min-w-0">
                        {rev.authorUri ? (
                          <a
                            href={rev.authorUri}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm font-semibold text-[#0B192C] hover:underline truncate block"
                          >
                            {rev.authorName}
                          </a>
                        ) : (
                          <span className="text-sm font-semibold text-[#0B192C] truncate block">
                            {rev.authorName}
                          </span>
                        )}
                        {rev.relativeTime && (
                          <span className="text-xs text-slate-500">{rev.relativeTime}</span>
                        )}
                      </div>
                    </div>
                    {rev.rating && (
                      <div className="flex items-center gap-1 text-xs font-semibold text-[#0B192C] shrink-0">
                        <Star className="w-3.5 h-3.5 text-[#C59B27] fill-[#C59B27]" />
                        <span className="tabular-nums">{rev.rating}</span>
                      </div>
                    )}
                  </div>
                  {rev.text && <p className="text-sm text-slate-600 leading-relaxed">{rev.text}</p>}
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white border border-slate-200 rounded-lg p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="text-sm font-semibold text-[#0B192C]">
                  Official Google Business Profile — Elite Holidays, Ayodhya
                </p>
                <p className="text-xs text-slate-600">
                  We publish only authentic, unedited Google reviews linked directly to Google Maps rather than static testimonials.
                </p>
              </div>
              <a
                href={settings.googleBusinessUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-[#9A7410] hover:underline whitespace-nowrap shrink-0"
              >
                Open Google Reviews →
              </a>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
