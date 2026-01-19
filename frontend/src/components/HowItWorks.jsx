export default function HowItWorks() {
  const steps = [
    "Choose Your Service",
    "Schedule Appointment",
    "Get it Fixed!",
  ];

  return (
    <section className="mt-16">
      <h2 className="text-2xl font-bold mb-6 text-center">How It Works</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {steps.map((s, i) => (
          <div
            key={i}
            className="p-4 shadow rounded-lg bg-blue-900 text-xl text-white text-center font-semibold"
          >
            {i + 1}. {s}
          </div>
        ))}
      </div>
    </section>
  );
}