export default function PropertyCard({ title, location, price, image }) {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow hover:shadow-xl transition duration-300 group relative">
      
      {/* Image */}
      <div className="relative overflow-hidden">
        <img
          src={image}
          alt={title}
          className="h-56 w-full object-cover group-hover:scale-110 transition duration-300"
        />

        {/* Badge */}
        <span className="absolute top-4 left-4 bg-accent text-white text-xs font-semibold px-3 py-1 rounded-full">
          Featured
        </span>

        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
          <button className="bg-white text-primary px-6 py-2 rounded font-semibold hover:bg-gray-100">
            View Details
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="text-xl font-semibold text-primary">
          {title}
        </h3>
        <p className="text-gray-500 mt-1">{location}</p>

        <div className="mt-4 flex justify-between items-center">
          <span className="text-accent font-bold">{price}</span>
          <span className="text-sm text-gray-400">PKR</span>
        </div>
      </div>
    </div>
  );
}
