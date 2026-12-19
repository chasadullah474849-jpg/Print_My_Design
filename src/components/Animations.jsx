import React, { useEffect, useRef } from "react";

const Animations = () => {
  const progressBarRef = useRef(null);

  useEffect(() => {
    const isTouchDevice =
      "ontouchstart" in window || navigator.maxTouchPoints > 0;
    const cleanups = [];

    // 1. Auto-tag sections, headings, and paragraphs for Jitter-style text reveals
    const tagElements = () => {
      document.querySelectorAll("section").forEach((el) => {
        if (!el.classList.contains("pmd-section-ready")) {
          el.classList.add("pmd-section-ready");
        }
      });

      // Headings: Split-Reveal + Blur Spin/Lift
      document.querySelectorAll("h1, h2, h3").forEach((el) => {
        if (el.closest(".navbar") || el.classList.contains("pmd-text-ready")) return;
        el.classList.add("pmd-text-ready", "pmd-jitter-heading");
      });

      // Body & Eyebrows: Staggered snappy fade-up
      document.querySelectorAll("section p, .section-eyebrow").forEach((el) => {
        if (el.closest(".navbar") || el.classList.contains("pmd-text-ready")) return;
        el.classList.add("pmd-text-ready", "pmd-jitter-body");
      });
    };

    // 2. Auto-attach Jitter-style Image Stretch + Ambient Background Ripple/Glow
    const attachImageEffects = () => {
      document.querySelectorAll("img").forEach((img) => {
        if (
          img.closest(".navbar") ||
          img.dataset.pmdImgEnhanced ||
          (img.naturalWidth > 0 && img.naturalWidth < 60)
        ) {
          return;
        }
        img.dataset.pmdImgEnhanced = "true";

        const parent = img.parentElement;
        if (!parent) return;

        parent.classList.add("pmd-img-bg-host");
        img.classList.add("pmd-img-jitter");

        if (!isTouchDevice) {
          const onMove = (e) => {
            const rect = parent.getBoundingClientRect();
            const px = (e.clientX - rect.left) / rect.width;
            const py = (e.clientY - rect.top) / rect.height;
            const rx = (0.5 - py) * 6;
            const ry = (px - 0.5) * 6;

            parent.style.setProperty("--pmd-glow-x", `${(px * 100).toFixed(1)}%`);
            parent.style.setProperty("--pmd-glow-y", `${(py * 100).toFixed(1)}%`);
            img.style.transform = `perspective(900px) rotateX(${rx.toFixed(
              2
            )}deg) rotateY(${ry.toFixed(2)}deg) scale(1.04) translate3d(0, -4px, 0)`;
          };

          const onEnter = () => {
            parent.classList.add("pmd-img-active");
          };

          const onLeave = () => {
            parent.classList.remove("pmd-img-active");
            img.style.transform = "";
          };

          parent.addEventListener("mousemove", onMove);
          parent.addEventListener("mouseenter", onEnter);
          parent.addEventListener("mouseleave", onLeave);

          cleanups.push(() => {
            parent.removeEventListener("mousemove", onMove);
            parent.removeEventListener("mouseenter", onEnter);
            parent.removeEventListener("mouseleave", onLeave);
          });
        }
      });
    };

    // 3. Scroll Reveal Observer
    const revealSelector =
      ".pmd-section-ready, .pmd-text-ready, .animate-fade-up, .animate-scale-in, .animate-slide-left, .animate-slide-right, .jitter-stretch-text, .jitter-card-flip";

    const revealElement = (el) => {
      if (!el.classList.contains("in-view")) {
        el.classList.add("in-view");
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            revealElement(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.06,
        rootMargin: "0px 0px -20px 0px",
      }
    );

    const checkAndObserve = () => {
      document.querySelectorAll(revealSelector).forEach((el) => {
        if (el.classList.contains("in-view")) return;
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.96 && rect.bottom > 0) {
          revealElement(el);
        } else {
          observer.observe(el);
        }
      });
    };

    // 4. Scroll Progress Bar
    const onScroll = () => {
      checkAndObserve();
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      const progress = docHeight > 0 ? Math.min(1, scrollTop / docHeight) : 0;

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${progress})`;
      }
    };

    const initAll = () => {
      tagElements();
      attachImageEffects();
      checkAndObserve();
    };

    initAll();
    const t1 = setTimeout(initAll, 120);
    const t2 = setTimeout(initAll, 450);

    const mutationObserver = new MutationObserver(() => {
      initAll();
    });
    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    });

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      observer.disconnect();
      mutationObserver.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return (
    <>
      {/* Top Scroll Progress Bar */}
      <div className="pmd-scroll-progress-wrap" aria-hidden="true">
        <div className="pmd-scroll-progress-bar" ref={progressBarRef} />
      </div>

      <style>{`
        :root {
          --pmd-ease-jitter: cubic-bezier(0.16, 1, 0.3, 1);
          --pmd-ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        /* =========================================
           1. TOP SCROLL PROGRESS BAR
           ========================================= */
        .pmd-scroll-progress-wrap {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 3px;
          background: transparent;
          z-index: 9998;
          pointer-events: none;
        }
        .pmd-scroll-progress-bar {
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, #f97316 0%, #fb923c 60%, #fdba74 100%);
          transform-origin: left center;
          transform: scaleX(0);
          will-change: transform;
        }

        /* =========================================
           2. JITTER-STYLE TEXT ANIMATIONS
           ========================================= */

        /* Section Glide */
        .pmd-section-ready {
          opacity: 0;
          transform: translate3d(0, 28px, 0);
          transition:
            opacity 0.75s var(--pmd-ease-jitter),
            transform 0.75s var(--pmd-ease-jitter);
          will-change: opacity, transform;
        }
        .pmd-section-ready.in-view {
          opacity: 1 !important;
          transform: translate3d(0, 0, 0) !important;
        }

        /* Jitter "Blurry Split Reveal" Heading */
        .pmd-jitter-heading {
          opacity: 0;
          filter: blur(8px);
          clip-path: inset(0 0 100% 0);
          transform: translate3d(0, 32px, 0) rotateX(10deg);
          transform-origin: bottom center;
          transition:
            opacity 0.8s var(--pmd-ease-jitter),
            filter 0.85s var(--pmd-ease-jitter),
            clip-path 0.85s var(--pmd-ease-jitter),
            transform 0.85s var(--pmd-ease-jitter);
          will-change: opacity, filter, clip-path, transform;
        }
        .pmd-jitter-heading.in-view {
          opacity: 1 !important;
          filter: blur(0) !important;
          clip-path: inset(0 0 0% 0) !important;
          transform: translate3d(0, 0, 0) rotateX(0deg) !important;
        }

        /* Jitter Staggered Body Reveal */
        .pmd-jitter-body {
          opacity: 0;
          filter: blur(4px);
          transform: translate3d(0, 20px, 0);
          transition:
            opacity 0.75s var(--pmd-ease-jitter) 0.14s,
            filter 0.75s var(--pmd-ease-jitter) 0.14s,
            transform 0.75s var(--pmd-ease-jitter) 0.14s;
          will-change: opacity, filter, transform;
        }
        .pmd-jitter-body.in-view {
          opacity: 1 !important;
          filter: blur(0) !important;
          transform: translate3d(0, 0, 0) !important;
        }

        /* Optional Jitter "Snappy Text Stretch" class */
        .jitter-stretch-text {
          display: inline-block;
          opacity: 0;
          letter-spacing: 0.18em;
          transform: scaleY(0.75) translate3d(0, 20px, 0);
          transition:
            opacity 0.7s var(--pmd-ease-jitter),
            letter-spacing 0.85s var(--pmd-ease-spring),
            transform 0.8s var(--pmd-ease-spring);
        }
        .jitter-stretch-text.in-view {
          opacity: 1 !important;
          letter-spacing: normal !important;
          transform: scaleY(1) translate3d(0, 0, 0) !important;
        }

        /* Optional Jitter "Card Flip" Reveal class */
        .jitter-card-flip {
          opacity: 0;
          transform: perspective(1000px) rotateY(-14deg) scale(0.94);
          transition:
            opacity 0.75s var(--pmd-ease-jitter),
            transform 0.85s var(--pmd-ease-jitter);
        }
        .jitter-card-flip.in-view {
          opacity: 1 !important;
          transform: perspective(1000px) rotateY(0deg) scale(1) !important;
        }

        /* Optional Gradient Loop Background utility */
        .jitter-gradient-bg {
          background: linear-gradient(-45deg, #fff7ed, #ffedd5, #fed7aa, #ffffff);
          background-size: 300% 300%;
          animation: pmdGradientLoop 12s ease infinite;
        }
        @keyframes pmdGradientLoop {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        /* Navbar Entrance */
        .animate-fade-down {
          animation: pmdNavDrop 0.7s var(--pmd-ease-jitter) forwards !important;
        }
        @keyframes pmdNavDrop {
          from {
            opacity: 0;
            filter: blur(5px);
            transform: translate3d(0, -18px, 0);
          }
          to {
            opacity: 1;
            filter: blur(0);
            transform: translate3d(0, 0, 0);
          }
        }

        /* Legacy class support */
        .animate-fade-up {
          opacity: 0;
          transform: translate3d(0, 28px, 0);
          transition: opacity 0.75s var(--pmd-ease-jitter), transform 0.75s var(--pmd-ease-jitter);
        }
        .animate-fade-up.in-view {
          opacity: 1 !important;
          transform: translate3d(0, 0, 0) !important;
        }
        .animate-scale-in {
          opacity: 0;
          transform: scale(0.92);
          transition: opacity 0.7s var(--pmd-ease-spring), transform 0.7s var(--pmd-ease-spring);
        }
        .animate-scale-in.in-view {
          opacity: 1 !important;
          transform: scale(1) !important;
        }

        /* =========================================
           3. IMAGE HOVER 3D TILT + AMBIENT RIPPLE BG
           ========================================= */
        .pmd-img-bg-host {
          position: relative;
          isolation: isolate;
        }
        .pmd-img-bg-host::before {
          content: "";
          position: absolute;
          inset: -14px;
          border-radius: 26px;
          background: radial-gradient(
            280px circle at var(--pmd-glow-x, 50%) var(--pmd-glow-y, 50%),
            rgba(249, 115, 22, 0.28),
            rgba(253, 186, 116, 0.16) 45%,
            transparent 75%
          );
          opacity: 0;
          transform: scale(0.9);
          filter: blur(20px);
          transition:
            opacity 0.45s var(--pmd-ease-jitter),
            transform 0.45s var(--pmd-ease-jitter);
          pointer-events: none;
          z-index: -1;
        }
        .pmd-img-bg-host.pmd-img-active::before,
        .pmd-img-bg-host:hover::before {
          opacity: 1;
          transform: scale(1.06);
        }

        .pmd-img-jitter {
          position: relative;
          z-index: 1;
          transition:
            transform 0.4s var(--pmd-ease-jitter),
            box-shadow 0.45s var(--pmd-ease-jitter),
            filter 0.4s ease !important;
          will-change: transform;
        }
        .pmd-img-bg-host.pmd-img-active .pmd-img-jitter,
        .pmd-img-jitter:hover {
          box-shadow:
            0 22px 44px -10px rgba(249, 115, 22, 0.28),
            0 8px 20px -6px rgba(15, 23, 42, 0.12) !important;
          filter: saturate(1.07) brightness(1.02);
        }

        /* =========================================
           4. BUTTON & CARD HOVER MICRO-INTERACTIONS
           ========================================= */
        .btn-hover-effect {
          position: relative;
          overflow: hidden;
          transition:
            transform 0.3s var(--pmd-ease-spring),
            box-shadow 0.28s ease !important;
        }
        .btn-hover-effect:hover {
          transform: translate3d(0, -3px, 0) scale(1.03) !important;
          box-shadow: 0 14px 28px rgba(249, 115, 22, 0.34) !important;
        }
        .btn-hover-effect:active {
          transform: scale(0.96) !important;
        }

        .card-hover-effect {
          transition:
            transform 0.38s var(--pmd-ease-jitter),
            box-shadow 0.38s var(--pmd-ease-jitter),
            border-color 0.3s ease !important;
        }
        .card-hover-effect:hover {
          transform: translate3d(0, -6px, 0) scale(1.01) !important;
          box-shadow: 0 20px 40px rgba(15, 23, 42, 0.1) !important;
          border-color: rgba(249, 115, 22, 0.5) !important;
        }
      `}</style>
    </>
  );
};

export default Animations;