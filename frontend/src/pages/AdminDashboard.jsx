// src/pages/AdminDashboard.jsx
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { AdminService } from "../context/services.js";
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

export default function AdminDashboard() {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState("overview");
    const [stats, setStats] = useState(null);
    const [recentOrders, setRecentOrders] = useState([]);
    const [allOrders, setAllOrders] = useState([]);
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [statusFilter, setStatusFilter] = useState("");
    const [updatingOrder, setUpdatingOrder] = useState(null);

    useEffect(() => {
        const token = localStorage.getItem("access");
        if (!token) {
            navigate("/login");
            return;
        }
        fetchDashboard();
    }, []);

    useEffect(() => {
        if (activeTab === "orders") fetchOrders();
        if (activeTab === "products") fetchProducts();
    }, [activeTab, statusFilter]);

    const fetchDashboard = async () => {
        try {
            setLoading(true);
            const data = await AdminService.getDashboard();
            setStats(data.stats);
            setRecentOrders(data.recent_orders);
            setError(null);
        } catch (err) {
            if (err.response?.status === 403) {
                setError("Access denied. Admin only.");
            } else {
                setError("Failed to load dashboard.");
            }
        } finally {
            setLoading(false);
        }
    };

    const fetchOrders = async () => {
        try {
            setLoading(true);
            const data = await AdminService.getOrders(statusFilter);
            setAllOrders(data);
        } catch (err) {
            setError("Failed to load orders.");
        } finally {
            setLoading(false);
        }
    };

    const fetchProducts = async () => {
        try {
            setLoading(true);
            const data = await AdminService.getProducts();
            setProducts(data);
        } catch (err) {
            setError("Failed to load products.");
        } finally {
            setLoading(false);
        }
    };

    const handleStatusUpdate = async (orderId, newStatus) => {
        try {
            setUpdatingOrder(orderId);
            await AdminService.updateOrderStatus(orderId, newStatus);
            // Update in list without refetching
            setAllOrders(allOrders.map(o =>
                o.id === orderId ? { ...o, status: newStatus } : o
            ));
            setRecentOrders(recentOrders.map(o =>
                o.id === orderId ? { ...o, status: newStatus } : o
            ));
        } catch (err) {
            alert("Failed to update order status.");
        } finally {
            setUpdatingOrder(null);
        }
    };

    if (loading && !stats) {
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

    if (error && !stats) {
        return (
            <div className="min-h-screen bg-stone-50">
                <Navbar />
                <div className="max-w-2xl mx-auto px-6 py-20 text-center">
                    <div className="text-6xl mb-4">🔒</div>
                    <h1 className="text-2xl font-bold text-gray-900 mb-2">{error}</h1>
                    <button
                        onClick={() => navigate("/")}
                        className="mt-4 bg-green-700 text-white px-6 py-3 rounded-xl font-semibold"
                    >
                        Go Home
                    </button>
                </div>
                <Footer />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-stone-50">
            <Navbar />

            <main className="max-w-7xl mx-auto px-6 py-10">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-1">Admin Dashboard</h1>
                    <p className="text-gray-500">Manage your store</p>
                </div>

                {/* Tabs */}
                <div className="flex gap-2 mb-8 bg-white rounded-2xl p-1.5 border border-gray-100 w-fit">
                    {["overview", "orders", "products", "blog"].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => {
                                if (tab === "blog") {
                                    navigate("/admin/blog");
                                } else {
                                    setActiveTab(tab);
                                }
                            }}
                            className={`px-5 py-2 rounded-xl text-sm font-semibold capitalize transition-colors ${activeTab === tab
                                ? "bg-green-700 text-white"
                                : "text-gray-500 hover:text-gray-900"
                                }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                {/* ── OVERVIEW TAB ── */}
                {activeTab === "overview" && stats && (
                    <div className="space-y-8">
                        {/* Stats Grid */}
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                            {[
                                { label: "Total Orders", value: stats.total_orders, icon: "📦", color: "text-gray-900" },
                                { label: "Pending", value: stats.pending_orders, icon: "🕐", color: "text-amber-600" },
                                { label: "Shipping", value: stats.shipping_orders, icon: "🚚", color: "text-blue-600" },
                                { label: "Complete", value: stats.complete_orders, icon: "✅", color: "text-green-600" },
                                { label: "Cancelled", value: stats.cancelled_orders, icon: "❌", color: "text-red-600" },
                                { label: "Revenue", value: `$${parseFloat(stats.total_revenue).toFixed(2)}`, icon: "💰", color: "text-green-700" },
                            ].map(({ label, value, icon, color }) => (
                                <div key={label} className="bg-white rounded-2xl border border-gray-100 p-5">
                                    <div className="text-2xl mb-2">{icon}</div>
                                    <p className={`text-2xl font-bold ${color}`}>{value}</p>
                                    <p className="text-xs text-gray-400 mt-1">{label}</p>
                                </div>
                            ))}
                        </div>

                        {/* Recent Orders */}
                        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
                            <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
                                <h2 className="font-semibold text-gray-900">Recent Orders</h2>
                                <button
                                    onClick={() => setActiveTab("orders")}
                                    className="text-sm text-green-700 font-medium hover:underline"
                                >
                                    View all →
                                </button>
                            </div>
                            <div className="divide-y divide-gray-100">
                                {recentOrders.length === 0 && (
                                    <p className="text-center text-gray-400 py-8">No orders yet</p>
                                )}
                                {recentOrders.map((order) => (
                                    <div key={order.id} className="px-6 py-4 flex items-center justify-between">
                                        <div className="flex items-center gap-4">
                                            <span className="text-xl">{STATUS_ICONS[order.status]}</span>
                                            <div>
                                                <p className="font-semibold text-gray-900 text-sm">
                                                    #{order.id} — {order.full_name}
                                                </p>
                                                <p className="text-xs text-gray-400">
                                                    {new Date(order.created_at).toLocaleDateString("en-GB", {
                                                        day: "numeric", month: "short", year: "numeric"
                                                    })}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <span className={`text-xs font-semibold px-2.5 py-1 rounded-full capitalize ${STATUS_STYLES[order.status]}`}>
                                                {order.status}
                                            </span>
                                            <span className="font-bold text-gray-900 text-sm">
                                                ${parseFloat(order.total_price).toFixed(2)}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {/* ── ORDERS TAB ── */}
                {activeTab === "orders" && (
                    <div className="space-y-4">
                        {/* Filter */}
                        <div className="flex gap-2 flex-wrap">
                            {["", "pending", "shipping", "complete", "cancelled"].map((s) => (
                                <button
                                    key={s}
                                    onClick={() => setStatusFilter(s)}
                                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${statusFilter === s
                                        ? "bg-green-700 text-white"
                                        : "bg-white border border-gray-200 text-gray-600 hover:border-green-700"
                                        }`}
                                >
                                    {s === "" ? "All" : s.charAt(0).toUpperCase() + s.slice(1)}
                                </button>
                            ))}
                        </div>

                        {/* Orders List */}
                        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
                            {loading ? (
                                <div className="flex justify-center py-12">
                                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-700" />
                                </div>
                            ) : allOrders.length === 0 ? (
                                <p className="text-center text-gray-400 py-12">No orders found</p>
                            ) : (
                                <div className="divide-y divide-gray-100">
                                    {allOrders.map((order) => (
                                        <div key={order.id} className="px-6 py-4">
                                            <div className="flex items-center justify-between flex-wrap gap-4">
                                                <div className="flex items-center gap-4">
                                                    <span className="text-xl">{STATUS_ICONS[order.status]}</span>
                                                    <div>
                                                        <p className="font-semibold text-gray-900 text-sm">
                                                            #{order.id} — {order.full_name}
                                                        </p>
                                                        <p className="text-xs text-gray-400">{order.email} · {order.phone}</p>
                                                        <p className="text-xs text-gray-400 mt-0.5">{order.address}</p>
                                                    </div>
                                                </div>

                                                <div className="flex items-center gap-3">
                                                    <span className="font-bold text-gray-900">
                                                        ${parseFloat(order.total_price).toFixed(2)}
                                                    </span>
                                                    {/* Status Dropdown */}
                                                    <select
                                                        value={order.status}
                                                        disabled={updatingOrder === order.id}
                                                        onChange={(e) => handleStatusUpdate(order.id, e.target.value)}
                                                        className={`text-xs font-semibold px-3 py-1.5 rounded-full border-0 outline-none cursor-pointer ${STATUS_STYLES[order.status]}`}
                                                    >
                                                        <option value="pending">Pending</option>
                                                        <option value="shipping">Shipping</option>
                                                        <option value="complete">Complete</option>
                                                        <option value="cancelled">Cancelled</option>
                                                    </select>
                                                </div>
                                            </div>

                                            {/* Order Items */}
                                            <div className="mt-3 ml-10 space-y-1">
                                                {order.items.map((item) => (
                                                    <p key={item.id} className="text-xs text-gray-500">
                                                        {item.name} x{item.quantity} — ${parseFloat(item.subtotal).toFixed(2)}
                                                    </p>
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                )}

                {/* ── PRODUCTS TAB ── */}
                {activeTab === "products" && (
                    <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
                        {loading ? (
                            <div className="flex justify-center py-12">
                                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-700" />
                            </div>
                        ) : (
                            <table className="w-full text-sm">
                                <thead className="border-b border-gray-100">
                                    <tr className="text-left">
                                        <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Product</th>
                                        <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Category</th>
                                        <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Price</th>
                                        <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Stock</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {products.map((product) => (
                                        <tr key={product.id} className="hover:bg-stone-50 transition-colors">
                                            <td className="px-6 py-4 font-medium text-gray-900">{product.name}</td>
                                            <td className="px-6 py-4 text-gray-500">{product.category}</td>
                                            <td className="px-6 py-4 text-green-700 font-semibold">${product.price.toFixed(2)}</td>
                                            <td className="px-6 py-4">
                                                <span className={`font-semibold px-2.5 py-1 rounded-full text-xs ${product.stock_quantity === 0
                                                    ? "bg-red-100 text-red-600"
                                                    : product.stock_quantity < 5
                                                        ? "bg-amber-100 text-amber-700"
                                                        : "bg-green-100 text-green-700"
                                                    }`}>
                                                    {product.stock_quantity === 0 ? "Out of stock" : `${product.stock_quantity} left`}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                    </div>
                )}
            </main>

            <Footer />
        </div>
    );
}