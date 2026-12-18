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
        .mfp-section {
          padding: 80px 24px;
          background: #ffffff;
          text-align: center;
        }
        .mfp-container {
          max-width: 1200px;
          margin: 0 auto;
        }
        .mfp-eyebrow-wrap {
          display: inline-flex;
          align-items: center;
          gap: 14px;
          margin-bottom: 18px;
        }
        .mfp-line {
          width: 34px;
          height: 1.5px;
          background: #f5b98b;
          display: inline-block;
        }
        .mfp-badge {
          background: #fff3ea;
          color: #0b1320;
          font-size: 13px;
          font-weight: 800;
          letter-spacing: 0.6px;
          text-transform: uppercase;
          padding: 7px 18px;
          border-radius: 999px;
        }
        .mfp-heading {
          font-size: 38px;
          font-weight: 800;
          color: #0b1320;
          line-height: 1.2;
          margin-bottom: 48px;
          letter-spacing: -0.5px;
        }
        .mfp-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
        }
        .mfp-card {
          background: #ffffff;
          border: 1px solid #f3f4f6;
          border-radius: 20px;
          padding: 36px 22px 28px;
          box-shadow: 0 10px 28px rgba(0, 0, 0, 0.04);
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
          font-size: 20px;
          font-weight: 800;
          color: #0b1320;
          margin-bottom: 10px;
        }
        .mfp-card-desc {
          font-size: 14px;
          color: #4b5563;
          line-height: 1.5;
          margin-bottom: 22px;
          max-width: 210px;
        }
        .mfp-arrow-btn {
          width: 34px;
          height: 34px;
          border-radius: 50%;
          background: #fff1e6;
          color: #f97316;
          border: none;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-size: 16px;
          font-weight: 700;
          transition: background 0.25s ease, color 0.25s ease, transform 0.25s ease;
        }
        .mfp-card:hover .mfp-arrow-btn {
          background: #f97316;
          color: #ffffff;
          transform: translateX(3px);
        }

        /* Laptop (<= 1100px) */
        @media (max-width: 1100px) {
          .mfp-heading {
            font-size: 32px;
          }
          .mfp-grid {
            gap: 18px;
          }
          .mfp-card {
            padding: 30px 16px 24px;
          }
          .mfp-icon-wrap {
            width: 90px;
            height: 90px;
          }
        }

        /* Tablet (<= 880px) */
        @media (max-width: 880px) {
          .mfp-section {
            padding: 64px 20px;
          }
          .mfp-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 20px;
          }
          .mfp-heading {
            font-size: 28px;
            margin-bottom: 36px;
          }
        }

        /* Mobile Large & Medium (<= 560px) */
        @media (max-width: 560px) {
          .mfp-section {
            padding: 48px 16px;
          }
          .mfp-grid {
            grid-template-columns: 1fr;
            gap: 16px;
          }
          .mfp-heading {
            font-size: 24px;
            margin-bottom: 28px;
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

        /* Mobile Small (<= 380px) */
        @media (max-width: 380px) {
          .mfp-line {
            width: 20px;
          }
          .mfp-badge {
            font-size: 11px;
            padding: 6px 14px;
          }
          .mfp-heading {
            font-size: 21px;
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
              Printing That Works for Your Business.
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