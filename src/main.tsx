import React from "react";
import ReactDOM from "react-dom/client";
import Header from "./components/Header";
import "./index.css";
import ImageCarousel from "./components/ImageCarousel";
import GlassCards from "./components/GlassCards";
import '@fortawesome/fontawesome-free/css/all.min.css';
import GridGallery from "./components/GridGallery";
import Footer from "./components/Footer";



ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <div className="bg-gray-900 text-white min-h-screen">
      <Header />
      <div className="p-8 mt-18">
        <ImageCarousel />
      </div>
      <div>
        <GlassCards />
      </div>
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
      <GridGallery />
    </div>
    <div className="bg-gray-950 min-h-screen flex flex-col justify-center ">
      <Footer />
    </div>
    </div>
    
  </React.StrictMode>
);
