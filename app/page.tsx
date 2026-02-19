"use client";

import HeroSlider from "./components/HeroSlider";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";

// Horizontal Carousel with arrows + auto-slide
function HorizontalCarousel({ images }: { images: string[] }) {
  const [scrollIndex, setScrollIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const nextSlide = () =>
    setScrollIndex((prev) => (prev + 1) % images.length);
  const prevSlide = () =>
    setScrollIndex((prev) =>
      prev === 0 ? images.length - 1 : prev - 1
    );

  // Auto-slide every 4s
  useEffect(() => {
    const interval = setInterval(nextSlide, 4000);
    return () => clearInterval(interval);
  }, [images.length]);

  useEffect(() => {
    if (containerRef.current) {
      const container = containerRef.current;
      const childWidth = container.scrollWidth / images.length;
      container.scrollTo({
        left: scrollIndex * childWidth,
        behavior: "smooth",
      });
    }
  }, [scrollIndex, images.length]);

  return (
    <div className="py-10 px-6 max-w-6xl mx-auto relative">
      <h2 className="text-3xl md:text-4xl font-bold text-orange-500 mb-8 text-center">
        Explore Our Projects
      </h2>

      {/* Carousel Container */}
      <div
        ref={containerRef}
        className="flex gap-6 overflow-hidden scroll-smooth"
      >
        {images.map((img, idx) => (
          <div
            key={idx}
            className="flex-shrink-0 w-64 md:w-72 lg:w-80 overflow-hidden rounded-xl shadow-2xl transform hover:scale-105 transition duration-500"
          >
            <Image
              src={img}
              alt={`Gallery ${idx}`}
              width={320}
              height={200}
              className="w-full h-48 md:h-56 lg:h-60 object-cover"
            />
          </div>
        ))}
      </div>

      {/* Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-0 top-1/2 -translate-y-1/2 bg-orange-500 text-black px-4 py-2 rounded-full font-bold hover:bg-white transition"
      >
        ◀
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-0 top-1/2 -translate-y-1/2 bg-orange-500 text-black px-4 py-2 rounded-full font-bold hover:bg-white transition"
      >
        ▶
      </button>
    </div>
  );
}

export default function Home() {
  const gallerySlides = [
    "/images/g5.jpg",
    "/images/g4.jpg",
    "/images/g7.jpg",
    "/images/g9.jpg",
    "/images/g3.jpg",
    "/images/g1.jpg",
    "/images/g8.jpg",
  ];

  return (
    <>
      {/* Hero Slider */}
      <HeroSlider />

      {/* About Section */}
      <section
        id="about"
        className="py-20 px-6 max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center bg-white"
      >
        {/* Text Content */}
        <div className="space-y-6 animate-fadeIn">
          <h2 className="text-4xl font-extrabold mb-2 text-orange-500">
            Welcome to Zamokuhle Construction
          </h2>
          <p className="text-gray-800 leading-relaxed">
            Zamokuhle Construction is your trusted partner for building, renovations, and interior design in Tsakane and surrounding areas, 
            City of Ekurhuleni Metropolitan Municipality, Gauteng, South Africa.
          </p>
          <p className="text-gray-700 leading-relaxed">
            We specialize in Home Construction, Exterior Design, Building Remodels, Renovation, Interior Design, and Safety Management.
          </p>
          <p className="mt-2 text-gray-700">
             
            <br />
            Zamokuhle Mbatha
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap items-center gap-4 mt-6">
            <a
              href="https://wa.me/27606275708"
              className="bg-orange-500 text-black px-6 py-3 rounded-xl font-semibold hover:bg-white hover:text-black transition"
            >
              WhatsApp Us
            </a>
            <a
              href="mailto:info@zamokuhleconstruction.co.za"
              className="bg-orange-500 text-black px-6 py-3 rounded-xl font-semibold hover:bg-white hover:text-black transition"
            >
              Email Us
            </a>
          </div>
        </div>

        {/* Team / Project Image */}
        <div>
          <img
            src="/images/emanzini-team.jpg"
            alt="Zamokuhle Construction Team"
            className="rounded-xl shadow-lg w-full h-64 md:h-80 object-cover"
          />
        </div>
      </section>

      {/* Horizontal Carousel */}
      <HorizontalCarousel images={gallerySlides} />

      {/* Rooms & Services / Projects & Services */}
      <section
        id="services"
        className="py-20 px-6"
        style={{ background: "linear-gradient(to right, #ffffff, #fff3e0)" }}
      >
        <h2 className="text-4xl font-bold text-center mb-14 text-orange-500 animate-fadeIn">
          Our Services & Projects
        </h2>
        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          {[
            { title: "Home Construction", img: "/images/rooms.jpg" },
            { title: "Exterior Design", img: "/images/room2.jpg" },
            { title: "Building Remodels", img: "/images/emanzini-lounge.jpg" },
            { title: "Renovation", img: "/images/slide3.jpg" },
            { title: "Interior Design", img: "/images/in.jpg" },
            { title: "Safety Management", img: "/images/s5.jpg" },
          ].map((service) => (
            <div
              key={service.title}
              className="bg-white rounded-2xl shadow-2xl hover:shadow-3xl transform hover:-translate-y-4 hover:rotate-1 transition-all duration-500 cursor-pointer overflow-hidden"
            >
              <div className="w-full h-[150px] overflow-hidden">
                <Image
                  src={service.img}
                  alt={service.title}
                  width={400}
                  height={150}
                  className="object-cover w-full h-full"
                />
              </div>
              <div className="p-6">
                <h3 className="font-bold text-xl mb-2 text-orange-500">
                  {service.title}
                </h3>
                <p className="text-gray-700 text-sm">
                  Professional service with quality and safety guaranteed.
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-20 text-center bg-white"
      >
        <h2 className="text-4xl font-bold mb-6 text-orange-500 animate-fadeIn">
          Ready to Start Your Project?
        </h2>
        <a
          href="https://wa.me/27606275708"
          className="bg-orange-500 text-black px-8 py-4 rounded-2xl font-bold text-lg shadow-2xl hover:bg-white hover:text-black transition-all duration-500"
        >
          WhatsApp Us
        </a>
      </section>
    </>
  );
}
