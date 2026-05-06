// src/pages/TermsOfServicePage.jsx
import Navbar from "../components/layout/Navbar.jsx";
import Footer from "../components/layout/Footer.jsx";

export default function TermsOfServicePage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main className="max-w-4xl mx-auto px-6 py-16">
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Terms of Service
          </h1>
          <p className="text-gray-600">
            Last updated: May 2026
          </p>
        </div>

        <div className="prose prose-lg max-w-none">
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              1. Acceptance of Terms
            </h2>
            <p className="text-gray-600">
              By accessing and using NaijaExports, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our website or services.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              2. Account Registration
            </h2>
            <p className="text-gray-600 mb-4">
              To use certain features of our website, you must register for an account. You agree to:
            </p>
            <ul className="list-disc pl-6 text-gray-600 space-y-2">
              <li>Provide accurate, current, and complete information</li>
              <li>Maintain the security of your account credentials</li>
              <li>Notify us immediately of any unauthorized use</li>
              <li>Be responsible for all activities under your account</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              3. Products and Services
            </h2>
            <p className="text-gray-600 mb-4">
              We strive to provide accurate product descriptions and images. However:
            </p>
            <ul className="list-disc pl-6 text-gray-600 space-y-2">
              <li>Colors may vary slightly due to monitor settings</li>
              <li>Product weights and dimensions are approximate</li>
              <li>We reserve the right to discontinue products without notice</li>
              <li>Prices are subject to change without prior notice</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              4. Orders and Payment
            </h2>
            <p className="text-gray-600 mb-4">
              By placing an order, you agree to:
            </p>
            <ul className="list-disc pl-6 text-gray-600 space-y-2">
              <li>Provide accurate billing and shipping information</li>
              <li>Pay all applicable charges for your order</li>
              <li>Authorize us to charge your payment method</li>
              <li>Review and accept your order before submission</li>
            </ul>
            <p className="text-gray-600 mt-4">
              We reserve the right to cancel or limit orders for any reason, including but not limited to product availability, errors in pricing, or suspected fraud.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              5. Shipping and Delivery
            </h2>
            <p className="text-gray-600 mb-4">
              Shipping times and delivery estimates are provided for guidance only. We are not liable for delays caused by:
            </p>
            <ul className="list-disc pl-6 text-gray-600 space-y-2">
              <li>Carrier delays or disruptions</li>
              <li>Customs inspections or holds</li>
              <li>Force majeure events</li>
              <li>Inaccurate or incomplete shipping information</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              6. Returns and Refunds
            </h2>
            <p className="text-gray-600 mb-4">
              Our return policy allows you to return products within 14 days of delivery, provided:
            </p>
            <ul className="list-disc pl-6 text-gray-600 space-y-2">
              <li>Products are in their original condition</li>
              <li>Products are unopened and unused</li>
              <li>You have proof of purchase</li>
              <li>The return is initiated within the specified timeframe</li>
            </ul>
            <p className="text-gray-600 mt-4">
              Certain items, such as perishable goods and personalized items, are non-returnable. Refunds will be processed within 5-7 business days of receiving the returned item.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              7. User Conduct
            </h2>
            <p className="text-gray-600 mb-4">
              You agree not to:
            </p>
            <ul className="list-disc pl-6 text-gray-600 space-y-2">
              <li>Use the website for any illegal purpose</li>
              <li>Interfere with or disrupt the website's operation</li>
              <li>Attempt to gain unauthorized access to our systems</li>
              <li>Post or transmit harmful, offensive, or inappropriate content</li>
              <li>Violate any applicable laws or regulations</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              8. Intellectual Property
            </h2>
            <p className="text-gray-600">
              All content on this website, including text, images, logos, and designs, is protected by copyright and other intellectual property laws. You may not use, reproduce, or distribute any content without our prior written consent.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              9. Limitation of Liability
            </h2>
            <p className="text-gray-600">
              To the maximum extent permitted by law, NaijaExports shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of our website or services.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              10. Indemnification
            </h2>
            <p className="text-gray-600">
              You agree to indemnify and hold NaijaExports harmless from any claims, damages, or expenses arising from your use of our website or violation of these Terms of Service.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              11. Governing Law
            </h2>
            <p className="text-gray-600">
              These Terms of Service are governed by the laws of Nigeria. Any disputes shall be resolved in the courts of Lagos, Nigeria.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              12. Changes to Terms
            </h2>
            <p className="text-gray-600">
              We reserve the right to modify these Terms of Service at any time. Continued use of our website after changes constitutes acceptance of the updated terms.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              13. Contact Us
            </h2>
            <p className="text-gray-600">
              If you have questions about these Terms of Service, please contact us at:
            </p>
            <p className="text-gray-600 mt-2">
              Email: legal@naijaexports.com<br />
              Phone: +234 800 123 4567
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}