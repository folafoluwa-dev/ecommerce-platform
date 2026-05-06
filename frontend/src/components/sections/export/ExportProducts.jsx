// src/components/export/ExportProducts.jsx
import { useState, useEffect } from "react";
import api from "../../../api.js";

const ProductCard = ({ product }) => {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
      {/* <div className={`h-40 bg-linear-to-br ${product.gradient} flex items-center justify-center`}>
        <span className="text-6xl">{product.icon}</span>
      </div> */}
      <div className="p-5">
        <h3 className="text-lg font-semibold mb-2">{product.name}</h3>
        <p className="text-gray-600 text-sm mb-3">{product.description}</p>

        {/* <div className="flex flex-wrap gap-2 mb-3">
          {product.tags.map((tag, i) => (
            <span key={i} className="text-xs bg-gray-100 px-2 py-1 rounded-full">{tag}</span>
          ))}
        </div> */}

        <button
          onClick={() => setShowDetails(!showDetails)}
          className="text-green-700 text-sm font-semibold hover:text-green-600 transition"
        >
          {showDetails ? "Show Less" : "View Specifications"}
        </button>

        {showDetails && (
          <div className="mt-3 pt-3 border-t border-gray-100">
            <ul className="text-sm text-gray-600 space-y-1">
              <li>📦 MOQ: {product.moq}</li>
              <li>🏷️ Packaging: {product.packaging}</li>
              <li>✅ Certifications: {product.certifications}</li>
              <li>📅 Lead Time: {product.leadTime}</li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default function ExportProducts() {

  const [products, setProducts] = useState([])

  const getProduct = async () => {
    try {
      const response = await api.get('/api/product-list')
      setProducts(response.data)
    } catch (err) {
      return err
    }
  }

  useEffect(() => {
    getProduct()
  }, [])

  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-green-700 font-semibold text-sm uppercase tracking-wide">Export Catalog</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">
            Products Available for Export
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We offer a wide range of high-quality Nigerian agricultural products for international markets
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="text-center mt-10">
          <p className="text-gray-600 mb-4">Don't see what you're looking for?</p>
          <button className="bg-green-700 hover:bg-green-600 text-white px-6 py-2 rounded-full transition">
            Request Custom Order
          </button>
        </div>
      </div>
    </section>
  );
}