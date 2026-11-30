import CardsSection from "@/components/services/design-solution/cards-section";
import CreativeSection from "@/components/services/design-solution/creative-section";
import HeroSection from "@/components/services/common/hero-section";
import InfoSection from "@/components/services/design-solution/info-section";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Brand Identity & Visual Design",
  description:
    "Build a recognizable brand with identity systems and consistent design for digital, print, and outdoor materials.",
  path: "/services/design-solution",
  keywords: ["brand identity", "graphic design", "visual design"],
});

const Page = () => {
  return (
    <main>
      <HeroSection
        title="BRAND & VISUAL DESIGN"
        heading="Design That Makes Brands Distinct"
        description="We build brand identities and consistent visual systems for digital, print, and outdoor media."
        bottomLabel="DESIGN HUB"
        image="/service/robot.png"
        backgroundImage="/service/hero_bg.png"
      />
      <CreativeSection />
      <InfoSection />
      <CardsSection />
    </main>
  );
};

export default Page;
