export default function Technicians() {
  const techs = [
    { name: "ABC", role: "Electrician", rating: "★★★★★" },
    { name: "XYZ", role: "Plumber", rating: "★★★★☆" },
    { name: "WYZ", role: "Carpenter", rating: "★★★★★" },
  ];

  return (
    <section className="mt-16 mb-12">
      <h2 className="text-2xl font-bold mb-6">Our Technicians</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {techs.map((t, i) => (
          <div key={i} className="p-6 bg-white shadow rounded-lg">
            <h3 className="text-xl font-bold">{t.name}</h3>
            <p className="text-gray-600">{t.role}</p>
            <p className="text-yellow-500 text-lg">{t.rating}</p>
          </div>
        ))}
      </div>
    </section>
  );
}