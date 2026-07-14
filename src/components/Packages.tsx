import { CheckCircle2, Clock } from "lucide-react";

export function Packages() {
  const packages = [
    {
      name: "Economy",
      price: "24.900.000",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/13/The_Kaaba_in_Mecca.jpg/600px-The_Kaaba_in_Mecca.jpg",
      features: [
        "3-Star Hotel",
        "3x Meals a Day",
        "AC Transportation",
        "Makkah & Madinah City Tour"
      ]
    },
    {
      name: "Regular",
      price: "28.900.000",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/Masjid_al-Haram%2C_Mecca%2C_Saudi_Arabia.jpg/600px-Masjid_al-Haram%2C_Mecca%2C_Saudi_Arabia.jpg",
      features: [
        "4-Star Hotel",
        "3x Meals a Day",
        "AC Transportation",
        "Makkah & Madinah City Tour"
      ]
    },
    {
      name: "VIP",
      price: "34.900.000",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Prophet%27s_Mosque_in_Medina.jpg/600px-Prophet%27s_Mosque_in_Medina.jpg",
      features: [
        "5-Star Hotel",
        "3x Meals a Day",
        "AC Transportation",
        "Makkah & Madinah City Tour"
      ]
    },
    {
      name: "Private",
      price: "38.900.000",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Mecca_Saudi_Arabia_Masjid-al-Haram-01.jpg/600px-Mecca_Saudi_Arabia_Masjid-al-Haram-01.jpg",
      features: [
        "5-Star Hotel",
        "3x Meals a Day",
        "AC Transportation",
        "Exclusive & Private Tour"
      ]
    }
  ];

  return (
    <section className="bg-gray-100 py-20 px-6 md:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-brand-gold font-semibold tracking-widest text-xs sm:text-sm uppercase mb-2">Choose the Best Package</p>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-brand-green-dark mb-4">Umrah Packages According to Your Needs</h2>
          
          {/* Ornamental Divider */}
          <div className="flex items-center justify-center gap-2">
            <div className="h-px w-12 bg-brand-gold/50"></div>
            <div className="w-2 h-2 rotate-45 border border-brand-gold"></div>
            <div className="w-3 h-3 rotate-45 border border-brand-gold"></div>
            <div className="w-2 h-2 rotate-45 border border-brand-gold"></div>
            <div className="h-px w-12 bg-brand-gold/50"></div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {packages.map((pkg, idx) => (
            <div key={idx} className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 flex flex-col transition-transform hover:-translate-y-1 duration-300">
              <div className="relative h-48">
                <img src={pkg.image} alt={pkg.name} className="w-full h-full object-cover" />
                <div className="absolute bottom-4 left-4 bg-brand-green-dark text-white px-4 py-1 text-sm font-medium rounded-md">
                  {pkg.name}
                </div>
              </div>
              <div className="p-6 flex-grow flex flex-col">
                <p className="text-gray-500 text-sm mb-1">Starting from</p>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Rp {pkg.price}</h3>
                
                <ul className="space-y-3 mb-8 flex-grow">
                  {pkg.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-2 text-sm text-gray-700">
                      <CheckCircle2 className="w-4 h-4 text-brand-green-dark mt-0.5 shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <button className="w-full bg-brand-gold hover:bg-brand-gold-hover text-white py-3 rounded-xl font-medium transition-colors">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 flex items-center justify-center gap-2 text-gray-500 text-sm">
          <Clock className="w-4 h-4" />
          <p>Prices are subject to change. Contact us for the latest information.</p>
        </div>
      </div>
    </section>
  );
}
