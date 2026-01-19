export default function About() {
  return (
    <section className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto bg-white shadow rounded p-6">
        <h1 className="text-3xl font-bold text-center text-blue-900 mb-4">
          About SERVE24
        </h1>

        <p className="text-gray-700 text-center mb-6">
          SERVE24 is a trusted home service platform providing
          Plumbing, Electrical, and Furniture services at your doorstep.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
          <div className="bg-blue-900 text-white p-4 rounded">
            <h3 className="font-semibold">Skilled Workers</h3>
            <p className="text-sm">Verified professionals</p>
          </div>

          <div className="bg-orange-500 text-white p-4 rounded">
            <h3 className="font-semibold">Fast Service</h3>
            <p className="text-sm">Same day support</p>
          </div>

          <div className="bg-blue-900 text-white p-4 rounded">
            <h3 className="font-semibold">24×7 Available</h3>
            <p className="text-sm">Anytime help</p>
          </div>
        </div>
      </div>
    </section>
  );
}
