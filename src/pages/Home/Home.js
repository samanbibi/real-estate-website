import HeroSection from "./HeroSection";
import FeaturedProperties from "../../components/FeaturedProperties";
import SearchSection from "../../components/SearchSection";
import InfoCard from "./InfoCard";
import WhyChooseUs from "./WhyChooseUs";
import CTASection from "../../components/CTASection";

export default function Home() {
  return (
    <div>
      <HeroSection />
      <SearchSection />
      <FeaturedProperties />
      <InfoCard/>
      <WhyChooseUs/>
      <CTASection/>
    </div>
  );
}
