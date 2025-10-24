
import { Link } from 'react-router-dom';
import { FurnitureItem } from '@/data/furnitureData';
import { AspectRatio } from '@/components/ui/aspect-ratio';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';

interface FurnitureCardProps {
  item: FurnitureItem;
}

const FurnitureCard = ({ item }: FurnitureCardProps) => {
  return (
    <Link to={`/product/${item.id}`} className="furniture-card block group">
      <Card className="overflow-hidden border-0 shadow-sm hover:shadow-md transition-all duration-300">
        <div className="overflow-hidden">
          <AspectRatio ratio={4/3}>
            <img 
              src={item.image} 
              alt={item.name} 
              className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
            />
          </AspectRatio>
        </div>
        <CardContent className="p-4">
          <div className="flex items-start justify-between">
            <h3 className="font-serif text-lg font-medium">{item.name}</h3>
            {item.featured && (
              <Badge variant="secondary" className="text-xs">Featured</Badge>
            )}
          </div>
          <div className="flex justify-between items-center mt-2">
            <p className="text-primary font-medium">Custom Design</p>
            <span className="text-sm text-muted-foreground capitalize">{item.type}</span>
          </div>
          <p className="text-muted-foreground text-sm mt-3 line-clamp-2">{item.description}</p>
          <div className="mt-3 flex flex-wrap gap-1">
            {item.materials.slice(0, 2).map((material, index) => (
              <Badge key={index} variant="outline" className="text-xs">{material}</Badge>
            ))}
            {item.materials.length > 2 && (
              <Badge variant="outline" className="text-xs">+{item.materials.length - 2}</Badge>
            )}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
};

export default FurnitureCard;
