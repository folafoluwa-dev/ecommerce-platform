// src/components/export/ExportStats.jsx
import { useState, useEffect, useRef } from "react";

export default function ExportStats() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    
    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
    
    return () => observer.disconnect();
  }, []);
  
  const stats = [
    { value: "30+", label: "Countries Exported To", icon: "🌍" },
    { value: "500+", label: "Bulk Orders Fulfilled", icon: "📦" },
    { value: "98%", label: "Customer Satisfaction", icon: "⭐" },
    { value: "24/7", label: "Support Available", icon: "💬" },
    { value: "50+", label: "Partner Farmers", icon: "🤝" },
    { value: "15+", label: "Years Experience", icon: "🏆" }
  ];
  
  return (
    <section ref={sectionRef} className="py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className={`grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 transition-all duration-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}>
          {stats.map((stat, index) => (
            <div key={index} className="text-center group">
              <div className="text-3xl mb-3 group-hover:scale-110 transition-transform">
                {stat.icon}
              </div>
              <div className="text-4xl md:text-5xl font-bold text-green-700 mb-2">
                {stat.value}
              </div>
              <div className="text-gray-600 font-medium text-sm">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}