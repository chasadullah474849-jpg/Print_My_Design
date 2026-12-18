import React from "react";
import socialIconsImg from "../assets/image 40.png";
import footerRibbonBg from "../assets/Footer ribbon.png";

const Footer = () => {
  const exploreLinks = [
    { label: "Products", href: "#what-we-print", bold: false },
    { label: "Business Cards", href: "#business-cards", bold: false },
    { label: "Flyers & Brochures", href: "#flyers", bold: true },
    { label: "Signs & Banners", href: "#banners", bold: true }
  ];

  const supportLinks = [
    { label: "How It Works", href: "#how-it-works", bold: false },
    { label: "Artwork Guidelines", href: "#artwork-guidelines", bold: false },
    { label: "Shipping", href: "#shipping", bold: true },
    { label: "Contact Us", href: "#contact", bold: false }
  ];

  return (
    <>
      <style>{`
        .pmd-footer {
          width: 100%;
          background: #ffffff;
          border-top: 1px solid #f3f4f6;
          overflow: hidden;
        }
        .pmd-footer-main {
          max-width: 1200px;
          margin: 0 auto;
          padding: 64px 24px 48px;
          display: grid;
          grid-template-columns: 1.4fr 1fr 1fr;
          gap: 48px;
          align-items: start;
        }
        .pmd-footer-logo {
          font-size: 26px;
          font-weight: 900;
          line-height: 1.05;
          letter-spacing: -0.5px;
          color: #0b1320;
          margin-bottom: 18px;
          text-transform: uppercase;
        }
        .pmd-footer-logo span {
          display: block;
          color: #f97316;
        }
        .pmd-footer-tagline {
          font-size: 14.5px;
          color: #4b5563;
          line-height: 1.55;
          max-width: 290px;
          margin-bottom: 22px;
        }
        .pmd-footer-tagline strong {
          color: #1f2937;
          font-weight: 700;
        }
        .pmd-social-img-wrap {
          display: inline-block;
          transition: transform 0.3s ease;
        }
        .pmd-social-img-wrap:hover {
          transform: translateY(-2px);
        }
        .pmd-social-img {
          height: 44px;
          width: auto;
          object-fit: contain;
          display: block;
        }
        .pmd-footer-col-title {
          font-size: 19px;
          font-weight: 800;
          color: #0b1320;
          margin-bottom: 20px;
        }
        .pmd-footer-list {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 14px;
        }
        .pmd-footer-link {
          display: flex;
          align-items: center;
          justify-content: space-between;
          max-width: 230px;
          text-decoration: none;
          color: #374151;
          font-size: 15px;
          font-weight: 500;
          transition: color 0.25s ease, transform 0.25s ease;
        }
        .pmd-footer-link.bold {
          color: #0b1320;
          font-weight: 700;
        }
        .pmd-footer-link:hover {
          color: #f97316;
          transform: translateX(4px);
        }
        .pmd-footer-chevron {
          color: #f97316;
          font-size: 18px;
          line-height: 1;
          font-weight: 700;
          transition: transform 0.25s ease;
        }
        .pmd-footer-link:hover .pmd-footer-chevron {
          transform: translateX(3px);
        }
        .pmd-footer-bottom {
          width: 100%;
          min-height: 78px;
          background-image: url("${footerRibbonBg}");
          background-size: cover;
          background-position: bottom center;
          background-repeat: no-repeat;
          display: flex;
          align-items: center;
          border-top: 1px solid #fff3ea;
        }
        .pmd-footer-bottom-inner {
          max-width: 1200px;
          width: 100%;
          margin: 0 auto;
          padding: 18px 24px;
        }
        .pmd-copyright {
          font-size: 13.5px;
          color: #4b5563;
          font-weight: 500;
          margin: 0;
        }

        /* Laptop (<= 1024px) */
        @media (max-width: 1024px) {
          .pmd-footer-main {
            gap: 36px;
            padding: 56px 24px 40px;
          }
          .pmd-footer-link {
            max-width: 200px;
          }
        }

        /* Tablet (<= 820px) */
        @media (max-width: 820px) {
          .pmd-footer-main {
            grid-template-columns: 1fr 1fr;
            gap: 36px 28px;
            padding: 48px 20px 36px;
          }
          .pmd-footer-brand {
            grid-column: 1 / -1;
          }
          .pmd-footer-tagline {
            max-width: 100%;
          }
          .pmd-footer-link {
            max-width: 100%;
          }
        }

        /* Mobile Large & Medium (<= 560px) */
        @media (max-width: 560px) {
          .pmd-footer-main {
            grid-template-columns: 1fr;
            gap: 32px;
            padding: 40px 16px 32px;
          }
          .pmd-footer-logo {
            font-size: 23px;
          }
          .pmd-footer-col-title {
            font-size: 17px;
            margin-bottom: 14px;
          }
          .pmd-footer-bottom-inner {
            padding: 16px;
            text-align: center;
          }
          .pmd-copyright {
            font-size: 12.5px;
          }
        }

        /* Mobile Small (<= 380px) */
        @media (max-width: 380px) {
          .pmd-footer-logo {
            font-size: 21px;
          }
          .pmd-footer-tagline {
            font-size: 13.5px;
          }
          .pmd-social-img {
            height: 38px;
          }
          .pmd-footer-link {
            font-size: 14px;
          }
          .pmd-copyright {
            font-size: 11.5px;
          }
        }
      `}</style>

      <footer className="pmd-footer">
        <div className="pmd-footer-main">
          {/* Brand Column */}
          <div className="pmd-footer-brand animate-fade-up">
            <div className="pmd-footer-logo">
              PRINT MY
              <span>DESIGN.</span>
            </div>
            <p className="pmd-footer-tagline">
              Your ideas deserve to be seen. Create,{" "}
              <strong>customize and print with confidence.</strong>
            </p>
            <div className="pmd-social-img-wrap">
              <img
                src={socialIconsImg}
                alt="Social Media Icons"
                className="pmd-social-img"
              />
            </div>
          </div>

          {/* Explore Column */}
          <div className="animate-fade-up animate-delay-1">
            <h3 className="pmd-footer-col-title">Explore</h3>
            <ul className="pmd-footer-list">
              {exploreLinks.map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.href}
                    className={`pmd-footer-link ${link.bold ? "bold" : ""}`}
                  >
                    <span>{link.label}</span>
                    <span className="pmd-footer-chevron" aria-hidden="true">
                      ›
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Column */}
          <div className="animate-fade-up animate-delay-2">
            <h3 className="pmd-footer-col-title">Support</h3>
            <ul className="pmd-footer-list">
              {supportLinks.map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.href}
                    className={`pmd-footer-link ${link.bold ? "bold" : ""}`}
                  >
                    <span>{link.label}</span>
                    <span className="pmd-footer-chevron" aria-hidden="true">
                      ›
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Ribbon & Copyright */}
        <div className="pmd-footer-bottom">
          <div className="pmd-footer-bottom-inner">
            <p className="pmd-copyright">
              © 2026 Print My Design LLC. All Rights Reserved.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;