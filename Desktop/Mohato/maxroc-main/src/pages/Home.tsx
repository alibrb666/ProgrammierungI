import Navbar from "@/components/site/Navbar";
import Hero from "@/components/site/Hero";
import Features from "@/components/site/Features";
import PartnersMarquee from "@/components/site/PartnersMarquee";
import Services from "@/components/site/Services";
import Countries from "@/components/site/Countries";
import Testimonials from "@/components/site/Testimonials";
import Vision from "@/components/site/Vision";
import FAQ from "@/components/site/FAQ";
import CTA from "@/components/site/CTA";
import Footer from "@/components/site/Footer";

const Home = () => {
  return (
    <div className="home-theme min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <PartnersMarquee />
        <Services />
        <Countries />
        <Testimonials />
        <Vision />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  );
};

export default Home;
