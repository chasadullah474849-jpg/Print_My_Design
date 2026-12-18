import React from "react";
import step1Img from "../assets/print_my_design_process_illustrations_transparent 1.png";
import step2Img from "../assets/print_my_design_process_illustrations_transparent 1 (1).png";
import step3Img from "../assets/print_my_design_process_illustrations_transparent 1 (2).png";

const HowItWorks = () => {
  const steps = [
    {
      num: "01",
      numColor: "#f97316",
      img: step1Img,
      title: "Create Your Design",
      desc: "Choose a template, upload your artwork or start with a blank canvas."
    },
    {
      num: "02",
      numColor: "#f97316",
      img: step2Img,
      title: "Review Your Proof",
      desc: "Check your final artwork, dimensions and print preview before approving."
    },
    {
      num: "03",
      numColor: "#7c3aed",
      img: step3Img,
      title: "Print & Deliver",
      desc: "Complete checkout and get your finished prints delivered."
    }
  ];

  return (
    <>
      <style>{`
        .hiw-section {
          padding: 80px 24px;
          background: #fff9f5;
          text-align: center;
        }
        .hiw-container {
          max-width: 1200px;
          margin: 0 auto;
        }
        .hiw-eyebrow-wrap {
          display: inline-flex;
          align-items: center;
          gap: 14px;
          margin-bottom: 18px;
        }
        .hiw-line {
          width: 34px;
          height: 1.5px;
          background: #f5b98b;
          display: inline-block;
        }
        .hiw-badge {
          background: #fff1e6;
          color: #0b1320;
          font-size: 13px;
          font-weight: 800;
          letter-spacing: 0.6px;
          text-transform: uppercase;
          padding: 7px 18px;
          border-radius: 999px;
        }
        .hiw-heading {
          font-size: 38px;
          font-weight: 800;
          color: #0b1320;
          line-height: 1.2;
          margin-bottom: 12px;
          letter-spacing: -0.5px;
        }
        .hiw-subtitle {
          font-size: 15px;
          color: #4b5563;
          max-width: 600px;
          margin: 0 auto 48px;
          line-height: 1.5;
        }
        .hiw-flow {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          margin-bottom: 44px;
        }
        .hiw-card {
          flex: 1;
          background: #ffffff;
          border: 1px solid #f3f4f6;
          border-radius: 20px;
          padding: 28px 24px 32px;
          box-shadow: 0 10px 28px rgba(0, 0, 0, 0.04);
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
        }
        .hiw-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 18px 38px rgba(249, 115, 22, 0.14);
          border-color: #fed7aa;
        }
        .hiw-step-num {
          position: absolute;
          top: 20px;
          left: 24px;
          font-size: 20px;
          font-weight: 800;
          letter-spacing: -0.5px;
        }
        .hiw-img-wrap {
          width: 170px;
          height: 140px;
          margin: 18px 0 16px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .hiw-img {
          max-width: 100%;
          max-height: 100%;
          object-fit: contain;
          transition: transform 0.35s ease;
        }
        .hiw-card:hover .hiw-img {
          transform: scale(1.07);
        }
        .hiw-card-title {
          font-size: 20px;
          font-weight: 800;
          color: #0b1320;
          margin-bottom: 10px;
        }
        .hiw-card-desc {
          font-size: 14px;
          color: #4b5563;
          line-height: 1.5;
          max-width: 260px;
        }
        .hiw-arrow {
          width: 34px;
          height: 34px;
          border-radius: 50%;
          background: #fff1e6;
          color: #f97316;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 16px;
          font-weight: 700;
          flex-shrink: 0;
        }
        .hiw-cta-btn {
          background: #f97316;
          color: #ffffff;
          border: none;
          padding: 15px 34px;
          border-radius: 12px;
          font-size: 15px;
          font-weight: 700;
          cursor: pointer;
          box-shadow: 0 8px 22px rgba(249, 115, 22, 0.28);
        }

        /* Laptop (<= 1100px) */
        @media (max-width: 1100px) {
          .hiw-heading {
            font-size: 32px;
          }
          .hiw-img-wrap {
            width: 145px;
            height: 125px;
          }
          .hiw-card {
            padding: 24px 18px 28px;
          }
        }

        /* Tablet (<= 880px) */
        @media (max-width: 880px) {
          .hiw-section {
            padding: 64px 20px;
          }
          .hiw-flow {
            flex-direction: column;
            gap: 20px;
          }
          .hiw-card {
            width: 100%;
            max-width: 480px;
          }
          .hiw-arrow {
            transform: rotate(90deg);
          }
          .hiw-heading {
            font-size: 28px;
          }
        }

        /* Mobile Large & Medium (<= 600px) */
        @media (max-width: 600px) {
          .hiw-section {
            padding: 48px 16px;
          }
          .hiw-heading {
            font-size: 24px;
          }
          .hiw-subtitle {
            font-size: 14px;
            margin-bottom: 32px;
          }
          .hiw-card {
            padding: 24px 18px 26px;
          }
          .hiw-img-wrap {
            width: 140px;
            height: 120px;
          }
          .hiw-card-title {
            font-size: 18px;
          }
          .hiw-card-desc {
            font-size: 13.5px;
          }
          .hiw-cta-btn {
            width: 100%;
          }
        }

        /* Mobile Small (<= 380px) */
        @media (max-width: 380px) {
          .hiw-line {
            width: 20px;
          }
          .hiw-badge {
            font-size: 11px;
            padding: 6px 14px;
          }
          .hiw-heading {
            font-size: 21px;
          }
          .hiw-step-num {
            font-size: 17px;
            top: 16px;
            left: 18px;
          }
        }
      `}</style>

      <section id="how-it-works" className="hiw-section">
        <div className="hiw-container">
          <div className="animate-fade-up">
            <div className="hiw-eyebrow-wrap">
              <span className="hiw-line"></span>
              <span className="hiw-badge">HOW IT WORKS</span>
              <span className="hiw-line"></span>
            </div>
            <h2 className="hiw-heading">From Your Idea to Your Doorstep.</h2>
            <p className="hiw-subtitle">
              A simple process that puts you in control at every step.
            </p>
          </div>

          <div className="hiw-flow">
            {steps.map((step, idx) => (
              <React.Fragment key={idx}>
                <div
                  className={`hiw-card animate-fade-up ${
                    idx === 1 ? "animate-delay-1" : idx === 2 ? "animate-delay-2" : ""
                  }`}
                >
                  <span
                    className="hiw-step-num"
                    style={{ color: step.numColor }}
                  >
                    {step.num}
                  </span>
                  <div className="hiw-img-wrap">
                    <img
                      src={step.img}
                      alt={step.title}
                      className="hiw-img animate-float"
                    />
                  </div>
                  <h3 className="hiw-card-title">{step.title}</h3>
                  <p className="hiw-card-desc">{step.desc}</p>
                </div>

                {idx < steps.length - 1 && (
                  <div className="hiw-arrow" aria-hidden="true">
                    →
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>

          <button className="hiw-cta-btn btn-hover-effect">
            Learn How It Works →
          </button>
        </div>
      </section>
    </>
  );
};

export default HowItWorks;