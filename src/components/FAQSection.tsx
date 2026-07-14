import { useState } from "react";
import { ChevronDown } from "lucide-react";

export function FAQSection() {
  const faqs = [
    {
      question: "What are the requirements for Umrah registration?",
      answer: "The main requirements include an original passport with a minimum validity of 7 months, ID card, family card, marriage certificate (for husband and wife), and recent passport photos with a white background. We will assist with the subsequent processes."
    },
    {
      question: "Is it possible to register for Umrah for a family?",
      answer: "Yes, absolutely. We provide special family packages (Private Package) as well as regular packages that can be adjusted to the needs of your family members."
    },
    {
      question: "How is the payment system?",
      answer: "Payments can be made via official company bank transfer. We accept full and staged payments (down payment and settlement as agreed)."
    },
    {
      question: "Does the price include flight tickets?",
      answer: "Yes, all our Umrah package prices include round-trip (PP) flight tickets, hotel accommodation, transportation while in the holy land, 3 meals a day, and an Umrah visa."
    },
    {
      question: "Who will accompany during the stay in the Holy Land?",
      answer: "Pilgrims will be accompanied by an experienced Tour Leader (TL) from the departure from Indonesia, as well as a knowledgeable and friendly Muthawwif (worship guide) while in the Holy Land."
    }
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-white py-20 px-6 md:px-12 lg:px-20">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-brand-gold font-semibold tracking-widest text-sm uppercase mb-2">Q & A</p>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-brand-green-dark mb-4">Frequently Asked Questions</h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="border border-gray-200 rounded-xl overflow-hidden transition-all duration-300">
              <button
                className="w-full text-left px-6 py-4 flex items-center justify-between bg-white hover:bg-gray-50 focus:outline-none"
                onClick={() => toggleFaq(index)}
              >
                <span className="font-semibold text-gray-900">{faq.question}</span>
                <ChevronDown className={`w-5 h-5 text-brand-gold transition-transform duration-300 ${openIndex === index ? "rotate-180" : ""}`} />
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? "max-h-96" : "max-h-0"
                }`}
              >
                <div className="p-6 pt-0 text-gray-600 leading-relaxed border-t border-gray-100">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
