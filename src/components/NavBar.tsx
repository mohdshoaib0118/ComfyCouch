
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Sofa, BedDouble, Menu, X, Mail } from 'lucide-react';
import { useIsMobile } from '@/hooks/use-mobile';

const NavBar = () => {
  const isMobile = useIsMobile();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="py-6 border-b border-border sticky top-0 bg-background/95 backdrop-blur-sm z-50">
      <div className="container mx-auto px-4 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2">
          <Sofa className="h-8 w-8 text-primary" />
          <span className="font-serif text-xl font-medium">ComfyCouch</span>
        </Link>
        
        {isMobile ? (
          <>
            <button onClick={toggleMenu} className="p-2">
              {isMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
            
            {isMenuOpen && (
              <div className="fixed inset-0 top-[73px] bg-background z-40 p-4">
                <div className="flex flex-col space-y-4 pt-4">
                  <Link 
                    to="/" 
                    className="text-lg font-medium p-2 hover:bg-secondary rounded-md transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Home
                  </Link>
                  <Link 
                    to="/sofas" 
                    className="text-lg font-medium p-2 hover:bg-secondary rounded-md transition-colors flex items-center gap-2"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <Sofa className="h-5 w-5" /> Sofas
                  </Link>
                  <Link 
                    to="/beds" 
                    className="text-lg font-medium p-2 hover:bg-secondary rounded-md transition-colors flex items-center gap-2"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <BedDouble className="h-5 w-5" /> Beds
                  </Link>
                  <Link 
                    to="/gallery" 
                    className="text-lg font-medium p-2 hover:bg-secondary rounded-md transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    All Products
                  </Link>
                  <Link 
                    to="/contact" 
                    className="text-lg font-medium p-2 hover:bg-secondary rounded-md transition-colors flex items-center gap-2"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <Mail className="h-5 w-5" /> Contact Us
                  </Link>
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="flex items-center gap-8">
            <Link to="/" className="text-foreground hover:text-primary transition-colors">
              Home
            </Link>
            <Link to="/sofas" className="text-foreground hover:text-primary transition-colors flex items-center gap-1">
              <Sofa className="h-4 w-4" /> Sofas
            </Link>
            <Link to="/beds" className="text-foreground hover:text-primary transition-colors flex items-center gap-1">
              <BedDouble className="h-4 w-4" /> Beds
            </Link>
            <Link to="/gallery" className="text-foreground hover:text-primary transition-colors">
              All Products
            </Link>
            <Link to="/contact" className="text-foreground hover:text-primary transition-colors flex items-center gap-1">
              <Mail className="h-4 w-4" /> Contact
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default NavBar;
