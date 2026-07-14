import { ImageIcon } from "lucide-react";

export function GalleryTestimonial() {
  const galleryImages = [
    "https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/Kaaba_during_Hajj.jpg/400px-Kaaba_during_Hajj.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/Masjid_Nabawi_-_Medina.jpg/400px-Masjid_Nabawi_-_Medina.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/The_Prophet%27s_Mosque_%28Al-Masjid_al-Nabawi%29.jpg/400px-The_Prophet%27s_Mosque_%28Al-Masjid_al-Nabawi%29.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/The_Quba_Mosque.jpg/400px-The_Quba_Mosque.jpg"
  ];

  return (
    <section className="bg-gray-100 pb-20 px-6 md:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto bg-brand-green-dark rounded-3xl p-6 md:p-10 text-white shadow-xl overflow-hidden relative">
        {/* Subtle background decoration */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 relative z-10">
          
          {/* Gallery Section */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-brand-gold font-semibold tracking-widest text-sm uppercase">Umrah Gallery</h3>
            </div>
            
            <div className="grid grid-cols-4 gap-2 md:gap-4 mb-6">
              {galleryImages.map((img, idx) => (
                <div key={idx} className="aspect-[3/4] rounded-lg overflow-hidden border border-white/10">
                  <img src={img} alt={`Gallery ${idx + 1}`} className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" />
                </div>
              ))}
            </div>
            
            <div className="flex justify-center">
              <button className="flex items-center gap-2 border border-white/30 hover:bg-white/10 px-5 py-2 rounded-full text-sm font-medium transition-colors">
                <ImageIcon className="w-4 h-4" />
                View Gallery
              </button>
            </div>
          </div>

          {/* Testimonial Section */}
          <div className="flex flex-col justify-center">
            <h3 className="text-brand-gold font-semibold tracking-widest text-sm uppercase mb-8 text-center lg:text-left">Pilgrim Testimonials</h3>
            
            <div className="flex gap-4">
              <div className="text-brand-gold text-5xl font-serif leading-none opacity-80">"</div>
              <div>
                <p className="text-lg md:text-xl leading-relaxed italic text-gray-200 mb-8">
                  Alhamdulillah, the Umrah journey with Metro Worldwide was very memorable. Excellent service, comfortable hotels, and the muthawwif was very helpful.
                </p>
                
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gray-300 overflow-hidden border-2 border-brand-gold">
                    <img src="https://ui-avatars.com/api/?name=Siti+Aisyah&background=D4AF37&color=fff" alt="Siti Aisyah" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white text-lg">Siti Aisyah</h4>
                    <p className="text-brand-gold text-sm">Regular Umrah Pilgrim</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Pagination Dots */}
            <div className="flex items-center gap-2 mt-8 justify-center lg:justify-start pl-16">
              <button className="w-2.5 h-2.5 rounded-full bg-brand-gold"></button>
              <button className="w-2.5 h-2.5 rounded-full bg-white/20 hover:bg-white/40 transition-colors"></button>
              <button className="w-2.5 h-2.5 rounded-full bg-white/20 hover:bg-white/40 transition-colors"></button>
              <button className="w-2.5 h-2.5 rounded-full bg-white/20 hover:bg-white/40 transition-colors"></button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
