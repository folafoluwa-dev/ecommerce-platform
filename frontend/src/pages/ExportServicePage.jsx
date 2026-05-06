// src/pages/ExportServices.jsx
import { useState } from "react";
import Navbar from "../components/layout/Navbar.jsx";
import Footer from "../components/layout/Footer.jsx";
import ExportHero from "../components/sections/export/ExportHero.jsx";
import ExportFeatures from "../components/sections/export/ExportFeatures.jsx";
import ExportProcess from "../components/sections/export/ExportProcess.jsx";
import ExportProducts from "../components/sections/export/ExportProducts.jsx";
import WhyUs from "../components/sections/home/WhyUs.jsx";
import ExportStats from "../components/sections/export/ExportStats.jsx";
import Testimonials from "../components/sections/home/Testimonials.jsx";
import FAQ from "../components/sections/export/FAQ.jsx";
import ContactForm from "../components/sections/export/ContactForm.jsx";
import ShippingInfo from "../components/sections/export/ShippingInfo.jsx";
import Certifications from "../components/sections/export/Certifications.jsx";

export default function ExportServices() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    product: "",
    quantity: "",
    country: "",
    message: ""
  });


  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would send data to your backend
    console.log("Form submitted:", formData);
    setFormSubmitted(true);
    setTimeout(() => setFormSubmitted(false), 5000);
    setFormData({
      name: "",
      email: "",
      company: "",
      product: "",
      quantity: "",
      country: "",
      message: ""
    });
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main>
        {/* Hero Section */}
        <ExportHero />

        {/* Stats Section */}
        <ExportStats />

        {/* Features Section */}
        <ExportFeatures />

        {/* Export Process */}
        <ExportProcess />

        {/* Products Available for Export */}
        <ExportProducts />

        {/* Why Choose Us */}
        <WhyUs />

        {/* Certifications */}
        <Certifications />

        {/* Shipping Information */}
        <ShippingInfo />

        {/* Testimonials */}
        <Testimonials />

        {/* FAQ Section */}
        <FAQ />

        {/* Contact Form */}
        <ContactForm
          formData={formData}
          setFormData={setFormData}
          handleSubmit={handleSubmit}
          formSubmitted={formSubmitted}
        />
      </main>

      <Footer />
    </div>
  );
}
