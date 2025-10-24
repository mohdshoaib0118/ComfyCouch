
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const HeroSection = () => {
  return (
    <section className="relative py-20 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1770&q=80')] bg-cover bg-center opacity-20 -z-10"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-2xl mx-auto md:mx-0">
          <h1 className="font-serif text-4xl md:text-6xl font-medium mb-6 fade-in">
            Crafted with <span className="text-primary">Passion</span>, <br />
            Built to <span className="text-primary">Last</span>
          </h1>
          
          <p className="text-lg md:text-xl mb-8 text-muted-foreground slide-up">
            Explore our handcrafted collection of premium furniture pieces, 
            expertly built with exceptional materials and impeccable craftsmanship.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 slide-up">
            <Button asChild size="lg" className="rounded-full">
              <Link to="/gallery">View Our Work</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="rounded-full">
              <Link to="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
