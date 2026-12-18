import React from "react";
import "./index.css";

import Hero from "./components/Hero";
import WhyChooseUs from "./components/WhyChooseUs-2";
import WhatWePrint from "./components/WhatWePrint-3";
import StartFromScratch from "./components/StartFromScratch-4";
import MadeForPurpose from "./components/MadeForPurpose-5";
import HowItWorks from "./components/HowItWorks-6";
import ArtworkGuidelines from "./components/ArtworkGuidelines-7";
import OurWork from "./components/OurWork-8";
import CustomPosters from "./components/Custom Posters-9";
import FAQ from "./components/FAQ-10";
import Footer from "./components/Footer";

function App() {
  return (
    <div>
      <Hero />
      <WhyChooseUs />
      <WhatWePrint />
      <StartFromScratch />
      <MadeForPurpose />
      <HowItWorks />
      <ArtworkGuidelines />
      <OurWork />
      <CustomPosters />
      <FAQ />
      <Footer />
    </div>
  );
}

export default App;