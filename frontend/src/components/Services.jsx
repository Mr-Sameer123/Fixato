export default function Services() {
  const services = [
    { name: "Plumbing", color: "bg-blue-900" },
    { name: "Electrical", color: "bg-orange-500" },
    { name: "Furniture", color: "bg-blue-900" },
  ];

  return (
    <section className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold text-center mb-10">
        Our Services
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {services.map((s, i) => (
          <div
            key={i}
            className={`${s.color} text-white p-6 rounded shadow text-center`}
          >
            <h2 className="text-2xl font-semibold mb-3">{s.name}</h2>
            <p className="text-sm mb-4">
              Professional {s.name} services at your doorstep.
            </p>

            <a href="tel:9158543660">
              <button className="bg-white text-black px-4 py-2 rounded font-semibold">
                Call Now
              </button>
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
