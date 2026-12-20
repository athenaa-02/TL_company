import { Plus } from "lucide-react";
import { useTranslation } from "react-i18next";

function CommonQuestions() {
  const { t } = useTranslation();
  const questions = t("faq.items", { returnObjects: true });

  return (
    <>
      <section id="faq" className="grid bg-heading md:grid-cols-2">
        <div className="flex items-center px-6 py-14 sm:px-8 md:py-24 lg:px-12">
          <div className="border-l-4 border-accent pl-6 sm:pl-8 md:ml-auto md:max-w-xl">
            <h2 className="font-volkhov text-3xl font-bold leading-tight text-basic sm:text-4xl lg:text-5xl">
              {t("faq.title")}
            </h2>
            <p className="mt-5 text-sm leading-7 text-white sm:text-base">
              {t("faq.text")}
            </p>
          </div>
        </div>
        <img
          src="/law/libra.webp"
          alt=""
          width="900"
          height="603"
          loading="lazy"
          className="h-64 w-full object-cover md:h-full md:max-h-120"
        />
      </section>

      <div className="bg-[#f7e3e3] px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-3xl bg-white px-7 py-8 text-heading outline-1 -outline-offset-12 outline-accent sm:px-14 sm:py-12">
          {questions.map((item, index) => (
            <details
              key={index}
              name="common-questions"
              open={index === 0}
              className="group border-b border-accent/40 last:border-b-0"
            >
              <summary className="flex list-none items-center justify-between gap-5 py-6 font-montserrat text-base font-semibold leading-7 transition-colors duration-300 hover:text-primary-red focus-visible:outline-2 focus-visible:outline-accent sm:text-lg [&::-webkit-details-marker]:hidden">
                {item.question}
                <Plus
                  size={20}
                  className="shrink-0 text-accent transition-transform duration-300 group-open:rotate-45"
                  aria-hidden="true"
                />
              </summary>
              <p className="pb-7 text-sm leading-7 text-text-basic sm:pr-10 sm:text-base">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </>
  );
}

export default CommonQuestions;
