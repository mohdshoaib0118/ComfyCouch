
import { useState, useEffect } from 'react';
import { useLocation, useParams } from 'react-router-dom';
import { furnitureData, FurnitureItem, getItemsByType } from '@/data/furnitureData';
import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';
import FurnitureCard from '@/components/FurnitureCard';
import { BedDouble, Sofa, ChevronRight } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

const CategoryPage = () => {
  const location = useLocation();
  const category = location.pathname.substring(1); // Remove leading slash
  const [items, setItems] = useState<FurnitureItem[]>([]);
  const [categoryName, setCategoryName] = useState("");
  const [categoryDescription, setCategoryDescription] = useState("");
  const [categoryIcon, setCategoryIcon] = useState<React.ReactNode>(null);
  
  useEffect(() => {
    let categoryType = "";
    let title = "";
    let description = "";
    let icon = null;
    
    if (category === 'sofas') {
      categoryType = 'sofa';
      title = 'Sofas & Sectionals';
      description = 'Discover our collection of handcrafted sofas designed for both style and comfort. Each piece is customizable to fit your space perfectly.';
      icon = <Sofa className="h-10 w-10 text-primary mb-4" />;
    } else if (category === 'beds') {
      categoryType = 'bed';
      title = 'Beds & Bed Frames';
      description = 'Explore our premium bed frames built for restful nights and beautiful bedrooms. Available in various styles and finishes.';
      icon = <BedDouble className="h-10 w-10 text-primary mb-4" />;
    } else {
      // For other categories
      categoryType = category.endsWith('s') ? category.slice(0, -1) : category;
      title = category.charAt(0).toUpperCase() + category.slice(1);
      description = `Browse our collection of handcrafted ${category}.`;
    }
    
    setCategoryName(title);
    setCategoryDescription(description);
    setCategoryIcon(icon);
    
    const filteredItems = getItemsByType(categoryType as FurnitureItem["type"]);
    setItems(filteredItems);
  }, [category]);
  
  return (
    <div className="min-h-screen">
      <NavBar />
      <main className="container mx-auto px-4 py-12">
        <div className="flex items-center mb-2 text-sm">
          <span className="text-muted-foreground">Home</span>
          <ChevronRight className="h-3 w-3 mx-2 text-muted-foreground" />
          <span className="font-medium">{categoryName}</span>
        </div>
        
        <div className="text-center mb-12">
          {categoryIcon}
          <h1 className="font-serif text-3xl md:text-4xl font-medium mb-4 capitalize">
            {categoryName}
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {categoryDescription}
          </p>
        </div>

        <Separator className="my-8" />
        
        {items.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-lg text-muted-foreground">No items found in this category.</p>
          </div>
        ) : (
          <>
            <div className="mb-4">
              <p className="text-muted-foreground">Showing {items.length} items</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {items.map(item => (
                <FurnitureCard key={item.id} item={item} />
              ))}
            </div>
          </>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default CategoryPage;
