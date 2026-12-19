import React, { useState, useRef, useEffect } from "react";
import heroBg from "../assets/image 41.png";

const SEARCH_ITEMS = [
  { name: "Business Cards", category: "Brand Identity", href: "#what-we-print" },
  { name: "Flyers & Brochures", category: "Marketing Materials", href: "#what-we-print" },
  { name: "Stickers & Labels", category: "Custom Branding", href: "#our-work" },
  { name: "Signs & Banners", category: "Large Format", href: "#our-work" },
  { name: "Custom Posters", category: "Large Format", href: "#what-we-print" },
  { name: "Stationery & Letterheads", category: "Brand Identity", href: "#our-work" }
];

const Hero = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "Business Cards (Matte)",
      details: "500 pcs • Standard 3.5\" × 2\"",
      price: 29.0,
      qty: 1
    }
  ]);

  const searchInputRef = useRef(null);
  const navActionsRef = useRef(null);

  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [searchOpen]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (navActionsRef.current && !navActionsRef.current.contains(e.target)) {
        setSearchOpen(false);
        setCartOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filteredResults = SEARCH_ITEMS.filter(
    (item) =>
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalCount = cartItems.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);

  const updateQty = (id, delta) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const removeItem = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const toggleSearch = () => {
    setSearchOpen((prev) => !prev);
    setCartOpen(false);
    setMenuOpen(false);
  };

  const toggleCart = () => {
    setCartOpen((prev) => !prev);
    setSearchOpen(false);
    setMenuOpen(false);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@700;800&display=swap');

        * {
          box-sizing: border-box;
        }

        /* =========================================================
           BASE / DESKTOP (> 1280px)
           ========================================================= */
        .hero-wrapper {
          width: 100%;
          min-height: 100vh;
          position: relative;
          background-color: #fff6ef;
          background-image: url("${heroBg}");
          background-size: cover;
          background-position: right center;
          background-repeat: no-repeat;
          display: flex;
          flex-direction: column;
          padding: 20px 24px 60px;
          overflow: hidden;
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
        }

        /* Floating Glass Pill Navbar */
        .navbar-outer {
          max-width: 1260px;
          width: 100%;
          margin: 0 auto;
          position: relative;
          z-index: 100;
        }
        .navbar {
          width: 100%;
          background: rgba(255, 250, 246, 0.62);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.85);
          border-radius: 999px;
          padding: 10px 12px 10px 28px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          box-shadow: 0 8px 30px rgba(249, 115, 22, 0.06);
          position: relative;
        }
        .nav-logo {
          font-family: 'Plus Jakarta Sans', 'Inter', sans-serif;
          font-size: 20px;
          font-weight: 800;
          letter-spacing: -0.4px;
          color: #0b1320;
          text-decoration: none;
          white-space: nowrap;
        }
        .nav-logo span { color: #f97316; }
        .nav-links {
          display: flex;
          align-items: center;
          gap: 30px;
          list-style: none;
          margin: 0;
          padding: 0;
        }
        .nav-links a {
          text-decoration: none;
          color: #111827;
          font-size: 14.5px;
          font-weight: 500;
          transition: color 0.2s ease;
          white-space: nowrap;
        }
        .nav-links a:hover { color: #f97316; }
        .nav-actions {
          display: flex;
          align-items: center;
          gap: 14px;
          position: relative;
        }
        .nav-icon-btn {
          background: none;
          border: none;
          cursor: pointer;
          color: #0b1320;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          transition: background 0.2s ease, color 0.2s ease;
        }
        .nav-icon-btn:hover {
          background: rgba(255, 255, 255, 0.7);
          color: #f97316;
        }
        .cart-badge {
          position: absolute;
          top: 2px;
          right: 1px;
          min-width: 16px;
          height: 16px;
          padding: 0 4px;
          background: #f97316;
          color: #ffffff;
          font-size: 10px;
          font-weight: 800;
          border-radius: 999px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1.5px solid #ffffff;
        }
        .nav-cta-btn {
          background: #f97316;
          color: #ffffff;
          border: none;
          padding: 12px 24px;
          border-radius: 999px;
          font-size: 14px;
          font-weight: 700;
          cursor: pointer;
          white-space: nowrap;
          box-shadow: 0 6px 18px rgba(249, 115, 22, 0.28);
          transition: transform 0.2s ease, background 0.2s ease;
        }
        .nav-cta-btn:hover {
          background: #ea580c;
          transform: translateY(-1px);
        }
        .mobile-toggle {
          display: none;
          background: none;
          border: none;
          font-size: 24px;
          cursor: pointer;
          color: #111827;
          padding: 4px;
        }

        /* Dropdowns */
        .nav-dropdown {
          position: absolute;
          top: calc(100% + 14px);
          right: 0;
          width: 340px;
          background: #ffffff;
          border: 1px solid #f3f4f6;
          border-radius: 20px;
          box-shadow: 0 18px 45px rgba(15, 23, 42, 0.12);
          padding: 16px;
          z-index: 200;
        }
        .search-input-wrap {
          display: flex;
          align-items: center;
          gap: 10px;
          background: #fff9f5;
          border: 1.5px solid #fed7aa;
          border-radius: 12px;
          padding: 10px 14px;
          margin-bottom: 12px;
        }
        .search-input {
          border: none;
          background: transparent;
          outline: none;
          width: 100%;
          font-size: 14px;
        }
        .search-results { display: flex; flex-direction: column; gap: 6px; max-height: 220px; overflow-y: auto; }
        .search-result-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 10px 12px;
          border-radius: 10px;
          text-decoration: none;
          color: #111827;
        }
        .search-result-item:hover { background: #fff3ea; }
        .search-result-name { font-size: 14px; font-weight: 600; }
        .search-result-cat { font-size: 12px; color: #6b7280; }
        .search-empty { text-align: center; font-size: 13.5px; color: #6b7280; padding: 16px 8px; }

        .cart-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-bottom: 12px;
          border-bottom: 1px solid #f3f4f6;
          margin-bottom: 12px;
        }
        .cart-title { font-size: 15px; font-weight: 800; color: #0b1320; }
        .cart-close-btn { background: none; border: none; font-size: 16px; color: #6b7280; cursor: pointer; }
        .cart-list { display: flex; flex-direction: column; gap: 12px; max-height: 220px; overflow-y: auto; }
        .cart-item {
          background: #fff9f5;
          border: 1px solid #ffedd5;
          border-radius: 12px;
          padding: 12px;
          display: flex;
          justify-content: space-between;
          gap: 10px;
        }
        .cart-item-name { font-size: 14px; font-weight: 700; color: #0b1320; }
        .cart-item-details { font-size: 12px; color: #6b7280; margin-bottom: 8px; }
        .cart-qty-row { display: flex; align-items: center; gap: 8px; }
        .qty-btn {
          width: 24px; height: 24px; border-radius: 6px; border: 1px solid #fed7aa;
          background: #fff; font-weight: 700; cursor: pointer;
        }
        .cart-item-right { display: flex; flex-direction: column; align-items: flex-end; justify-content: space-between; }
        .cart-item-price { font-size: 14px; font-weight: 800; color: #f97316; }
        .cart-remove-btn { background: none; border: none; font-size: 12px; color: #9ca3af; cursor: pointer; text-decoration: underline; }
        .cart-footer { margin-top: 14px; padding-top: 12px; border-top: 1px solid #f3f4f6; }
        .cart-total-row { display: flex; justify-content: space-between; font-size: 15px; font-weight: 800; margin-bottom: 12px; }
        .cart-checkout-btn {
          width: 100%; background: #f97316; color: #fff; border: none;
          padding: 11px 16px; border-radius: 999px; font-size: 14px; font-weight: 700; cursor: pointer;
        }
        .cart-empty { text-align: center; padding: 20px 10px; font-size: 13.5px; color: #6b7280; }

        /* Hero Section */
        .hero-section {
          flex: 1;
          display: flex;
          align-items: center;
          max-width: 1260px;
          width: 100%;
          margin: 0 auto;
          padding-top: 40px;
        }
        .hero-content {
          max-width: 580px;
          z-index: 2;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }
        .hero-badge {
          display: inline-block;
          background: rgba(255, 255, 255, 0.92);
          color: #1e293b;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          padding: 7px 16px;
          border-radius: 999px;
          border: 1px solid rgba(249, 115, 22, 0.22);
          margin-bottom: 20px;
          box-shadow: 0 4px 14px rgba(15, 23, 42, 0.04);
        }
        .hero-title {
          font-family: 'Plus Jakarta Sans', 'Inter', sans-serif;
          font-size: 50px;
          font-weight: 800;
          line-height: 1.16;
          color: #0f172a;
          margin: 0 0 18px 0;
          letter-spacing: -0.025em;
        }
        .hero-title span { color: #f97316; }
        .hero-desc {
          font-size: 16.5px;
          font-weight: 400;
          line-height: 1.65;
          color: #334155;
          max-width: 460px;
          margin: 0 0 30px 0;
        }
        .hero-buttons { display: flex; gap: 14px; flex-wrap: wrap; }
        .hero-btn-primary {
          background: #f97316; color: #ffffff; border: none; padding: 14px 30px;
          border-radius: 999px; font-size: 15px; font-weight: 600; cursor: pointer;
          box-shadow: 0 8px 20px rgba(249, 115, 22, 0.25);
          transition: transform 0.2s ease, background 0.2s ease;
        }
        .hero-btn-primary:hover { background: #ea580c; transform: translateY(-1px); }
        .hero-btn-secondary {
          background: rgba(255, 255, 255, 0.72); color: #0f172a; border: 1.5px solid #cbd5e1;
          padding: 14px 30px; border-radius: 999px; font-size: 15px; font-weight: 600; cursor: pointer;
          transition: border-color 0.2s ease, color 0.2s ease, background 0.2s ease;
        }
        .hero-btn-secondary:hover {
          border-color: #f97316;
          color: #f97316;
          background: #ffffff;
        }

        /* =========================================================
           1. LAPTOP (1025px - 1280px)
           ========================================================= */
        @media (min-width: 1025px) and (max-width: 1280px) {
          .hero-wrapper {
            background-size: cover;
            background-position: 86% center;
            padding: 18px 24px 50px;
          }
          .nav-links { gap: 22px; }
          .hero-content { max-width: 520px; }
          .hero-title { font-size: 44px; line-height: 1.18; }
          .hero-desc { font-size: 15.5px; max-width: 420px; }
          .hero-btn-primary, .hero-btn-secondary { padding: 12px 26px; font-size: 14.5px; }
        }

        /* =========================================================
           2. TABLET (768px - 1024px)
           ========================================================= */
        @media (min-width: 768px) and (max-width: 1024px) {
          .hero-wrapper {
            min-height: 580px;
            background-size: cover;
            background-position: 78% center;
            padding: 16px 24px 44px;
          }
          .navbar { padding: 10px 18px; }
          .nav-links, .nav-cta-btn { display: none; }
          .nav-actions { margin-left: auto; margin-right: 10px; gap: 10px; }
          .mobile-toggle { display: block; }
          .nav-links.active {
            display: flex; flex-direction: column; position: absolute; top: 68px; left: 0; width: 100%;
            background: rgba(255, 255, 255, 0.97); padding: 22px; border-radius: 20px;
            box-shadow: 0 14px 30px rgba(0, 0, 0, 0.1); gap: 16px;
          }
          .hero-section { padding-top: 30px; justify-content: center; }
          .hero-content {
            max-width: 500px;
            align-items: center;
            text-align: center;
            background: rgba(255, 250, 246, 0.62);
            backdrop-filter: blur(8px);
            -webkit-backdrop-filter: blur(8px);
            border: 1px solid rgba(255, 255, 255, 0.72);
            padding: 30px 28px;
            border-radius: 24px;
            box-shadow: 0 12px 32px rgba(15, 23, 42, 0.06);
          }
          .hero-badge { font-size: 10.5px; padding: 6px 15px; margin-bottom: 16px; }
          .hero-title { font-size: 36px; line-height: 1.2; margin-bottom: 14px; }
          .hero-desc { font-size: 14.5px; max-width: 410px; margin-bottom: 24px; color: #1e293b; }
          .hero-buttons { justify-content: center; gap: 12px; }
          .hero-btn-primary, .hero-btn-secondary { padding: 12px 24px; font-size: 14px; }
        }

        /* =========================================================
           3. MOBILE LARGE (415px - 767px)  [425px وغیرہ کے لیے]
           ========================================================= */
        @media (min-width: 415px) and (max-width: 767px) {
          .hero-wrapper {
            min-height: 520px;
            background-size: cover;
            background-position: 74% center;
            padding: 14px 16px 36px;
          }
          .nav-logo { font-size: 18px; }
          .navbar { padding: 10px 16px; }
          .nav-links, .nav-cta-btn { display: none; }
          .nav-actions { margin-left: auto; margin-right: 8px; gap: 6px; }
          .mobile-toggle { display: block; font-size: 22px; }
          .nav-links.active {
            display: flex; flex-direction: column; position: absolute; top: 62px; left: 0; width: 100%;
            background: rgba(255, 255, 255, 0.97); padding: 20px; border-radius: 18px; gap: 14px;
            box-shadow: 0 12px 28px rgba(0, 0, 0, 0.1);
          }
          .nav-dropdown { position: fixed; top: 74px; left: 16px; right: 16px; width: auto; }
          .hero-section { padding-top: 26px; justify-content: center; }
          .hero-content {
            width: 100%;
            max-width: 390px;
            align-items: center;
            text-align: center;
            background: rgba(255, 250, 246, 0.60);
            backdrop-filter: blur(8px);
            -webkit-backdrop-filter: blur(8px);
            border: 1px solid rgba(255, 255, 255, 0.68);
            padding: 26px 20px;
            border-radius: 22px;
            box-shadow: 0 10px 26px rgba(15, 23, 42, 0.05);
          }
          .hero-badge { font-size: 9.8px; padding: 5.5px 13px; margin-bottom: 14px; letter-spacing: 0.1em; }
          .hero-title { font-size: 30px; line-height: 1.22; margin-bottom: 12px; }
          .hero-desc { font-size: 13.8px; line-height: 1.58; margin-bottom: 20px; color: #1e293b; }
          .hero-buttons { flex-direction: column; width: 100%; gap: 10px; }
          .hero-btn-primary, .hero-btn-secondary { width: 100%; padding: 12px 20px; font-size: 14px; }
        }

        /* =========================================================
           4. MOBILE MEDIUM (361px - 414px)  [375px وغیرہ کے لیے مکمل فکس]
           ========================================================= */
        @media (min-width: 361px) and (max-width: 414px) {
          .hero-wrapper {
            min-height: 490px;
            background-size: auto 100%;
            background-position: 70% center;
            padding: 12px 14px 30px;
          }
          .nav-logo { font-size: 16.5px; }
          .navbar { padding: 8px 14px; }
          .nav-links, .nav-cta-btn { display: none; }
          .nav-actions { margin-left: auto; margin-right: 6px; gap: 4px; }
          .nav-icon-btn { width: 34px; height: 34px; }
          .mobile-toggle { display: block; font-size: 21px; }
          .nav-links.active {
            display: flex; flex-direction: column; position: absolute; top: 58px; left: 0; width: 100%;
            background: rgba(255, 255, 255, 0.97); padding: 18px; border-radius: 16px; gap: 12px;
            box-shadow: 0 12px 26px rgba(0, 0, 0, 0.1);
          }
          .nav-dropdown { position: fixed; top: 68px; left: 14px; right: 14px; width: auto; }
          .hero-section { padding-top: 22px; justify-content: center; }
          .hero-content {
            width: 100%;
            max-width: 345px;
            align-items: center;
            text-align: center;
            background: rgba(255, 250, 246, 0.58);
            backdrop-filter: blur(7px);
            -webkit-backdrop-filter: blur(7px);
            border: 1px solid rgba(255, 255, 255, 0.65);
            padding: 22px 16px;
            border-radius: 20px;
            box-shadow: 0 8px 24px rgba(15, 23, 42, 0.05);
          }
          .hero-badge { font-size: 9px; padding: 5px 12px; margin-bottom: 12px; letter-spacing: 0.09em; }
          .hero-title { font-size: 26px; line-height: 1.24; margin-bottom: 10px; }
          .hero-desc { font-size: 13px; line-height: 1.54; margin-bottom: 18px; color: #1e293b; }
          .hero-buttons { flex-direction: column; width: 100%; gap: 9px; }
          .hero-btn-primary, .hero-btn-secondary { width: 100%; padding: 11px 18px; font-size: 13.5px; }
        }

        /* =========================================================
           5. MOBILE SMALL (<= 360px)  [320px وغیرہ کے لیے]
           ========================================================= */
        @media (max-width: 360px) {
          .hero-wrapper {
            min-height: 450px;
            background-size: auto 92%;
            background-position: 68% bottom;
            padding: 10px 10px 24px;
          }
          .nav-logo { font-size: 15px; }
          .navbar { padding: 7px 11px; }
          .nav-links, .nav-cta-btn { display: none; }
          .nav-actions { margin-left: auto; margin-right: 4px; gap: 2px; }
          .nav-icon-btn { width: 31px; height: 31px; }
          .mobile-toggle { display: block; font-size: 20px; }
          .nav-links.active {
            display: flex; flex-direction: column; position: absolute; top: 54px; left: 0; width: 100%;
            background: rgba(255, 255, 255, 0.97); padding: 16px; border-radius: 14px; gap: 10px;
          }
          .nav-dropdown { position: fixed; top: 62px; left: 10px; right: 10px; width: auto; }
          .hero-section { padding-top: 18px; justify-content: center; }
          .hero-content {
            width: 100%;
            max-width: 100%;
            align-items: center;
            text-align: center;
            background: rgba(255, 250, 246, 0.56);
            backdrop-filter: blur(6px);
            -webkit-backdrop-filter: blur(6px);
            border: 1px solid rgba(255, 255, 255, 0.62);
            padding: 18px 13px;
            border-radius: 16px;
            box-shadow: 0 8px 20px rgba(15, 23, 42, 0.04);
          }
          .hero-badge { font-size: 8.4px; padding: 4.5px 10px; margin-bottom: 10px; letter-spacing: 0.07em; }
          .hero-title { font-size: 23px; line-height: 1.25; margin-bottom: 9px; }
          .hero-desc { font-size: 12.2px; line-height: 1.48; margin-bottom: 15px; color: #1e293b; }
          .hero-buttons { flex-direction: column; width: 100%; gap: 8px; }
          .hero-btn-primary, .hero-btn-secondary { width: 100%; padding: 10px 14px; font-size: 12.8px; }
        }
      `}</style>

      <div className="hero-wrapper">
        {/* Navbar */}
        <div className="navbar-outer animate-fade-down">
          <header className="navbar">
            <a href="#" className="nav-logo">
              PRINT MY DESIGN<span>.</span>
            </a>

            <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
              <li><a href="#what-we-print" onClick={() => setMenuOpen(false)}>Products</a></li>
              <li><a href="#who-its-for" onClick={() => setMenuOpen(false)}>Who It's For</a></li>
              <li><a href="#how-it-works" onClick={() => setMenuOpen(false)}>How It Works</a></li>
              <li><a href="#our-work" onClick={() => setMenuOpen(false)}>Our Work</a></li>
              <li><a href="#faq" onClick={() => setMenuOpen(false)}>Contact</a></li>
            </ul>

            <div className="nav-actions" ref={navActionsRef}>
              <button
                type="button"
                className="nav-icon-btn"
                title="Search"
                aria-label="Search"
                onClick={toggleSearch}
              >
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8"></circle>
                  <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                </svg>
              </button>

              <button
                type="button"
                className="nav-icon-btn"
                title="Cart"
                aria-label="Cart"
                onClick={toggleCart}
              >
                <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z"/>
                </svg>
                {totalCount > 0 && <span className="cart-badge">{totalCount}</span>}
              </button>

              <button type="button" className="nav-cta-btn btn-hover-effect">
                Start Your Design →
              </button>

              {searchOpen && (
                <div className="nav-dropdown">
                  <div className="search-input-wrap">
                    <input
                      ref={searchInputRef}
                      type="text"
                      className="search-input"
                      placeholder="Search cards, flyers, banners..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                  <div className="search-results">
                    {filteredResults.length > 0 ? (
                      filteredResults.map((item, idx) => (
                        <a
                          key={idx}
                          href={item.href}
                          className="search-result-item"
                          onClick={() => setSearchOpen(false)}
                        >
                          <div>
                            <div className="search-result-name">{item.name}</div>
                            <div className="search-result-cat">{item.category}</div>
                          </div>
                          <span style={{ color: "#f97316", fontWeight: 700 }}>→</span>
                        </a>
                      ))
                    ) : (
                      <div className="search-empty">No products found for "{searchQuery}".</div>
                    )}
                  </div>
                </div>
              )}

              {cartOpen && (
                <div className="nav-dropdown">
                  <div className="cart-header">
                    <span className="cart-title">Your Cart ({totalCount})</span>
                    <button type="button" className="cart-close-btn" onClick={() => setCartOpen(false)}>✕</button>
                  </div>
                  {cartItems.length > 0 ? (
                    <>
                      <div className="cart-list">
                        {cartItems.map((item) => (
                          <div key={item.id} className="cart-item">
                            <div>
                              <div className="cart-item-name">{item.name}</div>
                              <div className="cart-item-details">{item.details}</div>
                              <div className="cart-qty-row">
                                <button type="button" className="qty-btn" onClick={() => updateQty(item.id, -1)}>−</button>
                                <span style={{ fontSize: "13px", fontWeight: 700 }}>{item.qty}</span>
                                <button type="button" className="qty-btn" onClick={() => updateQty(item.id, 1)}>+</button>
                              </div>
                            </div>
                            <div className="cart-item-right">
                              <span className="cart-item-price">${(item.price * item.qty).toFixed(2)}</span>
                              <button type="button" className="cart-remove-btn" onClick={() => removeItem(item.id)}>Remove</button>
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="cart-footer">
                        <div className="cart-total-row">
                          <span>Subtotal</span>
                          <span>${totalPrice.toFixed(2)}</span>
                        </div>
                        <button
                          type="button"
                          className="cart-checkout-btn"
                          onClick={() => {
                            alert(`Proceeding to checkout ($${totalPrice.toFixed(2)})`);
                            setCartOpen(false);
                          }}
                        >
                          Checkout Now →
                        </button>
                      </div>
                    </>
                  ) : (
                    <div className="cart-empty">Your cart is empty.</div>
                  )}
                </div>
              )}
            </div>

            <button
              type="button"
              className="mobile-toggle"
              onClick={() => {
                setMenuOpen(!menuOpen);
                setSearchOpen(false);
                setCartOpen(false);
              }}
              aria-label="Toggle Menu"
            >
              {menuOpen ? "✕" : "☰"}
            </button>
          </header>
        </div>

        {/* Hero Section */}
        <section className="hero-section">
          <div className="hero-content animate-fade-up">
            <span className="hero-badge">YOUR IDEAS. BEAUTIFULLY PRINTED.</span>
            <h1 className="hero-title">
              Make Your <span>Design</span> <br />
              <span>Stand Out.</span> We'll <br />
              Make It Print.
            </h1>
            <p className="hero-desc">
              From business cards to banners, create professional print materials with easy online design tools.
            </p>
            <div className="hero-buttons">
              <button type="button" className="hero-btn-primary btn-hover-effect">
                Start Designing →
              </button>
              <button type="button" className="hero-btn-secondary btn-hover-effect">
                Explore Products
              </button>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Hero;