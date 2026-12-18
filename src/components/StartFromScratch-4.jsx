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
        .sfs-section {
          width: 100%;
          min-height: 620px;
          position: relative;
          background-image: url("${bgImg}");
          background-size: cover;
          background-position: right center;
          background-repeat: no-repeat;
          padding: 80px 24px;
          display: flex;
          align-items: center;
          overflow: hidden;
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
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 1px;
          color: #111827;
          text-transform: uppercase;
          margin-bottom: 14px;
          display: inline-block;
        }
        .sfs-heading {
          font-size: 40px;
          font-weight: 800;
          color: #0b1320;
          line-height: 1.15;
          margin-bottom: 16px;
          letter-spacing: -0.6px;
        }
        .sfs-desc {
          font-size: 15px;
          color: #4b5563;
          line-height: 1.6;
          margin-bottom: 30px;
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
          border: 1px solid #f3f4f6;
          border-radius: 14px;
          padding: 14px 18px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.04);
          transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
          cursor: pointer;
        }
        .sfs-card:hover {
          transform: translateX(6px);
          box-shadow: 0 10px 26px rgba(249, 115, 22, 0.12);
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
          font-size: 16px;
          font-weight: 800;
          color: #0b1320;
          margin-bottom: 3px;
        }
        .sfs-card-desc {
          font-size: 13px;
          color: #4b5563;
          line-height: 1.35;
        }
        .sfs-arrow-btn {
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
          flex-shrink: 0;
          transition: background 0.25s ease, color 0.25s ease;
        }
        .sfs-card:hover .sfs-arrow-btn {
          background: #f97316;
          color: #ffffff;
        }
        .sfs-cta-btn {
          background: #f97316;
          color: #ffffff;
          border: none;
          padding: 15px 30px;
          border-radius: 12px;
          font-size: 15px;
          font-weight: 700;
          cursor: pointer;
          box-shadow: 0 8px 22px rgba(249, 115, 22, 0.28);
        }

        /* Laptop (<= 1100px) */
        @media (max-width: 1100px) {
          .sfs-heading {
            font-size: 34px;
          }
          .sfs-content {
            max-width: 470px;
          }
        }

        /* Tablet (<= 900px) */
        @media (max-width: 900px) {
          .sfs-section {
            padding: 64px 20px;
            background-position: 80% center;
          }
          .sfs-content {
            background: rgba(255, 246, 239, 0.85);
            backdrop-filter: blur(8px);
            padding: 30px;
            border-radius: 20px;
            max-width: 540px;
          }
          .sfs-heading {
            font-size: 30px;
          }
        }

        /* Mobile Large & Medium (<= 600px) */
        @media (max-width: 600px) {
          .sfs-section {
            padding: 48px 16px;
            min-height: auto;
            background-position: 75% bottom;
          }
          .sfs-content {
            padding: 22px 16px;
            max-width: 100%;
          }
          .sfs-heading {
            font-size: 25px;
          }
          .sfs-desc {
            font-size: 14px;
          }
          .sfs-card {
            padding: 12px 14px;
          }
          .sfs-icon-box {
            width: 40px;
            height: 40px;
          }
          .sfs-card-title {
            font-size: 15px;
          }
          .sfs-card-desc {
            font-size: 12px;
          }
          .sfs-cta-btn {
            width: 100%;
            text-align: center;
          }
        }

        /* Mobile Small (<= 380px) */
        @media (max-width: 380px) {
          .sfs-heading {
            font-size: 22px;
          }
          .sfs-card-left {
            gap: 10px;
          }
          .sfs-icon-box {
            width: 34px;
            height: 34px;
          }
        }
      `}</style>

      <section className="sfs-section">
        <div className="sfs-container">
          <div className="sfs-content animate-fade-up">
            <span className="sfs-eyebrow">YOUR DESIGN. YOUR WAY.</span>
            <h2 className="sfs-heading">
              Start From Scratch or<br />Bring Your Own Artwork.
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