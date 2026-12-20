import { useTranslation } from "react-i18next";
import AboutTl from "../../components/layout/AboutTl";
import AboutTlBox from "../../components/layout/AboutTlBox";
import LawyersBioCard from "../../components/lawyers/LawyersBioCard";
import ValuesBar from "../../components/common/ValuesBar";
import QuoteSection from "../../components/layout/QuoteSection";
import MapSection from "../../components/common/MapSection";

function About() {
  const { t } = useTranslation();

  return (
    <>
      <div className="relative overflow-visible">
        <AboutTl />
        <div className="relative z-0 -mt-10 h-150 bg-[url(/win-win/chess_mobile.webp)] md:bg-[url(/win-win/chess.webp)] bg-cover bg-fixed bg-center bg-no-repeat sm:h-220" />
        <div className="mx-auto flex max-w-[1650px] md:justify-end md:pr-40">
          <AboutTlBox />
        </div>
        <div className="mt-24 mb-24">
          <LawyersBioCard />
        </div>
        <ValuesBar></ValuesBar>
        <QuoteSection
          quote={t("quotes.about.text")}
          author={t("quotes.about.author")}
        />
        <MapSection></MapSection>
      </div>
    </>
  );
}

export default About;
