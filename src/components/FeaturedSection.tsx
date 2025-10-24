
import { useEffect, useState } from 'react';
import { FurnitureItem, getFeaturedItems } from '@/data/furnitureData';
import FurnitureCard from '@/components/FurnitureCard';

const FeaturedSection = () => {
  const [featuredItems, setFeaturedItems] = useState<FurnitureItem[]>([]);
  
  useEffect(() => {
    setFeaturedItems(getFeaturedItems());
  }, []);

  if (featuredItems.length === 0) {
    return null;
  }

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl md:text-4xl font-medium mb-4">Featured Pieces</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Discover our most loved furniture pieces, handcrafted with premium materials
            and designed with both style and comfort in mind.
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredItems.map((item) => (
            <FurnitureCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedSection;
