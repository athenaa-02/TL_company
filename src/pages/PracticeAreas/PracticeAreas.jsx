import { useTranslation } from "react-i18next";
import PracticeHeroSection from "../../components/layout/PracticeHeroSection";
import PracticeAreasList from "../../components/layout/PracticeAreasList";
import QuoteSection from "../../components/layout/QuoteSection";
import MapSection from "../../components/common/MapSection";

function PracticeAreas() {
  const { t } = useTranslation();

  return (
    <>
      
      <PracticeHeroSection/>
      <PracticeAreasList />
      <QuoteSection
        quote={t("quotes.practiceAreas.text")}
        author={t("quotes.practiceAreas.author")}
      />
      <MapSection></MapSection>
    </>
  );
}

export default PracticeAreas;
