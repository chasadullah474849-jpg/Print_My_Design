import React from "react";
import ctaBg from "../assets/9bec38970a8d682787fb997692c38ecd96a598a3.png";
import headsetIcon from "../assets/Support headset.png";

const NextGreatPrint = () => {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@700;800&display=swap');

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
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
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
        .ngp-heading {
          font-family: 'Plus Jakarta Sans', 'Inter', sans-serif;
          font-size: 40px;
          font-weight: 800;
          color: #0f172a;
          line-height: 1.18;
          margin: 0 0 16px;
          letter-spacing: -0.025em;
        }
        .ngp-highlight {
          color: #f97316;
        }
        .ngp-desc {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          font-size: 15.5px;
          font-weight: 400;
          color: #475569;
          line-height: 1.65;
          margin: 0 0 28px;
          max-width: 390px;
        }
        .ngp-cta-btn {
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
          margin-bottom: 26px;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          transition: transform 0.2s ease, background 0.2s ease;
        }
        .ngp-cta-btn:hover {
          background: #ea580c;
          transform: translateY(-1px);
        }
        .ngp-support {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .ngp-headset-wrap {
          width: 36px;
          height: 36px;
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
          font-family: 'Plus Jakarta Sans', 'Inter', sans-serif;
          font-size: 14.5px;
          font-weight: 800;
          color: #0f172a;
          line-height: 1.25;
          letter-spacing: -0.01em;
        }
        .ngp-support-sub {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          font-size: 13px;
          font-weight: 400;
          color: #475569;
          line-height: 1.4;
        }

        /* 1. Laptop (1025px - 1280px) */
        @media (min-width: 1025px) and (max-width: 1280px) {
          .ngp-section { padding: 64px 24px; }
          .ngp-heading { font-size: 36px; line-height: 1.2; }
          .ngp-desc { font-size: 14.8px; }
          .ngp-content { max-width: 440px; }
        }

        /* 2. Tablet (768px - 1024px) */
        @media (min-width: 768px) and (max-width: 1024px) {
          .ngp-section { padding: 56px 24px; min-height: 380px; background-position: 80% center; }
          .ngp-content {
            background: rgba(255, 250, 246, 0.82);
            backdrop-filter: blur(10px);
            -webkit-backdrop-filter: blur(10px);
            border: 1px solid rgba(255, 255, 255, 0.7);
            padding: 30px 28px;
            border-radius: 22px;
            max-width: 450px;
            box-shadow: 0 10px 30px rgba(15, 23, 42, 0.05);
          }
          .ngp-badge { font-size: 10.5px; padding: 6px 14px; }
          .ngp-heading { font-size: 31px; line-height: 1.22; }
          .ngp-desc { font-size: 14.5px; }
        }

        /* 3. Mobile Large (415px - 767px) */
        @media (min-width: 415px) and (max-width: 767px) {
          .ngp-section { padding: 44px 18px; min-height: auto; background-position: 75% bottom; }
          .ngp-content {
            background: rgba(255, 250, 246, 0.84);
            backdrop-filter: blur(8px);
            -webkit-backdrop-filter: blur(8px);
            border: 1px solid rgba(255, 255, 255, 0.65);
            padding: 24px 20px;
            border-radius: 20px;
            max-width: 100%;
          }
          .ngp-badge { font-size: 9.8px; padding: 5.5px 13px; margin-bottom: 14px; }
          .ngp-heading { font-size: 25px; line-height: 1.26; }
          .ngp-desc { font-size: 13.8px; margin-bottom: 22px; }
          .ngp-cta-btn { width: 100%; justify-content: center; padding: 13px 24px; }
        }

        /* 4. Mobile Medium (361px - 414px) */
        @media (min-width: 361px) and (max-width: 414px) {
          .ngp-section { padding: 38px 14px; min-height: auto; background-position: 72% bottom; }
          .ngp-content {
            background: rgba(255, 250, 246, 0.84);
            backdrop-filter: blur(8px);
            -webkit-backdrop-filter: blur(8px);
            border: 1px solid rgba(255, 255, 255, 0.65);
            padding: 20px 16px;
            border-radius: 18px;
            max-width: 100%;
          }
          .ngp-badge { font-size: 9px; padding: 5px 12px; margin-bottom: 12px; letter-spacing: 0.1em; }
          .ngp-heading { font-size: 22px; line-height: 1.3; }
          .ngp-desc { font-size: 13px; margin-bottom: 20px; }
          .ngp-cta-btn { width: 100%; justify-content: center; padding: 12px 20px; font-size: 14px; }
          .ngp-support-title { font-size: 13.5px; }
          .ngp-support-sub { font-size: 12.2px; }
        }

        /* 5. Mobile Small (<= 360px) */
        @media (max-width: 360px) {
          .ngp-section { padding: 32px 10px; min-height: auto; background-position: 70% bottom; }
          .ngp-content {
            background: rgba(255, 250, 246, 0.86);
            backdrop-filter: blur(7px);
            -webkit-backdrop-filter: blur(7px);
            border: 1px solid rgba(255, 255, 255, 0.65);
            padding: 18px 13px;
            border-radius: 16px;
            max-width: 100%;
          }
          .ngp-badge { font-size: 8.5px; padding: 4.5px 10px; margin-bottom: 10px; letter-spacing: 0.08em; }
          .ngp-heading { font-size: 19px; line-height: 1.32; letter-spacing: -0.015em; }
          .ngp-desc { font-size: 12.2px; margin-bottom: 16px; }
          .ngp-cta-btn { width: 100%; justify-content: center; padding: 11px 16px; font-size: 13.5px; margin-bottom: 20px; }
          .ngp-headset-wrap { width: 30px; height: 30px; }
          .ngp-support-title { font-size: 13px; }
          .ngp-support-sub { font-size: 11.8px; }
        }
      `}</style>

      <section id="next-great-print" className="ngp-section">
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