import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import { onAuthStateChanged, signInWithPopup, signOut, User } from 'firebase/auth';
import { auth, db, googleProvider, handleFirestoreError, OperationType } from '../firebase';
import {
  DEFAULT_BLOGS,
  DEFAULT_OFFERS,
  DEFAULT_PACKAGES,
  DEFAULT_SITE_SETTINGS,
} from '../data/seedData';
import {
  BlogArticle,
  CustomerEnquiry,
  EnquiryStatus,
  SiteSettings,
  SpecialOffer,
  TourPackage,
} from '../types/travel';

const ADMIN_EMAIL = 'eliteholidays94@gmail.com';

interface NewEnquiryInput {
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
}

interface DataContextValue {
  packages: TourPackage[];
  offers: SpecialOffer[];
  blogs: BlogArticle[];
  enquiries: CustomerEnquiry[];
  settings: SiteSettings;
  loading: boolean;
  user: User | null;
  authReady: boolean;
  isAdmin: boolean;
  signInWithGoogle: () => Promise<void>;
  signOutUser: () => Promise<void>;
  submitEnquiry: (input: NewEnquiryInput) => Promise<string>;
  savePackage: (pkg: Omit<TourPackage, 'createdAt' | 'updatedAt'>, isNew: boolean) => Promise<void>;
  deletePackage: (id: string) => Promise<void>;
  saveOffer: (offer: Omit<SpecialOffer, 'createdAt' | 'updatedAt'>, isNew: boolean) => Promise<void>;
  deleteOffer: (id: string) => Promise<void>;
  saveBlog: (blog: Omit<BlogArticle, 'createdAt' | 'updatedAt'>, isNew: boolean) => Promise<void>;
  deleteBlog: (id: string) => Promise<void>;
  updateSettings: (next: Omit<SiteSettings, 'updatedAt'>) => Promise<void>;
  updateEnquiryStatus: (id: string, status: EnquiryStatus, notes?: string) => Promise<void>;
  deleteEnquiry: (id: string) => Promise<void>;
  seedCatalogToFirestore: () => Promise<void>;
  uploadImage: (dataUrl: string) => Promise<string>;
}

const DataContext = createContext<DataContextValue | null>(null);

function sanitizeId(raw: string): string {
  const cleaned = raw
    .toLowerCase()
    .replace(/[^a-z0-9-_]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 100);
  return cleaned || `item-${Date.now()}`;
}

