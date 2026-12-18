import React from "react";
import brandIdentityImg from "../assets/Brand identity photo.png";
import marketingImg from "../assets/Marketing materials photo.png";
import customBrandingImg from "../assets/Custom branding photo.png";
import largeFormatImg from "../assets/Large format photo.png";

const MadeToMakeImpression = () => {
  const items = [
    {
      img: brandIdentityImg,
      title: "Brand Identity",
      desc: "Business Cards & Stationery"
    },
    {
      img: marketingImg,
      title: "Marketing Materials",
      desc: "Flyers & Promotional Prints"
    },
    {
      img: customBrandingImg,
      title: "Custom Branding",
      desc: "Stickers & Labels"
    },
    {
      img: largeFormatImg,
      title: "Large Format",
      desc: "Signs & Banners"
    }
  ];

  return (
    <>
      <style>{`
        .mtmi-section {
          padding: 80px 24px;
          background: #fff9f5;
          text-align: center;
        }
        .mtmi-container {
          max-width: 1200px;
          margin: 0 auto;
        }
        .mtmi-eyebrow-wrap {
          display: inline-flex;
          align-items: center;
          gap: 14px;
          margin-bottom: 18px;
        }
        .mtmi-line {
          width: 34px;
          height: 1.5px;
          background: #f5b98b;
          display: inline-block;
        }
        .mtmi-badge {
          background: #fff1e6;
          color: #0b1320;
          font-size: 13px;
          font-weight: 800;
          letter-spacing: 0.6px;
          text-transform: uppercase;
          padding: 7px 18px;
          border-radius: 999px;
        }
        .mtmi-heading {
          font-size: 38px;
          font-weight: 800;
          color: #0b1320;
          line-height: 1.2;
          margin-bottom: 12px;
          letter-spacing: -0.5px;
        }
        .mtmi-highlight {
          color: #f97316;
        }
        .mtmi-subtitle {
          font-size: 15px;
          color: #4b5563;
          max-width: 600px;
          margin: 0 auto 48px;
          line-height: 1.5;
        }
        .mtmi-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
          margin-bottom: 44px;
          text-align: left;
        }
        .mtmi-card {
          background: #ffffff;
          border: 1px solid #f3f4f6;
          border-radius: 18px;
          overflow: hidden;
          box-shadow: 0 10px 28px rgba(0, 0, 0, 0.04);
          transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
          cursor: pointer;
          display: flex;
          flex-direction: column;
        }
        .mtmi-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 18px 38px rgba(249, 115, 22, 0.14);
          border-color: #fed7aa;
        }
        .mtmi-img-wrap {
          width: 100%;
          height: 185px;
          overflow: hidden;
          background: #f9fafb;
        }
        .mtmi-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.4s ease;
        }
        .mtmi-card:hover .mtmi-img {
          transform: scale(1.07);
        }
        .mtmi-card-body {
          padding: 18px 18px 20px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
        }
        .mtmi-card-title {
          font-size: 16px;
          font-weight: 800;
          color: #0b1320;
          margin-bottom: 4px;
        }
        .mtmi-card-desc {
          font-size: 13px;
          color: #4b5563;
          line-height: 1.35;
        }
        .mtmi-arrow-btn {
          width: 30px;
          height: 30px;
          border-radius: 50%;
          background: #fff1e6;
          color: #f97316;
          border: none;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-size: 14px;
          font-weight: 700;
          flex-shrink: 0;
          transition: background 0.25s ease, color 0.25s ease, transform 0.25s ease;
        }
        .mtmi-card:hover .mtmi-arrow-btn {
          background: #f97316;
          color: #ffffff;
          transform: translateX(3px);
        }
        .mtmi-cta-btn {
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
          .mtmi-heading {
            font-size: 32px;
          }
          .mtmi-grid {
            gap: 18px;
          }
          .mtmi-img-wrap {
            height: 165px;
          }
        }

        /* Tablet (<= 900px) */
        @media (max-width: 900px) {
          .mtmi-section {
            padding: 64px 20px;
          }
          .mtmi-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 20px;
          }
          .mtmi-heading {
            font-size: 28px;
          }
          .mtmi-subtitle {
            margin-bottom: 36px;
          }
          .mtmi-img-wrap {
            height: 190px;
          }
        }

        /* Mobile Large & Medium (<= 560px) */
        @media (max-width: 560px) {
          .mtmi-section {
            padding: 48px 16px;
          }
          .mtmi-grid {
            grid-template-columns: 1fr;
            gap: 16px;
          }
          .mtmi-heading {
            font-size: 24px;
          }
          .mtmi-subtitle {
            font-size: 14px;
            margin-bottom: 28px;
          }
          .mtmi-img-wrap {
            height: 200px;
          }
          .mtmi-cta-btn {
            width: 100%;
          }
        }

        /* Mobile Small (<= 380px) */
        @media (max-width: 380px) {
          .mtmi-line {
            width: 20px;
          }
          .mtmi-badge {
            font-size: 11px;
            padding: 6px 14px;
          }
          .mtmi-heading {
            font-size: 21px;
          }
          .mtmi-card-title {
            font-size: 15px;
          }
          .mtmi-card-desc {
            font-size: 12px;
          }
        }
      `}</style>

      <section id="our-work" className="mtmi-section">
        <div className="mtmi-container">
          <div className="animate-fade-up">
            <div className="mtmi-eyebrow-wrap">
              <span className="mtmi-line"></span>
              <span className="mtmi-badge">MADE TO MAKE AN IMPRESSION</span>
              <span className="mtmi-line"></span>
            </div>
            <h2 className="mtmi-heading">
              See What's Possible With{" "}
              <span className="mtmi-highlight">Print.</span>
            </h2>
            <p className="mtmi-subtitle">
              A little inspiration for your next big idea.
            </p>
          </div>

          <div className="mtmi-grid">
            {items.map((item, idx) => (
              <div
                key={idx}
                className={`mtmi-card animate-fade-up ${
                  idx === 1 ? "animate-delay-1" : idx >= 2 ? "animate-delay-2" : ""
                }`}
              >
                <div className="mtmi-img-wrap">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="mtmi-img"
                  />
                </div>
                <div className="mtmi-card-body">
                  <div>
                    <h3 className="mtmi-card-title">{item.title}</h3>
                    <p className="mtmi-card-desc">{item.desc}</p>
                  </div>
                  <button
                    className="mtmi-arrow-btn"
                    aria-label={`Explore ${item.title}`}
                  >
                    →
                  </button>
                </div>
              </div>
            ))}
          </div>

          <button className="mtmi-cta-btn btn-hover-effect">
            Explore Our Work →
          </button>
        </div>
      </section>
    </>
  );
};

export default MadeToMakeImpression;