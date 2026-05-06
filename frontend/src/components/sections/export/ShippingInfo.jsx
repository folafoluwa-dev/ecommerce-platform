// src/components/export/ShippingInfo.jsx
export default function ShippingInfo() {
  const shippingMethods = [
    {
      method: "Air Freight",
      time: "5-7 days",
      suitable: "Small to medium orders (<500kg)",
      icon: "✈️"
    },
    {
      method: "Sea Freight (LCL)",
      time: "25-35 days",
      suitable: "Medium orders (500kg - 5,000kg)",
      icon: "🚢"
    },
    {
      method: "Sea Freight (FCL)",
      time: "30-40 days",
      suitable: "Large orders (20ft/40ft containers)",
      icon: "📦"
    },
    {
      method: "Express Courier",
      time: "3-5 days",
      suitable: "Sample orders (<50kg)",
      icon: "🚚"
    }
  ];
  
  const regions = [
    { region: "North America", time: "Air: 5-7 days | Sea: 25-35 days" },
    { region: "Europe", time: "Air: 4-6 days | Sea: 20-30 days" },
    { region: "Asia", time: "Air: 6-8 days | Sea: 30-40 days" },
    { region: "Middle East", time: "Air: 5-7 days | Sea: 25-35 days" },
    { region: "Africa", time: "Air: 2-4 days | Sea: 10-20 days" },
    { region: "South America", time: "Air: 7-10 days | Sea: 35-45 days" }
  ];
  
  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-green-700 font-semibold text-sm uppercase tracking-wide">Shipping Information</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">
            Global Delivery Network
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We ship to over 30 countries with multiple shipping options
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Shipping Methods */}
          <div>
            <h3 className="text-xl font-semibold mb-4">Shipping Methods</h3>
            <div className="space-y-3">
              {shippingMethods.map((method, index) => (
                <div key={index} className="bg-gray-50 rounded-xl p-4">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-2xl">{method.icon}</span>
                    <div>
                      <h4 className="font-semibold text-gray-900">{method.method}</h4>
                      <p className="text-sm text-gray-600">{method.time}</p>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600">{method.suitable}</p>
                </div>
              ))}
            </div>
          </div>
          
          {/* Delivery Times by Region */}
          <div>
            <h3 className="text-xl font-semibold mb-4">Delivery Times by Region</h3>
            <div className="bg-gray-50 rounded-xl overflow-hidden">
              {regions.map((region, index) => (
                <div key={index} className="p-4 border-b border-gray-200 last:border-0">
                  <div className="font-semibold text-gray-900 mb-1">{region.region}</div>
                  <div className="text-sm text-gray-600">{region.time}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        <div className="mt-8 bg-green-50 rounded-2xl p-6">
          <div className="flex items-start gap-4">
            <span className="text-3xl">💡</span>
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">Need Express Shipping?</h3>
              <p className="text-gray-600 text-sm">
                Contact us for expedited shipping options and real-time quotes based on your location and order size.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}