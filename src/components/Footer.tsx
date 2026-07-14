import { Facebook, Instagram, Youtube, MapPin, Phone, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-white text-gray-600 border-t border-gray-200 pt-16">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        
        {/* Main Footer Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Col */}
          <div className="space-y-6">
            <img 
              src="https://res.cloudinary.com/dm3scoj2q/image/upload/v1784027200/metro-worldwide-logo_ob6tfi.png" 
              alt="Metro Worldwide" 
              className="h-12 w-auto object-contain"
            />
            <p className="text-sm leading-relaxed">
              Official and trusted Umrah Pilgrimage Organizer. Committed to providing the best worship services with prime facilities for your comfort in the Holy Land.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-brand-gold hover:text-white transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-brand-gold hover:text-white transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-brand-gold hover:text-white transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-gray-900 font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><a href="#" className="hover:text-brand-gold transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-brand-gold transition-colors">Umrah Packages</a></li>
              <li><a href="#" className="hover:text-brand-gold transition-colors">Departure Schedule</a></li>
              <li><a href="#" className="hover:text-brand-gold transition-colors">Journey Gallery</a></li>
              <li><a href="#" className="hover:text-brand-gold transition-colors">Terms & Conditions</a></li>
              <li><a href="#" className="hover:text-brand-gold transition-colors">FAQ</a></li>
            </ul>
          </div>

          {/* Packages */}
          <div>
            <h4 className="text-gray-900 font-bold text-lg mb-6">Popular Packages</h4>
            <ul className="space-y-4">
              <li><a href="#" className="hover:text-brand-gold transition-colors">3-Star Economy Umrah</a></li>
              <li><a href="#" className="hover:text-brand-gold transition-colors">4-Star Regular Umrah</a></li>
              <li><a href="#" className="hover:text-brand-gold transition-colors">5-Star VIP Umrah</a></li>
              <li><a href="#" className="hover:text-brand-gold transition-colors">Umrah Plus Turkey</a></li>
              <li><a href="#" className="hover:text-brand-gold transition-colors">Private Family Umrah</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-gray-900 font-bold text-lg mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                <span className="text-sm">Jl. Jend. Sudirman No. 123, Jakarta Selatan, 12190</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-brand-gold shrink-0" />
                <span className="text-sm">08 1234 5678 90</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-brand-gold shrink-0" />
                <span className="text-sm">info@metroworldwide.com</span>
              </li>
            </ul>
          </div>
        </div>

      </div>
      
      {/* Copyright */}
      <div className="bg-gray-50 border-t border-gray-200 py-6">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
          <p>&copy; {new Date().getFullYear()} Metro Worldwide. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-brand-gold transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-brand-gold transition-colors">Terms of Use</a>
          </div>
        </div>
      </div>
    </footer>
  );
}