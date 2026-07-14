import { Eye, MessageCircle, ShieldCheck, User, Building2, Heart } from "lucide-react";

export function Hero() {
  return (
    <div className="relative min-h-screen bg-brand-green-dark overflow-hidden flex flex-col justify-center">
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0 bg-brand-green-dark">
        <div className="absolute inset-0 bg-gradient-to-r from-brand-green-dark via-brand-green-dark/80 to-transparent w-full md:w-3/4 lg:w-2/3 z-10"></div>
        <img 
          src="https://jalaluddintravel.com/wp-content/uploads/2025/05/Pilgrims-walking-around-the-Kaaba-at-Masjid-al-Haram-in-Mecca-Saudi-Arabia-1.jpg" 
          alt="Kaaba" 
          className="w-full h-full object-cover object-right lg:object-center"
        />
      </div>

      {/* Main Content */}
      <div className="relative z-20 px-6 md:px-12 lg:px-20 pt-32 pb-20 max-w-4xl">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm text-xs text-white mb-6">
          <ShieldCheck className="w-4 h-4" />
          <span>Officially Licensed by Ministry of Religion RI • PPIU 2024</span>
        </div>

        {/* Heading */}
        <h1 className="text-4xl md:text-5xl lg:text-7xl font-serif font-bold text-white leading-tight mb-6">
          Umrah Journey <br />
          <span className="text-brand-gold">Comfortable &</span><br />
          <span className="text-brand-gold">Meaningful</span>
        </h1>

        {/* Subtitle */}
        <p className="text-gray-300 text-sm md:text-base max-w-xl mb-8 leading-relaxed">
          With a trusted travel agency, your worship is calmer and more solemn. Complete facilities, experienced guides, and excellent service for your comfort.
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap items-center gap-4 mb-16">
          <button className="bg-brand-gold hover:bg-brand-gold-hover text-brand-green-dark px-6 py-3 rounded-full font-semibold flex items-center gap-2 transition-colors">
            <Eye className="w-5 h-5" />
            View Umrah Packages
          </button>
          <button className="border border-white hover:bg-white/10 text-white px-6 py-3 rounded-full font-semibold flex items-center gap-2 transition-colors backdrop-blur-sm">
            <MessageCircle className="w-5 h-5" />
            Free Consultation
          </button>
        </div>

        {/* Features Bar */}
        <div className="bg-brand-green/80 backdrop-blur-md border border-white/10 rounded-2xl p-4 md:p-6 flex flex-wrap lg:flex-nowrap items-center gap-6 lg:gap-12 w-fit">
          <FeatureItem icon={<ShieldCheck />} title="Officially Licensed" subtitle="Ministry of Religion" />
          <div className="hidden lg:block w-px h-10 bg-white/20"></div>
          <FeatureItem icon={<User />} title="Professional Team" subtitle="Experienced" />
          <div className="hidden lg:block w-px h-10 bg-white/20"></div>
          <FeatureItem icon={<Building2 />} title="Complete Facilities" subtitle="Hotel & Transportation" />
          <div className="hidden lg:block w-px h-10 bg-white/20"></div>
          <FeatureItem icon={<Heart />} title="Excellent Service" subtitle="Your Comfort" />
        </div>
      </div>
      
      {/* Curve separator for the next section */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-20 translate-y-[1px]">
        <svg className="block w-full h-[50px] md:h-[80px]" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V120H0Z" fill="#f3f4f6"></path>
        </svg>
      </div>

      {/* Floating WhatsApp Button */}
      <a href="#" className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:scale-105 transition-transform flex items-center justify-center">
        <MessageCircle className="w-7 h-7" />
      </a>
    </div>
  );
}

function FeatureItem({ icon, title, subtitle }: { icon: React.ReactNode; title: string; subtitle: string }) {
  return (
    <div className="flex items-center gap-3 text-white">
      <div className="text-brand-gold w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center">
        {icon}
      </div>
      <div>
        <p className="font-semibold text-sm sm:text-base">{title}</p>
        <p className="text-gray-300 text-xs sm:text-sm">{subtitle}</p>
      </div>
    </div>
  );
}
