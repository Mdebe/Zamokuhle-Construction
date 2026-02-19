"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const toggleMenu = () => setIsOpen(!isOpen);

  const phone = "+27 60 627 5708";
  const email = "info@zamokuhleconstruction.co.za";
  const address = "KwaZulu-Natal, South Africa";

  const handleMobileLinkClick = () => {
    setIsOpen(false);
  };

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50 border-b border-orange-500">
      <div className="max-w-7xl mx-auto px-8 py-5 flex items-center justify-between">
        
        {/* Text Logo */}
        <Link href="/" onClick={handleMobileLinkClick}>
          <div className="cursor-pointer">
            <h1 className="text-2xl md:text-3xl font-extrabold text-orange-500 tracking-wider">
              ZAMOKUHLE
            </h1>
            <p className="text-xs text-gray-600 tracking-[3px] -mt-1">
              CONSTRUCTION
            </p>
          </div>
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-8 items-center text-orange-500 text-lg font-medium">
          <li><Link href="/" className="hover:text-gray-800 transition">Home</Link></li>
          <li><Link href="/about" className="hover:text-gray-800 transition">About</Link></li>
          <li><Link href="/services" className="hover:text-gray-800 transition">Services</Link></li>
         
           
          <li><Link href="/contact" className="hover:text-gray-800 transition">Contact</Link></li>

          <li>
            <a
              href={`tel:${phone}`}
              className="ml-6 bg-orange-500 hover:bg-white hover:text-black text-black px-6 py-2 rounded-lg transition text-sm font-semibold"
            >
              Call Now
            </a>
          </li>
        </ul>

        {/* Mobile Hamburger */}
        <div className="md:hidden">
          <button onClick={toggleMenu} className="focus:outline-none">
            <svg
              className="w-7 h-7 text-orange-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <ul className="md:hidden bg-white px-8 py-6 space-y-5 text-orange-500 text-lg font-medium border-t border-orange-500">
          <li><Link href="/" onClick={handleMobileLinkClick}>Home</Link></li>
          <li><Link href="/about" onClick={handleMobileLinkClick}>About</Link></li>
          <li><Link href="/services" onClick={handleMobileLinkClick}>Services</Link></li>
         
           
          <li><Link href="/contact" onClick={handleMobileLinkClick}>Contact</Link></li>

          <li>
            <a
              href={`tel:${phone}`}
              className="block bg-orange-500 text-black px-6 py-3 rounded-lg text-center font-semibold"
              onClick={handleMobileLinkClick}
            >
              Call Now
            </a>
          </li>

          <li className="text-gray-600 text-sm">📍 {address}</li>
          <li className="text-gray-600 text-sm">✉️ {email}</li>
        </ul>
      )}
    </nav>
  );
}
