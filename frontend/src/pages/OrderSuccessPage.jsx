// src/pages/OrderSuccessPage.jsx
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { OrderService } from "../context/services.js";
import Navbar from "../components/layout/Navbar.jsx";
import Footer from "../components/layout/Footer.jsx";

export default function OrderSuccessPage() {
    const { orderId } = useParams();
    const navigate = useNavigate();
    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchOrder = async () => {
            try {
                const data = await OrderService.getOrderDetail(orderId);
                setOrder(data);
            } catch (err) {
                console.error("Error fetching order:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchOrder();
    }, [orderId]);

    return (
        <div className="min-h-screen bg-stone-50">
            <Navbar />

            <main className="max-w-2xl mx-auto px-6 py-16 text-center">
                {/* Success Icon */}
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <span className="text-4xl">✅</span>
                </div>

                <h1 className="text-3xl font-bold text-gray-900 mb-2">Order Placed!</h1>
                <p className="text-gray-500 mb-8">
                    Thank you! Your order #{orderId} has been received. A confirmation email has been sent to you.
                </p>

                {/* Order Details */}
                {!loading && order && (
                    <div className="bg-white rounded-2xl border border-gray-100 text-left mb-8">
                        <div className="px-6 py-4 border-b border-gray-100">
                            <h2 className="font-semibold text-gray-900">Order #{order.id}</h2>
                            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-amber-100 text-amber-700 capitalize">
                                {order.status}
                            </span>
                        </div>

                        <div className="px-6 py-4 space-y-3">
                            {order.items.map((item) => (
                                <div key={item.id} className="flex justify-between text-sm">
                                    <span className="text-gray-700">{item.name} x{item.quantity}</span>
                                    <span className="font-medium">${parseFloat(item.subtotal).toFixed(2)}</span>
                                </div>
                            ))}
                        </div>

                        <div className="px-6 py-4 border-t border-gray-100 flex justify-between font-bold">
                            <span>Total</span>
                            <span className="text-green-700">${parseFloat(order.total_price).toFixed(2)}</span>
                        </div>
                    </div>
                )}

                <div className="flex gap-3">
                    <button
                        onClick={() => navigate("/shop")}
                        className="flex-1 bg-green-700 text-white py-3 rounded-xl font-semibold hover:bg-green-600 transition-colors"
                    >
                        Continue Shopping
                    </button>
                    <button
                        onClick={() => navigate("/orders")}
                        className="flex-1 border border-gray-200 text-gray-700 py-3 rounded-xl font-semibold hover:border-green-700 transition-colors"
                    >
                        My Orders
                    </button>
                </div>
            </main>

            <Footer />
        </div>
    );
}
