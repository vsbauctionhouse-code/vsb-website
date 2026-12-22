import { useEffect } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

export default function ScrollToTop() {
  const { pathname, hash, key } = useLocation();
  const navType = useNavigationType();

  // Disable browser's default scroll restoration
  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
  }, []);

  // Save current scroll position
  useEffect(() => {
    const handleScroll = () => {
      sessionStorage.setItem(
        `scroll-pos-${key}`,
        window.scrollY.toString()
      );
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [key]);

  // Navigation handling
  useEffect(() => {
    // --------------------------------------
    // 1. Hash navigation (#section)
    // --------------------------------------
    if (hash) {
      const targetId = hash.replace("#", "");
      let attempts = 0;

      const scrollToTarget = () => {
        const element = document.getElementById(targetId);

        if (element) {
          element.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        } else if (attempts < 20) {
          attempts++;
          setTimeout(scrollToTarget, 100);
        }
      };

      const timer = setTimeout(scrollToTarget, 100);
      return () => clearTimeout(timer);
    }

    // --------------------------------------
    // 2. First page load
    // --------------------------------------
    if (
      navType === "POP" &&
      !sessionStorage.getItem("app-loaded")
    ) {
      sessionStorage.setItem("app-loaded", "true");

      window.scrollTo({
        top: 0,
        behavior: "instant",
      });

      return;
    }

    // --------------------------------------
    // 3. Back / Forward navigation (POP)
    // --------------------------------------
    if (navType === "POP") {
      const footerBack = sessionStorage.getItem("footer-back");

      // Back to Home from footer link
      if (pathname === "/" && footerBack === "true") {
        sessionStorage.removeItem("footer-back");

        let attempts = 0;

        const scrollToFooter = () => {
          const footerElement =
            document.getElementById("main-footer");

          if (footerElement) {
            footerElement.scrollIntoView({
              behavior: "instant",
              block: "start",
            });
          } else if (attempts < 20) {
            attempts++;
            setTimeout(scrollToFooter, 100);
          }
        };

        const timer = setTimeout(scrollToFooter, 100);
        return () => clearTimeout(timer);
      }

      // Back/Forward to top of page
      window.scrollTo({
        top: 0,
        behavior: "instant",
      });

      return;
    }

    // --------------------------------------
    // 4. New page navigation (PUSH / REPLACE)
    // --------------------------------------
    window.scrollTo({
      top: 0,
      behavior: "instant",
    });

  }, [pathname, hash, key, navType]);

  return null;
}