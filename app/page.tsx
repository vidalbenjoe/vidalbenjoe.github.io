import PortfolioHeader from "@/components/PortfolioHeader";
import HeroIntroduction from "@/components/HeroIntroduction";
import AboutProfile from "@/components/AboutProfile";
import SelectedWork from "@/components/SelectedWork";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import TechnicalPractice from "@/components/TechnicalPractice";
import GitHubActivity from "@/components/GitHubActivity";
import LeadershipEssay from "@/components/LeadershipEssay";
import VentureFeature from "@/components/VentureFeature";
import RecognitionIndex, { WritingIndex } from "@/components/RecognitionIndex";
import ContactSection from "@/components/ContactSection";
import PortfolioFooter from "@/components/PortfolioFooter";

export default function Home() {
  return (
    <>
      <PortfolioHeader />
      <main id="main-content">
        <HeroIntroduction />
        <AboutProfile />
        <SelectedWork />
        <ExperienceTimeline />
        <TechnicalPractice />
        <GitHubActivity />
        <LeadershipEssay />
        <VentureFeature />
        <RecognitionIndex />
        <WritingIndex />
        <ContactSection />
      </main>
      <PortfolioFooter />
    </>
  );
}
