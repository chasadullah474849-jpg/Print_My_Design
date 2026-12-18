import React from "react";
import designIcon from "../assets/print_my_design_process_icons_no_bg 1.png";
import approveIcon from "../assets/print_my_design_process_icons_no_bg 1 (2).png";
import deliveryIcon from "../assets/print_my_design_process_icons_no_bg 2.png";

const WhyChooseUs = () => {
  const features = [
    {
      icon: designIcon,
      title: "Design Your Way",
      desc: "Create online using easy-to-use design tools."
    },
    {
      icon: approveIcon,
      title: "Approve First",
      desc: "Review your print proof before placing an order."
    },
    {
      icon: deliveryIcon,
      title: "Delivered to You",
      desc: "Clear production timelines and shipping information."
    }
  ];

  return (
    <>
      <style>{`
        .why-section {
          padding: 80px 24px;
          background: #ffffff;
          text-align: center;
        }
        .why-container {
          max-width: 1180px;
          margin: 0 auto;
        }
        .why-badge {
          display: inline-block;
          background: #fff1e6;
          color: #111827;
          font-size: 13px;
          font-weight: 800;
          letter-spacing: 0.5px;
          text-transform: uppercase;
          padding: 8px 20px;
          border-radius: 999px;
          margin-bottom: 20px;
        }
        .why-heading {
          font-size: 38px;
          font-weight: 800;
          color: #0b1320;
          line-height: 1.2;
          margin-bottom: 48px;
          letter-spacing: -0.5px;
        }
        .why-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 28px;
        }
        .why-card {
          background: #ffffff;
          border: 1px solid #f3f4f6;
          border-radius: 20px;
          padding: 40px 28px 36px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.04);
          transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .why-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 18px 40px rgba(249, 115, 22, 0.12);
          border-color: #fed7aa;
        }
        .why-icon-wrap {
          width: 110px;
          height: 110px;
          margin-bottom: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .why-icon-img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          transition: transform 0.35s ease;
        }
        .why-card:hover .why-icon-img {
          transform: scale(1.08);
        }
        .why-card h3 {
          font-size: 21px;
          font-weight: 800;
          color: #0b1320;
          margin-bottom: 12px;
        }
        .why-card p {
          font-size: 15px;
          color: #374151;
          line-height: 1.5;
          max-width: 260px;
          margin: 0 auto;
        }

        /* Laptop (<= 1024px) */
        @media (max-width: 1024px) {
          .why-heading {
            font-size: 32px;
          }
          .why-grid {
            gap: 20px;
          }
          .why-card {
            padding: 32px 20px;
          }
          .why-icon-wrap {
            width: 96px;
            height: 96px;
          }
        }

        /* Tablet (<= 820px) */
        @media (max-width: 820px) {
          .why-section {
            padding: 64px 20px;
          }
          .why-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .why-card:last-child {
            grid-column: 1 / -1;
            max-width: 420px;
            width: 100%;
            margin: 0 auto;
          }
        }

        /* Mobile Large & Medium (<= 600px) */
        @media (max-width: 600px) {
          .why-section {
            padding: 50px 16px;
          }
          .why-heading {
            font-size: 26px;
            margin-bottom: 32px;
          }
          .why-grid {
            grid-template-columns: 1fr;
            gap: 18px;
          }
          .why-card:last-child {
            max-width: 100%;
          }
          .why-card {
            padding: 30px 20px;
          }
          .why-icon-wrap {
            width: 88px;
            height: 88px;
          }
          .why-card h3 {
            font-size: 19px;
          }
          .why-card p {
            font-size: 14px;
          }
        }

        /* Mobile Small (<= 380px) */
        @media (max-width: 380px) {
          .why-badge {
            font-size: 11px;
            padding: 6px 14px;
          }
          .why-heading {
            font-size: 22px;
          }
        }
      `}</style>

      <section className="why-section">
        <div className="why-container">
          <div className="animate-fade-up">
            <span className="why-badge">WHY PRINT MY DESIGN.</span>
            <h2 className="why-heading">
              Better Design. Better Printing. A<br />Smoother Experience.
            </h2>
          </div>

          <div className="why-grid">
            {features.map((item, idx) => (
              <div
                key={idx}
                className={`why-card animate-fade-up ${
                  idx === 1 ? "animate-delay-1" : idx === 2 ? "animate-delay-2" : ""
                }`}
              >
                <div className="why-icon-wrap">
                  <img
                    src={item.icon}
                    alt={item.title}
                    className="why-icon-img animate-float"
                  />
                </div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default WhyChooseUs;