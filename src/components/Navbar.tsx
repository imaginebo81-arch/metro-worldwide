import { ArrowRight } from "lucide-react";

export function Navbar() {
  return (
    <nav className="absolute top-0 left-0 right-0 z-50 py-4 px-6 md:px-12 lg:px-20 flex items-center justify-between bg-white shadow-md text-brand-green-dark">
      {/* Logo */}
      <div className="flex items-center">
        <img 
          src="https://res.cloudinary.com/dm3scoj2q/image/upload/v1784027200/metro-worldwide-logo_ob6tfi.png" 
          alt="Metro Worldwide" 
          className="h-10 md:h-12 w-auto object-contain"
        />
      </div>

      {/* Nav Links */}
      <div className="hidden lg:flex items-center gap-8 text-sm font-medium">
        <a href="#" className="hover:text-brand-gold transition-colors">About</a>
        <a href="#" className="hover:text-brand-gold transition-colors">Packages</a>
        <a href="#" className="hover:text-brand-gold transition-colors">Features</a>
        <a href="#" className="hover:text-brand-gold transition-colors">Team</a>
        <a href="#" className="hover:text-brand-gold transition-colors">Gallery</a>
        <a href="#" className="hover:text-brand-gold transition-colors">Testimonials</a>
      </div>

      {/* Action Button */}
      <div className="hidden md:block">
        <button className="bg-brand-gold hover:bg-brand-gold-hover text-white px-5 py-2.5 rounded-full font-medium text-sm flex items-center gap-2 transition-colors">
          View Packages
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Mobile Menu Toggle (Placeholder) */}
      <div className="lg:hidden">
        <button className="p-2">
          <div className="w-6 h-0.5 bg-brand-green-dark mb-1.5"></div>
          <div className="w-6 h-0.5 bg-brand-green-dark mb-1.5"></div>
          <div className="w-6 h-0.5 bg-brand-green-dark"></div>
        </button>
      </div>
    </nav>
  );
}
