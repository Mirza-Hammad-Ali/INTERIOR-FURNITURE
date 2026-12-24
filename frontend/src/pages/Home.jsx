
import Footer from "../components/common/Footer";
import BestSellers from "../components/home/BestSellers";
import FeaturedCategories from "../components/home/FeaturedCategories";
import Hero from "../components/home/Hero";
import NewArrivals from "../components/home/NewArrivals";
import Newsletter from "../components/home/Newsletter";
import PromoBanner from "../components/home/PromoBanner";
import Testimonials from "../components/home/Testimonials";
import WhyChooseUs from "../components/home/WhyChooseUs";

function Home() {
  return (
    <>
      <main>
        <Hero />
        <FeaturedCategories />
        <BestSellers />
        <PromoBanner />
        <NewArrivals />
        <WhyChooseUs />
        <Testimonials />
        <Newsletter />
      </main>

      <Footer />
    </>
  );
}

export default Home;
