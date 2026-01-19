  import hero from '../assets/hero.jpeg'

  export default function Hero() {
    return (
      <section
        className="w-full bg-cover bg-center text-white py-24 px-6"
        style={{
          backgroundImage:
            `url(${hero})` 
        }}
      >
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold mb-4">
            Expert Home Services at Your Doorstep
          </h1>
          <p className="text-lg mb-6">
            Plumbing • Electrician • Furniture • Maintenance
          </p>
          <a href="tel:9158543660">          
            <button  className="bg-orange-500 px-6 py-3 rounded mr-3">
            Book a Service
            </button></a>
          {/* <button className="bg-white text-blue-800 px-6 py-3 rounded">
            Get Free Quote
          </button> */}
        </div>
      </section>
    );
  }