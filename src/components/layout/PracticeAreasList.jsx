import { useTranslation } from "react-i18next";
import { practiceAreas } from "../../data/practiceAreas";

function PracticeAreasList() {
  const { t } = useTranslation();

  return (
    <section
      aria-label="Our practice areas"
      className="bg-white relative mb-16 px-6 py-16 text-heading sm:px-18 sm:py-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-[1066px] gap-y-12 md:gap-y-44">
        {practiceAreas.map((area) => (
          <article
            key={area.id}
            id={area.id}
            className="scroll-mt-32 grid min-w-0 grid-cols-1 items-center gap-6 md:grid-cols-[202px_minmax(0,1fr)] md:gap-x-[82px] md:gap-y-0"
          >
            <img
              src={area.image}
              alt=""
              width="400"
              height="400"
              loading="lazy"
              className="mx-auto h-[198px] w-fit  max-w-full object-cover md:mx-0"
            />
            <div className="max-w-[691px] text-center md:text-left">
              <h2 className="font-volkhov text-2xl font-bold leading-tight sm:text-3xl">
                {t(`practiceAreas.items.${area.id}.name`)}
              </h2>
              <p className="mt-4 text-sm leading-7 text-text-basic sm:text-base">
                {area.description}
              </p>
            </div>
          </article>
        ))}
      </div>
          <div className="absolute  h-220 right-[4%] sm:right-[6%] xl:right-[10%] -bottom-70 z-20 w-1 md:w-2 bg-accent" />

    </section>
  );
}

export default PracticeAreasList;
