export default function ServicesRow() {
  const items = [
    { title: "Plumbing Repairs", icon: "🚰" },
    { title: "Electrical Work", icon: "💡" },
    { title: "Furniture Services", icon: "🛠" },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 mt-10 gap-6">
      {items.map((item, i) => (
        <div
          key={i}
          className="flex items-center gap-4 p-4 shadow rounded-lg bg-white"
        >
          <span className="text-3xl">{item.icon}</span>
          <p className="font-bold text-xl text-gray-700">{item.title}</p>
        </div>
      ))}
    </div>
  );
}