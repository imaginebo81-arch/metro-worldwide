import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Packages } from './components/Packages';
import { GalleryTestimonial } from './components/GalleryTestimonial';
import { FAQSection } from './components/FAQSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen font-sans selection:bg-brand-gold selection:text-brand-green-dark">
      <Navbar />
      <Hero />
      <Packages />
      <GalleryTestimonial />
      <FAQSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
