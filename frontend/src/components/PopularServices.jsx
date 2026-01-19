import plumbing from '../assets/plumbing.jpeg'
import furniture from '../assets/furniture.jpeg'
import elec from '../assets/elec.jpeg'
import { Link } from 'react-router-dom';


export default function PopularServices() {


  const list = [
    { title: "Plumbing Services", img: plumbing,slug :"plumber" },
    { title: "Electrical Services", img: elec, slug :"electrician" },
    { title: "Furniture Work", img: furniture, slug :"furniture"},
  ];
 
  return (
    <section className="mt-12">
      <h2 className="text-2xl text-center font-bold mb-6">Our Popular Services</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {
        list.map((s, i) => (
          <Link key={i} to={`service/${s.slug}`}>
            <div  className="shadow rounded overflow-hidden">
            <img src={s.img} className="w-full h-48 object-cover mb-3" />
            <div className="p-2 text-white text-xl  rounded font-semibold text-center bg-blue-900">{s.title}</div>
          </div>
          </Link>
        ))}
      </div>
    </section>
  );
}