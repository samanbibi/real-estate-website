// src/components/WhyChooseUs.js
import InfoCard from "./InfoCard";
import { FaUserShield, FaHome, FaLock } from "react-icons/fa";

export default function WhyChooseUs() {
  const features = [
    {
      id: 1,
      title: "Trusted Agents",
      description: "Professional and verified real estate agents.",
      icon: <FaUserShield className="text-accent mx-auto" />,
    },
    {
      id: 2,
      title: "Verified Listings",
      description: "100% authentic property listings.",
      icon: <FaHome className="text-accent mx-auto" />,
    },
    {
      id: 3,
      title: "Secure Deals",
      description: "Transparent and secure transactions.",
      icon: <FaLock className="text-accent mx-auto" />,
    },
  ];

  return (
    <section className="bg-secondary py-20">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-primary">Why Choose Us</h2>
        <div className="grid md:grid-cols-3 gap-8 mt-12">
          {features.map((feature) => (
            <InfoCard
              key={feature.id}
              title={feature.title}
              description={feature.description}
              icon={feature.icon}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
