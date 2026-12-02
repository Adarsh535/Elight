import React from 'react';
import { useData } from '../context/DataContext';
import { usePageSEO } from '../utils/seo';

export function PrivacyPolicyPage() {
  const { settings } = useData();
  usePageSEO({
    title: 'Privacy Policy | ELITE HOLIDAYS Ayodhya',
    description: 'Privacy Policy for Elite Holidays detailing how customer enquiry data is protected and used solely for travel planning.',
    path: '/privacy-policy',
  });

  return (
    <div className="py-16 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-slate-700 text-sm leading-relaxed">
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0B192C]">Privacy Policy</h1>
        <p>
          {settings.businessName} (&ldquo;we&rdquo;, &ldquo;our&rdquo;, &ldquo;us&rdquo;) operates from {settings.address}. We respect your privacy and collect personal contact details—such as your name, mobile number, WhatsApp number, and travel preferences—strictly to prepare tour quotes, coordinate hotel or taxi reservations, and provide travel support.
        </p>
        <h2 className="font-display text-xl font-bold text-[#0B192C] pt-2">1. Information We Collect</h2>
        <p>
          When you submit an enquiry form on {settings.website}, we record your submitted trip parameters securely in our database so our travel coordinators can contact you via phone, WhatsApp, or email. We never sell or rent customer contact records to third parties.
        </p>
        <h2 className="font-display text-xl font-bold text-[#0B192C] pt-2">2. Google Maps Platform &amp; Analytics</h2>
        <p>
          This website integrates Google Maps features to display our Ayodhya office location and verified Google Business Profile listings. Use of Google Maps features is subject to the Google Maps/Google Earth Additional Terms of Service and the Google Privacy Policy.
        </p>
        <h2 className="font-display text-xl font-bold text-[#0B192C] pt-2">3. Data Deletion &amp; Contact</h2>
        <p>
          To request updates or deletion of your enquiry details, email us at {settings.email} or call {settings.phone}.
        </p>
      </div>
    </div>
  );
}

export function TermsPage() {
  const { settings } = useData();
  usePageSEO({
    title: 'Terms & Conditions | ELITE HOLIDAYS Ayodhya',
    description: 'Booking terms and conditions for Elite Holidays tour packages, taxi services, and hotel reservations.',
    path: '/terms-and-conditions',
  });

  return (
    <div className="py-16 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-slate-700 text-sm leading-relaxed">
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0B192C]">
          Terms &amp; Conditions
        </h1>
        <p>
          All tour itineraries, vehicle rentals, and hotel bookings arranged by {settings.businessName} are subject to written confirmation and real-time supplier availability at the time of booking.
        </p>
        <h2 className="font-display text-xl font-bold text-[#0B192C] pt-2">1. Quotations &amp; Pricing</h2>
        <p>
          Displayed itineraries serve as planning frameworks. Final package prices are provided in writing after confirming travel dates, hotel category, room occupancy, and vehicle choice. Peak festival dates in Ayodhya, Varanasi, and Prayagraj may carry seasonal supplier surcharges communicated transparently prior to confirmation.
        </p>
        <h2 className="font-display text-xl font-bold text-[#0B192C] pt-2">2. Temple Darshan &amp; Local Regulations</h2>
        <p>
          Darshan access, security checks, and traffic movement near Shri Ram Janmabhoomi (Ayodhya) and Kashi Vishwanath (Varanasi) are governed by local temple trusts and district authorities. Our chauffeurs and coordinators guide guests to authorized drop zones and timings.
        </p>
        <h2 className="font-display text-xl font-bold text-[#0B192C] pt-2">3. Jurisdiction</h2>
        <p>
          All bookings and services coordinated by {settings.businessName} are governed by applicable Indian laws with jurisdiction in Ayodhya, Uttar Pradesh.
        </p>
      </div>
    </div>
  );
}

export function CancellationPolicyPage() {
  const { settings } = useData();
  usePageSEO({
    title: 'Cancellation & Refund Policy | ELITE HOLIDAYS Ayodhya',
    description: 'Transparent cancellation, rescheduling, and refund guidelines for Elite Holidays bookings.',
    path: '/cancellation-policy',
  });

  return (
    <div className="py-16 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-slate-700 text-sm leading-relaxed">
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0B192C]">
          Cancellation &amp; Rescheduling Policy
        </h1>
        <p>
          Because hotel properties, airlines, and peak-season vehicles enforce supplier-specific retention policies, exact cancellation terms are always stated clearly on your written booking confirmation from {settings.businessName}.
        </p>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>15+ Days Prior to Travel:</strong> Standard administrative charges or actual non-refundable hotel/flight supplier fees apply.
          </li>
          <li>
            <strong>7 to 14 Days Prior to Travel:</strong> Subject to hotel and transport retention policies communicated in your confirmed quote.
          </li>
          <li>
            <strong>Under 7 Days / Peak Festival Dates / No-Show:</strong> Bookings during major festivals or within 7 days of check-in are generally non-refundable per hotel rules, though we strive to assist with date rescheduling wherever hotels permit.
          </li>
        </ul>
        <p>
          For cancellations or date changes, contact our Ayodhya desk immediately via email at {settings.email} or WhatsApp at {settings.phone}.
        </p>
      </div>
    </div>
  );
}
