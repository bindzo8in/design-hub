import HeroSection from "@/components/services/common/hero-section";
import DigitalMarketingDetails from "@/components/services/digital-marketing/marketing-details";
import StatisticsSection from "@/components/services/digital-marketing/statistics-section";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Digital Marketing & SEO",
  description:
    "Explore Design Hub's SEO, social media, paid advertising, content, lead generation, and analytics services.",
  path: "/services/digital-marketing",
  keywords: ["digital marketing", "SEO services", "social media marketing"],
});

const Page = () => {
  return (
    <main>
      <HeroSection
        title="DIGITAL MARKETING"
        heading="Smart Strategies. Real Growth."
        description="Helping Businesses Grow Through Powerful Digital Experiences."
        bottomLabel="DESIGN HUB"
        image="/service/robot.png"
        backgroundImage="/service/hero_bg.png"
      />
      <DigitalMarketingDetails />
      <StatisticsSection />
    </main>
  );
};

export default Page;
