import CardsSection from "./components/CardsSection";
import CategoriesSection from "./components/CategoriesSection";
import FAQSection from "./components/FAQSection";
import GraduateJobsSection from "./components/GraduateJobSection";
import HeroBottom from "./components/HeroBottom";
import Hero from "./components/HeroSection";
import HotJobsSection from "./components/HotJobSection";
import JobsSection from "./components/JobSection";
import JobTalkSection from "./components/JobTalkSection";
import PostGraduateJobsSection from "./components/Postgraduate";

export default function Home() {
  return (
   <>
   <Hero />
   <HeroBottom />
   <JobsSection />
   <CardsSection />
   <HotJobsSection />
   <CategoriesSection />
   <GraduateJobsSection />
   <PostGraduateJobsSection />
   <JobTalkSection />
   <FAQSection />
   
   </>
  );
}
