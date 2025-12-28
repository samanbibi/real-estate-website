// src/components/CTASection.js
import { Link } from "react-router-dom";

export default function CTASection() {
  return (
    <section className="py-20 text-center bg-primary text-white">
      <h2 className="text-3xl md:text-4xl font-bold">
        Ready to Find Your Dream Home?
      </h2>
      <p className="mt-4 text-gray-200">
        Browse through our premium listings or contact our agents today.
      </p>
      <Link
        to="/properties"
        className="inline-block mt-8 bg-white text-primary px-8 py-3 rounded font-semibold hover:bg-gray-100 transition"
      >
        Get Started
      </Link>
    </section>
  );
}