export function DataProvider({ children }: { children: React.ReactNode }) {
  const [packages, setPackages] = useState<TourPackage[]>(DEFAULT_PACKAGES);
  const [offers, setOffers] = useState<SpecialOffer[]>(DEFAULT_OFFERS);
  const [blogs, setBlogs] = useState<BlogArticle[]>(DEFAULT_BLOGS);
  const [enquiries, setEnquiries] = useState<CustomerEnquiry[]>([]);
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SITE_SETTINGS);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);

  const isAdmin = useMemo(() => {
    return Boolean(user && user.emailVerified && user.email?.toLowerCase() === ADMIN_EMAIL);
  }, [user]);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (current) => {
      setUser(current);
      setAuthReady(true);
    });
    return () => unsub();
  }, []);

  // Subscribe to public collections (packages, offers, blogs, settings)
  useEffect(() => {
    const unsubPkgs = onSnapshot(
      query(collection(db, 'packages')),
      (snap) => {
        if (!snap.empty) {
          const items = snap.docs.map((d) => ({ ...(d.data() as TourPackage), id: d.id }));
          setPackages(items);
        } else {
          setPackages(DEFAULT_PACKAGES);
        }
        setLoading(false);
      },
      () => {
        setPackages(DEFAULT_PACKAGES);
        setLoading(false);
      }
    );

    const unsubOffers = onSnapshot(
      query(collection(db, 'offers')),
      (snap) => {
        if (!snap.empty) {
          setOffers(snap.docs.map((d) => ({ ...(d.data() as SpecialOffer), id: d.id })));
        } else {
          setOffers(DEFAULT_OFFERS);
        }
      },
      () => {
        setOffers(DEFAULT_OFFERS);
      }
    );

    const unsubBlogs = onSnapshot(
      query(collection(db, 'blogs')),
      (snap) => {
        if (!snap.empty) {
          setBlogs(snap.docs.map((d) => ({ ...(d.data() as BlogArticle), id: d.id })));
        } else {
          setBlogs(DEFAULT_BLOGS);
        }
      },
      () => {
        setBlogs(DEFAULT_BLOGS);
      }
    );

    const unsubSettings = onSnapshot(
      doc(db, 'settings', 'site'),
      (snap) => {
        if (snap.exists()) {
          setSettings({ ...DEFAULT_SITE_SETTINGS, ...(snap.data() as SiteSettings) });
        }
      },
      () => {
        // Keep defaults if settings doc not yet created
      }
    );

    return () => {
      unsubPkgs();
      unsubOffers();
      unsubBlogs();
      unsubSettings();
    };
  }, []);

  // Subscribe to enquiries ONLY when authenticated as verified Admin
  useEffect(() => {
    if (!authReady || !isAdmin) {
      setEnquiries([]);
      return;
    }
    const q = query(collection(db, 'enquiries'), orderBy('createdAt', 'desc'));
    const unsub = onSnapshot(
      q,
      (snap) => {
        setEnquiries(snap.docs.map((d) => ({ ...(d.data() as CustomerEnquiry), id: d.id })));
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, 'enquiries');
      }
    );
    return () => unsub();
  }, [authReady, isAdmin]);

  // Inject Google Analytics dynamically if configured in SiteSettings
  useEffect(() => {
    const gaId = settings.gaMeasurementId?.trim();
    if (!gaId || !/^G-[A-Z0-9]+$/i.test(gaId)) return;
    if (document.getElementById('elite-ga-script')) return;

    const script = document.createElement('script');
    script.id = 'elite-ga-script';
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
    document.head.appendChild(script);

    const inline = document.createElement('script');
    inline.id = 'elite-ga-init';
    inline.text = `window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${gaId}');`;
    document.head.appendChild(inline);
  }, [settings.gaMeasurementId]);

  const signInWithGoogle = async () => {
    await signInWithPopup(auth, googleProvider);
  };

  const signOutUser = async () => {
    await signOut(auth);
  };

  const submitEnquiry = async (input: NewEnquiryInput): Promise<string> => {
    const enquiryId = `enq-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    const payload: Record<string, unknown> = {
      customerName: input.customerName.trim().slice(0, 100),
      mobile: input.mobile.trim().slice(0, 25),
      whatsapp: (input.whatsapp || input.mobile).trim().slice(0, 25),
      destination: input.destination.trim().slice(0, 120),
      status: 'New',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };

    if (input.travelDate?.trim()) payload.travelDate = input.travelDate.trim().slice(0, 40);
    if (input.travellers?.trim()) payload.travellers = input.travellers.trim().slice(0, 40);
    if (input.days?.trim()) payload.days = input.days.trim().slice(0, 40);
    if (input.hotelRequirement?.trim()) payload.hotelRequirement = input.hotelRequirement.trim().slice(0, 100);
    if (input.budget?.trim()) payload.budget = input.budget.trim().slice(0, 80);
    if (input.notes?.trim()) payload.notes = input.notes.trim().slice(0, 1500);
    if (input.serviceType?.trim()) payload.serviceType = input.serviceType.trim().slice(0, 80);
    if (input.packageId?.trim()) payload.packageId = input.packageId.trim().slice(0, 128);
    if (input.packageTitle?.trim()) payload.packageTitle = input.packageTitle.trim().slice(0, 140);

    try {
      await setDoc(doc(db, 'enquiries', enquiryId), payload);
      return enquiryId;
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `enquiries/${enquiryId}`);
    }
  };

  const savePackage = async (
    pkg: Omit<TourPackage, 'createdAt' | 'updatedAt'>,
    isNew: boolean
  ) => {
    const docId = sanitizeId(pkg.id || pkg.slug || pkg.title);
    const slug = sanitizeId(pkg.slug || pkg.title);
    const data: Record<string, unknown> = {
      title: pkg.title.trim().slice(0, 140),
      slug,
      category: pkg.category,
      destination: pkg.destination.trim().slice(0, 100),
      duration: pkg.duration.trim().slice(0, 60),
      startingPrice: pkg.startingPrice.trim().slice(0, 60),
      summary: pkg.summary.trim().slice(0, 600),
      imageUrl: pkg.imageUrl.trim().slice(0, 600),
      itinerary: (pkg.itinerary || []).slice(0, 30),
      inclusions: (pkg.inclusions || []).slice(0, 30),
      exclusions: (pkg.exclusions || []).slice(0, 30),
      featured: Boolean(pkg.featured),
      active: Boolean(pkg.active),
      updatedAt: serverTimestamp(),
    };
    if (pkg.priceNote !== undefined) data.priceNote = pkg.priceNote.trim().slice(0, 140);
    if (pkg.offerBadge !== undefined) data.offerBadge = pkg.offerBadge.trim().slice(0, 80);
    if (pkg.hotelDetails !== undefined) data.hotelDetails = pkg.hotelDetails.trim().slice(0, 300);
    if (pkg.mealsAndTransport !== undefined)
      data.mealsAndTransport = pkg.mealsAndTransport.trim().slice(0, 300);

    try {
      if (isNew) {
        data.createdAt = serverTimestamp();
        await setDoc(doc(db, 'packages', docId), data);
      } else {
        await updateDoc(doc(db, 'packages', docId), data);
      }
    } catch (error) {
      handleFirestoreError(error, isNew ? OperationType.CREATE : OperationType.UPDATE, `packages/${docId}`);
    }
  };

  const deletePackage = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'packages', id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `packages/${id}`);
    }
  };

  const saveOffer = async (
    offer: Omit<SpecialOffer, 'createdAt' | 'updatedAt'>,
    isNew: boolean
  ) => {
    const docId = sanitizeId(offer.id || offer.title);
    const data: Record<string, unknown> = {
      title: offer.title.trim().slice(0, 140),
      discountLabel: offer.discountLabel.trim().slice(0, 60),
      active: Boolean(offer.active),
      updatedAt: serverTimestamp(),
    };
    if (offer.subtitle !== undefined) data.subtitle = offer.subtitle.trim().slice(0, 240);
    if (offer.destination !== undefined) data.destination = offer.destination.trim().slice(0, 100);
    if (offer.validUntil !== undefined) data.validUntil = offer.validUntil.trim().slice(0, 60);
    if (offer.code !== undefined) data.code = offer.code.trim().slice(0, 40);

    try {
      if (isNew) {
        data.createdAt = serverTimestamp();
        await setDoc(doc(db, 'offers', docId), data);
      } else {
        await updateDoc(doc(db, 'offers', docId), data);
      }
    } catch (error) {
      handleFirestoreError(error, isNew ? OperationType.CREATE : OperationType.UPDATE, `offers/${docId}`);
    }
  };

  const deleteOffer = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'offers', id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `offers/${id}`);
    }
  };

  const saveBlog = async (
    blog: Omit<BlogArticle, 'createdAt' | 'updatedAt'>,
    isNew: boolean
  ) => {
    const docId = sanitizeId(blog.id || blog.slug || blog.title);
    const slug = sanitizeId(blog.slug || blog.title);
    const data: Record<string, unknown> = {
      title: blog.title.trim().slice(0, 160),
      slug,
      category: blog.category.trim().slice(0, 60),
      excerpt: blog.excerpt.trim().slice(0, 400),
      content: blog.content.trim().slice(0, 15000),
      active: Boolean(blog.active),
      updatedAt: serverTimestamp(),
    };
    if (blog.imageUrl !== undefined) data.imageUrl = blog.imageUrl.trim().slice(0, 600);
    if (blog.author !== undefined) data.author = blog.author.trim().slice(0, 80);
    if (blog.readTime !== undefined) data.readTime = blog.readTime.trim().slice(0, 40);
    if (blog.publishedDate !== undefined) data.publishedDate = blog.publishedDate.trim().slice(0, 40);

    try {
      if (isNew) {
        data.createdAt = serverTimestamp();
        await setDoc(doc(db, 'blogs', docId), data);
      } else {
        await updateDoc(doc(db, 'blogs', docId), data);
      }
    } catch (error) {
      handleFirestoreError(error, isNew ? OperationType.CREATE : OperationType.UPDATE, `blogs/${docId}`);
    }
  };

  const deleteBlog = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'blogs', id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `blogs/${id}`);
    }
  };

  const updateSettings = async (next: Omit<SiteSettings, 'updatedAt'>) => {
    const data: Record<string, unknown> = {
      businessName: next.businessName.trim().slice(0, 100),
      tagline: (next.tagline || '').trim().slice(0, 180),
      address: next.address.trim().slice(0, 300),
      phone: next.phone.trim().slice(0, 30),
      whatsappNumber: next.whatsappNumber.trim().slice(0, 30),
      email: next.email.trim().slice(0, 120),
      website: (next.website || '').trim().slice(0, 120),
      googleBusinessUrl: (next.googleBusinessUrl || '').trim().slice(0, 300),
      gaMeasurementId: (next.gaMeasurementId || '').trim().slice(0, 40),
      updatedAt: serverTimestamp(),
    };
    try {
      await setDoc(doc(db, 'settings', 'site'), data);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'settings/site');
    }
  };

  const updateEnquiryStatus = async (id: string, status: EnquiryStatus, notes?: string) => {
    const payload: Record<string, unknown> = {
      status,
      updatedAt: serverTimestamp(),
    };
    if (notes !== undefined) {
      payload.notes = notes.trim().slice(0, 1500);
    }
    try {
      await updateDoc(doc(db, 'enquiries', id), payload);
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `enquiries/${id}`);
    }
  };

  const deleteEnquiry = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'enquiries', id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `enquiries/${id}`);
    }
  };

  const seedCatalogToFirestore = async () => {
    for (const pkg of DEFAULT_PACKAGES) {
      await savePackage(pkg, true);
    }
    for (const offer of DEFAULT_OFFERS) {
      await saveOffer(offer, true);
    }
    for (const blog of DEFAULT_BLOGS) {
      await saveBlog(blog, true);
    }
    await updateSettings(DEFAULT_SITE_SETTINGS);
  };

  const uploadImage = async (dataUrl: string): Promise<string> => {
    const token = await auth.currentUser?.getIdToken();
    if (!token) {
      throw new Error('Please sign in as Admin first.');
    }
    const resp = await fetch('/api/upload', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ dataUrl }),
    });
    const json = (await resp.json()) as { url?: string; error?: string };
    if (!resp.ok || !json.url) {
      throw new Error(json.error || 'Image upload failed.');
    }
    return json.url;
  };

  return (
    <DataContext.Provider
      value={{
        packages,
        offers,
        blogs,
        enquiries,
        settings,
        loading,
        user,
        authReady,
        isAdmin,
        signInWithGoogle,
        signOutUser,
        submitEnquiry,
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
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) {
    throw new Error('useData must be used inside DataProvider');
  }
  return ctx;
}
