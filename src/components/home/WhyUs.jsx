import { useTranslation } from "react-i18next";

function Reasons({ items, className = "" }) {
  return (
    <ul className={`grid gap-10 lg:gap-16 ${className}`}>
      {items.map((reason) => (
        <li key={reason.title} className="border-t border-accent pt-5">
          <h3 className="font-volkhov text-xl font-bold leading-snug">
            {reason.title}
          </h3>
          <p className="mt-3 text-sm leading-7 text-text-basic">
            {reason.text}
          </p>
        </li>
      ))}
    </ul>
  );
}

function WhyUs() {
  const { t } = useTranslation();
  const reasons = t("home.why.reasons", { returnObjects: true });

  return (
    <section
      className="bg-white px-6 py-20 text-heading sm:px-8 sm:py-28 lg:px-12"
      aria-labelledby="why-title"
    >
      <h2
        id="why-title"
        className="mx-auto max-w-2xl text-center font-volkhov text-3xl font-bold leading-tight sm:text-4xl"
      >
        {t("home.why.title")}
      </h2>
      <div className="mx-auto mt-10 grid max-w-6xl items-center gap-x-12 gap-y-10 sm:grid-cols-2 lg:mt-14 lg:grid-cols-[1fr_minmax(0,22rem)_1fr]">
        <img
          src="/law/Temida_HD.webp"
          alt=""
          width="1460"
          height="2188"
          loading="lazy"
          className="mx-auto h-80 w-auto sm:col-span-2 sm:h-96 lg:order-2 lg:col-span-1 lg:h-auto lg:w-full"
        />
        <Reasons items={reasons.slice(0, 2)} className="lg:order-1" />
        <Reasons items={reasons.slice(2)} className="lg:order-3" />
      </div>
    </section>
  );
}

export default WhyUs;
