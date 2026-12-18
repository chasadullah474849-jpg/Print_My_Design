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
        .hero-wrapper {
          width: 100%;
          min-height: 100vh;
          position: relative;
          background-image: url("${heroBg}");
          background-size: cover;
          background-position: right center;
          background-repeat: no-repeat;
          display: flex;
          flex-direction: column;
          padding: 20px 24px 60px;
          overflow: hidden;
        }

        /* Floating Glass Pill Navbar (Same as original) */
        .navbar-outer {
          max-width: 1260px;
          width: 100%;
          margin: 0 auto;
          position: relative;
          z-index: 100;
        }
        .navbar {
          width: 100%;
          background: rgba(255, 250, 246, 0.45);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.78);
          border-radius: 999px;
          padding: 10px 12px 10px 28px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          box-shadow: 0 8px 30px rgba(249, 115, 22, 0.06);
          position: relative;
        }
        .nav-logo {
          font-size: 20px;
          font-weight: 900;
          letter-spacing: -0.4px;
          color: #0b1320;
          text-decoration: none;
          white-space: nowrap;
        }
        .nav-logo span {
          color: #f97316;
        }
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
        .nav-links a:hover {
          color: #f97316;
        }
        .nav-actions {
          display: flex;
          align-items: center;
          gap: 16px;
          position: relative;
        }
        .nav-icon-btn {
          background: none;
          border: none;
          font-size: 18px;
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
          line-height: 1;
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
        }

        /* Search Dropdown */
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
          animation: dropFade 0.2s ease-out;
        }
        @keyframes dropFade {
          from {
            opacity: 0;
            transform: translateY(-8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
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
          color: #111827;
        }
        .search-clear-btn {
          background: none;
          border: none;
          color: #9ca3af;
          font-size: 14px;
          cursor: pointer;
          padding: 0 2px;
        }
        .search-clear-btn:hover {
          color: #111827;
        }
        .search-results {
          display: flex;
          flex-direction: column;
          gap: 6px;
          max-height: 220px;
          overflow-y: auto;
        }
        .search-result-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 10px 12px;
          border-radius: 10px;
          text-decoration: none;
          color: #111827;
          transition: background 0.2s ease;
        }
        .search-result-item:hover {
          background: #fff3ea;
        }
        .search-result-name {
          font-size: 14px;
          font-weight: 600;
          color: #0b1320;
        }
        .search-result-cat {
          font-size: 12px;
          color: #6b7280;
        }
        .search-empty {
          text-align: center;
          font-size: 13.5px;
          color: #6b7280;
          padding: 16px 8px;
        }

        /* Cart Dropdown */
        .cart-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-bottom: 12px;
          border-bottom: 1px solid #f3f4f6;
          margin-bottom: 12px;
        }
        .cart-title {
          font-size: 15px;
          font-weight: 800;
          color: #0b1320;
        }
        .cart-close-btn {
          background: none;
          border: none;
          font-size: 16px;
          color: #6b7280;
          cursor: pointer;
        }
        .cart-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
          max-height: 220px;
          overflow-y: auto;
        }
        .cart-item {
          background: #fff9f5;
          border: 1px solid #ffedd5;
          border-radius: 12px;
          padding: 12px;
          display: flex;
          justify-content: space-between;
          gap: 10px;
        }
        .cart-item-name {
          font-size: 14px;
          font-weight: 700;
          color: #0b1320;
          margin-bottom: 2px;
        }
        .cart-item-details {
          font-size: 12px;
          color: #6b7280;
          margin-bottom: 8px;
        }
        .cart-qty-row {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .qty-btn {
          width: 24px;
          height: 24px;
          border-radius: 6px;
          border: 1px solid #fed7aa;
          background: #ffffff;
          color: #0b1320;
          font-weight: 700;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .qty-btn:hover {
          background: #f97316;
          color: #ffffff;
          border-color: #f97316;
        }
        .cart-item-right {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          justify-content: space-between;
        }
        .cart-item-price {
          font-size: 14px;
          font-weight: 800;
          color: #f97316;
        }
        .cart-remove-btn {
          background: none;
          border: none;
          font-size: 12px;
          color: #9ca3af;
          cursor: pointer;
          text-decoration: underline;
        }
        .cart-remove-btn:hover {
          color: #ef4444;
        }
        .cart-footer {
          margin-top: 14px;
          padding-top: 12px;
          border-top: 1px solid #f3f4f6;
        }
        .cart-total-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 15px;
          font-weight: 800;
          color: #0b1320;
          margin-bottom: 12px;
        }
        .cart-checkout-btn {
          width: 100%;
          background: #f97316;
          color: #ffffff;
          border: none;
          padding: 11px 16px;
          border-radius: 999px;
          font-size: 14px;
          font-weight: 700;
          cursor: pointer;
        }
        .cart-checkout-btn:hover {
          background: #ea580c;
        }
        .cart-empty {
          text-align: center;
          padding: 20px 10px;
          font-size: 13.5px;
          color: #6b7280;
        }

        /* Hero Content Area */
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
          max-width: 540px;
          z-index: 2;
        }
        .hero-badge {
          display: inline-block;
          background: #ffffff;
          color: #111827;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 0.8px;
          text-transform: uppercase;
          padding: 8px 18px;
          border-radius: 999px;
          margin-bottom: 24px;
          box-shadow: 0 4px 14px rgba(0, 0, 0, 0.04);
        }
        .hero-title {
          font-size: 56px;
          font-weight: 800;
          line-height: 1.1;
          color: #111827;
          margin-bottom: 22px;
          letter-spacing: -1px;
        }
        .hero-title span {
          color: #f97316;
        }
        .hero-desc {
          font-size: 16px;
          line-height: 1.6;
          color: #4b5563;
          max-width: 430px;
          margin-bottom: 34px;
        }
        .hero-buttons {
          display: flex;
          gap: 16px;
          flex-wrap: wrap;
        }
        .hero-btn-primary {
          background: #f97316;
          color: #ffffff;
          border: none;
          padding: 15px 30px;
          border-radius: 999px;
          font-size: 15px;
          font-weight: 600;
          cursor: pointer;
        }
        .hero-btn-secondary {
          background: transparent;
          color: #111827;
          border: 1.5px solid #374151;
          padding: 15px 30px;
          border-radius: 999px;
          font-size: 15px;
          font-weight: 600;
          cursor: pointer;
        }

        /* Laptop (<= 1100px) */
        @media (max-width: 1100px) {
          .hero-title {
            font-size: 46px;
          }
          .nav-links {
            gap: 18px;
          }
        }

        /* Tablet (<= 900px) */
        @media (max-width: 900px) {
          .navbar {
            padding: 12px 20px;
          }
          .nav-links,
          .nav-cta-btn {
            display: none;
          }
          .nav-actions {
            gap: 8px;
            margin-left: auto;
            margin-right: 10px;
          }
          .mobile-toggle {
            display: block;
          }
          .nav-links.active {
            display: flex;
            flex-direction: column;
            position: absolute;
            top: 68px;
            left: 0;
            width: 100%;
            background: rgba(255, 255, 255, 0.98);
            padding: 24px;
            border-radius: 20px;
            box-shadow: 0 14px 30px rgba(0, 0, 0, 0.1);
            gap: 18px;
          }
          .nav-dropdown {
            right: -42px;
            width: 300px;
          }
          .hero-wrapper {
            min-height: auto;
            background-position: 75% center;
          }
          .hero-content {
            background: rgba(255, 245, 238, 0.78);
            backdrop-filter: blur(6px);
            padding: 28px;
            border-radius: 20px;
          }
          .hero-title {
            font-size: 40px;
          }
        }

        /* Mobile Large & Medium (<= 600px) */
        @media (max-width: 600px) {
          .hero-wrapper {
            padding: 14px 16px 40px;
            background-position: 70% bottom;
          }
          .nav-dropdown {
            position: fixed;
            top: 76px;
            left: 16px;
            right: 16px;
            width: auto;
          }
          .hero-content {
            padding: 22px 18px;
            max-width: 100%;
          }
          .hero-title {
            font-size: 32px;
          }
          .hero-desc {
            font-size: 14px;
          }
          .hero-buttons {
            flex-direction: column;
          }
          .hero-btn-primary,
          .hero-btn-secondary {
            width: 100%;
            text-align: center;
          }
        }

        /* Mobile Small (<= 380px) */
        @media (max-width: 380px) {
          .nav-logo {
            font-size: 16px;
          }
          .hero-title {
            font-size: 27px;
          }
          .hero-badge {
            font-size: 10px;
            padding: 6px 12px;
          }
        }
      `}</style>

      <div className="hero-wrapper">
        {/* Floating Glass Navbar Inside Hero */}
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
              {/* Search Button */}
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

              {/* Cart Button with Live Number Badge */}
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

              {/* Working Search Dropdown */}
              {searchOpen && (
                <div className="nav-dropdown">
                  <div className="search-input-wrap">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="11" cy="11" r="8"></circle>
                      <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                    </svg>
                    <input
                      ref={searchInputRef}
                      type="text"
                      className="search-input"
                      placeholder="Search cards, flyers, banners..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        className="search-clear-btn"
                        onClick={() => setSearchQuery("")}
                        aria-label="Clear search"
                      >
                        ✕
                      </button>
                    )}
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
                      <div className="search-empty">
                        No products found for "{searchQuery}".
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Working Cart Dropdown */}
              {cartOpen && (
                <div className="nav-dropdown">
                  <div className="cart-header">
                    <span className="cart-title">Your Cart ({totalCount})</span>
                    <button
                      type="button"
                      className="cart-close-btn"
                      onClick={() => setCartOpen(false)}
                      aria-label="Close cart"
                    >
                      ✕
                    </button>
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
                                <button
                                  type="button"
                                  className="qty-btn"
                                  onClick={() => updateQty(item.id, -1)}
                                  aria-label="Decrease quantity"
                                >
                                  −
                                </button>
                                <span style={{ fontSize: "13px", fontWeight: 700 }}>
                                  {item.qty}
                                </span>
                                <button
                                  type="button"
                                  className="qty-btn"
                                  onClick={() => updateQty(item.id, 1)}
                                  aria-label="Increase quantity"
                                >
                                  +
                                </button>
                              </div>
                            </div>
                            <div className="cart-item-right">
                              <span className="cart-item-price">
                                ${(item.price * item.qty).toFixed(2)}
                              </span>
                              <button
                                type="button"
                                className="cart-remove-btn"
                                onClick={() => removeItem(item.id)}
                              >
                                Remove
                              </button>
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

        {/* Hero Content */}
        <section className="hero-section">
          <div className="hero-content animate-fade-up">
            <span className="hero-badge">YOUR IDEAS. BEAUTIFULLY PRINTED.</span>
            <h1 className="hero-title">
              Make Your <span>Design Stand Out.</span> We'll Make It Print.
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