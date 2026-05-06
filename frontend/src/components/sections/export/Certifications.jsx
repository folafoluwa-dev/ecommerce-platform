// src/components/export/Certifications.jsx
const Certification = ({ badge, title, description }) => {
  return (
    <div className="bg-white rounded-xl p-5 shadow-sm hover:shadow-md transition">
      <div className="flex items-start gap-4">
        <div className="text-3xl">{badge}</div>
        <div>
          <h3 className="font-semibold text-gray-900 mb-1">{title}</h3>
          <p className="text-sm text-gray-600">{description}</p>
        </div>
      </div>
    </div>
  );
};

export default function Certifications() {
  const certifications = [
    {
      badge: "✅",
      title: "NAFDAC Approved",
      description: "National Agency for Food & Drug Administration and Control certified"
    },
    {
      badge: "📋",
      title: "Phytosanitary Certified",
      description: "International plant health compliance for safe export"
    },
    {
      badge: "🚢",
      title: "Export Registered",
      description: "Nigerian Export Promotion Council (NEPC) registered"
    },
    {
      badge: "🔒",
      title: "HACCP Compliant",
      description: "Hazard Analysis Critical Control Point certified"
    },
    {
      badge: "🌐",
      title: "ISO 22000",
      description: "International Food Safety Management System certified"
    },
    {
      badge: "📦",
      title: "Customs Bonded",
      description: "Licensed by Nigerian Customs Service"
    }
  ];
  
  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-green-700 font-semibold text-sm uppercase tracking-wide">Certifications</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">
            Our Certifications
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We maintain the highest standards of quality and compliance
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {certifications.map((cert, index) => (
            <Certification key={index} {...cert} />
          ))}
        </div>
      </div>
    </section>
  );
}