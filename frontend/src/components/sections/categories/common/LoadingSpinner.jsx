// src/components/common/LoadingSpinner.jsx
import Navbar from "../../../layout/Navbar.jsx"
import Footer from "../../../layout/Footer.jsx"
export default function LoadingSpinner({ size = "default" }) {
  const sizes = {
    small: "w-5 h-5",
    default: "w-8 h-8",
    large: "w-12 h-12"
  };
  
  return (
    <div>
      <Navbar />
    <div className="flex justify-center items-center py-12">
      <div className={`${sizes[size]} border-4 border-gray-200 border-t-green-700 rounded-full animate-spin`}></div>
    </div>
    <Footer />
    </div>
  );
}
