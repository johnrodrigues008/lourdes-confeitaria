import { Product } from '../hooks/useProducts';
import { Button } from './ui/button';
import { Card, CardContent, CardFooter } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { 
  Plus, 
  Clock, 
  Users, 
  Info,
  Heart
} from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onViewDetails: (product: Product) => void;
}

export function ProductCard({ product, onAddToCart, onViewDetails }: ProductCardProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(price);
  };

  return (
    <Card className="overflow-hidden transition-all duration-300 hover:shadow-lg group">
      <div className="relative">
        <ImageWithFallback
          src={product.image}
          alt={product.name}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        
        {product.featured && (
          <div className="absolute top-3 left-3">
            <Badge className="bg-gradient-to-r from-pink-500 to-rose-500 text-white">
              <Heart className="h-3 w-3 mr-1" />
              Destaque
            </Badge>
          </div>
        )}
        
        <div className="absolute top-3 right-3">
          <Badge variant={product.category === 'doce' ? 'default' : 'secondary'}>
            {product.category === 'doce' ? '🍰 Doce' : '🥧 Salgado'}
          </Badge>
        </div>
      </div>
      
      <CardContent className="p-4">
        <div className="mb-3">
          <h3 className="mb-2 line-clamp-1">{product.name}</h3>
          <p className="text-muted-foreground text-sm line-clamp-2 mb-3">
            {product.description}
          </p>
          <p className="text-2xl text-primary mb-2">{formatPrice(product.price)}</p>
        </div>

        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
          <div className="flex items-center gap-1">
            <Users className="h-4 w-4" />
            <span>Serve {product.serves}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            <span>{product.preparationTime}</span>
          </div>
        </div>

        {product.allergens && product.allergens.length > 0 && (
          <div className="mb-3">
            <p className="text-xs text-orange-600 mb-1">
              ⚠️ Contém: {product.allergens.join(', ')}
            </p>
          </div>
        )}
      </CardContent>

      <CardFooter className="p-4 pt-0 gap-2">
        <Button 
          variant="outline" 
          className="flex-1"
          onClick={() => onViewDetails(product)}
        >
          <Info className="h-4 w-4 mr-2" />
          Detalhes
        </Button>
        
        <Button 
          className="flex-1 bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600"
          onClick={() => onAddToCart(product)}
        >
          <Plus className="h-4 w-4 mr-2" />
          Adicionar
        </Button>
      </CardFooter>
    </Card>
  );
}