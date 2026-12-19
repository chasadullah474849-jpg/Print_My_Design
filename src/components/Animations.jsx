import React, { useEffect, useRef } from "react";

const Animations = () => {
  const progressBarRef = useRef(null);

  useEffect(() => {
    const isTouchDevice =
      "ontouchstart" in window || navigator.maxTouchPoints > 0;
    const cleanups = [];

    const tagElements = () => {
      document.querySelectorAll("section").forEach((el) => {
        if (!el.classList.contains("pmd-section-ready")) {
          el.classList.add("pmd-section-ready");
        }
      });

      document.querySelectorAll("h1, h2, h3").forEach((el) => {
        if (el.closest(".navbar") || el.classList.contains("pmd-text-ready")) return;
        el.classList.add("pmd-text-ready", "pmd-jitter-heading");
      });

      document.querySelectorAll("section p, .section-eyebrow").forEach((el) => {
        if (el.closest(".navbar") || el.classList.contains("pmd-text-ready")) return;
        el.classList.add("pmd-text-ready", "pmd-jitter-body");
      });
    };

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
            )}deg) rotateY(${ry.toFixed(2)}deg) scale(1.05) translate3d(0, -4px, 0)`;
          };

          const onEnter = () => parent.classList.add("pmd-img-active");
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

    const revealSelector =
      ".pmd-section-ready, .pmd-text-ready, .animate-fade-up, .animate-scale-in, .animate-slide-left, .animate-slide-right";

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
      { threshold: 0.06, rootMargin: "0px 0px -20px 0px" }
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

    const mutationObserver = new MutationObserver(() => initAll());
    mutationObserver.observe(document.body, { childList: true, subtree: true });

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
      <div className="pmd-scroll-progress-wrap" aria-hidden="true">
        <div className="pmd-scroll-progress-bar" ref={progressBarRef} />
      </div>

      <style>{`
        :root {
          --pmd-ease-jitter: cubic-bezier(0.16, 1, 0.3, 1);
          --pmd-ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);
        }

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

        /* Animations */
        .pmd-section-ready {
          opacity: 0;
          transform: translate3d(0, 28px, 0);
          transition: opacity 0.75s var(--pmd-ease-jitter), transform 0.75s var(--pmd-ease-jitter);
        }
        .pmd-section-ready.in-view {
          opacity: 1 !important;
          transform: translate3d(0, 0, 0) !important;
        }

        .pmd-jitter-heading {
          opacity: 0;
          filter: blur(8px);
          transform: translate3d(0, 28px, 0);
          transition: opacity 0.8s var(--pmd-ease-jitter), filter 0.8s var(--pmd-ease-jitter), transform 0.8s var(--pmd-ease-jitter);
        }
        .pmd-jitter-heading.in-view {
          opacity: 1 !important;
          filter: blur(0) !important;
          transform: translate3d(0, 0, 0) !important;
        }

        .pmd-jitter-body {
          opacity: 0;
          filter: blur(4px);
          transform: translate3d(0, 18px, 0);
          transition: opacity 0.75s var(--pmd-ease-jitter) 0.12s, filter 0.75s var(--pmd-ease-jitter) 0.12s, transform 0.75s var(--pmd-ease-jitter) 0.12s;
        }
        .pmd-jitter-body.in-view {
          opacity: 1 !important;
          filter: blur(0) !important;
          transform: translate3d(0, 0, 0) !important;
        }

        /* Remove rectangular box & keep orange glow */
        .pmd-img-bg-host {
          position: relative;
          isolation: isolate;
          background: transparent !important;
          border: none !important;
          box-shadow: none !important;
        }
        .pmd-img-bg-host::before {
          content: "";
          position: absolute;
          inset: -14px;
          border-radius: 50%;
          background: radial-gradient(
            circle at var(--pmd-glow-x, 50%) var(--pmd-glow-y, 50%),
            rgba(249, 115, 22, 0.28) 0%,
            rgba(253, 186, 116, 0.15) 45%,
            transparent 72%
          );
          opacity: 0;
          transform: scale(0.9);
          filter: blur(20px);
          transition: opacity 0.45s var(--pmd-ease-jitter), transform 0.45s var(--pmd-ease-jitter);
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
          background: transparent !important;
          border: none !important;
          box-shadow: none !important;
          mix-blend-mode: multiply;
          max-width: 100%;
          height: auto;
          transition: transform 0.4s var(--pmd-ease-jitter), filter 0.4s ease !important;
        }
        .pmd-img-bg-host.pmd-img-active .pmd-img-jitter,
        .pmd-img-jitter:hover {
          filter: saturate(1.06) brightness(1.02) drop-shadow(0 14px 24px rgba(249, 115, 22, 0.24)) !important;
        }

        /* =========================================================
           GLOBAL RESPONSIVE SYSTEM (5 DIFFERENT SCREEN BREAKPOINTS)
           ========================================================= */

        /* 1. Laptop (1025px - 1280px) */
        @media (min-width: 1025px) and (max-width: 1280px) {
          section h2 { font-size: 36px !important; line-height: 1.2 !important; }
          section h3 { font-size: 20px !important; }
          section p { font-size: 15.5px !important; line-height: 1.65 !important; }
          section img { max-width: 95% !important; }
        }

        /* 2. Tablet (768px - 1024px) */
        @media (min-width: 768px) and (max-width: 1024px) {
          section { padding-left: 28px !important; padding-right: 28px !important; }
          section h2 { font-size: 31px !important; line-height: 1.22 !important; }
          section h3 { font-size: 18.5px !important; }
          section p { font-size: 15px !important; line-height: 1.6 !important; }
          section img { max-width: 88% !important; margin-left: auto; margin-right: auto; }
        }

        /* 3. Mobile Large (415px - 767px) */
        @media (min-width: 415px) and (max-width: 767px) {
          section { padding-left: 20px !important; padding-right: 20px !important; }
          section h2 { font-size: 24px !important; line-height: 1.28 !important; text-align: center !important; }
          section h3 { font-size: 17px !important; }
          section p { font-size: 14.5px !important; line-height: 1.6 !important; }
          section img { max-width: 85% !important; display: block; margin: 0 auto; }
        }

        /* 4. Mobile Medium (361px - 414px) */
        @media (min-width: 361px) and (max-width: 414px) {
          section { padding-left: 16px !important; padding-right: 16px !important; }
          section h2 { font-size: 19px !important; line-height: 1.32 !important; text-align: center !important; }
          section h3 { font-size: 16px !important; }
          section p { font-size: 13.5px !important; line-height: 1.55 !important; }
          section img { max-width: 92% !important; display: block; margin: 0 auto; }
        }

        /* 5. Mobile Small (<= 360px) */
        @media (max-width: 360px) {
          section { padding-left: 12px !important; padding-right: 12px !important; }
          .why-title,
          section h2 {
            font-size: 16.5px !important;
            line-height: 1.35 !important;
            letter-spacing: -0.015em !important;
            text-align: center !important;
            margin-left: auto !important;
            margin-right: auto !important;
            padding: 0 4px !important;
          }
          section h3 { font-size: 15px !important; }
          section p { font-size: 13px !important; line-height: 1.5 !important; }
          section img { max-width: 98% !important; display: block; margin: 0 auto; }
        }
      `}</style>
    </>
  );
};

export default Animations;