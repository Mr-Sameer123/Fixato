

export default function WhyChoose() {
  const features = [
    { title: " Verified Professionals" },
    { title: "Affordable Pricing" },
    { title: "Fast & Reliable" },
  ];

  return (
    <section className="my-12 ">
      <h2 className="text-2xl font-bold mb-6 text-center">Why Choose Us?</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 ">
        {features.map((f, i) => (
          <div 
            key={i}
            className="p-4 shadow rounded-lg bg-orange-500 text-xl text-center text-white  font-bold"
          >
            {f.title}
          </div>
        ))}
      </div>
    </section>
  );
}