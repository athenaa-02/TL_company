import { useEffect, useRef, useState } from "react";

function QuoteSection({ quote, author }) {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative flex bg-[url(/homepage/office_mobile.webp)] md:bg-[url(/homepage/office.webp)] bg-center md:bg-position-[10%] min-h-130 items-center justify-center overflow-hidden bg-cover bg-fixed bg-secondary-red px-6 py-20 sm:min-h-140 sm:px-10"
      aria-label={author}
    >
      <div className="absolute inset-0 bg-heading/50" aria-hidden="true" />
      <blockquote
        className={`relative max-w-190 text-center font-volkhov text-2xl font-bold leading-tight text-white transition-all duration-1600 ease-out motion-reduce:transition-none sm:text-4xl ${
          isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
        }`}
      >
        “{quote}”
        <footer className="mt-6 font-poppins text-sm font-medium sm:text-base">
          {author}
        </footer>
      </blockquote>
    </section>
  );
}

export default QuoteSection;
