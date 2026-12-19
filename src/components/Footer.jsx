import React from "react";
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

  const socialLinks = [
    {
      name: "Facebook",
      href: "#facebook",
      icon: (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
          <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
        </svg>
      )
    },
    {
      name: "Instagram",
      href: "#instagram",
      icon: (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      )
    },
    {
      name: "YouTube",
      href: "#youtube",
      icon: (
        <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden="true">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      )
    },
    {
      name: "LinkedIn",
      href: "#linkedin",
      icon: (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
        </svg>
      )
    }
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@700;800&display=swap');

        .pmd-footer {
          width: 100%;
          background: #ffffff;
          border-top: 1px solid #f1f5f9;
          overflow: hidden;
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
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
          font-family: 'Plus Jakarta Sans', 'Inter', sans-serif;
          font-size: 26px;
          font-weight: 800;
          line-height: 1.08;
          letter-spacing: -0.025em;
          color: #0f172a;
          margin-bottom: 18px;
          text-transform: uppercase;
        }
        .pmd-footer-logo span {
          display: block;
          color: #f97316;
        }
        .pmd-footer-tagline {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          font-size: 14.5px;
          font-weight: 400;
          color: #475569;
          line-height: 1.6;
          max-width: 290px;
          margin: 0 0 22px;
        }
        .pmd-footer-tagline strong {
          color: #0f172a;
          font-weight: 600;
        }

        /* سوشل میڈیا آئیکنز کا اسٹائل */
        .pmd-social-icons {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .pmd-social-icon-link {
          width: 42px;
          height: 42px;
          border-radius: 50%;
          background: #fff3ea;
          color: #0f172a;
          border: 1px solid rgba(249, 115, 22, 0.2);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          text-decoration: none;
          transition: transform 0.25s ease, background-color 0.25s ease, color 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
        }
        .pmd-social-icon-link:hover {
          background: #f97316;
          color: #ffffff;
          border-color: #f97316;
          transform: translateY(-3px);
          box-shadow: 0 8px 18px rgba(249, 115, 22, 0.26);
        }

        .pmd-footer-col-title {
          font-family: 'Plus Jakarta Sans', 'Inter', sans-serif;
          font-size: 19px;
          font-weight: 800;
          color: #0f172a;
          letter-spacing: -0.015em;
          margin: 0 0 20px;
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
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          display: flex;
          align-items: center;
          justify-content: space-between;
          max-width: 230px;
          text-decoration: none;
          color: #475569;
          font-size: 15px;
          font-weight: 500;
          transition: color 0.25s ease, transform 0.25s ease;
        }
        .pmd-footer-link.bold {
          color: #0f172a;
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
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          font-size: 13.5px;
          color: #475569;
          font-weight: 500;
          margin: 0;
        }

        /* 1. Laptop (1025px - 1280px) */
        @media (min-width: 1025px) and (max-width: 1280px) {
          .pmd-footer-main { gap: 36px; padding: 56px 24px 42px; }
          .pmd-footer-logo { font-size: 24px; }
          .pmd-footer-col-title { font-size: 18px; }
          .pmd-footer-link { max-width: 205px; font-size: 14.5px; }
        }

        /* 2. Tablet (768px - 1024px) */
        @media (min-width: 768px) and (max-width: 1024px) {
          .pmd-footer-main { grid-template-columns: 1fr 1fr; gap: 36px 28px; padding: 48px 24px 36px; }
          .pmd-footer-brand { grid-column: 1 / -1; }
          .pmd-footer-tagline { max-width: 100%; }
          .pmd-footer-link { max-width: 100%; }
        }

        /* 3. Mobile Large (415px - 767px) */
        @media (min-width: 415px) and (max-width: 767px) {
          .pmd-footer-main { grid-template-columns: 1fr; gap: 32px; padding: 42px 18px 32px; }
          .pmd-footer-logo { font-size: 23px; }
          .pmd-footer-tagline { font-size: 14px; max-width: 100%; }
          .pmd-footer-col-title { font-size: 17.5px; margin-bottom: 14px; }
          .pmd-footer-link { max-width: 100%; font-size: 14.5px; }
          .pmd-footer-bottom-inner { padding: 16px 18px; text-align: center; }
          .pmd-copyright { font-size: 12.8px; }
        }

        /* 4. Mobile Medium (361px - 414px) */
        @media (min-width: 361px) and (max-width: 414px) {
          .pmd-footer-main { grid-template-columns: 1fr; gap: 28px; padding: 36px 14px 28px; }
          .pmd-footer-logo { font-size: 22px; }
          .pmd-footer-tagline { font-size: 13.5px; max-width: 100%; }
          .pmd-social-icon-link { width: 38px; height: 38px; }
          .pmd-footer-col-title { font-size: 17px; margin-bottom: 12px; }
          .pmd-footer-link { max-width: 100%; font-size: 14px; }
          .pmd-footer-bottom-inner { padding: 14px 14px; text-align: center; }
          .pmd-copyright { font-size: 12px; }
        }

        /* 5. Mobile Small (<= 360px) */
        @media (max-width: 360px) {
          .pmd-footer-main { grid-template-columns: 1fr; gap: 24px; padding: 32px 10px 24px; }
          .pmd-footer-logo { font-size: 20px; }
          .pmd-footer-tagline { font-size: 13px; max-width: 100%; margin-bottom: 18px; }
          .pmd-social-icons { gap: 10px; }
          .pmd-social-icon-link { width: 36px; height: 36px; }
          .pmd-footer-col-title { font-size: 16px; margin-bottom: 12px; }
          .pmd-footer-list { gap: 12px; }
          .pmd-footer-link { max-width: 100%; font-size: 13.5px; }
          .pmd-footer-bottom-inner { padding: 14px 10px; text-align: center; }
          .pmd-copyright { font-size: 11.5px; }
        }
      `}</style>

      <footer id="contact" className="pmd-footer">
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
            <div className="pmd-social-icons" aria-label="Social Media Links">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  aria-label={social.name}
                  className="pmd-social-icon-link"
                >
                  {social.icon}
                </a>
              ))}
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