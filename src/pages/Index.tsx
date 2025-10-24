
import NavBar from "@/components/NavBar";
import HeroSection from "@/components/HeroSection";
import FeaturedSection from "@/components/FeaturedSection";
import CategorySection from "@/components/CategorySection";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Index = () => {
  return (
    <div className="min-h-screen">
      <NavBar />
      <main>
        <HeroSection />
        <FeaturedSection />
        <CategorySection />
        
        {/* Custom Work CTA Section */}
        <section className="py-16 bg-primary/10">
          <div className="container mx-auto px-4 text-center">
            <h2 className="font-serif text-3xl md:text-4xl font-medium mb-4">Custom Craftsmanship</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
              Every piece we create is handcrafted with exceptional attention to detail. 
              We work closely with you to design furniture that perfectly fits your space and style.
            </p>
            <Button asChild size="lg" className="rounded-full">
              <Link to="/contact">Request a Custom Piece</Link>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Index;
