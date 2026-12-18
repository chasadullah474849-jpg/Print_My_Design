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
        .wwp-section {
          padding: 80px 24px;
          background: #ffffff;
          text-align: center;
        }
        .wwp-container {
          max-width: 1200px;
          margin: 0 auto;
        }
        .wwp-eyebrow-wrap {
          display: inline-flex;
          align-items: center;
          gap: 14px;
          margin-bottom: 18px;
        }
        .wwp-line {
          width: 34px;
          height: 1.5px;
          background: #f5b98b;
          display: inline-block;
        }
        .wwp-badge {
          background: #fff3ea;
          color: #0b1320;
          font-size: 13px;
          font-weight: 800;
          letter-spacing: 0.6px;
          text-transform: uppercase;
          padding: 7px 18px;
          border-radius: 999px;
        }
        .wwp-heading {
          font-size: 38px;
          font-weight: 800;
          color: #0b1320;
          line-height: 1.2;
          margin-bottom: 14px;
          letter-spacing: -0.5px;
        }
        .wwp-subtitle {
          font-size: 15px;
          color: #4b5563;
          max-width: 680px;
          margin: 0 auto 48px;
          line-height: 1.5;
        }
        .wwp-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
          margin-bottom: 44px;
          text-align: left;
        }
        .wwp-card {
          position: relative;
          background: #ffffff;
          border: 1px solid #f1f1f1;
          border-radius: 18px;
          height: 180px;
          overflow: hidden;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.04);
          transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
          cursor: pointer;
        }
        .wwp-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 16px 36px rgba(249, 115, 22, 0.14);
          border-color: #fed7aa;
        }
        .wwp-card-bg {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: right center;
          z-index: 0;
          transition: transform 0.4s ease;
        }
        .wwp-card:hover .wwp-card-bg {
          transform: scale(1.06);
        }
        .wwp-card-content {
          position: relative;
          z-index: 2;
          height: 100%;
          width: 52%;
          padding: 20px 10px 20px 20px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          background: linear-gradient(90deg, rgba(255,255,255,0.94) 0%, rgba(255,255,255,0.75) 75%, rgba(255,255,255,0) 100%);
        }
        .wwp-card-title {
          font-size: 18px;
          font-weight: 800;
          color: #0b1320;
          line-height: 1.2;
          margin-bottom: 6px;
        }
        .wwp-card-desc {
          font-size: 13px;
          color: #4b5563;
          line-height: 1.35;
        }
        .wwp-arrow-btn {
          width: 28px;
          height: 28px;
          border-radius: 50%;
          background: #fff1e6;
          color: #f97316;
          border: none;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-size: 14px;
          font-weight: 700;
          transition: background 0.25s ease, color 0.25s ease, transform 0.25s ease;
        }
        .wwp-card:hover .wwp-arrow-btn {
          background: #f97316;
          color: #ffffff;
          transform: translateX(3px);
        }
        .wwp-cta-btn {
          background: #f97316;
          color: #ffffff;
          border: none;
          padding: 14px 32px;
          border-radius: 999px;
          font-size: 15px;
          font-weight: 600;
          cursor: pointer;
          box-shadow: 0 8px 20px rgba(249, 115, 22, 0.25);
        }

        /* Laptop (<= 1080px) */
        @media (max-width: 1080px) {
          .wwp-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .wwp-heading {
            font-size: 32px;
          }
        }

        /* Tablet (<= 768px) */
        @media (max-width: 768px) {
          .wwp-section {
            padding: 60px 20px;
          }
          .wwp-heading {
            font-size: 28px;
          }
          .wwp-subtitle {
            margin-bottom: 36px;
          }
          .wwp-card {
            height: 170px;
          }
        }

        /* Mobile Large & Medium (<= 600px) */
        @media (max-width: 600px) {
          .wwp-section {
            padding: 48px 16px;
          }
          .wwp-grid {
            grid-template-columns: 1fr;
            gap: 18px;
          }
          .wwp-heading {
            font-size: 24px;
          }
          .wwp-card {
            height: 165px;
          }
          .wwp-card-content {
            width: 56%;
          }
          .wwp-cta-btn {
            width: 100%;
          }
        }

        /* Mobile Small (<= 380px) */
        @media (max-width: 380px) {
          .wwp-line {
            width: 20px;
          }
          .wwp-badge {
            font-size: 11px;
            padding: 6px 14px;
          }
          .wwp-card-title {
            font-size: 16px;
          }
          .wwp-card-desc {
            font-size: 12px;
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
              Everything You Need to Make an Impression.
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