import React from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import Hero3D from "./components/Hero3D";
import Categories from "./components/Categories";
import HowItWorks from "./components/HowItWorks";
import FeaturedProducts from "./components/FeaturedProducts";
import WhyRentIt from "./components/WhyRentIt";
import Testimonials from "./components/Testimonials";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";

function App() {
  return (
    <div className="App bg-black min-h-screen">
      <Navbar />
      <Hero3D />
      <Categories />
      <HowItWorks />
      <FeaturedProducts />
      <WhyRentIt />
      <Testimonials />
      <ContactSection />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default App;
