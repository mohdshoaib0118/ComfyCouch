
import { Link } from 'react-router-dom';
import { Sofa, BedDouble } from 'lucide-react';
import { Button } from '@/components/ui/button';

const CategorySection = () => {
  return (
    <section className="py-16 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl md:text-4xl font-medium mb-4">Browse by Category</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Explore our collections by category to find the perfect pieces for your home.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Sofas Category */}
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-serif text-2xl font-medium">Sofas</h3>
              <Sofa className="h-8 w-8 text-primary" />
            </div>
            <p className="text-muted-foreground mb-6">
              From cozy loveseats to spacious sectionals, discover the perfect sofa to anchor your living space.
            </p>
            <Button asChild variant="outline">
              <Link to="/sofas">View Sofas</Link>
            </Button>
          </div>
          
          {/* Beds Category */}
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-serif text-2xl font-medium">Beds</h3>
              <BedDouble className="h-8 w-8 text-primary" />
            </div>
            <p className="text-muted-foreground mb-6">
              Transform your bedroom with our collection of stylish and comfortable beds, designed for restful sleep.
            </p>
            <Button asChild variant="outline">
              <Link to="/beds">View Beds</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CategorySection;
