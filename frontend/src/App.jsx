import Home from "./pages/Home";
import { BrowserRouter,Routes,Route } from "react-router-dom";
import ServiceMenu from "./components/ServiceMenu.jsx"
import Services from "./components/Services.jsx";
import About from "./components/About.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home/>}/> 
        <Route path="/service/:slug" element={<ServiceMenu/>}/>
        <Route path="/services" element={<Services/>}/>
        <Route path="/about" element={<About/>}/>
      </Routes>
    </BrowserRouter>
  );
}