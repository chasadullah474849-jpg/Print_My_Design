import React, { useState } from "react";
import faqImg from "../assets/image 54.png";

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question: "Can I upload my own artwork?",
      answer:
        "Yes. You can upload PNG, JPEG, WebP, GIF or SVG files through the online editor."
    },
    {
      question: "What resolution should my artwork be?",
      answer:
        "We recommend 300 DPI / PPI at the final print size for crisp, sharp and professional print results."
    },
    {
      question: "Can I review my design before ordering?",
      answer:
        "Yes. You get a full digital proof preview showing dimensions, bleed, and safe area before approving your order."
    },
    {
      question: "Do you provide design templates?",
      answer:
        "Yes. You can choose from professionally designed templates for business cards, flyers, banners, stickers, and more."
    },
    {
      question: "Do you ship internationally?",
      answer:
        "Yes. We offer reliable domestic and international shipping options with full order tracking."
    }
  ];

  const toggleFAQ = (idx) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@700;800&display=swap');

        .faq-section {
          padding: 72px 24px;
          background: #ffffff;
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
        }
        .faq-container {
          max-width: 1180px;
          margin: 0 auto;
        }
        .faq-header {
          text-align: center;
          margin-bottom: 48px;
        }
        .faq-eyebrow-wrap {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 16px;
        }
        .faq-line {
          width: 32px;
          height: 1.5px;
          background: #f5b98b;
          display: inline-block;
        }
        .faq-badge {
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
        .faq-heading {
          font-family: 'Plus Jakarta Sans', 'Inter', sans-serif;
          font-size: 40px;
          font-weight: 800;
          color: #0f172a;
          line-height: 1.18;
          margin: 0;
          letter-spacing: -0.025em;
        }
        .faq-heading span {
          color: #f97316;
        }
        .faq-grid {
          display: grid;
          grid-template-columns: 0.9fr 1.35fr;
          align-items: center;
          gap: 48px;
        }
        .faq-visual {
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .faq-img {
          width: 100%;
          max-width: 340px;
          height: auto;
          object-fit: contain;
          filter: drop-shadow(0 18px 34px rgba(249, 115, 22, 0.14));
        }
        .faq-list {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }
        .faq-item {
          background: #ffffff;
          border: 1px solid #f1f5f9;
          border-radius: 16px;
          box-shadow: 0 8px 24px rgba(15, 23, 42, 0.03);
          overflow: hidden;
          transition: background 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease, transform 0.25s ease;
        }
        .faq-item:hover {
          border-color: #fed7aa;
          box-shadow: 0 10px 26px rgba(249, 115, 22, 0.08);
        }
        .faq-item.open {
          background: #fff6ef;
          border-color: #f9cba6;
          box-shadow: 0 10px 26px rgba(249, 115, 22, 0.09);
        }
        .faq-question-btn {
          width: 100%;
          background: transparent;
          border: none;
          padding: 18px 22px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          cursor: pointer;
          text-align: left;
        }
        .faq-q-left {
          display: flex;
          align-items: center;
          gap: 14px;
        }
        .faq-q-icon {
          width: 28px;
          height: 28px;
          border-radius: 50%;
          background: #f97316;
          color: #ffffff;
          font-family: 'Plus Jakarta Sans', 'Inter', sans-serif;
          font-size: 14px;
          font-weight: 800;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .faq-q-text {
          font-family: 'Plus Jakarta Sans', 'Inter', sans-serif;
          font-size: 16.5px;
          font-weight: 700;
          color: #0f172a;
          line-height: 1.35;
          letter-spacing: -0.01em;
        }
        .faq-chevron {
          color: #f97316;
          font-size: 16px;
          font-weight: 700;
          flex-shrink: 0;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          transition: transform 0.3s ease;
        }
        .faq-item.open .faq-chevron {
          transform: rotate(180deg);
        }
        .faq-answer-wrap {
          max-height: 0;
          overflow: hidden;
          opacity: 0;
          transition: max-height 0.35s ease, opacity 0.3s ease;
        }
        .faq-item.open .faq-answer-wrap {
          max-height: 200px;
          opacity: 1;
        }
        .faq-answer {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          padding: 0 22px 18px 64px;
          font-size: 14px;
          font-weight: 400;
          color: #475569;
          line-height: 1.6;
          margin: 0;
        }

        /* 1. Laptop (1025px - 1280px) */
        @media (min-width: 1025px) and (max-width: 1280px) {
          .faq-section { padding: 64px 24px; }
          .faq-heading { font-size: 36px; line-height: 1.2; }
          .faq-grid { gap: 32px; }
          .faq-img { max-width: 290px; }
          .faq-q-text { font-size: 15.8px; }
        }

        /* 2. Tablet (768px - 1024px) */
        @media (min-width: 768px) and (max-width: 1024px) {
          .faq-section { padding: 56px 24px; }
          .faq-header { margin-bottom: 36px; }
          .faq-badge { font-size: 10.5px; padding: 6px 14px; }
          .faq-heading { font-size: 31px; line-height: 1.22; }
          .faq-grid { grid-template-columns: 1fr; gap: 32px; }
          .faq-img { max-width: 240px; }
        }

        /* 3. Mobile Large (415px - 767px) */
        @media (min-width: 415px) and (max-width: 767px) {
          .faq-section { padding: 48px 18px; }
          .faq-header { margin-bottom: 30px; }
          .faq-badge { font-size: 9.8px; padding: 5.5px 13px; }
          .faq-heading { font-size: 25px; line-height: 1.26; }
          .faq-grid { grid-template-columns: 1fr; gap: 28px; }
          .faq-img { max-width: 210px; }
          .faq-question-btn { padding: 15px 16px; }
          .faq-q-left { gap: 12px; }
          .faq-q-icon { width: 25px; height: 25px; font-size: 13px; }
          .faq-q-text { font-size: 15px; }
          .faq-answer { padding: 0 16px 16px 53px; font-size: 13.5px; }
        }

        /* 4. Mobile Medium (361px - 414px) */
        @media (min-width: 361px) and (max-width: 414px) {
          .faq-section { padding: 42px 14px; }
          .faq-header { margin-bottom: 26px; }
          .faq-line { width: 22px; }
          .faq-badge { font-size: 9px; padding: 5px 12px; letter-spacing: 0.1em; }
          .faq-heading { font-size: 21px; line-height: 1.3; }
          .faq-grid { grid-template-columns: 1fr; gap: 24px; }
          .faq-img { max-width: 185px; }
          .faq-question-btn { padding: 14px 14px; }
          .faq-q-left { gap: 11px; }
          .faq-q-icon { width: 24px; height: 24px; font-size: 12.5px; }
          .faq-q-text { font-size: 14.5px; }
          .faq-answer { padding: 0 14px 14px 49px; font-size: 13px; }
        }

        /* 5. Mobile Small (<= 360px) */
        @media (max-width: 360px) {
          .faq-section { padding: 36px 10px; }
          .faq-header { margin-bottom: 22px; }
          .faq-line { width: 16px; }
          .faq-badge { font-size: 8.5px; padding: 4.5px 10px; letter-spacing: 0.08em; }
          .faq-heading { font-size: 18px; line-height: 1.34; letter-spacing: -0.015em; }
          .faq-grid { grid-template-columns: 1fr; gap: 20px; }
          .faq-img { max-width: 165px; }
          .faq-question-btn { padding: 12px 12px; gap: 10px; }
          .faq-q-left { gap: 10px; }
          .faq-q-icon { width: 22px; height: 22px; font-size: 12px; }
          .faq-q-text { font-size: 13.5px; }
          .faq-answer { padding: 0 12px 12px 44px; font-size: 12.5px; }
        }
      `}</style>

      <section id="faq" className="faq-section">
        <div className="faq-container">
          <div className="faq-header animate-fade-up">
            <div className="faq-eyebrow-wrap">
              <span className="faq-line"></span>
              <span className="faq-badge">NEED A LITTLE HELP?</span>
              <span className="faq-line"></span>
            </div>
            <h2 className="faq-heading">
              Frequently Asked <span>Questions</span>
            </h2>
          </div>

          <div className="faq-grid">
            <div className="faq-visual animate-fade-up">
              <img
                src={faqImg}
                alt="Frequently Asked Questions"
                className="faq-img animate-float"
              />
            </div>

            <div className="faq-list">
              {faqs.map((item, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div
                    key={idx}
                    className={`faq-item animate-fade-up ${
                      isOpen ? "open" : ""
                    } ${
                      idx === 1
                        ? "animate-delay-1"
                        : idx >= 2
                        ? "animate-delay-2"
                        : ""
                    }`}
                  >
                    <button
                      type="button"
                      className="faq-question-btn"
                      onClick={() => toggleFAQ(idx)}
                      aria-expanded={isOpen}
                    >
                      <span className="faq-q-left">
                        <span className="faq-q-icon">?</span>
                        <span className="faq-q-text">{item.question}</span>
                      </span>
                      <span className="faq-chevron" aria-hidden="true">
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <polyline points="6 9 12 15 18 9"></polyline>
                        </svg>
                      </span>
                    </button>

                    <div className="faq-answer-wrap">
                      <p className="faq-answer">{item.answer}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default FAQ;