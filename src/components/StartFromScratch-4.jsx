import React from "react";
import bgImg from "../assets/image 47.png";
import templateIcon from "../assets/print_my_design_process_icons_no_bg 1 (2).png";
import uploadIcon from "../assets/print_my_design_process_icons_no_bg 1.png";
import photoIcon from "../assets/image 49.png";

const StartFromScratch = () => {
  const options = [
    {
      icon: templateIcon,
      title: "Choose a Template",
      desc: "Start with professionally designed layouts."
    },
    {
      icon: uploadIcon,
      title: "Upload Your Artwork",
      desc: "Bring your existing design and customize it."
    },
    {
      icon: photoIcon,
      title: "Recreate From a Photo",
      desc: "Turn an existing printed design into an editable layout."
    }
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@700;800&display=swap');

        .sfs-section {
          width: 100%;
          min-height: 620px;
          position: relative;
          background-image: url("${bgImg}");
          background-size: cover;
          background-position: right center;
          background-repeat: no-repeat;
          padding: 72px 24px;
          display: flex;
          align-items: center;
          overflow: hidden;
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
        }
        .sfs-container {
          max-width: 1200px;
          width: 100%;
          margin: 0 auto;
          position: relative;
          z-index: 2;
        }
        .sfs-content {
          max-width: 520px;
        }
        .sfs-eyebrow {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          background: rgba(255, 243, 234, 0.92);
          color: #1e293b;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          padding: 7px 16px;
          border-radius: 999px;
          border: 1px solid rgba(249, 115, 22, 0.22);
          margin-bottom: 18px;
          display: inline-block;
        }
        .sfs-heading {
          font-family: 'Plus Jakarta Sans', 'Inter', sans-serif;
          font-size: 40px;
          font-weight: 800;
          color: #0f172a;
          line-height: 1.18;
          margin: 0 0 16px;
          letter-spacing: -0.025em;
        }
        .sfs-heading span {
          color: #f97316;
        }
        .sfs-desc {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          font-size: 15.5px;
          font-weight: 400;
          color: #475569;
          line-height: 1.65;
          margin: 0 0 30px;
        }
        .sfs-list {
          display: flex;
          flex-direction: column;
          gap: 14px;
          margin-bottom: 32px;
        }
        .sfs-card {
          background: rgba(255, 255, 255, 0.94);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          border: 1px solid #f1f5f9;
          border-radius: 16px;
          padding: 15px 18px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          box-shadow: 0 8px 24px rgba(15, 23, 42, 0.04);
          transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
          cursor: pointer;
        }
        .sfs-card:hover {
          transform: translateX(6px);
          box-shadow: 0 12px 28px rgba(249, 115, 22, 0.12);
          border-color: #fed7aa;
        }
        .sfs-card-left {
          display: flex;
          align-items: center;
          gap: 16px;
        }
        .sfs-icon-box {
          width: 48px;
          height: 48px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .sfs-icon-img {
          width: 100%;
          height: 100%;
          object-fit: contain;
        }
        .sfs-card-title {
          font-family: 'Plus Jakarta Sans', 'Inter', sans-serif;
          font-size: 16.5px;
          font-weight: 800;
          color: #0f172a;
          letter-spacing: -0.015em;
          margin-bottom: 3px;
        }
        .sfs-card-desc {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          font-size: 13px;
          font-weight: 400;
          color: #475569;
          line-height: 1.45;
        }
        .sfs-arrow-btn {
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
        .sfs-card:hover .sfs-arrow-btn {
          background: #f97316;
          color: #ffffff;
          transform: translateX(3px);
        }
        .sfs-cta-btn {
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
        .sfs-cta-btn:hover {
          background: #ea580c;
          transform: translateY(-1px);
        }

        /* 1. Laptop (1025px - 1280px) */
        @media (min-width: 1025px) and (max-width: 1280px) {
          .sfs-section {
            padding: 64px 24px;
          }
          .sfs-content {
            max-width: 470px;
          }
          .sfs-heading {
            font-size: 36px;
            line-height: 1.2;
          }
          .sfs-desc {
            font-size: 14.8px;
          }
          .sfs-card-title {
            font-size: 15.8px;
          }
        }

        /* 2. Tablet (768px - 1024px) */
        @media (min-width: 768px) and (max-width: 1024px) {
          .sfs-section {
            padding: 56px 24px;
            background-position: 80% center;
          }
          .sfs-content {
            background: rgba(255, 250, 246, 0.72);
            backdrop-filter: blur(10px);
            -webkit-backdrop-filter: blur(10px);
            border: 1px solid rgba(255, 255, 255, 0.7);
            padding: 30px 28px;
            border-radius: 22px;
            max-width: 520px;
          }
          .sfs-eyebrow {
            font-size: 10.5px;
            padding: 6px 14px;
          }
          .sfs-heading {
            font-size: 31px;
            line-height: 1.22;
          }
          .sfs-desc {
            font-size: 14.5px;
            margin-bottom: 24px;
          }
        }

        /* 3. Mobile Large (415px - 767px) */
        @media (min-width: 415px) and (max-width: 767px) {
          .sfs-section {
            padding: 44px 18px;
            min-height: auto;
            background-position: 76% bottom;
          }
          .sfs-content {
            background: rgba(255, 250, 246, 0.74);
            backdrop-filter: blur(8px);
            -webkit-backdrop-filter: blur(8px);
            border: 1px solid rgba(255, 255, 255, 0.65);
            padding: 24px 20px;
            border-radius: 20px;
            max-width: 100%;
          }
          .sfs-eyebrow {
            font-size: 9.8px;
            padding: 5.5px 13px;
            margin-bottom: 14px;
          }
          .sfs-heading {
            font-size: 25px;
            line-height: 1.26;
          }
          .sfs-desc {
            font-size: 13.8px;
            margin-bottom: 22px;
          }
          .sfs-card {
            padding: 13px 14px;
          }
          .sfs-icon-box {
            width: 42px;
            height: 42px;
          }
          .sfs-card-title {
            font-size: 15.2px;
          }
          .sfs-card-desc {
            font-size: 12.5px;
          }
          .sfs-cta-btn {
            width: 100%;
            text-align: center;
            padding: 13px 24px;
          }
        }

        /* 4. Mobile Medium (361px - 414px) */
        @media (min-width: 361px) and (max-width: 414px) {
          .sfs-section {
            padding: 38px 14px;
            min-height: auto;
            background-position: 72% bottom;
          }
          .sfs-content {
            background: rgba(255, 250, 246, 0.74);
            backdrop-filter: blur(8px);
            -webkit-backdrop-filter: blur(8px);
            border: 1px solid rgba(255, 255, 255, 0.65);
            padding: 20px 16px;
            border-radius: 18px;
            max-width: 100%;
          }
          .sfs-eyebrow {
            font-size: 9px;
            padding: 5px 12px;
            margin-bottom: 12px;
            letter-spacing: 0.1em;
          }
          .sfs-heading {
            font-size: 22px;
            line-height: 1.3;
          }
          .sfs-desc {
            font-size: 13px;
            margin-bottom: 20px;
          }
          .sfs-card {
            padding: 12px 12px;
            gap: 10px;
          }
          .sfs-card-left {
            gap: 12px;
          }
          .sfs-icon-box {
            width: 38px;
            height: 38px;
          }
          .sfs-card-title {
            font-size: 14.5px;
          }
          .sfs-card-desc {
            font-size: 12px;
          }
          .sfs-cta-btn {
            width: 100%;
            text-align: center;
            padding: 12px 20px;
            font-size: 14px;
          }
        }

        /* 5. Mobile Small (<= 360px) */
        @media (max-width: 360px) {
          .sfs-section {
            padding: 32px 10px;
            min-height: auto;
            background-position: 70% bottom;
          }
          .sfs-content {
            background: rgba(255, 250, 246, 0.76);
            backdrop-filter: blur(7px);
            -webkit-backdrop-filter: blur(7px);
            border: 1px solid rgba(255, 255, 255, 0.65);
            padding: 18px 13px;
            border-radius: 16px;
            max-width: 100%;
          }
          .sfs-eyebrow {
            font-size: 8.5px;
            padding: 4.5px 10px;
            margin-bottom: 10px;
            letter-spacing: 0.08em;
          }
          .sfs-heading {
            font-size: 19px;
            line-height: 1.32;
            letter-spacing: -0.015em;
          }
          .sfs-desc {
            font-size: 12.2px;
            margin-bottom: 16px;
          }
          .sfs-card {
            padding: 10px 10px;
            gap: 8px;
          }
          .sfs-card-left {
            gap: 10px;
          }
          .sfs-icon-box {
            width: 34px;
            height: 34px;
          }
          .sfs-card-title {
            font-size: 13.8px;
          }
          .sfs-card-desc {
            font-size: 11.5px;
          }
          .sfs-arrow-btn {
            width: 26px;
            height: 26px;
            font-size: 12px;
          }
          .sfs-cta-btn {
            width: 100%;
            text-align: center;
            padding: 11px 16px;
            font-size: 13.5px;
          }
        }
      `}</style>

      <section className="sfs-section">
        <div className="sfs-container">
          <div className="sfs-content animate-fade-up">
            <span className="sfs-eyebrow">YOUR DESIGN. YOUR WAY.</span>
            <h2 className="sfs-heading">
              Start From <span>Scratch</span> or<br />
              Bring Your Own <span>Artwork.</span>
            </h2>
            <p className="sfs-desc">
              Whether you have an existing design or a fresh idea, getting started is simple. Use our free online editor, upload your artwork or turn an existing printed piece into a new design.
            </p>

            <div className="sfs-list">
              {options.map((item, idx) => (
                <div
                  key={idx}
                  className={`sfs-card animate-fade-up ${
                    idx === 1 ? "animate-delay-1" : idx === 2 ? "animate-delay-2" : ""
                  }`}
                >
                  <div className="sfs-card-left">
                    <div className="sfs-icon-box">
                      <img
                        src={item.icon}
                        alt={item.title}
                        className="sfs-icon-img"
                      />
                    </div>
                    <div>
                      <div className="sfs-card-title">{item.title}</div>
                      <div className="sfs-card-desc">{item.desc}</div>
                    </div>
                  </div>
                  <button
                    className="sfs-arrow-btn"
                    aria-label={item.title}
                  >
                    →
                  </button>
                </div>
              ))}
            </div>

            <button className="sfs-cta-btn btn-hover-effect">
              Start Creating Now →
            </button>
          </div>
        </div>
      </section>
    </>
  );
};

export default StartFromScratch;