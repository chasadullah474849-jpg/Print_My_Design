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
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@700;800&display=swap');

        .why-section {
          padding: 80px 24px;
          background: #ffffff;
          text-align: center;
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
        }
        .why-container {
          max-width: 1180px;
          margin: 0 auto;
        }
        .why-badge {
          display: inline-block;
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
          margin-bottom: 18px;
        }
        .why-heading {
          font-family: 'Plus Jakarta Sans', 'Inter', sans-serif;
          font-size: 42px;
          font-weight: 800;
          color: #0f172a;
          line-height: 1.18;
          margin: 0 auto 48px;
          letter-spacing: -0.025em;
          max-width: 780px;
        }
        .why-heading span {
          color: #f97316;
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
          font-family: 'Plus Jakarta Sans', 'Inter', sans-serif;
          font-size: 20px;
          font-weight: 800;
          color: #0f172a;
          margin: 0 0 10px;
          letter-spacing: -0.015em;
        }
        .why-card p {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          font-size: 15px;
          color: #475569;
          line-height: 1.6;
          max-width: 260px;
          margin: 0 auto;
        }

        /* 1. Laptop (1025px - 1280px) */
        @media (min-width: 1025px) and (max-width: 1280px) {
          .why-heading {
            font-size: 38px;
            line-height: 1.2;
          }
          .why-grid {
            gap: 22px;
          }
          .why-card {
            padding: 34px 22px;
          }
          .why-icon-wrap {
            width: 98px;
            height: 98px;
          }
        }

        /* 2. Tablet (768px - 1024px) */
        @media (min-width: 768px) and (max-width: 1024px) {
          .why-section {
            padding: 64px 24px;
          }
          .why-badge {
            font-size: 10.5px;
            padding: 6px 14px;
          }
          .why-heading {
            font-size: 32px;
            line-height: 1.22;
            margin-bottom: 38px;
          }
          .why-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 20px;
          }
          .why-card:last-child {
            grid-column: 1 / -1;
            max-width: 400px;
            width: 100%;
            margin: 0 auto;
          }
          .why-card {
            padding: 32px 22px;
          }
          .why-icon-wrap {
            width: 94px;
            height: 94px;
          }
        }

        /* 3. Mobile Large (415px - 767px) */
        @media (min-width: 415px) and (max-width: 767px) {
          .why-section {
            padding: 52px 18px;
          }
          .why-badge {
            font-size: 9.8px;
            padding: 5.5px 13px;
            margin-bottom: 14px;
          }
          .why-heading {
            font-size: 25px;
            line-height: 1.26;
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
            font-size: 18.5px;
          }
          .why-card p {
            font-size: 14px;
          }
        }

        /* 4. Mobile Medium (361px - 414px) */
        @media (min-width: 361px) and (max-width: 414px) {
          .why-section {
            padding: 46px 14px;
          }
          .why-badge {
            font-size: 9px;
            padding: 5px 12px;
            margin-bottom: 12px;
            letter-spacing: 0.1em;
          }
          .why-heading {
            font-size: 20px;
            line-height: 1.3;
            margin-bottom: 28px;
          }
          .why-grid {
            grid-template-columns: 1fr;
            gap: 16px;
          }
          .why-card {
            padding: 26px 18px;
          }
          .why-icon-wrap {
            width: 80px;
            height: 80px;
          }
          .why-card h3 {
            font-size: 17.5px;
          }
          .why-card p {
            font-size: 13.5px;
          }
        }

        /* 5. Mobile Small (<= 360px) */
        @media (max-width: 360px) {
          .why-section {
            padding: 40px 10px;
          }
          .why-badge {
            font-size: 8.5px;
            padding: 4.5px 10px;
            margin-bottom: 10px;
            letter-spacing: 0.08em;
          }
          .why-heading {
            font-size: 17px;
            line-height: 1.34;
            letter-spacing: -0.015em;
            margin-bottom: 24px;
          }
          .why-grid {
            grid-template-columns: 1fr;
            gap: 14px;
          }
          .why-card {
            padding: 22px 14px;
          }
          .why-icon-wrap {
            width: 72px;
            height: 72px;
          }
          .why-card h3 {
            font-size: 16.5px;
          }
          .why-card p {
            font-size: 12.8px;
          }
        }
      `}</style>

      <section className="why-section">
        <div className="why-container">
          <div className="animate-fade-up">
            <span className="why-badge">WHY PRINT MY DESIGN.</span>
            <h2 className="why-heading">
              Better Design. Better <span>Printing.</span>
              <br />A Smoother <span>Experience.</span>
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