// src/components/export/ExportFeatures.jsx
const FeatureCard = ({ icon, title, description, color }) => {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 group">
      <div className={`w-16 h-16 ${color} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
        <span className="text-3xl">{icon}</span>
      </div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
};

export default function ExportFeatures() {
  const features = [
    {
      icon: "🔬",
      title: "Quality Control",
      description: "Every product undergoes rigorous quality testing and meets international standards.",
      color: "bg-green-100"
    },
    {
      icon: "📦",
      title: "Export Packaging",
      description: "Vacuum-sealed, moisture-proof packaging designed for long-distance shipping.",
      color: "bg-amber-100"
    },
    {
      icon: "📋",
      title: "Documentation",
      description: "Complete export documentation including phytosanitary certificates and customs clearance.",
      color: "bg-blue-100"
    },
    {
      icon: "🚢",
      title: "Global Shipping",
      description: "Reliable shipping partners with tracking and insurance options available.",
      color: "bg-purple-100"
    },
    {
      icon: "🤝",
      title: "Bulk Pricing",
      description: "Competitive wholesale pricing with volume discounts for large orders.",
      color: "bg-red-100"
    },
    {
      icon: "💬",
      title: "24/7 Support",
      description: "Dedicated account manager and multilingual customer support team.",
      color: "bg-indigo-100"
    }
  ];
  
  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-green-700 font-semibold text-sm uppercase tracking-wide">Why Choose Us</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">
            Comprehensive Export Solutions
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We provide end-to-end export services to ensure your products reach international markets seamlessly
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <FeatureCard key={index} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
}