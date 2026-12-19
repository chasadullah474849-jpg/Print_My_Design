import React from "react";
import businessIcon from "../assets/print_my_design_icons_transparent 1.png";
import churchIcon from "../assets/print_my_design_icons_transparent 2.png";
import schoolIcon from "../assets/print_my_design_icons_transparent 3.png";
import teamIcon from "../assets/print_my_design_icons_transparent 4.png";

const MadeForPurpose = () => {
  const purposes = [
    {
      icon: businessIcon,
      title: "Businesses",
      desc: "Professional materials for growing brands."
    },
    {
      icon: churchIcon,
      title: "Churches",
      desc: "Print materials for your community."
    },
    {
      icon: schoolIcon,
      title: "Schools",
      desc: "Creative prints for learning and events."
    },
    {
      icon: teamIcon,
      title: "Teams",
      desc: "Show your team spirit with custom prints."
    }
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@700;800&display=swap');

        .mfp-section {
          padding: 72px 24px;
          background: #ffffff;
          text-align: center;
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
        }
        .mfp-container {
          max-width: 1200px;
          margin: 0 auto;
        }
        .mfp-eyebrow-wrap {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 16px;
        }
        .mfp-line {
          width: 32px;
          height: 1.5px;
          background: #f5b98b;
          display: inline-block;
        }
        .mfp-badge {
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
        .mfp-heading {
          font-family: 'Plus Jakarta Sans', 'Inter', sans-serif;
          font-size: 40px;
          font-weight: 800;
          color: #0f172a;
          line-height: 1.18;
          margin: 0 auto 44px;
          letter-spacing: -0.025em;
          max-width: 780px;
        }
        .mfp-heading span {
          color: #f97316;
        }
        .mfp-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
        }
        .mfp-card {
          background: #ffffff;
          border: 1px solid #f1f5f9;
          border-radius: 20px;
          padding: 36px 22px 28px;
          box-shadow: 0 10px 28px rgba(15, 23, 42, 0.04);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: space-between;
          transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
          cursor: pointer;
        }
        .mfp-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 18px 38px rgba(249, 115, 22, 0.14);
          border-color: #fed7aa;
        }
        .mfp-icon-wrap {
          width: 105px;
          height: 105px;
          margin-bottom: 18px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .mfp-icon-img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          transition: transform 0.35s ease;
        }
        .mfp-card:hover .mfp-icon-img {
          transform: scale(1.08);
        }
        .mfp-card-title {
          font-family: 'Plus Jakarta Sans', 'Inter', sans-serif;
          font-size: 19px;
          font-weight: 800;
          color: #0f172a;
          letter-spacing: -0.015em;
          margin: 0 0 8px;
        }
        .mfp-card-desc {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          font-size: 14px;
          font-weight: 400;
          color: #475569;
          line-height: 1.55;
          margin: 0 0 22px;
          max-width: 210px;
        }
        .mfp-arrow-btn {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: #fff3ea;
          color: #f97316;
          border: 1px solid rgba(249, 115, 22, 0.2);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-size: 15px;
          font-weight: 700;
          cursor: pointer;
          transition: background 0.25s ease, color 0.25s ease, transform 0.25s ease;
        }
        .mfp-card:hover .mfp-arrow-btn {
          background: #f97316;
          color: #ffffff;
          transform: translateX(3px);
        }

        /* 1. Laptop (1025px - 1280px) */
        @media (min-width: 1025px) and (max-width: 1280px) {
          .mfp-section {
            padding: 64px 24px;
          }
          .mfp-heading {
            font-size: 36px;
            line-height: 1.2;
          }
          .mfp-grid {
            gap: 18px;
          }
          .mfp-card {
            padding: 30px 16px 24px;
          }
          .mfp-icon-wrap {
            width: 92px;
            height: 92px;
          }
          .mfp-card-title {
            font-size: 18px;
          }
        }

        /* 2. Tablet (768px - 1024px) */
        @media (min-width: 768px) and (max-width: 1024px) {
          .mfp-section {
            padding: 56px 24px;
          }
          .mfp-badge {
            font-size: 10.5px;
            padding: 6px 14px;
          }
          .mfp-heading {
            font-size: 31px;
            line-height: 1.22;
            margin-bottom: 36px;
          }
          .mfp-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 20px;
          }
          .mfp-card {
            padding: 30px 20px 26px;
          }
          .mfp-icon-wrap {
            width: 90px;
            height: 90px;
          }
        }

        /* 3. Mobile Large (415px - 767px) */
        @media (min-width: 415px) and (max-width: 767px) {
          .mfp-section {
            padding: 48px 18px;
          }
          .mfp-badge {
            font-size: 9.8px;
            padding: 5.5px 13px;
          }
          .mfp-heading {
            font-size: 25px;
            line-height: 1.26;
            margin-bottom: 30px;
          }
          .mfp-grid {
            grid-template-columns: 1fr;
            gap: 16px;
          }
          .mfp-card {
            padding: 28px 20px 24px;
          }
          .mfp-icon-wrap {
            width: 86px;
            height: 86px;
          }
          .mfp-card-title {
            font-size: 18px;
          }
          .mfp-card-desc {
            font-size: 13.5px;
          }
        }

        /* 4. Mobile Medium (361px - 414px) */
        @media (min-width: 361px) and (max-width: 414px) {
          .mfp-section {
            padding: 42px 14px;
          }
          .mfp-line {
            width: 22px;
          }
          .mfp-badge {
            font-size: 9px;
            padding: 5px 12px;
            letter-spacing: 0.1em;
          }
          .mfp-heading {
            font-size: 21px;
            line-height: 1.3;
            margin-bottom: 26px;
          }
          .mfp-grid {
            grid-template-columns: 1fr;
            gap: 14px;
          }
          .mfp-card {
            padding: 24px 18px 20px;
          }
          .mfp-icon-wrap {
            width: 78px;
            height: 78px;
          }
          .mfp-card-title {
            font-size: 17px;
          }
          .mfp-card-desc {
            font-size: 13px;
          }
        }

        /* 5. Mobile Small (<= 360px) */
        @media (max-width: 360px) {
          .mfp-section {
            padding: 36px 10px;
          }
          .mfp-line {
            width: 16px;
          }
          .mfp-badge {
            font-size: 8.5px;
            padding: 4.5px 10px;
            letter-spacing: 0.08em;
          }
          .mfp-heading {
            font-size: 18px;
            line-height: 1.34;
            letter-spacing: -0.015em;
            margin-bottom: 22px;
          }
          .mfp-grid {
            grid-template-columns: 1fr;
            gap: 12px;
          }
          .mfp-card {
            padding: 20px 14px 18px;
          }
          .mfp-icon-wrap {
            width: 70px;
            height: 70px;
          }
          .mfp-card-title {
            font-size: 16px;
          }
          .mfp-card-desc {
            font-size: 12.5px;
            margin-bottom: 18px;
          }
        }
      `}</style>

      <section id="who-its-for" className="mfp-section">
        <div className="mfp-container">
          <div className="animate-fade-up">
            <div className="mfp-eyebrow-wrap">
              <span className="mfp-line"></span>
              <span className="mfp-badge">MADE FOR EVERY PURPOSE</span>
              <span className="mfp-line"></span>
            </div>
            <h2 className="mfp-heading">
              Printing That Works for Your <span>Business.</span>
            </h2>
          </div>

          <div className="mfp-grid">
            {purposes.map((item, idx) => (
              <div
                key={idx}
                className={`mfp-card animate-fade-up ${
                  idx === 1 ? "animate-delay-1" : idx >= 2 ? "animate-delay-2" : ""
                }`}
              >
                <div className="mfp-icon-wrap">
                  <img
                    src={item.icon}
                    alt={item.title}
                    className="mfp-icon-img animate-float"
                  />
                </div>
                <h3 className="mfp-card-title">{item.title}</h3>
                <p className="mfp-card-desc">{item.desc}</p>
                <button
                  className="mfp-arrow-btn"
                  aria-label={`Explore ${item.title}`}
                >
                  →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default MadeForPurpose;