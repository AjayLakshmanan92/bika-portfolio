import Hero from "./components/Hero";
import Services from "./components/Services";
import Projects from "./components/Projects";
import ProcessTimeline from "./components/ProcessTimeline";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Pricing from "./components/Pricing";
import Navbar from "./components/Navbar";
import "./index.css";

function App() {
  return (
    <>
    <div className="min-h-screen bg-[#020617]"></div>
     <Navbar />
      <div className="section-divider" /><Hero />
      <div className="section-divider" /><Services />
      <div className="section-divider" /><ProcessTimeline />
      <div className="section-divider" /><Projects />
      <div className="section-divider" /><Pricing />
      <div className="section-divider" /><Contact />
      <div className="section-divider" /><Footer/>
      <a
  href="https://wa.me/918675248651"
  className="whatsapp-float"
  target="_blank"
  aria-label="Chat on WhatsApp"
>
  💬
</a>
    </>
  );

}
 
export default App;
 