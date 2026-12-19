import React, { useState, useEffect } from "react";
import "./index.css";

import Animations from "./components/Animations";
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
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1200);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <>
        <style>{`
          .pmd-preloader {
            position: fixed;
            inset: 0;
            width: 100%;
            height: 100vh;
            background: #fff9f5;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            z-index: 9999;
            gap: 22px;
          }
          .pmd-logo-card {
            display: flex;
            align-items: center;
            gap: 14px;
            animation: pmdLogoFloat 1.2s ease-in-out infinite;
          }
          .pmd-logo-mark {
            width: 52px;
            height: 52px;
            border-radius: 14px;
            background: #f97316;
            color: #ffffff;
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 10px 24px rgba(249, 115, 22, 0.3);
          }
          .pmd-loader-logo {
            font-size: 28px;
            font-weight: 900;
            line-height: 1.02;
            letter-spacing: -0.6px;
            color: #0b1320;
            text-transform: uppercase;
            text-align: left;
          }
          .pmd-loader-logo span {
            display: block;
            color: #f97316;
          }
          .pmd-loader-bar-wrap {
            width: 210px;
            height: 5px;
            background: #ffedd5;
            border-radius: 999px;
            overflow: hidden;
          }
          .pmd-loader-bar {
            height: 100%;
            background: #f97316;
            border-radius: 999px;
            animation: pmdProgress 1.2s ease-out forwards;
          }
          @keyframes pmdLogoFloat {
            0%, 100% {
              opacity: 1;
              transform: translateY(0px) scale(1);
            }
            50% {
              opacity: 0.85;
              transform: translateY(-4px) scale(0.98);
            }
          }
          @keyframes pmdProgress {
            from {
              width: 0%;
            }
            to {
              width: 100%;
            }
          }
          @media (max-width: 480px) {
            .pmd-logo-mark {
              width: 44px;
              height: 44px;
              border-radius: 12px;
            }
            .pmd-loader-logo {
              font-size: 23px;
            }
            .pmd-loader-bar-wrap {
              width: 170px;
            }
          }
        `}</style>

        <div className="pmd-preloader" role="status" aria-label="Loading Print My Design">
          <div className="pmd-logo-card">
            <div className="pmd-logo-mark" aria-hidden="true">
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="6 9 6 2 18 2 18 9"></polyline>
                <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path>
                <rect x="6" y="14" width="12" height="8"></rect>
              </svg>
            </div>
            <div className="pmd-loader-logo">
              PRINT MY
              <span>DESIGN.</span>
            </div>
          </div>

          <div className="pmd-loader-bar-wrap">
            <div className="pmd-loader-bar"></div>
          </div>
        </div>
      </>
    );
  }

  return (
    <div>
      <Animations />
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