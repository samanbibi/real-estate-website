// src/components/SearchSection.js
export default function SearchSection() {
    return (
      <section className="bg-secondary py-10">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-4">
          <input
            type="text"
            placeholder="Enter location"
            className="p-3 rounded border focus:outline-none focus:ring-2 focus:ring-accent"
          />
          <select className="p-3 rounded border focus:outline-none focus:ring-2 focus:ring-accent">
            <option>Property Type</option>
            <option>House</option>
            <option>Apartment</option>
            <option>Commercial</option>
          </select>
          <select className="p-3 rounded border focus:outline-none focus:ring-2 focus:ring-accent">
            <option>Price Range</option>
            <option>Under 2 Crore</option>
            <option>2-5 Crore</option>
            <option>5-10 Crore</option>
          </select>
          <button className="bg-accent text-white rounded px-6 hover:bg-green-700 transition font-semibold">
            Search
          </button>
        </div>
      </section>
    );
  }
  