
import { useState, useEffect } from 'react';
import { furnitureData, FurnitureItem } from '@/data/furnitureData';
import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';
import FilterBar from '@/components/FilterBar';
import FurnitureCard from '@/components/FurnitureCard';

const GalleryPage = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [filteredItems, setFilteredItems] = useState<FurnitureItem[]>(furnitureData);
  
  useEffect(() => {
    if (activeFilter === 'all') {
      setFilteredItems(furnitureData);
    } else {
      setFilteredItems(furnitureData.filter(item => item.type === activeFilter));
    }
  }, [activeFilter]);
  
  return (
    <div className="min-h-screen">
      <NavBar />
      <main className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="font-serif text-3xl md:text-4xl font-medium mb-4">Our Collection</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Browse our complete collection of handcrafted furniture pieces.
          </p>
        </div>
        
        <FilterBar activeFilter={activeFilter} onFilterChange={setActiveFilter} />
        
        {filteredItems.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-lg text-muted-foreground">No items found in this category.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map(item => (
              <FurnitureCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default GalleryPage;
