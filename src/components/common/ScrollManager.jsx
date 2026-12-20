import { useLayoutEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

// Opens each page at the top, or at the #section in the link.
// Back/forward is left alone so the browser restores the old position.
function ScrollManager() {
  const { pathname, hash, key } = useLocation();
  const navigationType = useNavigationType();
  const previousPath = useRef(null);

  useLayoutEffect(() => {
    const isSamePage = previousPath.current === pathname;
    previousPath.current = pathname;

    const target = hash && document.getElementById(hash.slice(1));
    if (target) {
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      target.scrollIntoView({
        behavior: isSamePage && !reduceMotion ? "smooth" : "instant",
      });
    } else if (navigationType !== "POP") {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  }, [pathname, hash, key, navigationType]);

  return null;
}

export default ScrollManager;
