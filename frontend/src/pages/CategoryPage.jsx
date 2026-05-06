import { useEffect, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";

import ProductCard from "../components/sections/home/ProductCard.jsx";
import LoadingSpinner from "../components/sections/categories/common/LoadingSpinner.jsx";
import api from "../api.js";
import Navbar from "../components/layout/Navbar.jsx";
import Footer from "../components/layout/Footer.jsx";

export default function CategoryPage() {
    const { slug } = useParams();
    const [searchParams, setSearchParams] = useSearchParams();

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const featured = searchParams.get('featured') === 'true';
    const sortBy = searchParams.get('sort') || '-created_at';

    // ✅ Fetch products
    const fetchProductByCategory = async () => {
        try {
            setLoading(true);

            const response = await api.get(`/api/products/by-category/?category_slug=${slug}`);
            console.log(response.data)
            setProducts(response.data);
            setLoading(false);
        } catch (err) {
            setError("Failed to load products");
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProductByCategory();
    }, [slug, featured, sortBy]); // ✅ important

    // ✅ Handlers
    const handleFeaturedToggle = () => {
        setSearchParams({
            ...Object.fromEntries(searchParams),
            featured: (!featured).toString()
        });
    };

    const handleSortChange = (e) => {
        setSearchParams({
            ...Object.fromEntries(searchParams),
            sort: e.target.value
        });
    };

    if (loading) return <LoadingSpinner />;
    if (error) return <div className="text-red-500 text-center py-10">{error}</div>;

    return (
        <div>
            <Navbar />

            <div className="py-10 px-4 bg-gray-50 min-h-screen">
                <div className="max-w-7xl mx-auto">

                    {/* Filters */}
                    <div className="bg-white rounded-lg p-4 mb-6 flex flex-wrap gap-4 items-center justify-between">

                        <label className="flex items-center gap-2">
                            <input
                                type="checkbox"
                                checked={featured}
                                onChange={handleFeaturedToggle}
                            />
                            <span className="text-sm">Featured only</span>
                        </label>

                        <div className="flex gap-2 items-center">
                            <span className="text-sm">Sort by:</span>

                            <select value={sortBy} onChange={handleSortChange}>
                                <option value="-created_at">Newest</option>
                                <option value="created_at">Oldest</option>
                                <option value="price">Low → High</option>
                                <option value="-price">High → Low</option>
                                <option value="name">A → Z</option>
                                <option value="-name">Z → A</option>
                            </select>
                        </div>
                    </div>

                    {/* Products */}
                    {products.length === 0 ? (
                        <div className="text-center py-12 bg-white rounded-xl">
                            No products found.
                        </div>
                    ) : (
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
                            {products.map(product => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    )}
                </div>
            </div>

            <Footer />
        </div>
    );
}
