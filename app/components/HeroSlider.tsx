"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function HeroSlider() {
  const slides = [
    {
      image: "/images/slide1.jpg",
      title: "Building Your Dream Home",
      subtitle:
        "Quality Construction & Renovations\nUkusebenza kwekhwalithi nokulungiswa kwezindlu",
    },
    {
      image: "/images/slide2.jpg",
      title: "Exterior & Interior Design",
      subtitle:
        "Modern & Professional Finishes\nUkuklama Kwangaphakathi Nangaphandle Okunobuchwepheshe",
    },
    {
      image: "/images/slide3.jpg",
      title: "Safety & Project Management",
      subtitle:
        "Reliable and Trusted Construction\nUkuphepha Nokuphathwa Kwephrojekthi Okuthembekile",
    },
  ];

  const [current, setCurrent] = useState(0);

  const whatsappNumber = "27606275708";
  const whatsappMessage =
    "Hello Zamokuhle Construction, I would like to request a free quote.";

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <section className="relative h-[90vh] w-full overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === current ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
        >
          {/* Background Image */}
          <Image
            src={slide.image}
            alt={slide.title}
            fill
            priority
            className="object-cover"
          />

          {/* Subtle Orange Overlay */}
          <div className="absolute inset-0 bg-orange-500/20"></div>

          {/* Text Content */}
          <div className="relative z-20 flex flex-col items-center justify-center text-center h-full text-white px-4">
            <h1 className="text-4xl md:text-6xl font-bold mb-4 animate-fadeIn">
              {slide.title}
            </h1>
            <p className="text-lg md:text-2xl mb-6 animate-fadeIn delay-200 whitespace-pre-line">
              {slide.subtitle}
            </p>

            <a
              href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                whatsappMessage
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-orange-500 hover:bg-green-500 text-black hover:text-white px-8 py-3 rounded-lg font-semibold transition shadow-lg"
            >
              Get a Free Quote
            </a>
          </div>
        </div>
      ))}
    </section>
  );
}
