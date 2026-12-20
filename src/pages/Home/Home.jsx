import HomeHero from "../../components/home/HomeHero";
import PracticalAreasGeneral from "../../components/layout/PracticalAreasGeneral";
import HowItWorks from "../../components/home/HowItWorks";
import WhyUs from "../../components/home/WhyUs";
import LawyersGeneral from "../../components/lawyers/LawyersGeneral";
import CommonQuestions from "../../components/home/CommonQuestions";
import LatestArticles from "../../components/home/LatestArticles";
import FinalCta from "../../components/home/FinalCta";

function Home() {
  return (
    <>
      <HomeHero />
      <PracticalAreasGeneral />
      <HowItWorks />
      <WhyUs />
      <LawyersGeneral />
      <CommonQuestions />
      <LatestArticles />
      <FinalCta />
    </>
  );
}

export default Home;
