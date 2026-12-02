import React, { useState } from 'react';
import {
  BookOpen,
  Building,
  Database,
  Inbox,
  LogOut,
  MessageCircle,
  Package,
  Plus,
  Sparkles,
  Trash2,
  Upload,
} from 'lucide-react';
import { useData } from '../context/DataContext';
import { IMAGES } from '../data/seedData';
import {
  BlogArticle,
  CustomerEnquiry,
  EnquiryStatus,
  ItineraryDay,
  PackageCategory,
  SpecialOffer,
  TourPackage,
} from '../types/travel';
import { usePageSEO } from '../utils/seo';
import { buildWhatsAppUrl } from '../utils/whatsapp';

type AdminTab = 'packages' | 'offers' | 'enquiries' | 'blogs' | 'settings';

const CATEGORIES: PackageCategory[] = [
  'Ayodhya',
  'Varanasi',
  'Prayagraj',
  'Chitrakoot',
  'Lucknow',
  'India Holiday',
  'International',
  'Group Tour',
  'Customized',
];

function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('Could not read file'));
    reader.readAsDataURL(file);
  });
}

export default function AdminPage() {
  const {
    packages,
    offers,
    blogs,
    enquiries,
    settings,
    user,
    authReady,
    isAdmin,
    signInWithGoogle,
    signOutUser,
    savePackage,
    deletePackage,
    saveOffer,
    deleteOffer,
    saveBlog,
    deleteBlog,
    updateSettings,
    updateEnquiryStatus,
    deleteEnquiry,
    seedCatalogToFirestore,
    uploadImage,
  } = useData();

  usePageSEO({
    title: 'Admin Dashboard | ELITE HOLIDAYS Management Console',
    description: 'Manage tour packages, prices, offers, photos, customer enquiries, blog guides, and business contact details.',
    path: '/admin',
  });

  const [tab, setTab] = useState<AdminTab>('packages');
  const [toast, setToast] = useState<string>('');
  const [busy, setBusy] = useState(false);

  // Package editor state
  const [editingPkg, setEditingPkg] = useState<TourPackage | null>(null);
  const [isNewPkg, setIsNewPkg] = useState(false);

  // Offer editor state
  const [editingOffer, setEditingOffer] = useState<SpecialOffer | null>(null);
  const [isNewOffer, setIsNewOffer] = useState(false);

  // Blog editor state
  const [editingBlog, setEditingBlog] = useState<BlogArticle | null>(null);
  const [isNewBlog, setIsNewBlog] = useState(false);

  // Enquiry filter
  const [enqFilter, setEnqFilter] = useState<string>('All');

  // Settings form
  const [siteForm, setSiteForm] = useState(settings);

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 4000);
  };

  if (!authReady) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center p-8 text-sm text-slate-600">
        Checking admin session...
      </div>
    );
  }

  if (!user || !isAdmin) {
    return (
      <div className="min-h-[70vh] bg-slate-50 flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-white border border-slate-200 rounded-xl p-8 text-center space-y-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#9A7410]">
            ELITE HOLIDAYS · Management Console
          </p>
          <h1 className="font-display text-3xl font-bold text-[#0B192C]">Admin Sign In</h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            Sign in with your authorized administrator Google account (<strong>eliteholidays94@gmail.com</strong>) to manage tour packages, prices, offers, photos, blog articles, and customer enquiries.
          </p>

          {user && !isAdmin && (
            <div className="p-3 rounded-md bg-amber-50 border border-amber-200 text-xs text-amber-900">
              Signed in as <strong>{user.email}</strong>, which does not have administrator permissions. Please sign out and sign in with eliteholidays94@gmail.com.
            </div>
          )}

          <div className="flex flex-col gap-3 pt-2">
            <button
              type="button"
              onClick={() => void signInWithGoogle()}
              className="w-full py-3 px-5 text-sm font-semibold text-white bg-[#0B192C] hover:bg-[#142B47] rounded-md transition-colors cursor-pointer"
            >
              Sign in with Google
            </button>
            {user && (
              <button
                type="button"
                onClick={() => void signOutUser()}
                className="w-full py-2.5 px-5 text-xs font-semibold text-slate-600 border border-slate-200 rounded-md cursor-pointer"
              >
                Sign Out
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  const handleSeedCatalog = async () => {
    setBusy(true);
    try {
      await seedCatalogToFirestore();
      notify('Default tour packages, offers, blog guides & contact settings synced to cloud database.');
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Sync failed.');
    } finally {
      setBusy(false);
    }
  };

  const handleUploadPhoto = async (
    e: React.ChangeEvent<HTMLInputElement>,
    onUrl: (url: string) => void
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusy(true);
    try {
      const dataUrl = await fileToDataUrl(file);
      const url = await uploadImage(dataUrl);
      onUrl(url);
      notify('Photograph uploaded successfully.');
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Upload failed.');
    } finally {
      setBusy(false);
    }
  };

  const openNewPackage = () => {
    setIsNewPkg(true);
    setEditingPkg({
      id: `pkg-${Date.now()}`,
      title: '',
      slug: '',
      category: 'Ayodhya',
      destination: '',
      duration: '3 Days / 2 Nights',
      startingPrice: 'Price on Request',
      priceNote: 'Tailored to travel dates & hotel tier',
      offerBadge: '',
      summary: '',
      imageUrl: IMAGES.ayodhya,
      hotelDetails: 'Verified 3-Star / 4-Star / 5-Star Hotels',
      mealsAndTransport: 'Daily Breakfast · Private AC Vehicle',
      itinerary: [{ day: 1, title: 'Arrival & Sightseeing', description: '' }],
      inclusions: ['Private AC vehicle transfers', 'Hotel accommodation with breakfast'],
      exclusions: ['Airfare / rail tickets', 'Personal expenses'],
      featured: false,
      active: true,
    });
  };

  const handleSavePackage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPkg) return;
    setBusy(true);
    try {
      await savePackage(editingPkg, isNewPkg);
      setEditingPkg(null);
      notify('Tour package saved.');
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Could not save package.');
    } finally {
      setBusy(false);
    }
  };

  const handleSaveOffer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingOffer) return;
    setBusy(true);
    try {
      await saveOffer(editingOffer, isNewOffer);
      setEditingOffer(null);
      notify('Offer saved.');
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Could not save offer.');
    } finally {
      setBusy(false);
    }
  };

  const handleSaveBlog = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingBlog) return;
    setBusy(true);
    try {
      await saveBlog(editingBlog, isNewBlog);
      setEditingBlog(null);
      notify('Blog article saved.');
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Could not save article.');
    } finally {
      setBusy(false);
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      await updateSettings(siteForm);
      notify('Business contact details & SEO settings updated.');
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Could not save settings.');
    } finally {
      setBusy(false);
    }
  };

  const filteredEnquiries = enquiries.filter((item) =>
    enqFilter === 'All' ? true : item.status === enqFilter
  );

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Top Admin Header */}
      <div className="bg-[#0B192C] text-white border-b border-white/10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#E5C158]">
              ELITE HOLIDAYS · No-Code Admin Console
            </p>
            <h1 className="font-display text-2xl font-bold text-white mt-0.5">
              Website &amp; Booking Manager
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              disabled={busy}
              onClick={() => void handleSeedCatalog()}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold bg-[#D4AF37] text-[#0B192C] hover:bg-[#E5C158] rounded-md cursor-pointer"
            >
              <Database className="w-3.5 h-3.5" />
              <span>Sync Default Catalog to Cloud</span>
            </button>
            <button
              type="button"
              onClick={() => void signOutUser()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold border border-white/25 hover:border-white rounded-md cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out ({user.email})</span>
            </button>
          </div>
        </div>
      </div>

      {toast && (
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-4">
          <div className="bg-emerald-50 border border-emerald-200 text-emerald-900 px-4 py-3 rounded-md text-sm font-medium">
            {toast}
          </div>
        </div>
      )}

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Workspace Navigation Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-4">
          {[
            { id: 'packages', label: `Tour Packages (${packages.length})`, icon: Package },
            { id: 'enquiries', label: `Customer Enquiries (${enquiries.length})`, icon: Inbox },
            { id: 'offers', label: `Offers & Deals (${offers.length})`, icon: Sparkles },
            { id: 'blogs', label: `Blog & Guides (${blogs.length})`, icon: BookOpen },
            { id: 'settings', label: 'Contact & Settings', icon: Building },
          ].map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setTab(item.id as AdminTab);
                  if (item.id === 'settings') setSiteForm(settings);
                }}
                className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-md transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#0B192C] text-white'
                    : 'bg-white border border-slate-200 text-slate-700 hover:text-[#0B192C]'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: PACKAGES */}
        {tab === 'packages' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-2xl font-bold text-[#0B192C]">
                  Manage Tour Packages &amp; Prices
                </h2>
                <p className="text-xs text-slate-600 mt-0.5">
                  Add packages, update prices, edit day-wise itineraries, or upload destination photos.
                </p>
              </div>
              <button
                type="button"
                onClick={openNewPackage}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#0B192C] hover:bg-[#142B47] rounded-md cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add New Package</span>
              </button>
            </div>

            {editingPkg && (
              <form
                onSubmit={handleSavePackage}
                className="bg-white border border-slate-200 rounded-xl p-6 space-y-5"
              >
                <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                  <h3 className="font-display text-xl font-bold text-[#0B192C]">
                    {isNewPkg ? 'Create Tour Package' : `Edit: ${editingPkg.title}`}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setEditingPkg(null)}
                    className="text-xs text-slate-500 hover:text-[#0B192C] cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold mb-1">Package Title *</label>
                    <input
                      type="text"
                      required
                      value={editingPkg.title}
                      onChange={(e) => setEditingPkg({ ...editingPkg, title: e.target.value })}
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">Category *</label>
                    <select
                      value={editingPkg.category}
                      onChange={(e) =>
                        setEditingPkg({ ...editingPkg, category: e.target.value as PackageCategory })
                      }
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md bg-white"
                    >
                      {CATEGORIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">Destination *</label>
                    <input
                      type="text"
                      required
                      value={editingPkg.destination}
                      onChange={(e) => setEditingPkg({ ...editingPkg, destination: e.target.value })}
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">Duration *</label>
                    <input
                      type="text"
                      required
                      value={editingPkg.duration}
                      onChange={(e) => setEditingPkg({ ...editingPkg, duration: e.target.value })}
                      placeholder="e.g. 4 Days / 3 Nights"
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">Starting Price *</label>
                    <input
                      type="text"
                      required
                      value={editingPkg.startingPrice}
                      onChange={(e) => setEditingPkg({ ...editingPkg, startingPrice: e.target.value })}
                      placeholder="e.g. ₹14,500 per person or Price on Request"
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">Offer Label (Optional)</label>
                    <input
                      type="text"
                      value={editingPkg.offerBadge || ''}
                      onChange={(e) => setEditingPkg({ ...editingPkg, offerBadge: e.target.value })}
                      placeholder="e.g. Festive Deal"
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
                    />
                  </div>
                </div>

                {/* Photo Upload + URL */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
                  <div className="md:col-span-8">
                    <label className="block text-xs font-semibold mb-1">Destination Photograph URL *</label>
                    <input
                      type="text"
                      required
                      value={editingPkg.imageUrl}
                      onChange={(e) => setEditingPkg({ ...editingPkg, imageUrl: e.target.value })}
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
                    />
                  </div>
                  <div className="md:col-span-4">
                    <label className="inline-flex items-center justify-center gap-2 w-full px-4 py-2 text-xs font-semibold text-[#0B192C] border border-slate-300 hover:border-[#0B192C] rounded-md cursor-pointer bg-slate-50">
                      <Upload className="w-4 h-4" />
                      <span>Upload Photo from Computer</span>
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        className="hidden"
                        onChange={(e) =>
                          void handleUploadPhoto(e, (url) =>
                            setEditingPkg((prev) => (prev ? { ...prev, imageUrl: url } : null))
                          )
                        }
                      />
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1">Summary *</label>
                  <textarea
                    rows={2}
                    required
                    value={editingPkg.summary}
                    onChange={(e) => setEditingPkg({ ...editingPkg, summary: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold mb-1">Hotel Details</label>
                    <input
                      type="text"
                      value={editingPkg.hotelDetails || ''}
                      onChange={(e) => setEditingPkg({ ...editingPkg, hotelDetails: e.target.value })}
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">Meals &amp; Transportation</label>
                    <input
                      type="text"
                      value={editingPkg.mealsAndTransport || ''}
                      onChange={(e) =>
                        setEditingPkg({ ...editingPkg, mealsAndTransport: e.target.value })
                      }
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
                    />
                  </div>
                </div>

                {/* Day-wise Itinerary Builder */}
                <div className="space-y-3 border-t border-slate-200 pt-4">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold uppercase tracking-wider text-[#0B192C]">
                      Day-Wise Itinerary
                    </label>
                    <button
                      type="button"
                      onClick={() =>
                        setEditingPkg({
                          ...editingPkg,
                          itinerary: [
                            ...editingPkg.itinerary,
                            {
                              day: editingPkg.itinerary.length + 1,
                              title: `Day ${editingPkg.itinerary.length + 1}`,
                              description: '',
                            },
                          ],
                        })
                      }
                      className="text-xs font-semibold text-[#9A7410] hover:underline cursor-pointer"
                    >
                      + Add Day
                    </button>
                  </div>

                  {editingPkg.itinerary.map((dayItem: ItineraryDay, idx: number) => (
                    <div key={idx} className="grid grid-cols-1 md:grid-cols-12 gap-3 bg-slate-50 p-3 rounded-md border border-slate-200">
                      <div className="md:col-span-4">
                        <input
                          type="text"
                          value={dayItem.title}
                          onChange={(e) => {
                            const next = [...editingPkg.itinerary];
                            next[idx] = { ...dayItem, title: e.target.value };
                            setEditingPkg({ ...editingPkg, itinerary: next });
                          }}
                          placeholder={`Day ${idx + 1} Title`}
                          className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded bg-white"
                        />
                      </div>
                      <div className="md:col-span-7">
                        <input
                          type="text"
                          value={dayItem.description}
                          onChange={(e) => {
                            const next = [...editingPkg.itinerary];
                            next[idx] = { ...dayItem, description: e.target.value };
                            setEditingPkg({ ...editingPkg, itinerary: next });
                          }}
                          placeholder="Day activities & sightseeing..."
                          className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded bg-white"
                        />
                      </div>
                      <div className="md:col-span-1 flex justify-end">
                        <button
                          type="button"
                          onClick={() => {
                            const next = editingPkg.itinerary
                              .filter((_, i) => i !== idx)
                              .map((d, i) => ({ ...d, day: i + 1 }));
                            setEditingPkg({ ...editingPkg, itinerary: next });
                          }}
                          className="text-red-600 hover:text-red-800 p-1 cursor-pointer"
                          aria-label="Remove day"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Inclusions & Exclusions */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-t border-slate-200 pt-4">
                  <div>
                    <label className="block text-xs font-semibold mb-1">
                      Inclusions (one per line)
                    </label>
                    <textarea
                      rows={4}
                      value={(editingPkg.inclusions || []).join('\n')}
                      onChange={(e) =>
                        setEditingPkg({
                          ...editingPkg,
                          inclusions: e.target.value.split('\n').filter(Boolean),
                        })
                      }
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-md"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">
                      Exclusions (one per line)
                    </label>
                    <textarea
                      rows={4}
                      value={(editingPkg.exclusions || []).join('\n')}
                      onChange={(e) =>
                        setEditingPkg({
                          ...editingPkg,
                          exclusions: e.target.value.split('\n').filter(Boolean),
                        })
                      }
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-md"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-6 pt-2">
                  <label className="inline-flex items-center gap-2 text-xs font-semibold">
                    <input
                      type="checkbox"
                      checked={editingPkg.featured}
                      onChange={(e) => setEditingPkg({ ...editingPkg, featured: e.target.checked })}
                    />
                    <span>Feature on Homepage</span>
                  </label>
                  <label className="inline-flex items-center gap-2 text-xs font-semibold">
                    <input
                      type="checkbox"
                      checked={editingPkg.active}
                      onChange={(e) => setEditingPkg({ ...editingPkg, active: e.target.checked })}
                    />
                    <span>Published / Visible</span>
                  </label>
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    type="submit"
                    disabled={busy}
                    className="px-6 py-2.5 text-sm font-semibold text-white bg-[#0B192C] hover:bg-[#142B47] rounded-md cursor-pointer"
                  >
                    Save Tour Package
                  </button>
                </div>
              </form>
            )}

            <div className="bg-white border border-slate-200 rounded-lg overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-xs text-slate-600">
                    <th className="py-3 px-4 font-semibold">Package</th>
                    <th className="py-3 px-4 font-semibold">Category</th>
                    <th className="py-3 px-4 font-semibold">Duration</th>
                    <th className="py-3 px-4 font-semibold">Starting Price</th>
                    <th className="py-3 px-4 font-semibold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {packages.map((pkg) => (
                    <tr key={pkg.id} className="hover:bg-slate-50/70">
                      <td className="py-3 px-4 font-medium text-[#0B192C]">
                        <div>{pkg.title}</div>
                        <div className="text-xs text-slate-500">{pkg.destination}</div>
                      </td>
                      <td className="py-3 px-4 text-xs text-slate-700">{pkg.category}</td>
                      <td className="py-3 px-4 text-xs text-slate-700 tabular-nums">{pkg.duration}</td>
                      <td className="py-3 px-4 text-xs font-semibold text-[#0B192C] tabular-nums">
                        {pkg.startingPrice}
                      </td>
                      <td className="py-3 px-4 text-right space-x-3 whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => {
                            setIsNewPkg(false);
                            setEditingPkg(pkg);
                          }}
                          className="text-xs font-semibold text-[#9A7410] hover:underline cursor-pointer"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => void deletePackage(pkg.id).then(() => notify('Package deleted.'))}
                          className="text-xs font-semibold text-red-600 hover:underline cursor-pointer"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 2: CUSTOMER ENQUIRIES */}
        {tab === 'enquiries' && (
          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-2xl font-bold text-[#0B192C]">
                  Customer Trip, Taxi &amp; B2B Enquiries
                </h2>
                <p className="text-xs text-slate-600">
                  Protected customer submissions. Click WhatsApp Reply to send an instant quote.
                </p>
              </div>
              <div className="flex flex-wrap gap-1 p-1 bg-white border border-slate-200 rounded-lg">
                {['All', 'New', 'Contacted', 'Quoted', 'Confirmed', 'Archived'].map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setEnqFilter(st)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded cursor-pointer ${
                      enqFilter === st ? 'bg-[#0B192C] text-white' : 'text-slate-600'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            {filteredEnquiries.length === 0 ? (
              <div className="bg-white border border-slate-200 rounded-lg p-10 text-center text-sm text-slate-600">
                No customer enquiries in this view yet. All website enquiry form submissions appear here automatically in real time.
              </div>
            ) : (
              <div className="space-y-4">
                {filteredEnquiries.map((enq: CustomerEnquiry) => (
                  <div
                    key={enq.id}
                    className="bg-white border border-slate-200 rounded-lg p-5 space-y-4"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <p className="text-xs font-mono text-[#9A7410]">
                          {enq.serviceType || 'Enquiry'} · {enq.destination}
                        </p>
                        <h3 className="font-display text-lg font-bold text-[#0B192C]">
                          {enq.customerName} —{' '}
                          <span className="font-mono text-sm font-normal tabular-nums">
                            {enq.mobile}
                          </span>
                        </h3>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <select
                          value={enq.status}
                          onChange={(e) =>
                            void updateEnquiryStatus(
                              enq.id,
                              e.target.value as EnquiryStatus,
                              enq.notes
                            ).then(() => notify('Enquiry status updated.'))
                          }
                          className="px-3 py-1.5 text-xs font-semibold border border-slate-300 rounded bg-white"
                        >
                          {['New', 'Contacted', 'Quoted', 'Confirmed', 'Archived'].map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>

                        <a
                          href={buildWhatsAppUrl(
                            enq.whatsapp || enq.mobile,
                            `Namaste ${enq.customerName}, thank you for contacting Elite Holidays (Ayodhya) regarding ${enq.destination}.`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#15803D] rounded"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          <span>WhatsApp Reply</span>
                        </a>

                        <button
                          type="button"
                          onClick={() => void deleteEnquiry(enq.id).then(() => notify('Enquiry removed.'))}
                          className="p-1.5 text-red-600 hover:bg-red-50 rounded cursor-pointer"
                          aria-label="Delete enquiry"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-xs text-slate-600 pt-2 border-t border-slate-100">
                      <div>
                        <span className="block text-slate-400">Travel Date</span>
                        <strong className="text-[#0B192C]">{enq.travelDate || 'Flexible'}</strong>
                      </div>
                      <div>
                        <span className="block text-slate-400">Travellers</span>
                        <strong className="text-[#0B192C]">{enq.travellers || '-'}</strong>
                      </div>
                      <div>
                        <span className="block text-slate-400">Duration</span>
                        <strong className="text-[#0B192C]">{enq.days || '-'}</strong>
                      </div>
                      <div>
                        <span className="block text-slate-400">Hotel Tier</span>
                        <strong className="text-[#0B192C]">{enq.hotelRequirement || '-'}</strong>
                      </div>
                      <div>
                        <span className="block text-slate-400">Budget</span>
                        <strong className="text-[#0B192C]">{enq.budget || '-'}</strong>
                      </div>
                    </div>

                    {enq.notes && (
                      <p className="text-xs text-slate-700 bg-slate-50 p-3 rounded border border-slate-100">
                        {enq.notes}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 3: SPECIAL OFFERS */}
        {tab === 'offers' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl font-bold text-[#0B192C]">
                Special Offers &amp; Seasonal Deals
              </h2>
              <button
                type="button"
                onClick={() => {
                  setIsNewOffer(true);
                  setEditingOffer({
                    id: `offer-${Date.now()}`,
                    title: '',
                    subtitle: '',
                    destination: '',
                    discountLabel: '',
                    validUntil: '',
                    code: '',
                    active: true,
                  });
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#0B192C] rounded-md cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add Offer</span>
              </button>
            </div>

            {editingOffer && (
              <form onSubmit={handleSaveOffer} className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold mb-1">Offer Title *</label>
                    <input
                      type="text"
                      required
                      value={editingOffer.title}
                      onChange={(e) => setEditingOffer({ ...editingOffer, title: e.target.value })}
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">Offer / Discount Label *</label>
                    <input
                      type="text"
                      required
                      value={editingOffer.discountLabel}
                      onChange={(e) =>
                        setEditingOffer({ ...editingOffer, discountLabel: e.target.value })
                      }
                      placeholder="e.g. Seasonal Group Tariff"
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">Destination</label>
                    <input
                      type="text"
                      value={editingOffer.destination || ''}
                      onChange={(e) =>
                        setEditingOffer({ ...editingOffer, destination: e.target.value })
                      }
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">Validity / Promo Code</label>
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        value={editingOffer.validUntil || ''}
                        onChange={(e) =>
                          setEditingOffer({ ...editingOffer, validUntil: e.target.value })
                        }
                        placeholder="Valid Until"
                        className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
                      />
                      <input
                        type="text"
                        value={editingOffer.code || ''}
                        onChange={(e) => setEditingOffer({ ...editingOffer, code: e.target.value })}
                        placeholder="Code"
                        className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
                      />
                    </div>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Description</label>
                  <textarea
                    rows={2}
                    value={editingOffer.subtitle || ''}
                    onChange={(e) => setEditingOffer({ ...editingOffer, subtitle: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
                  />
                </div>
                <label className="inline-flex items-center gap-2 text-xs font-semibold">
                  <input
                    type="checkbox"
                    checked={editingOffer.active}
                    onChange={(e) => setEditingOffer({ ...editingOffer, active: e.target.checked })}
                  />
                  <span>Active on Website</span>
                </label>
                <div className="flex gap-3">
                  <button
                    type="submit"
                    disabled={busy}
                    className="px-5 py-2.5 text-xs font-semibold text-white bg-[#0B192C] rounded-md cursor-pointer"
                  >
                    Save Offer
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingOffer(null)}
                    className="px-4 py-2.5 text-xs text-slate-600 border border-slate-300 rounded-md cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {offers.map((offer) => (
                <div key={offer.id} className="bg-white border border-slate-200 rounded-lg p-5 space-y-3">
                  <div className="flex justify-between items-start gap-2">
                    <span className="text-xs font-semibold text-[#9A7410]">{offer.discountLabel}</span>
                    <span className="text-xs text-slate-500">{offer.active ? 'Active' : 'Hidden'}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#0B192C]">{offer.title}</h3>
                  <p className="text-xs text-slate-600">{offer.subtitle}</p>
                  <div className="pt-3 border-t border-slate-100 flex gap-4 text-xs font-semibold">
                    <button
                      type="button"
                      onClick={() => {
                        setIsNewOffer(false);
                        setEditingOffer(offer);
                      }}
                      className="text-[#9A7410] hover:underline cursor-pointer"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => void deleteOffer(offer.id).then(() => notify('Offer deleted.'))}
                      className="text-red-600 hover:underline cursor-pointer"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: BLOG ARTICLES */}
        {tab === 'blogs' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl font-bold text-[#0B192C]">
                Manage Blog &amp; Travel Guides
              </h2>
              <button
                type="button"
                onClick={() => {
                  setIsNewBlog(true);
                  setEditingBlog({
                    id: `guide-${Date.now()}`,
                    title: '',
                    slug: '',
                    category: 'Travel Guide',
                    excerpt: '',
                    content: '',
                    imageUrl: IMAGES.ayodhya,
                    author: 'Elite Holidays Editorial Desk',
                    readTime: '4 min read',
                    publishedDate: 'Travel Guide',
                    active: true,
                  });
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#0B192C] rounded-md cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Write New Article</span>
              </button>
            </div>

            {editingBlog && (
              <form onSubmit={handleSaveBlog} className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold mb-1">Article Title *</label>
                    <input
                      type="text"
                      required
                      value={editingBlog.title}
                      onChange={(e) => setEditingBlog({ ...editingBlog, title: e.target.value })}
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">Category *</label>
                    <input
                      type="text"
                      required
                      value={editingBlog.category}
                      onChange={(e) => setEditingBlog({ ...editingBlog, category: e.target.value })}
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
                  <div className="md:col-span-8">
                    <label className="block text-xs font-semibold mb-1">Cover Photo URL</label>
                    <input
                      type="text"
                      value={editingBlog.imageUrl || ''}
                      onChange={(e) => setEditingBlog({ ...editingBlog, imageUrl: e.target.value })}
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
                    />
                  </div>
                  <div className="md:col-span-4">
                    <label className="inline-flex items-center justify-center gap-2 w-full px-4 py-2 text-xs font-semibold text-[#0B192C] border border-slate-300 rounded-md cursor-pointer bg-slate-50">
                      <Upload className="w-4 h-4" />
                      <span>Upload Cover Image</span>
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        className="hidden"
                        onChange={(e) =>
                          void handleUploadPhoto(e, (url) =>
                            setEditingBlog((prev) => (prev ? { ...prev, imageUrl: url } : null))
                          )
                        }
                      />
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1">Short Excerpt *</label>
                  <textarea
                    rows={2}
                    required
                    value={editingBlog.excerpt}
                    onChange={(e) => setEditingBlog({ ...editingBlog, excerpt: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1">Full Article Content *</label>
                  <textarea
                    rows={7}
                    required
                    value={editingBlog.content}
                    onChange={(e) => setEditingBlog({ ...editingBlog, content: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
                  />
                </div>

                <div className="flex gap-3">
                  <button
                    type="submit"
                    disabled={busy}
                    className="px-5 py-2.5 text-xs font-semibold text-white bg-[#0B192C] rounded-md cursor-pointer"
                  >
                    Publish Article
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingBlog(null)}
                    className="px-4 py-2.5 text-xs text-slate-600 border border-slate-300 rounded-md cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {blogs.map((b) => (
                <div key={b.id} className="bg-white border border-slate-200 rounded-lg p-5 space-y-3">
                  <p className="text-xs font-semibold text-[#9A7410]">{b.category}</p>
                  <h3 className="font-display text-lg font-bold text-[#0B192C]">{b.title}</h3>
                  <p className="text-xs text-slate-600 line-clamp-3">{b.excerpt}</p>
                  <div className="pt-3 border-t border-slate-100 flex gap-4 text-xs font-semibold">
                    <button
                      type="button"
                      onClick={() => {
                        setIsNewBlog(false);
                        setEditingBlog(b);
                      }}
                      className="text-[#9A7410] hover:underline cursor-pointer"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => void deleteBlog(b.id).then(() => notify('Article deleted.'))}
                      className="text-red-600 hover:underline cursor-pointer"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: SITE SETTINGS */}
        {tab === 'settings' && (
          <form
            onSubmit={handleSaveSettings}
            className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 max-w-3xl space-y-5"
          >
            <h2 className="font-display text-2xl font-bold text-[#0B192C]">
              Business Contact Details &amp; Analytics
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold mb-1">Business Name *</label>
                <input
                  type="text"
                  required
                  value={siteForm.businessName}
                  onChange={(e) => setSiteForm({ ...siteForm, businessName: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Tagline</label>
                <input
                  type="text"
                  value={siteForm.tagline}
                  onChange={(e) => setSiteForm({ ...siteForm, tagline: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Display Phone *</label>
                <input
                  type="text"
                  required
                  value={siteForm.phone}
                  onChange={(e) => setSiteForm({ ...siteForm, phone: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">WhatsApp Digits (with 91) *</label>
                <input
                  type="text"
                  required
                  value={siteForm.whatsappNumber}
                  onChange={(e) => setSiteForm({ ...siteForm, whatsappNumber: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Email Address *</label>
                <input
                  type="email"
                  required
                  value={siteForm.email}
                  onChange={(e) => setSiteForm({ ...siteForm, email: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Google Analytics Measurement ID</label>
                <input
                  type="text"
                  value={siteForm.gaMeasurementId || ''}
                  onChange={(e) => setSiteForm({ ...siteForm, gaMeasurementId: e.target.value })}
                  placeholder="e.g. G-XXXXXXXXXX"
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">Office Address *</label>
              <input
                type="text"
                required
                value={siteForm.address}
                onChange={(e) => setSiteForm({ ...siteForm, address: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">Google Business Profile Link</label>
              <input
                type="url"
                value={siteForm.googleBusinessUrl}
                onChange={(e) => setSiteForm({ ...siteForm, googleBusinessUrl: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
              />
            </div>

            <button
              type="submit"
              disabled={busy}
              className="px-6 py-3 text-sm font-semibold text-white bg-[#0B192C] hover:bg-[#142B47] rounded-md cursor-pointer"
            >
              Save Business Settings
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
