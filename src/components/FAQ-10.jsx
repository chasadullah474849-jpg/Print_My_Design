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
        .faq-section {
          padding: 80px 24px;
          background: #ffffff;
        }
        .faq-container {
          max-width: 1180px;
          margin: 0 auto;
        }
        .faq-header {
          text-align: center;
          margin-bottom: 52px;
        }
        .faq-eyebrow-wrap {
          display: inline-flex;
          align-items: center;
          gap: 14px;
          margin-bottom: 18px;
        }
        .faq-line {
          width: 34px;
          height: 1.5px;
          background: #f5b98b;
          display: inline-block;
        }
        .faq-badge {
          background: #fff3ea;
          color: #0b1320;
          font-size: 13px;
          font-weight: 800;
          letter-spacing: 0.6px;
          text-transform: uppercase;
          padding: 7px 18px;
          border-radius: 999px;
        }
        .faq-heading {
          font-size: 40px;
          font-weight: 800;
          color: #0b1320;
          line-height: 1.2;
          letter-spacing: -0.5px;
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
          border-radius: 14px;
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.03);
          overflow: hidden;
          transition: background 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease, transform 0.25s ease;
        }
        .faq-item:hover {
          border-color: #fed7aa;
          box-shadow: 0 10px 24px rgba(249, 115, 22, 0.08);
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
          width: 26px;
          height: 26px;
          border-radius: 50%;
          background: #f97316;
          color: #ffffff;
          font-size: 14px;
          font-weight: 800;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .faq-q-text {
          font-size: 17px;
          font-weight: 700;
          color: #0b1320;
          line-height: 1.35;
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
          padding: 0 22px 18px 62px;
          font-size: 14px;
          color: #4b5563;
          line-height: 1.55;
        }

        /* Laptop (<= 1100px) */
        @media (max-width: 1100px) {
          .faq-heading {
            font-size: 34px;
          }
          .faq-grid {
            gap: 32px;
          }
          .faq-img {
            max-width: 290px;
          }
          .faq-q-text {
            font-size: 16px;
          }
        }

        /* Tablet (<= 880px) */
        @media (max-width: 880px) {
          .faq-section {
            padding: 64px 20px;
          }
          .faq-header {
            margin-bottom: 36px;
          }
          .faq-heading {
            font-size: 30px;
          }
          .faq-grid {
            grid-template-columns: 1fr;
            gap: 32px;
          }
          .faq-img {
            max-width: 240px;
          }
        }

        /* Mobile Large & Medium (<= 600px) */
        @media (max-width: 600px) {
          .faq-section {
            padding: 48px 16px;
          }
          .faq-heading {
            font-size: 25px;
          }
          .faq-img {
            max-width: 200px;
          }
          .faq-question-btn {
            padding: 15px 16px;
          }
          .faq-q-left {
            gap: 12px;
          }
          .faq-q-icon {
            width: 24px;
            height: 24px;
            font-size: 13px;
          }
          .faq-q-text {
            font-size: 15px;
          }
          .faq-answer {
            padding: 0 16px 16px 52px;
            font-size: 13.5px;
          }
        }

        /* Mobile Small (<= 380px) */
        @media (max-width: 380px) {
          .faq-line {
            width: 20px;
          }
          .faq-badge {
            font-size: 11px;
            padding: 6px 14px;
          }
          .faq-heading {
            font-size: 22px;
          }
          .faq-img {
            max-width: 170px;
          }
          .faq-q-text {
            font-size: 14px;
          }
          .faq-answer {
            padding: 0 14px 14px 48px;
            font-size: 13px;
          }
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
            <h2 className="faq-heading">Frequently Asked Questions</h2>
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