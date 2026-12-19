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
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@700;800&display=swap');

        .hiw-section {
          padding: 72px 24px;
          background: #fff9f5;
          text-align: center;
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
        }
        .hiw-container {
          max-width: 1200px;
          margin: 0 auto;
        }
        .hiw-eyebrow-wrap {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 16px;
        }
        .hiw-line {
          width: 32px;
          height: 1.5px;
          background: #f5b98b;
          display: inline-block;
        }
        .hiw-badge {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          background: #fff3ea;
          color: #1e293b;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          padding: 7px 16px;
          border-radius: 999px;
          border: 1px solid rgba(249, 115, 22, 0.22);
        }
        .hiw-heading {
          font-family: 'Plus Jakarta Sans', 'Inter', sans-serif;
          font-size: 40px;
          font-weight: 800;
          color: #0f172a;
          line-height: 1.18;
          margin: 0 auto 12px;
          letter-spacing: -0.025em;
          max-width: 780px;
        }
        .hiw-heading span {
          color: #f97316;
        }
        .hiw-subtitle {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          font-size: 15.5px;
          font-weight: 400;
          color: #475569;
          max-width: 600px;
          margin: 0 auto 44px;
          line-height: 1.6;
        }
        .hiw-flow {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          margin-bottom: 42px;
        }
        .hiw-card {
          flex: 1;
          background: #ffffff;
          border: 1px solid #f1f5f9;
          border-radius: 20px;
          padding: 28px 24px 32px;
          box-shadow: 0 10px 28px rgba(15, 23, 42, 0.04);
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
          font-family: 'Plus Jakarta Sans', 'Inter', sans-serif;
          font-size: 20px;
          font-weight: 800;
          letter-spacing: -0.02em;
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
          font-family: 'Plus Jakarta Sans', 'Inter', sans-serif;
          font-size: 19px;
          font-weight: 800;
          color: #0f172a;
          letter-spacing: -0.015em;
          margin: 0 0 8px;
        }
        .hiw-card-desc {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          font-size: 14px;
          font-weight: 400;
          color: #475569;
          line-height: 1.55;
          max-width: 260px;
          margin: 0;
        }
        .hiw-arrow {
          width: 34px;
          height: 34px;
          border-radius: 50%;
          background: #fff3ea;
          color: #f97316;
          border: 1px solid rgba(249, 115, 22, 0.2);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 16px;
          font-weight: 700;
          flex-shrink: 0;
        }
        .hiw-cta-btn {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          background: #f97316;
          color: #ffffff;
          border: none;
          padding: 14px 32px;
          border-radius: 999px;
          font-size: 15px;
          font-weight: 600;
          cursor: pointer;
          box-shadow: 0 8px 22px rgba(249, 115, 22, 0.26);
          transition: transform 0.2s ease, background 0.2s ease;
        }
        .hiw-cta-btn:hover {
          background: #ea580c;
          transform: translateY(-1px);
        }

        /* 1. Laptop (1025px - 1280px) */
        @media (min-width: 1025px) and (max-width: 1280px) {
          .hiw-section {
            padding: 64px 24px;
          }
          .hiw-heading {
            font-size: 36px;
            line-height: 1.2;
          }
          .hiw-subtitle {
            font-size: 15px;
          }
          .hiw-img-wrap {
            width: 148px;
            height: 126px;
          }
          .hiw-card {
            padding: 24px 18px 28px;
          }
          .hiw-card-title {
            font-size: 18px;
          }
        }

        /* 2. Tablet (768px - 1024px) */
        @media (min-width: 768px) and (max-width: 1024px) {
          .hiw-section {
            padding: 56px 24px;
          }
          .hiw-badge {
            font-size: 10.5px;
            padding: 6px 14px;
          }
          .hiw-heading {
            font-size: 31px;
            line-height: 1.22;
          }
          .hiw-subtitle {
            font-size: 14.5px;
            margin-bottom: 36px;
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
        }

        /* 3. Mobile Large (415px - 767px) */
        @media (min-width: 415px) and (max-width: 767px) {
          .hiw-section {
            padding: 48px 18px;
          }
          .hiw-badge {
            font-size: 9.8px;
            padding: 5.5px 13px;
          }
          .hiw-heading {
            font-size: 25px;
            line-height: 1.26;
          }
          .hiw-subtitle {
            font-size: 13.8px;
            margin-bottom: 30px;
          }
          .hiw-flow {
            flex-direction: column;
            gap: 16px;
            margin-bottom: 32px;
          }
          .hiw-card {
            width: 100%;
            padding: 24px 18px 26px;
          }
          .hiw-arrow {
            transform: rotate(90deg);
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
            padding: 13px 24px;
          }
        }

        /* 4. Mobile Medium (361px - 414px) */
        @media (min-width: 361px) and (max-width: 414px) {
          .hiw-section {
            padding: 42px 14px;
          }
          .hiw-line {
            width: 22px;
          }
          .hiw-badge {
            font-size: 9px;
            padding: 5px 12px;
            letter-spacing: 0.1em;
          }
          .hiw-heading {
            font-size: 21px;
            line-height: 1.3;
          }
          .hiw-subtitle {
            font-size: 13px;
            margin-bottom: 26px;
          }
          .hiw-flow {
            flex-direction: column;
            gap: 14px;
            margin-bottom: 28px;
          }
          .hiw-card {
            width: 100%;
            padding: 22px 16px 24px;
          }
          .hiw-arrow {
            transform: rotate(90deg);
            width: 30px;
            height: 30px;
            font-size: 14px;
          }
          .hiw-step-num {
            font-size: 18px;
            top: 16px;
            left: 18px;
          }
          .hiw-img-wrap {
            width: 130px;
            height: 112px;
          }
          .hiw-card-title {
            font-size: 17px;
          }
          .hiw-card-desc {
            font-size: 13px;
          }
          .hiw-cta-btn {
            width: 100%;
            padding: 12px 20px;
            font-size: 14px;
          }
        }

        /* 5. Mobile Small (<= 360px) */
        @media (max-width: 360px) {
          .hiw-section {
            padding: 36px 10px;
          }
          .hiw-line {
            width: 16px;
          }
          .hiw-badge {
            font-size: 8.5px;
            padding: 4.5px 10px;
            letter-spacing: 0.08em;
          }
          .hiw-heading {
            font-size: 18px;
            line-height: 1.34;
            letter-spacing: -0.015em;
          }
          .hiw-subtitle {
            font-size: 12.5px;
            margin-bottom: 22px;
          }
          .hiw-flow {
            flex-direction: column;
            gap: 12px;
            margin-bottom: 24px;
          }
          .hiw-card {
            width: 100%;
            padding: 20px 14px 22px;
          }
          .hiw-arrow {
            transform: rotate(90deg);
            width: 28px;
            height: 28px;
            font-size: 13px;
          }
          .hiw-step-num {
            font-size: 16px;
            top: 14px;
            left: 16px;
          }
          .hiw-img-wrap {
            width: 120px;
            height: 104px;
          }
          .hiw-card-title {
            font-size: 16px;
          }
          .hiw-card-desc {
            font-size: 12.5px;
          }
          .hiw-cta-btn {
            width: 100%;
            padding: 11px 16px;
            font-size: 13.5px;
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
            <h2 className="hiw-heading">
              From Your Idea to Your <span>Doorstep.</span>
            </h2>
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