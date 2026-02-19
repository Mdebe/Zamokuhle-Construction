"use client";

import Image from "next/image";

export default function About() {
  return (
    <>
      {/* Hero Section */}
      <section className="py-20 px-6 max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <h1 className="text-5xl font-extrabold text-orange-500">
            About Zamokuhle Construction
          </h1>

          <p className="text-gray-800 text-lg leading-relaxed">
            Zamokuhle Construction is a trusted construction and renovation company
            serving Tsakane and surrounding areas, City of Ekurhuleni Metropolitan Municipality, Gauteng, South Africa.
            We specialize in residential, commercial, and interior design projects with a strong focus on quality,
            reliability, and customer satisfaction.
          </p>

          <p className="text-gray-700">
            
            Zamokuhle Mbatha
          </p>
        </div>

        <Image
          src="/images/s5.jpg"
          alt="Zamokuhle Construction Team"
          width={600}
          height={400}
          className="rounded-xl shadow-2xl w-full object-cover"
        />
      </section>

      {/* Mission, Vision, Values */}
      <section className="bg-gray-50 py-20 px-6">
        <h2 className="text-4xl font-bold text-center mb-14 text-orange-500">
          Our Mission, Vision & Values
        </h2>

        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-10 text-center">
          <div className="p-6 bg-white rounded-2xl shadow-2xl">
            <h3 className="text-2xl font-bold mb-2 text-orange-500">Mission</h3>
            <p>
              To deliver high-quality, reliable, and professional construction services
              that exceed client expectations.
            </p>
          </div>

          <div className="p-6 bg-white rounded-2xl shadow-2xl">
            <h3 className="text-2xl font-bold mb-2 text-orange-500">Vision</h3>
            <p>
              To be one of the most trusted and recognized construction companies in Gauteng.
            </p>
          </div>

          <div className="p-6 bg-white rounded-2xl shadow-2xl">
            <h3 className="text-2xl font-bold mb-2 text-orange-500">Values</h3>
            <p>
              Quality, Integrity, Reliability, Transparency, and Customer Excellence.
            </p>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="bg-gray-50 py-20 px-6 max-w-6xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-14 text-orange-500">
          Meet Our Team
        </h2>

        <div className="grid md:grid-cols-3 gap-10">
          {[{ name: "Zamokuhle Mbatha", role: "Owner" }, { name: "Support Team", role: "Construction Professionals" }].map((member) => (
            <div
              key={member.name}
              className="p-6 bg-white rounded-2xl shadow-2xl"
            >
              <Image
                src="/images/emanzini-team.jpg"
                alt={member.name}
                width={400}
                height={250}
                className="rounded-xl mb-4 w-full object-cover"
              />
              <h3 className="font-bold text-xl mb-2">{member.name}</h3>
              <p>{member.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-20 text-center"
        style={{ background: "linear-gradient(to right, #ff8c42, #e67e22)" }}
      >
        <h2 className="text-4xl font-bold mb-6 text-white">
          Ready to Start Your Project?
        </h2>
        <a
          href="https://wa.me/27606275708"
          className="bg-white text-orange-500 px-8 py-4 rounded-2xl font-bold text-lg shadow-2xl hover:scale-105 transition"
        >
          Contact Zamokuhle Today
        </a>
      </section>
    </>
  );
}
