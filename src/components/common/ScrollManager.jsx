import { useLayoutEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

// Opens each page at the top, or at the #section in the link. Sections filled
// from the database (lawyers) may not exist yet, so we wait for them to appear.
// Back/forward is left alone so the browser restores the old position.
const MAX_WAIT_MS = 10000;

function waitForElement(id, onFound) {
  const stop = () => {
    observer.disconnect();
    clearTimeout(timer);
    window.removeEventListener("wheel", stop);
    window.removeEventListener("touchmove", stop);
    window.removeEventListener("keydown", stop);
  };
  const observer = new MutationObserver(() => {
    const element = document.getElementById(id);
    if (!element) return;
    stop();
    onFound(element);
  });
  const timer = setTimeout(stop, MAX_WAIT_MS);

  observer.observe(document.body, { childList: true, subtree: true });
  // never pull the page away from a visitor who has started scrolling
  window.addEventListener("wheel", stop, { passive: true });
  window.addEventListener("touchmove", stop, { passive: true });
  window.addEventListener("keydown", stop);
  return stop;
}

function ScrollManager() {
  const { pathname, hash, key } = useLocation();
  const navigationType = useNavigationType();
  const previousPath = useRef(null);

  useLayoutEffect(() => {
    const isSamePage = previousPath.current === pathname;
    previousPath.current = pathname;

    const id = hash.slice(1);
    const target = id && document.getElementById(id);
    if (target) {
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      target.scrollIntoView({
        behavior: isSamePage && !reduceMotion ? "smooth" : "instant",
      });
      return undefined;
    }

    if (navigationType !== "POP") {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
    if (!id) return undefined;

    return waitForElement(id, (element) =>
      element.scrollIntoView({ behavior: "instant" }),
    );
  }, [pathname, hash, key, navigationType]);

  return null;
}

export default ScrollManager;
