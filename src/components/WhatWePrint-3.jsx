import React from "react";
import businessCardsImg from "../assets/Business Cards.png";
import flyersImg from "../assets/Business Cards (1).png";
import stickersImg from "../assets/Stickers & Labels.png";
import postersImg from "../assets/Posters & Wall Art.png";
import invitationsImg from "../assets/Invitations & Stationery.png";
import bannersImg from "../assets/Signs & Banners.png";

const WhatWePrint = () => {
  const products = [
    {
      title: "Business Cards",
      desc: "Make every introduction memorable.",
      img: businessCardsImg
    },
    {
      title: "Flyers & Brochures",
      desc: "Share your message with impact.",
      img: flyersImg
    },
    {
      title: "Stickers & Labels",
      desc: "Give your brand a personal touch.",
      img: stickersImg
    },
    {
      title: "Posters & Wall Art",
      desc: "Turn your designs into displays.",
      img: postersImg
    },
    {
      title: "Invitations & Stationery",
      desc: "Make every occasion special.",
      img: invitationsImg
    },
    {
      title: "Signs & Banners",
      desc: "Get noticed from every distance.",
      img: bannersImg
    }
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@700;800&display=swap');

        .wwp-section {
          padding: 36px 24px 72px;
          background: #ffffff;
          text-align: center;
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
        }
        .wwp-container {
          max-width: 1200px;
          margin: 0 auto;
        }
        .wwp-eyebrow-wrap {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 16px;
        }
        .wwp-line {
          width: 32px;
          height: 1.5px;
          background: #f5b98b;
          display: inline-block;
        }
        .wwp-badge {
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
        .wwp-heading {
          font-family: 'Plus Jakarta Sans', 'Inter', sans-serif;
          font-size: 40px;
          font-weight: 800;
          color: #0f172a;
          line-height: 1.18;
          margin: 0 auto 12px;
          letter-spacing: -0.025em;
          max-width: 780px;
        }
        .wwp-heading span {
          color: #f97316;
        }
        .wwp-subtitle {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          font-size: 15.5px;
          font-weight: 400;
          color: #475569;
          max-width: 600px;
          margin: 0 auto 42px;
          line-height: 1.6;
        }
        .wwp-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
          margin-bottom: 40px;
          text-align: left;
        }
        .wwp-card {
          position: relative;
          background: #ffffff;
          border: 1px solid #f1f5f9;
          border-radius: 22px;
          height: 190px;
          overflow: hidden;
          box-shadow: 0 10px 30px rgba(15, 23, 42, 0.04);
          transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1),
                      box-shadow 0.35s ease,
                      border-color 0.35s ease;
          cursor: pointer;
          isolation: isolate;
        }
        .wwp-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 18px 40px rgba(249, 115, 22, 0.14);
          border-color: #fed7aa;
        }

        /* صرف نرم اورنج گلو ایفیکٹ جو امیج کے پیچھے رہے گا */
        .wwp-glow-effect {
          position: absolute;
          right: -25px;
          top: 50%;
          transform: translateY(-50%);
          width: 210px;
          height: 210px;
          border-radius: 50%;
          background: radial-gradient(
            circle,
            rgba(249, 115, 22, 0.22) 0%,
            rgba(253, 186, 116, 0.12) 45%,
            transparent 72%
          );
          filter: blur(22px);
          z-index: 0;
          pointer-events: none;
          transition: transform 0.45s ease, opacity 0.45s ease;
          opacity: 0.75;
        }
        .wwp-card:hover .wwp-glow-effect {
          opacity: 1;
          transform: translateY(-50%) scale(1.18);
        }

        /* امیج کا اپنا مستطیل/سفید بیک گراؤنڈ مکمل طور پر ختم */
        .wwp-card-bg {
          position: absolute;
          right: -6px;
          top: 0;
          width: 68%;
          height: 100%;
          object-fit: cover;
          object-position: right center;
          z-index: 1;
          background: transparent !important;
          border: none !important;
          box-shadow: none !important;
          outline: none !important;
          border-radius: 0 !important;
          mix-blend-mode: multiply !important;
          /* کناروں کو مکمل نرم اور غائب کرنے کے لیے ماسک */
          -webkit-mask-image: linear-gradient(
            to right,
            transparent 0%,
            rgba(0, 0, 0, 0.85) 28%,
            rgba(0, 0, 0, 1) 75%,
            rgba(0, 0, 0, 0) 100%
          );
          mask-image: linear-gradient(
            to right,
            transparent 0%,
            rgba(0, 0, 0, 0.85) 28%,
            rgba(0, 0, 0, 1) 75%,
            rgba(0, 0, 0, 0) 100%
          );
          transition: transform 0.45s cubic-bezier(0.16, 1, 0.3, 1) !important;
        }
        .wwp-card:hover .wwp-card-bg {
          transform: scale(1.07) !important;
          box-shadow: none !important;
        }

        .wwp-card-content {
          position: relative;
          z-index: 2;
          height: 100%;
          width: 58%;
          padding: 22px 10px 22px 22px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          background: transparent;
        }
        .wwp-card-title {
          font-family: 'Plus Jakarta Sans', 'Inter', sans-serif;
          font-size: 18px;
          font-weight: 800;
          color: #0f172a;
          line-height: 1.24;
          letter-spacing: -0.02em;
          margin: 0 0 6px;
        }
        .wwp-card-desc {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          font-size: 13px;
          font-weight: 400;
          color: #475569;
          line-height: 1.48;
          margin: 0;
          max-width: 165px;
        }
        .wwp-arrow-btn {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: #fff3ea;
          color: #f97316;
          border: 1px solid rgba(249, 115, 22, 0.22);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-size: 15px;
          font-weight: 700;
          cursor: pointer;
          transition: background 0.25s ease, color 0.25s ease, transform 0.25s ease;
        }
        .wwp-card:hover .wwp-arrow-btn {
          background: #f97316;
          color: #ffffff;
          transform: translateX(4px);
        }
        .wwp-cta-btn {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          background: #f97316;
          color: #ffffff;
          border: none;
          padding: 14px 32px;
          border-radius: 999px;
          font-size: 15px;
          font-weight: 600;
          cursor: pointer;
          box-shadow: 0 8px 20px rgba(249, 115, 22, 0.25);
          transition: transform 0.2s ease, background 0.2s ease;
        }
        .wwp-cta-btn:hover {
          background: #ea580c;
          transform: translateY(-1px);
        }

        /* 1. Laptop (1025px - 1280px) */
        @media (min-width: 1025px) and (max-width: 1280px) {
          .wwp-section {
            padding: 32px 24px 64px;
          }
          .wwp-heading {
            font-size: 36px;
          }
          .wwp-subtitle {
            font-size: 15px;
            margin-bottom: 36px;
          }
          .wwp-grid {
            gap: 20px;
          }
          .wwp-card-title {
            font-size: 17px;
          }
        }

        /* 2. Tablet (768px - 1024px) */
        @media (min-width: 768px) and (max-width: 1024px) {
          .wwp-section {
            padding: 28px 24px 56px;
          }
          .wwp-badge {
            font-size: 10.5px;
            padding: 6px 14px;
          }
          .wwp-heading {
            font-size: 31px;
            line-height: 1.22;
          }
          .wwp-subtitle {
            font-size: 14.5px;
            margin-bottom: 32px;
          }
          .wwp-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 18px;
          }
          .wwp-card {
            height: 178px;
          }
          .wwp-card-title {
            font-size: 17px;
          }
        }

        /* 3. Mobile Large (415px - 767px) */
        @media (min-width: 415px) and (max-width: 767px) {
          .wwp-section {
            padding: 24px 18px 48px;
          }
          .wwp-badge {
            font-size: 9.8px;
            padding: 5.5px 13px;
          }
          .wwp-heading {
            font-size: 25px;
            line-height: 1.26;
          }
          .wwp-subtitle {
            font-size: 13.8px;
            margin-bottom: 28px;
          }
          .wwp-grid {
            grid-template-columns: 1fr;
            gap: 16px;
            margin-bottom: 30px;
          }
          .wwp-card {
            height: 168px;
          }
          .wwp-card-content {
            width: 60%;
            padding: 18px 10px 18px 18px;
          }
          .wwp-card-title {
            font-size: 16.5px;
          }
          .wwp-card-desc {
            font-size: 12.8px;
          }
          .wwp-cta-btn {
            width: 100%;
            padding: 13px 24px;
          }
        }

        /* 4. Mobile Medium (361px - 414px) */
        @media (min-width: 361px) and (max-width: 414px) {
          .wwp-section {
            padding: 22px 14px 44px;
          }
          .wwp-line {
            width: 22px;
          }
          .wwp-badge {
            font-size: 9px;
            padding: 5px 12px;
            letter-spacing: 0.1em;
          }
          .wwp-heading {
            font-size: 21px;
            line-height: 1.3;
          }
          .wwp-subtitle {
            font-size: 13px;
            margin-bottom: 24px;
          }
          .wwp-grid {
            grid-template-columns: 1fr;
            gap: 14px;
            margin-bottom: 26px;
          }
          .wwp-card {
            height: 160px;
          }
          .wwp-card-content {
            width: 62%;
            padding: 16px 8px 16px 16px;
          }
          .wwp-card-title {
            font-size: 15.5px;
          }
          .wwp-card-desc {
            font-size: 12.2px;
          }
          .wwp-cta-btn {
            width: 100%;
            padding: 12px 20px;
            font-size: 14px;
          }
        }

        /* 5. Mobile Small (<= 360px) */
        @media (max-width: 360px) {
          .wwp-section {
            padding: 18px 10px 38px;
          }
          .wwp-line {
            width: 16px;
          }
          .wwp-badge {
            font-size: 8.5px;
            padding: 4.5px 10px;
            letter-spacing: 0.08em;
          }
          .wwp-heading {
            font-size: 18px;
            line-height: 1.34;
            letter-spacing: -0.015em;
          }
          .wwp-subtitle {
            font-size: 12.5px;
            margin-bottom: 20px;
          }
          .wwp-grid {
            grid-template-columns: 1fr;
            gap: 12px;
            margin-bottom: 22px;
          }
          .wwp-card {
            height: 152px;
          }
          .wwp-card-content {
            width: 64%;
            padding: 14px 8px 14px 14px;
          }
          .wwp-card-title {
            font-size: 14.5px;
          }
          .wwp-card-desc {
            font-size: 11.8px;
          }
          .wwp-cta-btn {
            width: 100%;
            padding: 11px 16px;
            font-size: 13.5px;
          }
        }
      `}</style>

      <section id="products" className="wwp-section">
        <div className="wwp-container">
          <div className="animate-fade-up">
            <div className="wwp-eyebrow-wrap">
              <span className="wwp-line"></span>
              <span className="wwp-badge">WHAT WE PRINT</span>
              <span className="wwp-line"></span>
            </div>
            <h2 className="wwp-heading">
              Everything You Need to Make an <span>Impression.</span>
            </h2>
            <p className="wwp-subtitle">
              From everyday essentials to large-format displays, find the right print products for your next project.
            </p>
          </div>

          <div className="wwp-grid">
            {products.map((item, idx) => (
              <div
                key={idx}
                className={`wwp-card animate-fade-up ${
                  idx % 3 === 1 ? "animate-delay-1" : idx % 3 === 2 ? "animate-delay-2" : ""
                }`}
              >
                {/* صرف اورنج گلو ایفیکٹ */}
                <span className="wwp-glow-effect" aria-hidden="true"></span>

                {/* امیج — بغیر کسی مستطیل باکس یا بارڈر کے */}
                <img
                  src={item.img}
                  alt={item.title}
                  className="wwp-card-bg"
                />

                <div className="wwp-card-content">
                  <div>
                    <h3 className="wwp-card-title">{item.title}</h3>
                    <p className="wwp-card-desc">{item.desc}</p>
                  </div>
                  <button className="wwp-arrow-btn" aria-label={`Explore ${item.title}`}>
                    →
                  </button>
                </div>
              </div>
            ))}
          </div>

          <button className="wwp-cta-btn btn-hover-effect">
            Explore All Products →
          </button>
        </div>
      </section>
    </>
  );
};

export default WhatWePrint;