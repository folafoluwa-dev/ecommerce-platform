// src/components/export/FAQ.jsx
import { useState } from "react";

const FAQItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <div className="border-b border-gray-200">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full text-left py-4 flex justify-between items-center"
      >
        <span className="font-semibold text-gray-900">{question}</span>
        <span className="text-2xl text-green-700">{isOpen ? "−" : "+"}</span>
      </button>
      {isOpen && (
        <div className="pb-4 text-gray-600">
          {answer}
        </div>
      )}
    </div>
  );
};

export default function FAQ() {
  const faqs = [
    {
      question: "What is the minimum order quantity (MOQ)?",
      answer: "MOQ varies by product. Generally, 500kg for dry goods, 1000L for oils, and 200kg for seafood. Contact us for specific product MOQs."
    },
    {
      question: "How long does shipping take?",
      answer: "Air freight: 5-7 days, Sea freight: 25-40 days depending on destination. Express courier: 3-5 days for samples."
    },
    {
      question: "What certifications do your products have?",
      answer: "All products are NAFDAC approved. We provide phytosanitary certificates, HACCP compliance, and ISO certification where applicable."
    },
    {
      question: "Do you provide samples?",
      answer: "Yes, we provide product samples for quality approval. Sample cost is refundable on first bulk order."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept wire transfers, letters of credit (LC), and other payment methods based on agreement terms."
    },
    {
      question: "Do you handle customs clearance?",
      answer: "We provide complete export documentation. Customs clearance at destination is the buyer's responsibility, though we can recommend customs brokers."
    }
  ];
  
  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-green-700 font-semibold text-sm uppercase tracking-wide">FAQ</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-600">
            Everything you need to know about our export services
          </p>
        </div>
        
        <div className="bg-gray-50 rounded-2xl p-6">
          {faqs.map((faq, index) => (
            <FAQItem key={index} {...faq} />
          ))}
        </div>
      </div>
    </section>
  );
}