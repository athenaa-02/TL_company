import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

function HowItWorks() {
  const { t } = useTranslation();
  const steps = t("home.how.steps", { returnObjects: true });
  const listRef = useRef(null);
  const [reached, setReached] = useState(0);

  // a step lights up once it rises past the lower third of the screen
  useEffect(() => {
    const items = [...listRef.current.children];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const position = items.indexOf(entry.target) + 1;
          setReached((current) => Math.max(current, position));
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -33% 0px" },
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="bg-[#f7e3e3] px-5 py-20 text-heading sm:px-8 sm:py-28 lg:px-12"
      aria-labelledby="how-title"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[0.8fr_1fr] lg:gap-20">
        <div className="relative mx-auto w-full max-w-sm pb-5 pr-5 lg:max-w-none">
          <div
            className="absolute bottom-0 left-5 right-0 top-5 border border-accent"
            aria-hidden="true"
          />
          <img
            src="/law/handshake-cropped.webp"
            alt=""
            width="588"
            height="719"
            loading="lazy"
            className="relative h-auto w-full"
          />
        </div>

        <div>
          <h2
            id="how-title"
            className="font-volkhov text-3xl font-bold leading-tight sm:text-4xl"
          >
            {t("home.how.title")}
          </h2>
          <p className="mt-4 max-w-lg text-sm leading-7 text-text-basic sm:text-base">
            {t("home.how.text")}
          </p>

          <ol ref={listRef} className="mt-10">
            {steps.map((step, index) => (
              <li key={index} className="relative flex gap-5 pb-9 last:pb-0">
                {index < steps.length - 1 && (
                  <span
                    className="absolute bottom-0 left-5 top-10 w-px bg-heading/20"
                    aria-hidden="true"
                  >
                    <span
                      className={`block h-full w-full origin-top bg-accent transition-transform duration-1000 motion-reduce:transition-none ${
                        index + 1 < reached ? "scale-y-100" : "scale-y-0"
                      }`}
                    />
                  </span>
                )}
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border font-volkhov font-bold transition-colors duration-700 motion-reduce:transition-none ${
                    index < reached
                      ? "border-primary-red bg-primary-red text-white"
                      : "border-heading/30 text-heading"
                  }`}
                  aria-hidden="true"
                >
                  {index + 1}
                </span>
                <div>
                  <h3 className="pt-1.5 font-montserrat text-base font-semibold leading-7 sm:text-lg">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-sm leading-7 text-text-basic">
                    {step.text}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <Link
            to="#faq"
            className="group mt-10 inline-flex items-center gap-2 border-b border-accent pb-1 text-sm font-semibold text-primary-red transition-colors duration-300 hover:text-heading"
          >
            {t("home.how.faqLink")}
            <ArrowRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;
