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
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@700;800&display=swap');

        .mtmi-section {
          padding: 72px 24px;
          background: #fff9f5;
          text-align: center;
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
        }
        .mtmi-container {
          max-width: 1200px;
          margin: 0 auto;
        }
        .mtmi-eyebrow-wrap {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 16px;
        }
        .mtmi-line {
          width: 32px;
          height: 1.5px;
          background: #f5b98b;
          display: inline-block;
        }
        .mtmi-badge {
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
        .mtmi-heading {
          font-family: 'Plus Jakarta Sans', 'Inter', sans-serif;
          font-size: 40px;
          font-weight: 800;
          color: #0f172a;
          line-height: 1.18;
          margin: 0 auto 12px;
          letter-spacing: -0.025em;
          max-width: 780px;
        }
        .mtmi-highlight {
          color: #f97316;
        }
        .mtmi-subtitle {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          font-size: 15.5px;
          font-weight: 400;
          color: #475569;
          max-width: 600px;
          margin: 0 auto 44px;
          line-height: 1.6;
        }
        .mtmi-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
          margin-bottom: 42px;
          text-align: left;
        }
        .mtmi-card {
          background: #ffffff;
          border: 1px solid #f1f5f9;
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 10px 28px rgba(15, 23, 42, 0.04);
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
          font-family: 'Plus Jakarta Sans', 'Inter', sans-serif;
          font-size: 16.5px;
          font-weight: 800;
          color: #0f172a;
          letter-spacing: -0.015em;
          margin: 0 0 4px;
        }
        .mtmi-card-desc {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          font-size: 13px;
          font-weight: 400;
          color: #475569;
          line-height: 1.45;
          margin: 0;
        }
        .mtmi-arrow-btn {
          width: 30px;
          height: 30px;
          border-radius: 50%;
          background: #fff3ea;
          color: #f97316;
          border: 1px solid rgba(249, 115, 22, 0.2);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-size: 14px;
          font-weight: 700;
          flex-shrink: 0;
          cursor: pointer;
          transition: background 0.25s ease, color 0.25s ease, transform 0.25s ease;
        }
        .mtmi-card:hover .mtmi-arrow-btn {
          background: #f97316;
          color: #ffffff;
          transform: translateX(3px);
        }
        .mtmi-cta-btn {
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
        .mtmi-cta-btn:hover {
          background: #ea580c;
          transform: translateY(-1px);
        }

        /* 1. Laptop (1025px - 1280px) */
        @media (min-width: 1025px) and (max-width: 1280px) {
          .mtmi-section {
            padding: 64px 24px;
          }
          .mtmi-heading {
            font-size: 36px;
            line-height: 1.2;
          }
          .mtmi-subtitle {
            font-size: 15px;
          }
          .mtmi-grid {
            gap: 18px;
          }
          .mtmi-img-wrap {
            height: 165px;
          }
          .mtmi-card-title {
            font-size: 15.8px;
          }
        }

        /* 2. Tablet (768px - 1024px) */
        @media (min-width: 768px) and (max-width: 1024px) {
          .mtmi-section {
            padding: 56px 24px;
          }
          .mtmi-badge {
            font-size: 10.5px;
            padding: 6px 14px;
          }
          .mtmi-heading {
            font-size: 31px;
            line-height: 1.22;
          }
          .mtmi-subtitle {
            font-size: 14.5px;
            margin-bottom: 36px;
          }
          .mtmi-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 20px;
          }
          .mtmi-img-wrap {
            height: 190px;
          }
        }

        /* 3. Mobile Large (415px - 767px) */
        @media (min-width: 415px) and (max-width: 767px) {
          .mtmi-section {
            padding: 48px 18px;
          }
          .mtmi-badge {
            font-size: 9.8px;
            padding: 5.5px 13px;
          }
          .mtmi-heading {
            font-size: 25px;
            line-height: 1.26;
          }
          .mtmi-subtitle {
            font-size: 13.8px;
            margin-bottom: 30px;
          }
          .mtmi-grid {
            grid-template-columns: 1fr;
            gap: 16px;
            margin-bottom: 32px;
          }
          .mtmi-img-wrap {
            height: 200px;
          }
          .mtmi-card-title {
            font-size: 16.5px;
          }
          .mtmi-card-desc {
            font-size: 13px;
          }
          .mtmi-cta-btn {
            width: 100%;
            padding: 13px 24px;
          }
        }

        /* 4. Mobile Medium (361px - 414px) */
        @media (min-width: 361px) and (max-width: 414px) {
          .mtmi-section {
            padding: 42px 14px;
          }
          .mtmi-line {
            width: 22px;
          }
          .mtmi-badge {
            font-size: 9px;
            padding: 5px 12px;
            letter-spacing: 0.1em;
          }
          .mtmi-heading {
            font-size: 21px;
            line-height: 1.3;
          }
          .mtmi-subtitle {
            font-size: 13px;
            margin-bottom: 26px;
          }
          .mtmi-grid {
            grid-template-columns: 1fr;
            gap: 14px;
            margin-bottom: 28px;
          }
          .mtmi-img-wrap {
            height: 185px;
          }
          .mtmi-card-body {
            padding: 15px 15px 16px;
          }
          .mtmi-card-title {
            font-size: 15.5px;
          }
          .mtmi-card-desc {
            font-size: 12.5px;
          }
          .mtmi-cta-btn {
            width: 100%;
            padding: 12px 20px;
            font-size: 14px;
          }
        }

        /* 5. Mobile Small (<= 360px) */
        @media (max-width: 360px) {
          .mtmi-section {
            padding: 36px 10px;
          }
          .mtmi-line {
            width: 16px;
          }
          .mtmi-badge {
            font-size: 8.5px;
            padding: 4.5px 10px;
            letter-spacing: 0.08em;
          }
          .mtmi-heading {
            font-size: 18px;
            line-height: 1.34;
            letter-spacing: -0.015em;
          }
          .mtmi-subtitle {
            font-size: 12.5px;
            margin-bottom: 22px;
          }
          .mtmi-grid {
            grid-template-columns: 1fr;
            gap: 12px;
            margin-bottom: 24px;
          }
          .mtmi-img-wrap {
            height: 170px;
          }
          .mtmi-card-body {
            padding: 13px 13px 14px;
          }
          .mtmi-card-title {
            font-size: 14.5px;
          }
          .mtmi-card-desc {
            font-size: 11.8px;
          }
          .mtmi-arrow-btn {
            width: 26px;
            height: 26px;
            font-size: 12px;
          }
          .mtmi-cta-btn {
            width: 100%;
            padding: 11px 16px;
            font-size: 13.5px;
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