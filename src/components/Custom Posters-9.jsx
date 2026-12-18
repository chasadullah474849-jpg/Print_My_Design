import React from "react";
import ctaBg from "../assets/9bec38970a8d682787fb997692c38ecd96a598a3.png";
import headsetIcon from "../assets/Support headset.png";

const NextGreatPrint = () => {
  return (
    <>
      <style>{`
        .ngp-section {
          width: 100%;
          min-height: 440px;
          position: relative;
          background-image: url("${ctaBg}");
          background-size: cover;
          background-position: right center;
          background-repeat: no-repeat;
          padding: 72px 24px;
          display: flex;
          align-items: center;
          overflow: hidden;
        }
        .ngp-container {
          max-width: 1200px;
          width: 100%;
          margin: 0 auto;
          position: relative;
          z-index: 2;
        }
        .ngp-content {
          max-width: 480px;
          text-align: left;
        }
        .ngp-badge {
          display: inline-block;
          background: #fff1e6;
          color: #111827;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 0.8px;
          text-transform: uppercase;
          padding: 7px 16px;
          border-radius: 999px;
          margin-bottom: 20px;
        }
        .ngp-heading {
          font-size: 42px;
          font-weight: 800;
          color: #0b1320;
          line-height: 1.15;
          margin-bottom: 16px;
          letter-spacing: -0.6px;
        }
        .ngp-highlight {
          color: #f97316;
        }
        .ngp-desc {
          font-size: 15px;
          color: #4b5563;
          line-height: 1.6;
          margin-bottom: 28px;
          max-width: 390px;
        }
        .ngp-cta-btn {
          background: #f97316;
          color: #ffffff;
          border: none;
          padding: 15px 32px;
          border-radius: 12px;
          font-size: 15px;
          font-weight: 700;
          cursor: pointer;
          box-shadow: 0 8px 22px rgba(249, 115, 22, 0.28);
          margin-bottom: 26px;
          display: inline-flex;
          align-items: center;
          gap: 8px;
        }
        .ngp-support {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .ngp-headset-wrap {
          width: 34px;
          height: 34px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .ngp-headset-img {
          width: 100%;
          height: 100%;
          object-fit: contain;
        }
        .ngp-support-title {
          font-size: 14px;
          font-weight: 800;
          color: #0b1320;
          line-height: 1.25;
        }
        .ngp-support-sub {
          font-size: 13px;
          color: #4b5563;
          line-height: 1.3;
        }

        /* Laptop (<= 1100px) */
        @media (max-width: 1100px) {
          .ngp-heading {
            font-size: 36px;
          }
          .ngp-content {
            max-width: 430px;
          }
        }

        /* Tablet (<= 900px) */
        @media (max-width: 900px) {
          .ngp-section {
            padding: 56px 20px;
            min-height: 380px;
            background-position: 80% center;
          }
          .ngp-content {
            background: rgba(255, 255, 255, 0.86);
            backdrop-filter: blur(8px);
            padding: 28px;
            border-radius: 20px;
            max-width: 440px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
          }
          .ngp-heading {
            font-size: 32px;
          }
        }

        /* Mobile Large & Medium (<= 600px) */
        @media (max-width: 600px) {
          .ngp-section {
            padding: 44px 16px;
            min-height: auto;
            background-position: 75% bottom;
          }
          .ngp-content {
            padding: 24px 18px;
            max-width: 100%;
          }
          .ngp-heading {
            font-size: 27px;
          }
          .ngp-desc {
            font-size: 14px;
            margin-bottom: 22px;
          }
          .ngp-cta-btn {
            width: 100%;
            justify-content: center;
          }
        }

        /* Mobile Small (<= 380px) */
        @media (max-width: 380px) {
          .ngp-badge {
            font-size: 11px;
            padding: 6px 12px;
          }
          .ngp-heading {
            font-size: 23px;
          }
          .ngp-support-title {
            font-size: 13px;
          }
          .ngp-support-sub {
            font-size: 12px;
          }
        }
      `}</style>

      <section className="ngp-section">
        <div className="ngp-container">
          <div className="ngp-content animate-fade-up">
            <span className="ngp-badge">LET'S BRING YOUR IDEA TO LIFE</span>
            <h2 className="ngp-heading">
              Your Next Great<br />
              Print Starts <span className="ngp-highlight">Here.</span>
            </h2>
            <p className="ngp-desc">
              Create something memorable with simple online tools and professional printing support.
            </p>

            <button className="ngp-cta-btn btn-hover-effect">
              Start Designing Now →
            </button>

            <div className="ngp-support animate-fade-up animate-delay-1">
              <div className="ngp-headset-wrap">
                <img
                  src={headsetIcon}
                  alt="Support headset"
                  className="ngp-headset-img"
                />
              </div>
              <div>
                <div className="ngp-support-title">Have a question?</div>
                <div className="ngp-support-sub">We're here to help.</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default NextGreatPrint;