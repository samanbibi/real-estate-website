import PropertyCard from "../../components/PropertyCard";
import SearchSection from "../../components/SearchSection";

const properties = [
  {
    id: 1,
    title: "Luxury Family House",
    location: "Islamabad",
    price: "PKR 4.5 Crore",
    image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be",
  },
  {
    id: 2,
    title: "Modern Apartment",
    location: "Lahore",
    price: "PKR 2.5 Crore",
    image:
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 3,
    title: "Beachfront Villa",
    location: "Karachi",
    price: "PKR 12 Crore",
    image: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae",
  },
  {
    id: 4,
    title: "Commercial Plaza",
    location: "Islamabad",
    price: "PKR 18 Crore",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab",
  },
  {
    id: 5,
    title: "Luxury Penthouse",
    location: "Lahore",
    price: "PKR 9 Crore",
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2",
  },
  {
    id: 6,
    title: "Countryside Cottage",
    location: "Murree",
    price: "PKR 3 Crore",
    image:
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 7,
    title: "Sea View Apartment",
    location: "Karachi",
    price: "PKR 6.8 Crore",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750",
  },
  {
    id: 8,
    title: "Smart Home Villa",
    location: "Islamabad",
    price: "PKR 7.2 Crore",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
  },
  {
    id: 9,
    title: "Budget Apartment",
    location: "Rawalpindi",
    price: "PKR 1.8 Crore",
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267",
  },
  {
    id: 10,
    title: "Gwadar Beach Resort Plot",
    location: "Gwadar",
    price: "PKR 5 Crore",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
  },
];

export default function Properties() {
    return (
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
  
          {/* Header */}
          <div className="text-center mb-14">
            <h1 className="text-4xl md:text-5xl font-bold text-primary">
              Available Properties
            </h1>
            <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
              Browse verified houses, apartments, and commercial properties
            </p>
          </div>
  
          {/* Search */}
          <div className="bg-white shadow-md rounded-xl p-6">
            <SearchSection />
          </div>
  
          {/* Properties */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 mt-16">
            {properties.map((property) => (
              <PropertyCard key={property.id} {...property} />
            ))}
          </div>
  
        </div>
      </section>
    );
  }
  
