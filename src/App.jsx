import { useState } from 'react';
import Navbar from './components/Navbar';
import EnquiryModal from './components/EnquiryModal';
import HeroCarousel from './components/HeroCarousel';
import PropertyPage from './components/PropertyPage';
import AboutUs from './components/AboutUs';
import WhyChooseUs from './components/WhyChooseUs';
import Footer from './components/Footer';
import { properties } from './data/properties';

export default function App() {
  const [selected, setSelected] = useState(null);
  const [page, setPage] = useState('home');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleNavEnquiry = () => {
    setSelected(properties[0]);
    setIsModalOpen(true);
  };

  // const handlePropertySelect = (property) => {
  //   setSelected(property);
  //   setPage('property');
  //   setIsModalOpen(false); // gallery pehle dikhao, form baad me
  //   setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 50);
  // };

  const handlePropertySelect = (property) => {
  setSelected(property);
  setPage('property'); // pehle property page pe jao
  setIsModalOpen(true); // uske upar turant popup kholo
  setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 50);
};

  const goHome = () => { setPage('home'); setSelected(null); };
  const goAbout = () => { setPage('about'); setSelected(null); };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar onEnquiry={handleNavEnquiry} onAbout={goAbout} onHome={goHome} />

      <main className="flex-grow">
        {page === 'about'? (
          <AboutUs onBack={goHome} />
        ) : page === 'property' && selected? (
          <PropertyPage
            property={selected}
            onBack={goHome}
            onOpenForm={() => setIsModalOpen(true)}
          />
        ) : (
          <>
            <HeroCarousel onSelect={handlePropertySelect} />
            <WhyChooseUs />
          </>
        )}
      </main>

      {/* FOOTER AB HAMESHA DIKHEGA */}
      <Footer onAbout={goAbout} onHome={goHome} />

      <EnquiryModal
        property={selected}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}