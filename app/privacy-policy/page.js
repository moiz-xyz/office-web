import React from "react";
import Head from "next/head";

export default function PrivacyPolicy() {
  return (
    <main className="min-h-screen bg-gray-50 py-12 px-6 sm:px-8 lg:px-20">
      <Head>
        <title>Privacy Policy — Nexacorex</title>
        <meta name="description" content="Privacy Policy of Nexacorex" />
      </Head>

      <div className="max-w-3xl mx-auto bg-white shadow-md rounded-2xl p-8 md:p-12">
        <header className="mb-8 text-center">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">🔒 Privacy Policy — Nexacorex</h1>
          <p className="text-sm text-gray-600">Last Updated: November 2025</p>
        </header>

        <p className="text-gray-700 mb-8">
          At <strong>Nexacorex</strong>, your privacy is important to us. This Privacy Policy explains how we collect, use, and protect your
          information when you interact with our website, ads, or lead forms.
        </p>

        <section className="mb-6">
          <h2 className="text-xl font-semibold mb-2">1. Information We Collect</h2>
          <p className="text-gray-700 mb-2">We may collect the following information when you fill out a form or contact us:</p>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>Name</li>
            <li>Email address</li>
            <li>Phone number</li>
            <li>Business name (optional)</li>
            <li>Any message or details you provide voluntarily</li>
          </ul>
          <p className="text-gray-700 mt-3">
            We do not collect sensitive personal data such as payment details, financial information, or passwords through our ads or lead forms.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="text-xl font-semibold mb-2">2. How We Use Your Information</h2>
          <p className="text-gray-700 mb-2">We use your information to:</p>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>Contact you for a free consultation or service inquiry.</li>
            <li>Send relevant information about our web development or e-commerce services.</li>
            <li>Improve our marketing and customer experience.</li>
          </ul>
          <p className="text-gray-700 mt-3">
            We never sell, rent, or share your information with third parties for marketing purposes.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="text-xl font-semibold mb-2">3. Data Security</h2>
          <p className="text-gray-700">
            We take appropriate security measures to protect your data from unauthorized access, alteration, or disclosure. All submitted
            information is stored securely.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="text-xl font-semibold mb-2">4. Communication</h2>
          <p className="text-gray-700">
            By submitting a lead form, you consent to being contacted by <strong>Nexacorex</strong> through email, phone, or WhatsApp regarding your
            inquiry. You may opt out at any time by replying <strong>STOP</strong> or emailing us directly.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="text-xl font-semibold mb-2">5. Third-Party Services</h2>
          <p className="text-gray-700">
            Our website or ads may use third-party tools (like Meta, Google, or analytics tools) for marketing and performance tracking.
            These platforms may collect limited data via cookies or tracking pixels as per their own privacy policies.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="text-xl font-semibold mb-2">6. Your Rights</h2>
          <p className="text-gray-700 mb-2">You have the right to:</p>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>Request access to your data.</li>
            <li>Ask us to delete or update your information.</li>
          </ul>
          <p className="text-gray-700 mt-3">
            To do so, email us at <a href="mailto:hello@nexacorex.com" className="text-indigo-600 hover:underline">hello@nexacorex.com</a>.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-2">7. Contact Us</h2>
          <p className="text-gray-700 mb-2">
            If you have any questions about this Privacy Policy or how your information is handled, please contact:
          </p>
          <ul className="text-gray-700 space-y-1">
            <li>📧 Email: <a href="mailto:hello@nexacorex.com" className="text-indigo-600 hover:underline">hello@nexacorex.com</a></li>
            <li>🌐 Website: <a href="https://www.nexacorex.com" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline">www.nexacorex.com</a></li>
          </ul>
        </section>
      </div>
    </main>
  );
}
