// src/components/HeroSection.js
import { Link } from "react-router-dom";

export default function HeroSection() {
  return (
    <section
      className="relative h-[90vh] flex items-center"
      style={{
        backgroundImage:
          "url(https://images.unsplash.com/photo-1568605114967-8130f3a36994)",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-6 text-white">
        <h1 className="text-5xl md:text-6xl font-bold leading-tight">
          Find Your Dream <br /> Property Today
        </h1>

        <p className="mt-6 text-lg max-w-xl text-gray-200">
          Discover premium homes, apartments, and commercial properties with
          trusted agents and verified listings.
        </p>

        <div className="mt-8 flex gap-4">
          <Link
            to="/properties"
            className="bg-accent px-6 py-3 rounded-md font-semibold hover:bg-green-700 transition"
          >
            Browse Properties
          </Link>

          <Link
            to="/contact"
            className="border border-white px-6 py-3 rounded-md hover:bg-white hover:text-black transition"
          >
            Contact Agent
          </Link>
        </div>
      </div>
    </section>
  );
}
