import { useEffect, useState } from "react";
import api from "../../../api";

// src/components/export/ExportHero.jsx
export default function ExportHero() {

  const [products, setProducts] = useState([])
  const [quoteForm, setQuoteForm] = useState({
    name: "",
    email: "",
    product: ""
  })
  const [quoteSubmitted, setQuoteSubmitted] = useState(false)

  const fetchProducts = async () => {
    try {
      const response = await api.get('/api/product-list/');
      console.log("Products response:", response.data);
      setProducts(response.data)

      return response.data;
    } catch (error) {
      console.error("Error fetching products:", error);
      throw error;
    }
  }

  const handleQuoteSubmit = (e) => {
    e.preventDefault()
    console.log("Quick quote submitted:", quoteForm)
    setQuoteSubmitted(true)
    setTimeout(() => setQuoteSubmitted(false), 5000)
    setQuoteForm({ name: "", email: "", product: "" })
  }

  const handleQuoteChange = (e) => {
    setQuoteForm({
      ...quoteForm,
      [e.target.name]: e.target.value
    })
  }

  useEffect(() => {
    fetchProducts()

  }, [])
  return (
    <section className="relative bg-linear-to-r from-green-900 to-green-700 text-white py-24 px-4 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-amber-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-amber-600 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-block bg-amber-500/20 backdrop-blur-sm text-amber-300 px-4 py-1 rounded-full text-sm font-semibold mb-4">
              Global Export Services
            </span>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Export African
              <span className="text-amber-400"> Ingredients </span>
              Worldwide
            </h1>

            <p className="text-green-100 text-lg mb-8">
              Your trusted partner for sourcing and exporting authentic Nigerian agricultural products.
              We handle everything from quality control to international shipping.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="#contact"
                className="bg-amber-500 hover:bg-amber-400 text-amber-950 font-semibold px-8 py-3 rounded-full transition transform hover:scale-105"
              >
                Request a Quote
              </a>
              <a
                href="#process"
                className="border border-white/30 hover:border-white/60 text-white px-8 py-3 rounded-full transition backdrop-blur-sm"
              >
                How It Works
              </a>
            </div>

            {/* Trust indicators */}
            <div className="flex gap-6 mt-8 pt-6 border-t border-white/20">
              <div>
                <div className="text-2xl font-bold">30+</div>
                <div className="text-sm text-green-200">Countries Served</div>
              </div>
              <div>
                <div className="text-2xl font-bold">500+</div>
                <div className="text-sm text-green-200">Bulk Orders</div>
              </div>
              <div>
                <div className="text-2xl font-bold">100%</div>
                <div className="text-sm text-green-200">Compliance</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <div className="text-center mb-4">
                <div className="text-6xl mb-2">🚢</div>
                <h3 className="text-xl font-semibold">Quick Quote</h3>
              </div>
              {quoteSubmitted ? (
                <div className="bg-green-500/20 backdrop-blur-sm rounded-xl p-6 text-center border border-green-400/30">
                  <div className="text-4xl mb-2">✅</div>
                  <h4 className="text-lg font-semibold mb-2">Request Sent!</h4>
                  <p className="text-sm text-green-100">We'll contact you within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleQuoteSubmit} className="space-y-3">
                  <input
                    type="text"
                    name="name"
                    value={quoteForm.name}
                    onChange={handleQuoteChange}
                    placeholder="Your Name"
                    required
                    className="w-full px-4 py-2 rounded-lg bg-white/20 border border-white/30 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                  <input
                    type="email"
                    name="email"
                    value={quoteForm.email}
                    onChange={handleQuoteChange}
                    placeholder="Email Address"
                    required
                    className="w-full px-4 py-2 rounded-lg bg-white/20 border border-white/30 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                  <select
                    name="product"
                    value={quoteForm.product}
                    onChange={handleQuoteChange}
                    required
                    className="w-full px-4 py-2 rounded-lg bg-white/20 border border-white/30 text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                  >
                    <option value="" className="text-gray-900">Select Product</option>
                    {products.map((product) => (
                      <option key={product.id} value={product.name} className="text-gray-900">{product.name}</option>
                    ))}
                  </select>
                  <button
                    type="submit"
                    className="w-full bg-amber-500 hover:bg-amber-400 text-amber-950 font-semibold py-2 rounded-lg transition"
                  >
                    Get Quote
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}