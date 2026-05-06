import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Footer from "../components/layout/Footer.jsx";
import Navbar from "../components/layout/Navbar.jsx";
import { saveToken } from "../utils/auth.js";
import api from "../api.js";
import { GoogleLogin } from "@react-oauth/google";

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false)
  const BaseUrl = import.meta.env.VITE_BASE_URL
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleGoogleLogin = async (credentialResponse) => {
    try {
      setLoading(true);
      setError(null);

      console.log("Google credential response:", credentialResponse);

      if (!credentialResponse.credential) {
        setError("No credential received from Google");
        setLoading(false);
        return;
      }

      const response = await api.post("/api/auth/google/", {
        token: credentialResponse.credential,
      });

      console.log("Google login response:", response.data);

      saveToken({
        access: response.data.access,
        refresh: response.data.refresh,
      });
      navigate("/");
    } catch (err) {
      console.error("Google login error:", err);
      const errorMessage = err.response?.data?.error || err.message || "Google login failed. Please try again.";
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Validation for registration
    if (!isLogin && formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      setLoading(false);
      return;
    }

    const endpoint = isLogin ? "/api/token/" : "/api/register/";

    // Prepare data for API
    const submitData = isLogin
      ? { email: formData.email, password: formData.password }
      : {
        email: formData.email,
        password: formData.password,
        username: formData.username || formData.email.split('@')[0],
        first_name: formData.first_name || "",
        last_name: formData.last_name || ""
      };

    try {
      const response = await api.post(`${endpoint}`, submitData);

      if (isLogin) {
        // Save tokens to localStorage
        saveToken({
          access: response.data.access,
          refresh: response.data.refresh
        });

        // Redirect to home
        navigate("/");
      } else {
        // Registration successful - redirect to login
        navigate("/login", { state: { message: "Registration successful! Please login." } });
      }
    } catch (error) {
      console.error("Error:", error);
      setError(error.response?.data?.detail || "Authentication failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };



  return (
    <div>
      <Navbar />
      <div className="min-h-screen bg-gray-100">
        {/* Top Announcement-style strip */}
        <div className="bg-amber-500 text-amber-950 text-center text-xs font-medium py-2 px-4 tracking-wide">
          🌍 Fresh Naija groceries delivered fast · Secure checkout · Trusted quality
        </div>

        <div className="flex items-center justify-center py-10 px-4">
          <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-gray-100">
            {error && (
              <div className="text-center text-sm font-medium text-red-600 mb-4 bg-red-50 p-3 rounded-lg">
                {error}
              </div>
            )}
            <h2 className="text-2xl font-bold text-center mb-2 text-gray-800">
              {isLogin ? "Welcome Back" : "Create Account"}
            </h2>
            <p className="text-center text-sm text-gray-500 mb-6">
              {isLogin
                ? "Login to continue shopping premium Nigerian foods"
                : "Join us and start shopping fresh Nigerian produce"}
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              {!isLogin && (
                <>
                  <input
                    type="text"
                    name="first_name"
                    onChange={handleInputChange}
                    placeholder="First Name"
                    className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400"
                  />
                  <input
                    type="text"
                    name="last_name"
                    onChange={handleInputChange}
                    placeholder="Last Name"
                    className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400"
                  />
                </>
              )}

              <input
                type="email"
                name="email"
                onChange={handleInputChange}
                placeholder="Email"
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400"
              />

              <input
                type="password"
                name="password"
                onChange={handleInputChange}
                placeholder="Password"
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400"
              />

              {!isLogin && (
                <input
                  type="password"
                  name="confirmPassword"
                  onChange={handleInputChange}
                  placeholder="Confirm Password"
                  className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-amber-500 text-amber-950 p-3 rounded-lg font-semibold hover:bg-amber-400 transition shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Processing..." : (isLogin ? "Login" : "Sign Up")}
              </button>
            </form>

            <div className="mt-4">
              <div className=" relative flex items-center justify-center mb-4">
                <div className="border-t border-gray-200 w-full" />
                <span className="bg-white px-3 text-xs text-gray-400 absolute">or continue with</span>
              </div>
              <GoogleLogin
                onSuccess={handleGoogleLogin}
                onError={() => setError("Google login failed.")}
                theme="outline"
                size="large"
                width="100%"
                text="signin_with"
                shape="rectangular"

              />
            </div>
            <p className="text-center mt-6 text-sm text-gray-600">
              {isLogin ? "Don’t have an account?" : "Already have an account?"}
              <button
                onClick={() => setIsLogin(!isLogin)}
                className="ml-2 text-amber-600 font-semibold hover:underline"
              >
                {isLogin ? "Sign Up" : "Login"}
              </button>
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
