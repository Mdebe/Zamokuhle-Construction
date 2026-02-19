"use client";

import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer
      className="py-16 px-6 text-white"
      style={{
        background: "linear-gradient(to right, #1e170c, #2e2004)",
      }}
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10">

        {/* Logo + About */}
        <div className="flex flex-col items-start space-y-4">
          <h1 className="text-2xl font-extrabold text-orange-500 tracking-wider">
            ZAMOKUHLE
          </h1>
          <p className="text-gray-300 text-sm leading-relaxed">
            Zamokuhle Construction is your trusted partner for building, renovations, and interior design in 
            Tsakane and surrounding areas, City of Ekurhuleni Metropolitan Municipality, Gauteng, South Africa.
          </p>

          <a
            href="https://wa.me/27606275708"
            className="bg-orange-500 text-black px-5 py-2 rounded-lg font-semibold text-sm hover:bg-white hover:text-black transition"
          >
            WhatsApp Us
          </a>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-bold text-lg mb-4 text-orange-500">
            Quick Links
          </h3>
          <ul className="space-y-2 text-gray-300">
            <li>
              <Link href="/" className="hover:text-orange-500 transition">
                Home
              </Link>
            </li>
            <li>
              <Link href="#about" className="hover:text-orange-500 transition">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-orange-500 transition">
                Services
              </Link>
            </li>
            <li>
              <Link href="/projects" className="hover:text-orange-500 transition">
                Projects
              </Link>
            </li>
            <li>
              <Link href="#contact" className="hover:text-orange-500 transition">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="font-bold text-lg mb-4 text-orange-500">
            Contact Us
          </h3>

          <p className="text-gray-300 text-sm mb-2">
            Tsakane, City of Ekurhuleni Metropolitan Municipality, Gauteng, South Africa
          </p>

          <p className="text-gray-300 text-sm mb-2">
            WhatsApp: +27 60 627 5708
          </p>

          <p className="text-gray-300 text-sm mb-2">
            Email: info@zamokuhleconstruction.co.za
          </p>

          <p className="text-gray-400 text-xs mt-4">
             
            <br />
            Zamokuhle Mbatha
          </p>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="mt-12 border-t border-orange-500/30 pt-6 text-center">
        <p className="text-gray-400 text-sm">
          &copy; {new Date().getFullYear()} Zamokuhle Construction. All rights reserved.
        </p>

        <p className="text-gray-500 text-xs mt-2">
          Developed by{" "}
          <a
            href="https://mfundo-dev.web.app/"
            className="underline hover:text-orange-500"
          >
            Mdebe
          </a>
        </p>
      </div>
    </footer>
  );
}
