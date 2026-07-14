import { MapPin, Phone, Mail, Clock } from "lucide-react";

export function ContactSection() {
  return (
    <section className="bg-white py-20 px-6 md:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto bg-brand-green-dark p-10 rounded-[30px]">
        <div className="text-center mb-16">
          <p className="text-brand-gold font-semibold tracking-widest text-sm uppercase mb-2">Contact Us</p>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-4">Ready to Serve Your Journey</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-serif font-bold text-white mb-6">Our Head Office</h3>
              <p className="text-gray-300 mb-8 leading-relaxed">
                Visit our office for further consultation regarding Umrah packages. Our team will be happy to help plan your worship journey.
              </p>
            </div>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-brand-gold/20 flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6 text-brand-gold" />
                </div>
                <div>
                  <h4 className="font-semibold text-white mb-1">Address</h4>
                  <p className="text-gray-300">Jl. Jend. Sudirman No. 123, Jakarta Selatan, 12190, Indonesia</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-brand-gold/20 flex items-center justify-center shrink-0">
                  <Phone className="w-6 h-6 text-brand-gold" />
                </div>
                <div>
                  <h4 className="font-semibold text-white mb-1">Phone & WhatsApp</h4>
                  <p className="text-gray-300">08 1234 5678 90 / (021) 123-4567</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-brand-gold/20 flex items-center justify-center shrink-0">
                  <Mail className="w-6 h-6 text-brand-gold" />
                </div>
                <div>
                  <h4 className="font-semibold text-white mb-1">Email</h4>
                  <p className="text-gray-300">info@metroworldwide.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-brand-gold/20 flex items-center justify-center shrink-0">
                  <Clock className="w-6 h-6 text-brand-gold" />
                </div>
                <div>
                  <h4 className="font-semibold text-white mb-1">Operating Hours</h4>
                  <p className="text-gray-300">Monday - Friday: 08:00 - 17:00<br/>Saturday: 08:00 - 13:00</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-3xl p-8 md:p-10 shadow-lg border border-gray-100">
            <h3 className="text-2xl font-serif font-bold text-gray-900 mb-8">Send a Message</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                  <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-gold/50 focus:border-brand-gold transition-colors" placeholder="Enter your name" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Phone/WA Number</label>
                  <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-gold/50 focus:border-brand-gold transition-colors" placeholder="Example: 0812..." />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Package Choice</label>
                <select className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-gold/50 focus:border-brand-gold transition-colors bg-white">
                  <option value="">Select Umrah Package</option>
                  <option value="ekonomis">Economy Package</option>
                  <option value="reguler">Regular Package</option>
                  <option value="vip">VIP Package</option>
                  <option value="private">Private Package</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Your Message</label>
                <textarea rows={4} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-gold/50 focus:border-brand-gold transition-colors" placeholder="Write your question or message here..."></textarea>
              </div>

              <button type="button" className="w-full bg-brand-gold hover:bg-brand-gold-hover text-white py-4 rounded-xl font-semibold transition-colors">
                Send Message Now
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
