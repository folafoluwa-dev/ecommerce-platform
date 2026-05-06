// src/components/export/ExportProcess.jsx
const ProcessStep = ({ number, title, description, icon }) => {
  return (
    <div className="relative">
      {number < 6 && (
        <div className="hidden lg:block absolute top-20 left-full w-full h-0.5 bg-green-200 -z-10"></div>
      )}
      <div className="bg-white rounded-2xl p-6 text-center shadow-sm hover:shadow-lg transition">
        <div className="w-20 h-20 bg-linear-to-br from-green-100 to-green-200 rounded-full flex items-center justify-center mx-auto mb-4 relative">
          <span className="text-3xl">{icon}</span>
          <div className="absolute -top-2 -right-2 w-8 h-8 bg-green-700 text-white rounded-full flex items-center justify-center text-sm font-bold">
            {number}
          </div>
        </div>
        <h3 className="text-lg font-semibold mb-2">{title}</h3>
        <p className="text-gray-600 text-sm">{description}</p>
      </div>
    </div>
  );
};

export default function ExportProcess() {
  const steps = [
    {
      number: 1,
      title: "Inquiry",
      description: "Contact us with your product requirements and quantity",
      icon: "📞"
    },
    {
      number: 2,
      title: "Quote",
      description: "Receive competitive pricing and shipping options",
      icon: "💰"
    },
    {
      number: 3,
      title: "Sampling",
      description: "Product samples sent for quality approval",
      icon: "🔬"
    },
    {
      number: 4,
      title: "Order Confirmation",
      description: "Confirm order details and payment terms",
      icon: "✅"
    },
    {
      number: 5,
      title: "Processing",
      description: "Products prepared, packaged, and documented",
      icon: "📦"
    },
    {
      number: 6,
      title: "Shipping",
      description: "Tracked delivery to your destination",
      icon: "🚢"
    }
  ];
  
  return (
    <section id="process" className="py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-green-700 font-semibold text-sm uppercase tracking-wide">Simple Process</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">
            How Export Works
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Our streamlined process makes international export hassle-free
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 relative">
          {steps.map((step) => (
            <ProcessStep key={step.number} {...step} />
          ))}
        </div>
      </div>
    </section>
  );
}