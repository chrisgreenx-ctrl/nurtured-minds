import MainLayout from "@/components/layout/MainLayout";
import HeroSection from "@/components/home/HeroSection";
import WhoWeHelpSection from "@/components/home/WhoWeHelpSection";
import OurApproachSection from "@/components/home/OurApproachSection";
import ServicesOverviewSection from "@/components/home/ServicesOverviewSection";
import TestimonialSnippetSection from "@/components/home/TestimonialSnippetSection";
import BlogTeaserSection from "@/components/home/BlogTeaserSection";
import FinalCTASection from "@/components/home/FinalCTASection";

export default function Home() {
  return (
    <MainLayout>
      <HeroSection />
      <WhoWeHelpSection />
      <OurApproachSection />
      <ServicesOverviewSection />
      <TestimonialSnippetSection />
      <BlogTeaserSection />
      <FinalCTASection />
    </MainLayout>
  );
}
