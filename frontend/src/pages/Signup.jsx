import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/layout/Navbar.jsx";
import Footer from "../components/layout/Footer.jsx";
import { GoogleLogin } from "@react-oauth/google";
import { saveToken } from "../utils/auth.js";
import api from "../api.js";

export default function SignupPage() {
  const [formData, setFormData] = useState({
    email: "",
    password1: "",
    password2: "",
    first_name: "",
    last_name: "",
  });
  const [error, setError] = useState(null);       // ✅ declared
  const [loading, setLoading] = useState(false);  // ✅ declared
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    // ✅ correct field names
    if (formData.password1 !== formData.password2) {
      setError("Passwords do not match");
      return;
    }

    if (!formData.email || !formData.password1) {
      setError("Email and password are required");
      return;
    }

    try {
      setLoading(true);
      await api.post("/api/register/", {
        email: formData.email,
        password1: formData.password1,  // ✅ correct field
        password2: formData.password2,  // ✅ correct field
        username: formData.email.split("@")[0],
        first_name: formData.first_name,
        last_name: formData.last_name,
      });
      navigate("/login", { state: { message: "Registration successful! Please login." } });
    } catch (err) {
      console.error("Signup error:", err);
      setError(err.response?.data?.detail || err.response?.data?.error || "Signup failed. Please try again.");
    } finally {
      setLoading(false);
    }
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

  return (
    <div>
      <Navbar />
      <div className="min-h-screen bg-gray-100">
        <div className="bg-amber-500 text-amber-950 text-center text-xs font-medium py-2 px-4 tracking-wide">
          🌍 Fresh Naija groceries delivered fast · Secure checkout · Trusted quality
        </div>

        <div className="flex items-center justify-center py-10 px-4">
          <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-gray-100">
            <h2 className="text-2xl font-bold text-center mb-2 text-gray-800">
              Create Account
            </h2>
            <p className="text-center text-sm text-gray-500 mb-6">
              Join us and start shopping fresh Nigerian produce
            </p>

            {/* Error */}
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-xl mb-4 text-sm text-center">
                {error}
              </div>
            )}

            <form className="space-y-4" onSubmit={handleSubmit}>
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="First Name"
                  name="first_name"
                  onChange={handleInputChange}
                  className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
                <input
                  type="text"
                  placeholder="Last Name"
                  name="last_name"
                  onChange={handleInputChange}
                  className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
              </div>

              <input
                type="email"
                name="email"
                onChange={handleInputChange}
                placeholder="Email"
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400"
              />

              <input
                type="password"
                name="password1"
                onChange={handleInputChange}
                placeholder="Password"
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400"
              />

              <input
                type="password"
                name="password2"
                onChange={handleInputChange}
                placeholder="Confirm Password"
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400"
              />

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-amber-500 text-amber-950 p-3 rounded-lg font-semibold hover:bg-amber-400 transition shadow-sm disabled:opacity-60"
              >
                {loading ? "Creating Account..." : "Sign Up"}
              </button>
            </form>

            {/* Google */}
            <div className="mt-4">
              <div className="relative flex items-center justify-center mb-4">
                <div className="border-t border-gray-200 w-full" />
                <span className="bg-white px-3 text-xs text-gray-400 absolute">or continue with</span>
              </div>
              <GoogleLogin
                onSuccess={handleGoogleLogin}
                onError={() => setError("Google login failed.")}
                theme="outline"
                size="large"
                width="100%"
                text="signup_with"
                shape="rectangular"
              />
            </div>

            <p className="text-center mt-6 text-sm text-gray-600">
              Already have an account?
              <button
                onClick={() => navigate("/login")}
                className="ml-2 text-amber-600 font-semibold hover:underline"
              >
                Login
              </button>
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}