"use client";

import { useState } from "react";
import Image from "next/image";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const services = [
    "Residential Construction",
    "Commercial Projects",
    "Renovations & Remodeling",
    "New Builds / Extensions",
    "Post-Construction Finishing",
    "Custom Interior Work",
  ];

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);

    const waMessage = `Hello, I would like a quote.

Service: ${form.service}
Name: ${form.name}
Phone: ${form.phone}
Email: ${form.email}
Message: ${form.message}`;

    const waUrl = `https://wa.me/27727102645?text=${encodeURIComponent(waMessage)}`;
    window.open(waUrl, "_blank");

    setForm({
      name: "",
      email: "",
      phone: "",
      service: "",
      message: "",
    });

    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <div className="text-black bg-white">
      {/* Hero Section */}
      <section className="relative h-[50vh] md:h-[60vh] w-full">
        <Image
          src="/images/g4.jpg"
          alt="Zamokuhle Construction"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-6">
          <h1 className="text-5xl md:text-6xl font-bold italic text-orange-500 mb-4 drop-shadow-lg">
            Contact Zamokuhle
          </h1>
          <p className="text-gray-800 max-w-3xl text-lg md:text-xl drop-shadow-md">
            Request a quote for your construction project or schedule a consultation with our team. We’re ready to bring your vision to life.
          </p>
        </div>
      </section>

      {/* Contact + Form Section */}
      <section className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12 items-start">
        {/* Contact Info */}
        <div className="bg-orange-100 p-8 rounded-3xl shadow-2xl space-y-6">
          <h2 className="text-3xl font-bold text-orange-500 mb-4">
            Get in Touch
          </h2>
          <p className="text-gray-700">
            Reach out directly or use the form to request a quote or book a consultation.
          </p>

          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-orange-500">📍 Location</h3>
              <p>City of Ekurhuleni Metropolitan Municipality, Gauteng, South Africa</p>
            </div>
            <div>
              <h3 className="font-semibold text-orange-500">📞 Phone</h3>
              <p>+27 72 710 2645</p>
              <a
                href="tel:+27727102645"
                className="inline-block mt-2 px-4 py-2 bg-orange-500 text-black rounded-lg font-semibold hover:bg-orange-400 transition"
              >
                Call Now
              </a>
            </div>
            <div>
              <h3 className="font-semibold text-orange-500">📧 Email</h3>
              <a
                href="mailto:info@zamokuhleconstruction.co.za"
                className="hover:underline text-orange-500"
              >
                info@zamokuhleconstruction.co.za
              </a>
            </div>
            <div>
              <h3 className="font-semibold text-orange-500">🕒 Working Hours</h3>
              <p>Monday – Friday: 8:00 AM – 6:00 PM</p>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex gap-4 mt-6">
            <a href="#" className="text-orange-500 hover:underline">Facebook</a>
            <a href="#" className="text-orange-500 hover:underline">Instagram</a>
            <a href="https://wa.me/27727102645" target="_blank" className="text-orange-500 hover:underline">WhatsApp</a>
          </div>
        </div>

        {/* Quote / Booking Form */}
        <div className="bg-orange-50 p-8 rounded-3xl shadow-2xl">
          <h2 className="text-3xl font-bold text-center mb-4 text-orange-500">
            Request a Quote
          </h2>
          <p className="text-center text-gray-700 mb-6">
            Fill out the form and we’ll get back to you quickly.
          </p>

          {submitted && (
            <div className="mb-6 text-center text-green-600 font-semibold animate-fadeIn">
              Quote request sent successfully! ✅
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Full Name"
                required
                className="w-full px-4 py-3 border rounded-lg text-black focus:ring-2 focus:ring-orange-500"
              />
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Email Address"
                required
                className="w-full px-4 py-3 border rounded-lg text-black focus:ring-2 focus:ring-orange-500"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="Phone Number"
                required
                className="w-full px-4 py-3 border rounded-lg text-black focus:ring-2 focus:ring-orange-500"
              />
              <select
                name="service"
                value={form.service}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border rounded-lg text-black focus:ring-2 focus:ring-orange-500"
              >
                <option value="" disabled>Select Service</option>
                {services.map((service) => (
                  <option key={service} value={service}>{service}</option>
                ))}
              </select>
            </div>

            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Additional details (optional)"
              rows={4}
              className="w-full px-4 py-3 border rounded-lg text-black focus:ring-2 focus:ring-orange-500"
            />

            <button
              type="submit"
              className="w-full bg-orange-500 hover:bg-orange-400 text-black font-bold py-4 rounded-2xl transition shadow-lg text-sm sm:text-base"
            >
              Request Quote via WhatsApp
            </button>
          </form>
        </div>
      </section>

      {/* Google Map */}
      <section className="max-w-6xl mx-auto px-6 mb-16">
        <h2 className="text-3xl font-bold mb-6 text-orange-500">Our Location</h2>
        <div className="rounded-3xl overflow-hidden shadow-2xl">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3300.123456789!2d28.123456!3d-26.123456!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1dcc1234567890%3A0x1234567890abcdef!2sZamokuhle%20Construction!5e0!3m2!1sen!2sza!4v1678901234567"
            width="100%"
            height="400"
            className="border-0 w-full"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </section>

      {/* Sticky Mobile Button */}
      <a
        href="https://wa.me/27727102645"
        className="fixed bottom-4 right-4 md:hidden bg-orange-500 text-black font-bold px-6 py-3 rounded-full shadow-xl animate-bounce hover:bg-orange-400 transition z-50"
      >
        Request Quote
      </a>
    </div>
  );
}
