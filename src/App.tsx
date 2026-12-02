import React, { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { DataProvider } from './context/DataContext';
import { TourPackage } from './types/travel';
import ErrorBoundary from './components/ErrorBoundary';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import PackageModal from './components/PackageModal';
import EnquiryModal from './components/EnquiryModal';
import HomePage from './pages/HomePage';
import DestinationPage from './pages/DestinationPage';
import TaxiPage from './pages/TaxiPage';
import HotelPage from './pages/HotelPage';
import B2BPage from './pages/B2BPage';
import AboutPage from './pages/AboutPage';
import BlogPage from './pages/BlogPage';
import ContactPage from './pages/ContactPage';
import AdminPage from './pages/AdminPage';
import { CancellationPolicyPage, PrivacyPolicyPage, TermsPage } from './pages/LegalPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function AppShell() {
  const [selectedPkg, setSelectedPkg] = useState<TourPackage | null>(null);
  const [enquiryModal, setEnquiryModal] = useState<{
    open: boolean;
    destination?: string;
    serviceType?: string;
    packageId?: string;
    packageTitle?: string;
  }>({ open: false });

  const [gmpQuotaExceeded, setGmpQuotaExceeded] = useState(false);

  useEffect(() => {
    const handleQuota = () => setGmpQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuota);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuota);
  }, []);

  const openEnquiry = (prefill?: {
    destination?: string;
    serviceType?: string;
    packageId?: string;
    packageTitle?: string;
  }) => {
    setEnquiryModal({
      open: true,
      destination: prefill?.destination,
      serviceType: prefill?.serviceType,
      packageId: prefill?.packageId,
      packageTitle: prefill?.packageTitle,
    });
  };

  const handleEnquirePackage = (pkg: TourPackage) => {
    openEnquiry({
      destination: pkg.destination,
      serviceType: 'Tour Package',
      packageId: pkg.id,
      packageTitle: pkg.title,
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0B192C]">
      <ScrollToTop />

      {gmpQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Navbar onOpenEnquiry={(prefill) => openEnquiry(prefill)} />

      <main className="flex-1">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                onSelectPackage={setSelectedPkg}
                onEnquirePackage={handleEnquirePackage}
                onOpenEnquiry={openEnquiry}
              />
            }
          />
          <Route path="/about-us" element={<AboutPage />} />
          <Route
            path="/ayodhya-tour-packages"
            element={
              <DestinationPage
                configKey="ayodhya"
                onSelectPackage={setSelectedPkg}
                onEnquirePackage={handleEnquirePackage}
              />
            }
          />
          <Route
            path="/varanasi-tour-packages"
            element={
              <DestinationPage
                configKey="varanasi"
                onSelectPackage={setSelectedPkg}
                onEnquirePackage={handleEnquirePackage}
              />
            }
          />
          <Route
            path="/prayagraj-tour-packages"
            element={
              <DestinationPage
                configKey="prayagraj"
                onSelectPackage={setSelectedPkg}
                onEnquirePackage={handleEnquirePackage}
              />
            }
          />
          <Route
            path="/chitrakoot-tour-packages"
            element={
              <DestinationPage
                configKey="chitrakoot"
                onSelectPackage={setSelectedPkg}
                onEnquirePackage={handleEnquirePackage}
              />
            }
          />
          <Route
            path="/lucknow-tour-packages"
            element={
              <DestinationPage
                configKey="lucknow"
                onSelectPackage={setSelectedPkg}
                onEnquirePackage={handleEnquirePackage}
              />
            }
          />
          <Route
            path="/india-holiday-packages"
            element={
              <DestinationPage
                configKey="india"
                onSelectPackage={setSelectedPkg}
                onEnquirePackage={handleEnquirePackage}
              />
            }
          />
          <Route
            path="/international-tour-packages"
            element={
              <DestinationPage
                configKey="international"
                onSelectPackage={setSelectedPkg}
                onEnquirePackage={handleEnquirePackage}
              />
            }
          />
          <Route
            path="/group-tours"
            element={
              <DestinationPage
                configKey="group"
                onSelectPackage={setSelectedPkg}
                onEnquirePackage={handleEnquirePackage}
              />
            }
          />
          <Route
            path="/customized-tour-packages"
            element={
              <DestinationPage
                configKey="customized"
                onSelectPackage={setSelectedPkg}
                onEnquirePackage={handleEnquirePackage}
              />
            }
          />
          <Route path="/taxi-car-rental" element={<TaxiPage />} />
          <Route path="/hotel-booking" element={<HotelPage />} />
          <Route path="/b2b-travel-partnership" element={<B2BPage />} />
          <Route path="/contact-us" element={<ContactPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms-and-conditions" element={<TermsPage />} />
          <Route path="/cancellation-policy" element={<CancellationPolicyPage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route
            path="*"
            element={
              <HomePage
                onSelectPackage={setSelectedPkg}
                onEnquirePackage={handleEnquirePackage}
                onOpenEnquiry={openEnquiry}
              />
            }
          />
        </Routes>
      </main>

      <Footer />
      <FloatingWhatsApp />

      <PackageModal
        pkg={selectedPkg}
        onClose={() => setSelectedPkg(null)}
        onEnquire={handleEnquirePackage}
      />

      <EnquiryModal
        open={enquiryModal.open}
        onClose={() => setEnquiryModal({ open: false })}
        defaultDestination={enquiryModal.destination}
        defaultServiceType={enquiryModal.serviceType}
        packageId={enquiryModal.packageId}
        packageTitle={enquiryModal.packageTitle}
      />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <DataProvider>
        <BrowserRouter>
          <AppShell />
        </BrowserRouter>
      </DataProvider>
    </ErrorBoundary>
  );
}
