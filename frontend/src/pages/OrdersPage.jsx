// src/pages/OrdersPage.jsx
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { OrderService } from "../context/services.js";
import Navbar from "../components/layout/Navbar.jsx";
import Footer from "../components/layout/Footer.jsx";

const STATUS_STYLES = {
    pending: "bg-amber-100 text-amber-700",
    shipping: "bg-blue-100 text-blue-700",
    complete: "bg-green-100 text-green-700",
    cancelled: "bg-red-100 text-red-600",
};

const STATUS_ICONS = {
    pending: "🕐",
    shipping: "🚚",
    complete: "✅",
    cancelled: "❌",
};

export default function OrdersPage() {
    const navigate = useNavigate();
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [expanded, setExpanded] = useState(null); // which order is expanded
    const [cancelling, setCancelling] = useState(null);
    useEffect(() => {
        const token = localStorage.getItem("access");
        if (!token) {
            navigate("/login");
            return;
        }
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            setLoading(true);
            const data = await OrderService.getOrders();
            setOrders(data);
        } catch (err) {
            if (err.response?.status === 401) {
                navigate("/login");
            } else {
                setError("Failed to load orders.");
            }
        } finally {
            setLoading(false);
        }
    };
    const handleCancel = async (orderId) => {
        if (!window.confirm('Are you sure you want to cancel this order?')) return;
        try {
            setCancelling(orderId);
            const updated = await OrderService.cancelOrder(orderId);
            // Update order in list without refetching
            setOrders(orders.map(o => o.id === orderId ? updated : o));
        } catch (err) {
            alert(err.response?.data?.error || 'Failed to cancel order.');
        } finally {
            setCancelling(null);
        }
    };

    const toggleExpand = (orderId) => {
        setExpanded(expanded === orderId ? null : orderId);
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-stone-50">
                <Navbar />
                <div className="flex items-center justify-center h-96">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-700" />
                </div>
                <Footer />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-stone-50">
            <Navbar />

            <main className="max-w-3xl mx-auto px-6 py-12">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-1">My Orders</h1>
                    <p className="text-gray-500">{orders.length} order{orders.length !== 1 ? "s" : ""} placed</p>
                </div>

                {/* Error */}
                {error && (
                    <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-xl mb-6 text-sm">
                        {error}
                    </div>
                )}

                {/* Empty state */}
                {!loading && orders.length === 0 && (
                    <div className="text-center py-20">
                        <div className="text-6xl mb-4">📦</div>
                        <h2 className="text-xl font-semibold text-gray-900 mb-2">No orders yet</h2>
                        <p className="text-gray-500 mb-6">Place your first order to see it here</p>
                        <button
                            onClick={() => navigate("/shop")}
                            className="bg-green-700 text-white px-6 py-3 rounded-xl font-semibold hover:bg-green-600 transition-colors"
                        >
                            Browse Products
                        </button>
                    </div>
                )}

                {/* Orders List */}
                <div className="space-y-4">
                    {orders.map((order) => (
                        <div
                            key={order.id}
                            className="bg-white rounded-2xl border border-gray-100 overflow-hidden"
                        >
                            {/* Order Header — always visible */}
                            <button
                                onClick={() => toggleExpand(order.id)}
                                className="w-full px-6 py-5 flex items-center justify-between hover:bg-stone-50 transition-colors"
                            >
                                <div className="flex items-center gap-4">
                                    <span className="text-2xl">{STATUS_ICONS[order.status]}</span>
                                    <div className="text-left">
                                        <p className="font-semibold text-gray-900">Order #{order.id}</p>
                                        <p className="text-xs text-gray-400 mt-0.5">
                                            {new Date(order.created_at).toLocaleDateString("en-GB", {
                                                day: "numeric",
                                                month: "short",
                                                year: "numeric",
                                            })}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4">
                                    <div className="text-right">
                                        <span
                                            className={`text-xs font-semibold px-2.5 py-1 rounded-full capitalize ${STATUS_STYLES[order.status]}`}
                                        >
                                            {order.status}
                                        </span>
                                        <p className="text-sm font-bold text-gray-900 mt-1">
                                            ${parseFloat(order.total_price).toFixed(2)}
                                        </p>
                                    </div>
                                    <span className="text-gray-400 text-sm">
                                        {expanded === order.id ? "▲" : "▼"}
                                    </span>
                                </div>
                            </button>

                            {/* Expanded Details */}
                            {expanded === order.id && (
                                <div className="border-t border-gray-100 px-6 py-5 space-y-5">
                                    {/* Delivery Info */}
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">
                                                Deliver To
                                            </p>
                                            <p className="text-sm text-gray-900 font-medium">{order.full_name}</p>
                                            <p className="text-sm text-gray-500">{order.phone}</p>
                                            <p className="text-sm text-gray-500">{order.address}</p>
                                        </div>
                                        {order.notes && (
                                            <div>
                                                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">
                                                    Notes
                                                </p>
                                                <p className="text-sm text-gray-500">{order.notes}</p>
                                            </div>
                                        )}
                                    </div>

                                    {/* Items */}
                                    <div>
                                        <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">
                                            Items
                                        </p>
                                        <div className="space-y-2">
                                            {order.items.map((item) => (
                                                <div
                                                    key={item.id}
                                                    className="flex justify-between items-center text-sm"
                                                >
                                                    <span className="text-gray-700">
                                                        {item.name}
                                                        <span className="text-gray-400 ml-2">x{item.quantity}</span>
                                                    </span>
                                                    <span className="font-semibold text-gray-900">
                                                        ${parseFloat(item.subtotal).toFixed(2)}
                                                    </span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Total */}
                                    <div className="flex justify-between font-bold text-gray-900 pt-3 border-t border-gray-100">
                                        <span>Total</span>
                                        <span className="text-green-700">
                                            ${parseFloat(order.total_price).toFixed(2)}
                                        </span>
                                    </div>
                                    {/* Cancel Button — only for pending orders */}
                                    {order.status === 'pending' && (
                                        <button
                                            onClick={() => handleCancel(order.id)}
                                            disabled={cancelling === order.id}
                                            className="w-full mt-2 py-2.5 rounded-xl border border-red-200 text-red-600 text-sm font-semibold hover:bg-red-50 transition-colors disabled:opacity-50"
                                        >
                                            {cancelling === order.id ? 'Cancelling...' : 'Cancel Order'}
                                        </button>
                                    )}
                                </div>

                            )}
                        </div>
                    ))}
                </div>
            </main>

            <Footer />
        </div>
    );
}
