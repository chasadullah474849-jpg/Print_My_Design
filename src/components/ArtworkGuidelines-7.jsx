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
        .pwc-section {
          padding: 80px 24px;
          background: #ffffff;
          text-align: center;
        }
        .pwc-container {
          max-width: 1200px;
          margin: 0 auto;
        }
        .pwc-eyebrow-wrap {
          display: inline-flex;
          align-items: center;
          gap: 14px;
          margin-bottom: 18px;
        }
        .pwc-line {
          width: 34px;
          height: 1.5px;
          background: #f5b98b;
          display: inline-block;
        }
        .pwc-badge {
          background: #fff3ea;
          color: #0b1320;
          font-size: 13px;
          font-weight: 800;
          letter-spacing: 0.6px;
          text-transform: uppercase;
          padding: 7px 18px;
          border-radius: 999px;
        }
        .pwc-heading {
          font-size: 38px;
          font-weight: 800;
          color: #0b1320;
          line-height: 1.2;
          margin-bottom: 12px;
          letter-spacing: -0.5px;
        }
        .pwc-subtitle {
          font-size: 15px;
          color: #4b5563;
          max-width: 620px;
          margin: 0 auto 48px;
          line-height: 1.5;
        }
        .pwc-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
          margin-bottom: 44px;
        }
        .pwc-card {
          background: #ffffff;
          border: 1px solid #f3f4f6;
          border-radius: 20px;
          padding: 36px 22px 32px;
          box-shadow: 0 10px 28px rgba(0, 0, 0, 0.04);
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
          font-size: 19px;
          font-weight: 800;
          color: #0b1320;
          margin-bottom: 10px;
        }
        .pwc-card-desc {
          font-size: 14px;
          color: #4b5563;
          line-height: 1.5;
          max-width: 220px;
        }
        .pwc-cta-btn {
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
          .pwc-heading {
            font-size: 32px;
          }
          .pwc-grid {
            gap: 18px;
          }
          .pwc-card {
            padding: 30px 16px 26px;
          }
          .pwc-icon-wrap {
            width: 84px;
            height: 84px;
          }
        }

        /* Tablet (<= 880px) */
        @media (max-width: 880px) {
          .pwc-section {
            padding: 64px 20px;
          }
          .pwc-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 20px;
          }
          .pwc-heading {
            font-size: 28px;
          }
          .pwc-subtitle {
            margin-bottom: 36px;
          }
        }

        /* Mobile Large & Medium (<= 560px) */
        @media (max-width: 560px) {
          .pwc-section {
            padding: 48px 16px;
          }
          .pwc-grid {
            grid-template-columns: 1fr;
            gap: 16px;
          }
          .pwc-heading {
            font-size: 24px;
          }
          .pwc-subtitle {
            font-size: 14px;
            margin-bottom: 28px;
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
          }
        }

        /* Mobile Small (<= 380px) */
        @media (max-width: 380px) {
          .pwc-line {
            width: 20px;
          }
          .pwc-badge {
            font-size: 11px;
            padding: 6px 14px;
          }
          .pwc-heading {
            font-size: 21px;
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
              Great Prints Start With Print-Ready Artwork.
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