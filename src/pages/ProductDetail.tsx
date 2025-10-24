
import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getItemById, FurnitureItem } from '@/data/furnitureData';
import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { AspectRatio } from '@/components/ui/aspect-ratio';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent } from '@/components/ui/card';
import { Star, Info, FileText } from 'lucide-react';

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<FurnitureItem | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<FurnitureItem[]>([]);
  const navigate = useNavigate();
  
  useEffect(() => {
    if (id) {
      const foundProduct = getItemById(parseInt(id));
      if (foundProduct) {
        setProduct(foundProduct);
        // Find related products of the same type
        import('@/data/furnitureData').then(({ furnitureData }) => {
          const related = furnitureData
            .filter(item => item.type === foundProduct.type && item.id !== foundProduct.id)
            .slice(0, 3);
          setRelatedProducts(related);
        });
      } else {
        // Product not found, redirect to gallery
        navigate('/gallery');
      }
    }
  }, [id, navigate]);
  
  if (!product) {
    return (
      <div className="min-h-screen">
        <NavBar />
        <main className="container mx-auto px-4 py-12">
          <div className="text-center">
            <p>Loading product...</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }
  
  return (
    <div className="min-h-screen">
      <NavBar />
      <main className="container mx-auto px-4 py-12">
        {/* Breadcrumb */}
        <div className="flex text-sm mb-6">
          <Link to="/" className="text-muted-foreground hover:text-primary">Home</Link>
          <span className="mx-2 text-muted-foreground">/</span>
          <Link to="/gallery" className="text-muted-foreground hover:text-primary">Gallery</Link>
          <span className="mx-2 text-muted-foreground">/</span>
          <Link to={`/${product.type}s`} className="text-muted-foreground hover:text-primary capitalize">{product.type}s</Link>
          <span className="mx-2 text-muted-foreground">/</span>
          <span className="text-foreground">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Product Image */}
          <div className="sticky top-24">
            <div className="overflow-hidden rounded-lg">
              <AspectRatio ratio={1}>
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="object-cover w-full h-full hover:scale-105 transition-transform duration-300"
                />
              </AspectRatio>
            </div>
          </div>
          
          {/* Product Info */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Badge variant="secondary" className="capitalize">{product.type}</Badge>
              {product.featured && <Badge variant="outline">Featured Design</Badge>}
            </div>
            
            <h1 className="font-serif text-3xl font-medium mb-2">{product.name}</h1>
            <p className="text-2xl text-muted-foreground font-medium mb-4">Custom Design</p>
            
            <p className="text-muted-foreground mb-6">{product.description}</p>
            
            <Separator className="my-6" />
            
            <Tabs defaultValue="details" className="mb-8">
              <TabsList className="mb-4">
                <TabsTrigger value="details" className="flex gap-2 items-center">
                  <Info size={16} />
                  <span>Details</span>
                </TabsTrigger>
                <TabsTrigger value="specs" className="flex gap-2 items-center">
                  <FileText size={16} />
                  <span>Specifications</span>
                </TabsTrigger>
              </TabsList>
              
              <TabsContent value="details" className="space-y-4">
                <div>
                  <h3 className="font-medium mb-1">Product Description</h3>
                  <p className="text-muted-foreground">{product.description}</p>
                </div>
                
                <div>
                  <h3 className="font-medium mb-1">Craftsmanship</h3>
                  <p className="text-muted-foreground">Each piece is handcrafted in our workshop by skilled artisans with decades of experience. We use traditional joinery techniques combined with modern precision to create furniture that will last for generations.</p>
                </div>
                
                <div>
                  <h3 className="font-medium mb-1">Design Ethos</h3>
                  <p className="text-muted-foreground">Our designs blend timeless aesthetics with modern functionality, creating pieces that feel at home in both traditional and contemporary spaces.</p>
                </div>
              </TabsContent>
              
              <TabsContent value="specs">
                <div className="space-y-4">
                  <div>
                    <h3 className="font-medium mb-1">Standard Dimensions</h3>
                    <p className="text-muted-foreground">{product.dimensions} (customizable)</p>
                  </div>
                  
                  <div>
                    <h3 className="font-medium mb-1">Available Materials</h3>
                    <div className="flex flex-wrap gap-2">
                      {product.materials.map((material, index) => (
                        <Badge key={index} variant="outline">{material}</Badge>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="font-medium mb-1">Popular Colors</h3>
                    <div className="flex flex-wrap gap-2">
                      {product.colors.map((color, index) => (
                        <Badge key={index} variant="outline">{color}</Badge>
                      ))}
                    </div>
                    <p className="text-sm text-muted-foreground mt-2">Custom colors and finishes available upon request</p>
                  </div>
                  
                  <div>
                    <h3 className="font-medium mb-1">Care Instructions</h3>
                    <p className="text-muted-foreground">Regular dusting with a soft, dry cloth. Avoid direct sunlight for prolonged periods. For specific materials, detailed care instructions will be provided with your purchase.</p>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
            
            <div className="bg-secondary/20 p-4 rounded-lg mb-6">
              <p className="text-sm">Each piece is handcrafted to order and can be customized to your specific requirements. Please contact us to discuss your needs.</p>
            </div>
            
            <div className="space-y-4 mt-8">
              <Button asChild className="w-full">
                <Link to="/contact">Request Custom Quote</Link>
              </Button>
              <Button variant="outline" className="w-full" onClick={() => navigate(-1)}>
                Back to Gallery
              </Button>
            </div>
          </div>
        </div>
        
        {/* Related Products Section */}
        {relatedProducts.length > 0 && (
          <div className="mt-16">
            <h2 className="font-serif text-2xl font-medium mb-8">Related Pieces You Might Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
              {relatedProducts.map(item => (
                <Link key={item.id} to={`/product/${item.id}`} className="block group">
                  <Card className="overflow-hidden border-0 shadow-md transition-all duration-300 hover:shadow-lg">
                    <AspectRatio ratio={4/3}>
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                      />
                    </AspectRatio>
                    <CardContent className="p-4">
                      <h3 className="font-serif font-medium">{item.name}</h3>
                      <p className="text-muted-foreground text-sm mt-1 capitalize">{item.type}</p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default ProductDetail;
