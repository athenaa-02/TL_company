import { useEffect, useState } from "react";

// Becomes true once the visitor has scrolled a little way down the page
export default function useRevealAfterScroll(distance = 80) {
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    const revealAfterScroll = () => {
      if (window.scrollY < distance) return;

      setIsRevealed(true);
      window.removeEventListener("scroll", revealAfterScroll);
    };

    window.addEventListener("scroll", revealAfterScroll, { passive: true });

    return () => window.removeEventListener("scroll", revealAfterScroll);
  }, [distance]);

  return isRevealed;
}
