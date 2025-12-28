// src/components/InfoCard.js
export default function InfoCard({ title, description, icon }) {
    return (
      <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition text-center">
        {icon && <div className="text-4xl mb-4">{icon}</div>}
        <h3 className="text-xl font-semibold mb-2">{title}</h3>
        <p className="text-gray-600">{description}</p>
      </div>
    );
  }
  