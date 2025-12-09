import HeroSwiper from "@/components/ecolodge/HeroSwiper";
import Features from "@/components/ecolodge/Features";
import FeaturedRooms from "@/components/ecolodge/FeaturedRooms";
import ServicesGrid from "@/components/ecolodge/ServicesGrid";
import Testimonials from "@/components/ecolodge/Testimonials";
import LocationMap from "@/components/ecolodge/LocationMap";
import FloatingActions from "@/components/ecolodge/FloatingActions";

export default function Home() {
  return (
    <>
      <HeroSwiper />
      <Features />
      <FeaturedRooms />
      <ServicesGrid />
      <Testimonials />
      <LocationMap />
      <FloatingActions />
    </>
  );
}
