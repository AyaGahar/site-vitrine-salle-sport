
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css';
import { useState } from 'react';
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Coaches from "./components/Coaches";
import Pricing from "./components/Pricing";
import Gallery from "./components/Gallery";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Planning from "./components/Planning";
import Services from './components/Services';
function App() {
    const [selectedPlan, setSelectedPlan] = useState("");
  return (
    <>
      <Navbar />
      <Hero />
      <Services /> 
      <Coaches />
      <Planning />

      <Gallery />
    
      <Pricing onSelectPlan={setSelectedPlan} />
      <Contact selectedPlan={selectedPlan} />
      
      <Footer />
    </>
  );
}

export default App;
