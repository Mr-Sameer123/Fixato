import { useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="w-full shadow bg-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-blue-800">SERVE24</h1>

        {/* Desktop menu */}
        <ul className="hidden md:flex gap-6 text-gray-700 font-semibold">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/services">Services</Link></li>
          <li><Link to="/about">About Us</Link></li>
          {/* <li><Link to="/contact">Contact</Link></li> */}
        </ul>


        {/* Hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-2xl"
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <ul className="md:hidden px-4 pb-3 text-gray-700 font-semibold">
          <li className="py-2"><Link to="/" onClick={()=>setOpen(false)}>Home</Link></li>
          <li className="py-2"><Link to="/services" onClick={()=>setOpen(false)}>Services</Link></li>
          <li className="py-2"><Link to="/about" onClick={()=>setOpen(false)}>About Us</Link></li>
          {/* <li className="py-2"><Link to="/contact" onClick={()=>setOpen(false)}>Contact</Link></li> */}
        </ul>
      )}

    </nav>
  );
}
