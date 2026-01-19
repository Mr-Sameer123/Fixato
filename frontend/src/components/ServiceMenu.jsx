import { useParams } from "react-router-dom";
import { useState } from "react";
import tap from "../assets/tap.jpg";
import light from "../assets/light.jpg";
import table from "../assets/table.jpg";

export default function ServiceMenu() {
  const { slug } = useParams();
  const [type, setType] = useState(null); // repair | install

  const data = {
    plumber: {
      title: "Plumber Services",
      img: tap,
      desc: "Tap, Pipe, Leakage Repair",
    },
    electrician: {
      title: "Electrician Services",
      img: light,
      desc: "Fan, Light, Switch Repair",
    },
    furniture: {
      title: "Furniture/Kitchen Services",
      img: table,
      desc: "Bed, Table, Chair Work",
    },
  };

  const service = data[slug];
  if (!service) return <h1>Service not found</h1>;

  const [form, setForm] = useState({
  name: "",
  phone: "",
  msg: "",
});

const sendWhatsApp = () => {
  const text = `
Service: ${service.title}
Type: ${type}
Name: ${form.name}
Phone: ${form.phone}
Details: ${form.msg}
  `;

  const url = `https://wa.me/9309923557?text=${encodeURIComponent(text)}`;
  alert("Your request has been sent successfully!");
  window.open(url, "_blank");
};



  return (
    <div className="p-6 text-center">
      <img src={service.img} className="w-60 h-60 mx-auto rounded mb-4" />

      <h1 className="text-2xl font-bold mb-2">{service.title}</h1>
      <p className="mb-4">{service.desc}</p>

      <div className="flex justify-center gap-4 mb-6">
        <button
          onClick={() => setType("repair")}
          className="px-5 py-2 bg-blue-600 text-white rounded"
        >
          Repair
        </button>

        <button
          onClick={() => setType("install")}
          className="px-5 py-2 bg-orange-500 text-white rounded"
        >
          Install New
        </button>
      </div>

      {/* FORM */}
      {type && (
        <form className="max-w-md mx-auto space-y-3">
          <h2 className="text-xl font-semibold capitalize">
            {type} Request
          </h2>

          <input
            type="text"
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Your Name"
            className="w-full border p-2 rounded"
          />

          <input
            type="tel"
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="Mobile Number"
            className="w-full border p-2 rounded"
          />

          <textarea
          type="text"
          onChange={(e) => setForm({ ...form, msg: e.target.value })}
            placeholder="Address / Problem"
            className="w-full border p-2 rounded"
          />

          <button onClick={sendWhatsApp}
           className="w-full bg-green-600 text-white py-2 rounded">
            Submit
          </button>
        </form>
      )}
    </div>
  );
}
