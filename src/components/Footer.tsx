
import { Sofa, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-secondary/50 py-12 mt-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Sofa className="h-6 w-6 text-primary" />
              <span className="font-serif text-lg font-medium">ComfyCouch</span>
            </div>
            <p className="text-muted-foreground">
              Crafting exceptional, custom-made furniture pieces that blend comfort, 
              style, and functionality for your unique living spaces.
            </p>
          </div>
          
          <div>
            <h3 className="font-serif text-lg mb-4">Our Work</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/sofas" className="text-muted-foreground hover:text-primary transition-colors">
                  Sofas
                </Link>
              </li>
              <li>
                <Link to="/beds" className="text-muted-foreground hover:text-primary transition-colors">
                  Beds
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="text-muted-foreground hover:text-primary transition-colors">
                  All Products
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-serif text-lg mb-4">Connect With Us</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/contact" className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-1">
                  <Mail className="h-4 w-4" /> Contact Us
                </Link>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  Instagram
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  Pinterest
                </a>
              </li>
              <li>
                <a href="tel:+15551234567" className="text-muted-foreground hover:text-primary transition-colors">
                  (555) 123-4567
                </a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>© {currentYear} ComfyCouch Custom Furniture. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
