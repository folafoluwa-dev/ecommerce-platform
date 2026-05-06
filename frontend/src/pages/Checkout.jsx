// src/pages/CheckoutPage.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { OrderService } from "../context/services.js";
import Navbar from "../components/layout/Navbar.jsx";
import Footer from "../components/layout/Footer.jsx";

export default function CheckoutPage() {
    const navigate = useNavigate();
    const { cart, refreshCart } = useCart();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const [form, setForm] = useState({
        full_name: "",
        email: "",
        phone: "",
        address: "",
        notes: "",
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async () => {
        // Basic validation
        if (!form.full_name || !form.email || !form.phone || !form.address) {
            setError("Please fill in all required fields.");
            return;
        }

        try {
            setLoading(true);
            setError(null);
            const order = await OrderService.placeOrder(form);
            await refreshCart(); // Clear cart in UI
            navigate(`/order-success/${order.id}`);
        } catch (err) {
            setError(err.response?.data?.error || "Failed to place order. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const hasItems = cart?.items && cart.items.length > 0;

    if (!hasItems) {
        return (
            <div className="min-h-screen bg-stone-50">
                <Navbar />
                <div className="max-w-2xl mx-auto px-6 py-20 text-center">
                    <div className="text-6xl mb-4">🛒</div>
                    <h1 className="text-2xl font-semibold text-gray-900 mb-2">Your cart is empty</h1>
                    <p className="text-gray-500 mb-6">Add items before checking out</p>
                    <button
                        onClick={() => navigate("/shop")}
                        className="bg-green-700 text-white px-6 py-3 rounded-xl font-semibold hover:bg-green-600 transition-colors"
                    >
                        Browse Products
                    </button>
                </div>
                <Footer />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-stone-50">
            <Navbar />

            <main className="max-w-5xl mx-auto px-6 py-10">
                <h1 className="text-3xl font-bold text-gray-900 mb-8">Checkout</h1>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                    {/* Left — Form */}
                    <div className="space-y-6">
                        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
                            <div className="px-6 py-4 border-b border-gray-100">
                                <h2 className="font-semibold text-gray-900">Delivery Information</h2>
                            </div>

                            <div className="px-6 py-6 space-y-4">
                                {/* Full Name */}
                                <div>
                                    <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                                        Full Name <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        name="full_name"
                                        value={form.full_name}
                                        onChange={handleChange}
                                        placeholder="John Doe"
                                        className="mt-1 w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-green-700"
                                    />
                                </div>

                                {/* Email */}
                                <div>
                                    <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                                        Email <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={form.email}
                                        onChange={handleChange}
                                        placeholder="john@example.com"
                                        className="mt-1 w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-green-700"
                                    />
                                </div>

                                {/* Phone */}
                                <div>
                                    <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                                        Phone <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={form.phone}
                                        onChange={handleChange}
                                        placeholder="+234 800 000 0000"
                                        className="mt-1 w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-green-700"
                                    />
                                </div>

                                {/* Address */}
                                <div>
                                    <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                                        Delivery Address <span className="text-red-500">*</span>
                                    </label>
                                    <textarea
                                        name="address"
                                        value={form.address}
                                        onChange={handleChange}
                                        placeholder="Enter your full delivery address"
                                        rows={3}
                                        className="mt-1 w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-green-700 resize-none"
                                    />
                                </div>

                                {/* Notes */}
                                <div>
                                    <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                                        Order Notes <span className="text-gray-400 font-normal">(optional)</span>
                                    </label>
                                    <textarea
                                        name="notes"
                                        value={form.notes}
                                        onChange={handleChange}
                                        placeholder="Any special instructions?"
                                        rows={2}
                                        className="mt-1 w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-green-700 resize-none"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right — Order Summary */}
                    <div>
                        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden sticky top-6">
                            <div className="px-6 py-4 border-b border-gray-100">
                                <h2 className="font-semibold text-gray-900">Order Summary</h2>
                            </div>

                            <div className="px-6 py-4 space-y-3 max-h-72 overflow-y-auto">
                                {cart.items.map((item) => {
                                    const product = item.product || item;
                                    const name = product?.name || "Product";
                                    const price = parseFloat(product?.price || 0);
                                    const qty = item.quantity || 1;
                                    return (
                                        <div key={item.id} className="flex justify-between items-center text-sm">
                                            <div className="flex-1 min-w-0">
                                                <p className="font-medium text-gray-900 truncate">{name}</p>
                                                <p className="text-gray-400 text-xs">Qty: {qty}</p>
                                            </div>
                                            <span className="font-semibold text-gray-900 ml-4">
                                                ${(price * qty).toFixed(2)}
                                            </span>
                                        </div>
                                    );
                                })}
                            </div>

                            {/* Totals */}
                            <div className="px-6 py-4 border-t border-gray-100 space-y-2">
                                <div className="flex justify-between text-sm text-gray-500">
                                    <span>Subtotal</span>
                                    <span>${parseFloat(cart.total_price || 0).toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-sm text-gray-500">
                                    <span>Delivery</span>
                                    <span className="text-green-700 font-medium">Free</span>
                                </div>
                                <div className="flex justify-between font-bold text-gray-900 text-lg pt-2 border-t border-gray-100">
                                    <span>Total</span>
                                    <span>${parseFloat(cart.total_price || 0).toFixed(2)}</span>
                                </div>
                            </div>

                            {/* Error */}
                            {error && (
                                <div className="mx-6 mb-4 bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-xl text-sm">
                                    {error}
                                </div>
                            )}

                            {/* Place Order Button */}
                            <div className="px-6 pb-6">
                                <button
                                    onClick={handleSubmit}
                                    disabled={loading}
                                    className="w-full bg-green-700 hover:bg-green-600 text-white font-bold py-4 rounded-xl transition-colors disabled:opacity-60 text-base"
                                >
                                    {loading ? "Placing Order..." : "Place Order"}
                                </button>
                                <button
                                    onClick={() => navigate("/cart")}
                                    className="w-full mt-3 text-sm text-gray-500 hover:text-gray-700 transition-colors"
                                >
                                    ← Back to Cart
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
