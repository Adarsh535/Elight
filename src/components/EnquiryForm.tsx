import React, { useEffect, useState } from 'react';
import { CheckCircle2, MessageCircle, Phone } from 'lucide-react';
import { useData } from '../context/DataContext';
import { buildTelUrl, buildWhatsAppUrl } from '../utils/whatsapp';

interface EnquiryFormProps {
  defaultDestination?: string;
  defaultServiceType?: string;
  packageId?: string;
  packageTitle?: string;
  compact?: boolean;
  onSuccess?: () => void;
}

export default function EnquiryForm({
  defaultDestination = '',
  defaultServiceType = 'Tour Package',
  packageId,
  packageTitle,
  compact = false,
}: EnquiryFormProps) {
  const { submitEnquiry, settings } = useData();

  const [customerName, setCustomerName] = useState('');
  const [mobile, setMobile] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [destination, setDestination] = useState(defaultDestination);
  const [travelDate, setTravelDate] = useState('');
  const [travellers, setTravellers] = useState('2 Adults');
  const [days, setDays] = useState('3 Days / 2 Nights');
  const [hotelRequirement, setHotelRequirement] = useState('4-Star Premium');
  const [budget, setBudget] = useState('Flexible / Best Value');
  const [notes, setNotes] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  useEffect(() => {
    if (defaultDestination) {
      setDestination(defaultDestination);
    }
  }, [defaultDestination]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (customerName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (mobile.trim().length < 7) {
      setError('Please enter a valid mobile number.');
      return;
    }
    if (destination.trim().length < 2) {
      setError('Please specify your destination or travel route.');
      return;
    }

    setSubmitting(true);
    try {
      const id = await submitEnquiry({
        customerName,
        mobile,
        whatsapp: whatsapp || mobile,
        destination,
        travelDate,
        travellers,
        days,
        hotelRequirement,
        budget,
        notes,
        serviceType: defaultServiceType,
        packageId,
        packageTitle,
      });
      setSubmittedId(id);
    } catch (err) {
      setError(
        err instanceof Error
          ? 'Could not save your enquiry right now. Please connect directly via WhatsApp or phone below.'
          : 'Submission failed.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappSummary = `Hello Elite Holidays, I just submitted an enquiry (Ref: ${submittedId || 'Web'}).\nName: ${customerName}\nMobile: ${mobile}\nDestination: ${destination}\nTravel Date: ${travelDate || 'Flexible'}\nTravellers: ${travellers}\nDuration: ${days}\nHotel: ${hotelRequirement}\nBudget: ${budget}${notes ? `\nNotes: ${notes}` : ''}`;

  if (submittedId) {
    return (
      <div className="bg-slate-50 border border-slate-200 rounded-lg p-6 sm:p-8 text-center space-y-5">
        <div className="w-12 h-12 rounded-full bg-emerald-50 border border-emerald-200 text-[#15803D] mx-auto flex items-center justify-center">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <div className="space-y-2">
          <p className="text-xs font-mono text-[#9A7410] uppercase tracking-wider">
            Enquiry Recorded · Ref {submittedId}
          </p>
          <h3 className="font-display text-2xl font-bold text-[#0B192C]">
            Thank You, {customerName}
          </h3>
          <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
            Our Ayodhya travel specialists have received your request for <strong>{destination}</strong>. For immediate itinerary &amp; tariff assistance, message us directly on WhatsApp.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <a
            href={buildWhatsAppUrl(settings.whatsappNumber, whatsappSummary)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-md transition-colors w-full sm:w-auto"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Continue on WhatsApp</span>
          </a>
          <a
            href={buildTelUrl(settings.phone)}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-[#0B192C] border border-slate-300 hover:border-[#0B192C] rounded-md transition-colors w-full sm:w-auto"
          >
            <Phone className="w-4 h-4" />
            <span>Call {settings.phone}</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => {
            setSubmittedId(null);
            setNotes('');
          }}
          className="text-xs font-medium text-slate-500 hover:text-[#0B192C] underline cursor-pointer"
        >
          Submit another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {packageTitle && (
        <div className="px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-md text-xs text-slate-700">
          Selected Package: <strong className="text-[#0B192C]">{packageTitle}</strong>
        </div>
      )}

      {error && (
        <div className="p-3 rounded-md bg-red-50 border border-red-200 text-xs text-red-800">
          {error}
        </div>
      )}

      <div className={`grid grid-cols-1 ${compact ? 'sm:grid-cols-2' : 'md:grid-cols-2 lg:grid-cols-3'} gap-4`}>
        <div>
          <label className="block text-xs font-semibold text-[#0B192C] mb-1.5">
            Customer Name *
          </label>
          <input
            type="text"
            required
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            placeholder="Your full name"
            className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md bg-white focus:outline-none focus:border-[#0B192C]"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#0B192C] mb-1.5">
            Mobile Number *
          </label>
          <input
            type="tel"
            required
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            placeholder="+91 98XXXXXXXX"
            className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md bg-white focus:outline-none focus:border-[#0B192C]"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#0B192C] mb-1.5">
            WhatsApp Number
          </label>
          <input
            type="tel"
            value={whatsapp}
            onChange={(e) => setWhatsapp(e.target.value)}
            placeholder="Same as mobile if blank"
            className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md bg-white focus:outline-none focus:border-[#0B192C]"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#0B192C] mb-1.5">
            Destination / Route *
          </label>
          <input
            type="text"
            required
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            placeholder="e.g. Ayodhya, Varanasi, Kashmir"
            className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md bg-white focus:outline-none focus:border-[#0B192C]"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#0B192C] mb-1.5">
            Preferred Travel Date
          </label>
          <input
            type="date"
            value={travelDate}
            onChange={(e) => setTravelDate(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md bg-white focus:outline-none focus:border-[#0B192C]"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#0B192C] mb-1.5">
            Number of Travellers
          </label>
          <input
            type="text"
            value={travellers}
            onChange={(e) => setTravellers(e.target.value)}
            placeholder="e.g. 4 Adults, 2 Children"
            className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md bg-white focus:outline-none focus:border-[#0B192C]"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#0B192C] mb-1.5">
            Number of Days
          </label>
          <input
            type="text"
            value={days}
            onChange={(e) => setDays(e.target.value)}
            placeholder="e.g. 5 Days / 4 Nights"
            className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md bg-white focus:outline-none focus:border-[#0B192C]"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#0B192C] mb-1.5">
            Hotel Requirement
          </label>
          <select
            value={hotelRequirement}
            onChange={(e) => setHotelRequirement(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md bg-white focus:outline-none focus:border-[#0B192C]"
          >
            <option value="3-Star Comfort">3-Star Comfort</option>
            <option value="4-Star Premium">4-Star Premium</option>
            <option value="5-Star Luxury">5-Star Luxury</option>
            <option value="Heritage / Boutique Stay">Heritage / Boutique Stay</option>
            <option value="Clean Pilgrim / Budget Stay">Clean Pilgrim / Budget Stay</option>
            <option value="Transport / Taxi Only (No Hotel)">Transport / Taxi Only (No Hotel)</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#0B192C] mb-1.5">
            Estimated Budget
          </label>
          <input
            type="text"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            placeholder="e.g. ₹25,000 – ₹60,000 or Flexible"
            className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md bg-white focus:outline-none focus:border-[#0B192C]"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-[#0B192C] mb-1.5">
          Additional Requirements (Pickup point, vehicle choice, senior citizen assistance, etc.)
        </label>
        <textarea
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Tell us your pickup airport/railway station, vehicle preference (Sedan, Innova Crysta, Kia Carens, Tempo Traveller), or special requests..."
          className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md bg-white focus:outline-none focus:border-[#0B192C]"
        />
      </div>

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2">
        <button
          type="submit"
          disabled={submitting}
          className="px-6 py-3 text-sm font-semibold text-white bg-[#0B192C] hover:bg-[#142B47] disabled:opacity-60 rounded-md transition-colors cursor-pointer"
        >
          {submitting ? 'Submitting Enquiry...' : 'Submit Travel Enquiry'}
        </button>

        <a
          href={buildWhatsAppUrl(
            settings.whatsappNumber,
            `Hello Elite Holidays, I want to enquire about ${destination || 'a tour package'} for ${travellers || 'my group'}.`
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#0B192C] border border-slate-300 hover:border-[#0B192C] rounded-md transition-colors"
        >
          <MessageCircle className="w-4 h-4 text-[#15803D]" />
          <span>Direct WhatsApp Enquiry</span>
        </a>
      </div>
    </form>
  );
}
