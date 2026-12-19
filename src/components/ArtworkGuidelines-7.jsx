import React from "react";
import dpiIcon from "../assets/image 53.png";
import bleedIcon from "../assets/image 49 (1).png";
import dimensionsIcon from "../assets/image 49 (2).png";
import validationIcon from "../assets/image 49 (3).png";

const PrintWithConfidence = () => {
  const features = [
    {
      icon: dpiIcon,
      title: "300 DPI / PPI",
      desc: "Recommended image resolution for standard print products."
    },
    {
      icon: bleedIcon,
      title: "Bleed & Safe Area",
      desc: "Correct margins to protect artwork during trimming."
    },
    {
      icon: dimensionsIcon,
      title: "Exact Dimensions",
      desc: "Artwork matched to your selected product size."
    },
    {
      icon: validationIcon,
      title: "File Validation",
      desc: "Resolution and layout checks before printing."
    }
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@700;800&display=swap');

        .pwc-section {
          padding: 72px 24px;
          background: #ffffff;
          text-align: center;
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
        }
        .pwc-container {
          max-width: 1200px;
          margin: 0 auto;
        }
        .pwc-eyebrow-wrap {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 16px;
        }
        .pwc-line {
          width: 32px;
          height: 1.5px;
          background: #f5b98b;
          display: inline-block;
        }
        .pwc-badge {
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
        .pwc-heading {
          font-family: 'Plus Jakarta Sans', 'Inter', sans-serif;
          font-size: 40px;
          font-weight: 800;
          color: #0f172a;
          line-height: 1.18;
          margin: 0 auto 12px;
          letter-spacing: -0.025em;
          max-width: 780px;
        }
        .pwc-heading span {
          color: #f97316;
        }
        .pwc-subtitle {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          font-size: 15.5px;
          font-weight: 400;
          color: #475569;
          max-width: 620px;
          margin: 0 auto 44px;
          line-height: 1.6;
        }
        .pwc-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
          margin-bottom: 42px;
        }
        .pwc-card {
          background: #ffffff;
          border: 1px solid #f1f5f9;
          border-radius: 20px;
          padding: 36px 22px 32px;
          box-shadow: 0 10px 28px rgba(15, 23, 42, 0.04);
          display: flex;
          flex-direction: column;
          align-items: center;
          transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
          cursor: pointer;
        }
        .pwc-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 18px 38px rgba(249, 115, 22, 0.14);
          border-color: #fed7aa;
        }
        .pwc-icon-wrap {
          width: 96px;
          height: 96px;
          margin-bottom: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .pwc-icon-img {
          max-width: 100%;
          max-height: 100%;
          object-fit: contain;
          transition: transform 0.35s ease;
        }
        .pwc-card:hover .pwc-icon-img {
          transform: scale(1.08);
        }
        .pwc-card-title {
          font-family: 'Plus Jakarta Sans', 'Inter', sans-serif;
          font-size: 19px;
          font-weight: 800;
          color: #0f172a;
          letter-spacing: -0.015em;
          margin: 0 0 8px;
        }
        .pwc-card-desc {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          font-size: 14px;
          font-weight: 400;
          color: #475569;
          line-height: 1.55;
          max-width: 220px;
          margin: 0;
        }
        .pwc-cta-btn {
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
        .pwc-cta-btn:hover {
          background: #ea580c;
          transform: translateY(-1px);
        }

        /* 1. Laptop (1025px - 1280px) */
        @media (min-width: 1025px) and (max-width: 1280px) {
          .pwc-section {
            padding: 64px 24px;
          }
          .pwc-heading {
            font-size: 36px;
            line-height: 1.2;
          }
          .pwc-subtitle {
            font-size: 15px;
          }
          .pwc-grid {
            gap: 18px;
          }
          .pwc-card {
            padding: 30px 16px 26px;
          }
          .pwc-icon-wrap {
            width: 86px;
            height: 86px;
          }
          .pwc-card-title {
            font-size: 18px;
          }
        }

        /* 2. Tablet (768px - 1024px) */
        @media (min-width: 768px) and (max-width: 1024px) {
          .pwc-section {
            padding: 56px 24px;
          }
          .pwc-badge {
            font-size: 10.5px;
            padding: 6px 14px;
          }
          .pwc-heading {
            font-size: 31px;
            line-height: 1.22;
          }
          .pwc-subtitle {
            font-size: 14.5px;
            margin-bottom: 36px;
          }
          .pwc-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 20px;
          }
          .pwc-card {
            padding: 30px 20px 26px;
          }
          .pwc-icon-wrap {
            width: 86px;
            height: 86px;
          }
        }

        /* 3. Mobile Large (415px - 767px) */
        @media (min-width: 415px) and (max-width: 767px) {
          .pwc-section {
            padding: 48px 18px;
          }
          .pwc-badge {
            font-size: 9.8px;
            padding: 5.5px 13px;
          }
          .pwc-heading {
            font-size: 25px;
            line-height: 1.26;
          }
          .pwc-subtitle {
            font-size: 13.8px;
            margin-bottom: 30px;
          }
          .pwc-grid {
            grid-template-columns: 1fr;
            gap: 16px;
            margin-bottom: 32px;
          }
          .pwc-card {
            padding: 28px 20px 24px;
          }
          .pwc-icon-wrap {
            width: 80px;
            height: 80px;
          }
          .pwc-card-title {
            font-size: 18px;
          }
          .pwc-card-desc {
            font-size: 13.5px;
          }
          .pwc-cta-btn {
            width: 100%;
            padding: 13px 24px;
          }
        }

        /* 4. Mobile Medium (361px - 414px) */
        @media (min-width: 361px) and (max-width: 414px) {
          .pwc-section {
            padding: 42px 14px;
          }
          .pwc-line {
            width: 22px;
          }
          .pwc-badge {
            font-size: 9px;
            padding: 5px 12px;
            letter-spacing: 0.1em;
          }
          .pwc-heading {
            font-size: 21px;
            line-height: 1.3;
          }
          .pwc-subtitle {
            font-size: 13px;
            margin-bottom: 26px;
          }
          .pwc-grid {
            grid-template-columns: 1fr;
            gap: 14px;
            margin-bottom: 28px;
          }
          .pwc-card {
            padding: 24px 18px 20px;
          }
          .pwc-icon-wrap {
            width: 74px;
            height: 74px;
          }
          .pwc-card-title {
            font-size: 17px;
          }
          .pwc-card-desc {
            font-size: 13px;
          }
          .pwc-cta-btn {
            width: 100%;
            padding: 12px 20px;
            font-size: 14px;
          }
        }

        /* 5. Mobile Small (<= 360px) */
        @media (max-width: 360px) {
          .pwc-section {
            padding: 36px 10px;
          }
          .pwc-line {
            width: 16px;
          }
          .pwc-badge {
            font-size: 8.5px;
            padding: 4.5px 10px;
            letter-spacing: 0.08em;
          }
          .pwc-heading {
            font-size: 18px;
            line-height: 1.34;
            letter-spacing: -0.015em;
          }
          .pwc-subtitle {
            font-size: 12.5px;
            margin-bottom: 22px;
          }
          .pwc-grid {
            grid-template-columns: 1fr;
            gap: 12px;
            margin-bottom: 24px;
          }
          .pwc-card {
            padding: 20px 14px 18px;
          }
          .pwc-icon-wrap {
            width: 68px;
            height: 68px;
          }
          .pwc-card-title {
            font-size: 16px;
          }
          .pwc-card-desc {
            font-size: 12.5px;
          }
          .pwc-cta-btn {
            width: 100%;
            padding: 11px 16px;
            font-size: 13.5px;
          }
        }
      `}</style>

      <section className="pwc-section">
        <div className="pwc-container">
          <div className="animate-fade-up">
            <div className="pwc-eyebrow-wrap">
              <span className="pwc-line"></span>
              <span className="pwc-badge">PRINT WITH CONFIDENCE</span>
              <span className="pwc-line"></span>
            </div>
            <h2 className="pwc-heading">
              Great Prints Start With <span>Print-Ready Artwork.</span>
            </h2>
            <p className="pwc-subtitle">
              Get your artwork prepared with the right dimensions, resolution and finishing requirements for a clean, professional result.
            </p>
          </div>

          <div className="pwc-grid">
            {features.map((item, idx) => (
              <div
                key={idx}
                className={`pwc-card animate-fade-up ${
                  idx === 1 ? "animate-delay-1" : idx >= 2 ? "animate-delay-2" : ""
                }`}
              >
                <div className="pwc-icon-wrap">
                  <img
                    src={item.icon}
                    alt={item.title}
                    className="pwc-icon-img animate-float"
                  />
                </div>
                <h3 className="pwc-card-title">{item.title}</h3>
                <p className="pwc-card-desc">{item.desc}</p>
              </div>
            ))}
          </div>

          <button className="pwc-cta-btn btn-hover-effect">
            View Artwork Guidelines →
          </button>
        </div>
      </section>
    </>
  );
};

export default PrintWithConfidence;