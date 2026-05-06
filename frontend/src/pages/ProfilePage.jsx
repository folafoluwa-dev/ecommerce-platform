// src/pages/ProfilePage.jsx
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { UserService, OrderService, WishlistService } from "../context/services.js";
import Navbar from "../components/layout/Navbar.jsx";
import Footer from "../components/layout/Footer.jsx";

export default function ProfilePage() {
    const navigate = useNavigate();

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [editing, setEditing] = useState(false);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(null);
    const [activeTab, setActiveTab] = useState('profile');

    // Stats
    const [stats, setStats] = useState({
        totalOrders: 0,
        totalSpent: 0,
        wishlistCount: 0
    });

    const [form, setForm] = useState({
        first_name: "",
        last_name: "",
        image: null,
    });

    useEffect(() => {
        const token = localStorage.getItem("access");
        if (!token) {
            navigate("/login");
            return;
        }
        fetchProfile();
        fetchStats();
    }, [navigate]);

    const fetchProfile = async () => {
        try {
            setLoading(true);
            const data = await UserService.getProfile();
            setUser(data);
            setForm({
                first_name: data.first_name || "",
                last_name: data.last_name || "",
                image: null,
            });
        } catch (err) {
            if (err.response?.status === 401) {
                navigate("/login");
            } else {
                setError("Failed to load profile.");
            }
        } finally {
            setLoading(false);
        }
    };

    const fetchStats = async () => {
        try {
            // Fetch orders
            const orders = await OrderService.getOrders();
            const totalSpent = orders.reduce((sum, order) => sum + (parseFloat(order.total_price) || 0), 0);

            // Fetch wishlist
            const wishlist = await WishlistService.getWishlist();
            const wishlistCount = wishlist?.item_count || 0;

            setStats({
                totalOrders: orders.length,
                totalSpent,
                wishlistCount
            });
        } catch (err) {
            console.error("Error fetching stats:", err);
        }
    };

    const getInitials = () => {
        if (!user) return "?";
        const first = user.first_name?.[0] || user.username?.[0] || "?";
        const last = user.last_name?.[0] || "";
        return (first + last).toUpperCase();
    };

    const handleSave = async () => {
        try {
            setSaving(true);
            setError(null);

            const formData = new FormData();
            formData.append("first_name", form.first_name);
            formData.append("last_name", form.last_name);

            if (form.image) {
                formData.append("image", form.image);
            }

            const updated = await UserService.updateProfile(formData);

            setUser(updated);
            setEditing(false);
            setSuccess("Profile updated successfully!");
            setTimeout(() => setSuccess(null), 3000);
        } catch (err) {
            setError("Failed to update profile.");
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-stone-50">
                <Navbar />
                <div className="flex items-center justify-center h-96">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-700"></div>
                </div>
                <Footer />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-stone-50">
            <Navbar />

            <main className="max-w-6xl mx-auto px-6 py-12">
                {/* Profile Header */}
                <div className="bg-white rounded-2xl shadow-sm overflow-hidden mb-8">
                    <div className="bg-linear-to-r from-green-600 to-green-700 h-32"></div>
                    <div className="px-`6 pb-6">
                        <div className="flex flex-col md:flex-row items-center md:items-end -mt-16 gap-4">
                            <div className="w-32 h-32 rounded-full bg-white border-4 border-white shadow-lg flex items-center justify-center text-white text-4xl font-bold overflow-hidden">
                                {user?.image_url ? (
                                    <img src={user.image_url} alt="Profile" className="w-full h-full object-cover" />
                                ) : (
                                    getInitials()
                                )}
                            </div>
                            <div className="flex-1 text-center md:text-left">
                                <h1 className="text-2xl font-bold text-gray-900">
                                    {user?.first_name && user?.last_name
                                        ? `${user.first_name} ${user.last_name}`
                                        : user?.username}
                                </h1>
                                <p className="text-gray-600">{user?.email}</p>
                            </div>
                            <button
                                onClick={() => setEditing(true)}
                                className="px-6 py-2 bg-green-700 text-white rounded-lg hover:bg-green-600 transition font-semibold"
                            >
                                Edit Profile
                            </button>
                        </div>
                    </div>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div className="bg-white rounded-xl p-6 shadow-sm">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                                <span className="text-2xl">📦</span>
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-gray-900">{stats.totalOrders}</p>
                                <p className="text-sm text-gray-600">Total Orders</p>
                            </div>
                        </div>
                    </div>
                    <div className="bg-white rounded-xl p-6 shadow-sm">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                                <span className="text-2xl">💰</span>
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-gray-900">${stats.totalSpent.toFixed(2)}</p>
                                <p className="text-sm text-gray-600">Total Spent</p>
                            </div>
                        </div>
                    </div>
                    <div className="bg-white rounded-xl p-6 shadow-sm">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                                <span className="text-2xl">❤️</span>
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-gray-900">{stats.wishlistCount}</p>
                                <p className="text-sm text-gray-600">Wishlist Items</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Tabs */}
                <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
                    <div className="flex border-b border-gray-200">
                        <button
                            onClick={() => setActiveTab('profile')}
                            className={`flex-1 px-6 py-4 font-medium transition-colors ${activeTab === 'profile'
                                    ? 'text-green-700 border-b-2 border-green-700'
                                    : 'text-gray-600 hover:text-gray-900'
                                }`}
                        >
                            Profile Settings
                        </button>
                        <button
                            onClick={() => navigate('/orders')}
                            className="flex-1 px-6 py-4 font-medium text-gray-600 hover:text-gray-900 transition-colors"
                        >
                            Order History
                        </button>
                        <button
                            onClick={() => navigate('/wishlist')}
                            className="flex-1 px-6 py-4 font-medium text-gray-600 hover:text-gray-900 transition-colors"
                        >
                            Wishlist
                        </button>
                    </div>

                    <div className="p-6">
                        {success && (
                            <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-xl mb-6 text-sm text-center">
                                {success}
                            </div>
                        )}
                        {error && (
                            <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-xl mb-6 text-sm text-center">
                                {error}
                            </div>
                        )}

                        {activeTab === 'profile' && (
                            <div className="space-y-6">
                                {/* Profile Picture Upload */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Profile Picture
                                    </label>
                                    {editing ? (
                                        <input
                                            type="file"
                                            accept="image/*"
                                            onChange={(e) => setForm({ ...form, image: e.target.files[0] })}
                                            className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-green-50 file:text-green-700 hover:file:bg-green-100"
                                        />
                                    ) : (
                                        <p className="text-gray-900">
                                            {user?.image_url ? "Image uploaded" : "No image set"}
                                        </p>
                                    )}
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {/* First Name */}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            First Name
                                        </label>
                                        {editing ? (
                                            <input
                                                type="text"
                                                value={form.first_name}
                                                onChange={(e) => setForm({ ...form, first_name: e.target.value })}
                                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                            />
                                        ) : (
                                            <p className="text-gray-900">{user?.first_name || "—"}</p>
                                        )}
                                    </div>

                                    {/* Last Name */}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Last Name
                                        </label>
                                        {editing ? (
                                            <input
                                                type="text"
                                                value={form.last_name}
                                                onChange={(e) => setForm({ ...form, last_name: e.target.value })}
                                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                            />
                                        ) : (
                                            <p className="text-gray-900">{user?.last_name || "—"}</p>
                                        )}
                                    </div>
                                </div>

                                {/* Email (Read Only) */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Email Address
                                    </label>
                                    <p className="text-gray-900">{user?.email}</p>
                                </div>

                                {/* Account Info */}
                                <div className="border-t border-gray-200 pt-6">
                                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Account Information</h3>
                                    <div className="space-y-3">
                                        <div className="flex justify-between">
                                            <span className="text-gray-600">Member Since</span>
                                            <span className="text-gray-900 font-medium">
                                                {user?.date_joined ? new Date(user.date_joined).toLocaleDateString() : 'N/A'}
                                            </span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-gray-600">Account Type</span>
                                            <span className="text-gray-900 font-medium">
                                                {user?.is_staff ? 'Admin' : 'Customer'}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {editing && (
                                    <div className="flex gap-3 pt-6 border-t border-gray-200">
                                        <button
                                            onClick={handleSave}
                                            disabled={saving}
                                            className="flex-1 bg-green-700 text-white py-3 rounded-lg font-semibold hover:bg-green-600 disabled:opacity-50"
                                        >
                                            {saving ? "Saving..." : "Save Changes"}
                                        </button>
                                        <button
                                            onClick={() => {
                                                setEditing(false);
                                                setForm({
                                                    first_name: user.first_name || "",
                                                    last_name: user.last_name || "",
                                                    image: null
                                                });
                                            }}
                                            className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50"
                                        >
                                            Cancel
                                        </button>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
                    <button
                        onClick={() => navigate('/orders')}
                        className="flex items-center justify-between px-6 py-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow"
                    >
                        <div className="flex items-center gap-3">
                            <span className="text-2xl">📦</span>
                            <span className="font-medium text-gray-900">View Order History</span>
                        </div>
                        <span className="text-gray-400">→</span>
                    </button>
                    <button
                        onClick={() => navigate('/wishlist')}
                        className="flex items-center justify-between px-6 py-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow"
                    >
                        <div className="flex items-center gap-3">
                            <span className="text-2xl">❤️</span>
                            <span className="font-medium text-gray-900">View Wishlist</span>
                        </div>
                        <span className="text-gray-400">→</span>
                    </button>
                    {user?.is_staff && (
                        <button
                            onClick={() => navigate('/admin')}
                            className="flex items-center justify-between px-6 py-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow"
                        >
                            <div className="flex items-center gap-3">
                                <span className="text-2xl">⚙️</span>
                                <span className="font-medium text-gray-900">Admin Dashboard</span>
                            </div>
                            <span className="text-gray-400">→</span>
                        </button>
                    )}
                    <button
                        onClick={() => {
                            if (window.confirm("Are you sure you want to logout?")) {
                                localStorage.clear();
                                navigate("/login");
                            }
                        }}
                        className="flex items-center justify-between px-6 py-4 bg-red-50 rounded-xl hover:bg-red-100 transition-colors"
                    >
                        <div className="flex items-center gap-3">
                            <span className="text-2xl">🚪</span>
                            <span className="font-medium text-red-600">Sign Out</span>
                        </div>
                        <span className="text-red-400">→</span>
                    </button>
                </div>
            </main>
            <Footer />
        </div>
    );
}