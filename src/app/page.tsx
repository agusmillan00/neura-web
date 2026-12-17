import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Approach from "@/components/Approach";
import About from "@/components/About";
import Blog from "@/components/Blog";
import Pricing from "@/components/Pricing";
import Booking from "@/components/Booking";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Services />
        <Approach />
        <Pricing />
        <Booking />
        <Blog />
        <Testimonials />
      </main>
      <Footer />
    </>
  );
}
