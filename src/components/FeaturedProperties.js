// src/components/FeaturedProperties.js
import PropertyCard from "./PropertyCard";

const featuredProperties = [
  {
    id: 1,
    title: "Luxury Family House",
    location: "Islamabad",
    price: "PKR 4.5 Crore",
    image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 2,
    title: "Modern Apartment",
    location: "Lahore",
    price: "PKR 2.5 Crore",
    image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 3,
    title: "Commercial Office Space",
    location: "Karachi",
    price: "PKR 8 Crore",
    image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 4,
    title: "Beachfront Villa",
    location: "Gwadar",
    price: "PKR 12 Crore",
    image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 5,
    title: "Urban Penthouse",
    location: "Karachi",
    price: "PKR 6 Crore",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 6,
    title: "Countryside Cottage",
    location: "Murree",
    price: "PKR 3 Crore",
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80",
  },
];

export default function FeaturedProperties() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-primary">
          Featured Properties
        </h2>
        <p className="text-center text-gray-600 mt-2">
          Handpicked premium properties for you
        </p>

        <div className="grid md:grid-cols-3 gap-8 mt-12">
          {featuredProperties.map((property) => (
            <PropertyCard
              key={property.id} {...property}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
