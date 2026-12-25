import CourseDaySection from "@/components/sections/CourseDaySection";
import CoursesSection from "@/components/sections/CoursesSection";
import CtaSection from "@/components/sections/CtaSection";
import FAQSection from "@/components/sections/FAQSection";
import HeroSection from "@/components/sections/HeroSection";
import SitesSection from "@/components/sections/SitesSection";
import { usePageTitle } from "@/hooks/usePageTitle";

export default function Index() {
  usePageTitle("TuCarretillero · Cursos de carretillero en Madrid y Toledo");

  return (
    <>
      <HeroSection />
      <CoursesSection />
      <CourseDaySection />
      <SitesSection />
      <FAQSection />
      <CtaSection />
    </>
  );
}
