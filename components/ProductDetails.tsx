import { Product } from '../hooks/useProducts';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { 
  ArrowLeft, 
  Clock, 
  Users, 
  Plus,
  AlertTriangle,
  ChefHat,
  Heart
} from 'lucide-react';

interface ProductDetailsProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
}

export function ProductDetails({ 
  product, 
  isOpen, 
  onClose, 
  onAddToCart 
}: ProductDetailsProps) {
  if (!product) return null;

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(price);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <ChefHat className="h-5 w-5 text-pink-500" />
            Detalhes do Produto
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Imagem principal */}
          <div className="relative">
            <ImageWithFallback
              src={product.image}
              alt={product.name}
              className="w-full h-64 object-cover rounded-lg"
            />
            <div className="absolute top-4 left-4 flex gap-2">
              {product.featured && (
                <Badge className="bg-gradient-to-r from-pink-500 to-rose-500 text-white">
                  <Heart className="h-3 w-3 mr-1" />
                  Destaque
                </Badge>
              )}
              <Badge variant={product.category === 'doce' ? 'default' : 'secondary'}>
                {product.category === 'doce' ? '🍰 Doce' : '🥧 Salgado'}
              </Badge>
            </div>
          </div>

          {/* Informações básicas */}
          <div>
            <div className="flex items-start justify-between mb-4">
              <div>
                <h1 className="text-2xl mb-2">{product.name}</h1>
                <p className="text-3xl text-pink-600 mb-4">{formatPrice(product.price)}</p>
              </div>
              <Button
                className="bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600"
                onClick={() => {
                  onAddToCart(product);
                  onClose();
                }}
              >
                <Plus className="h-4 w-4 mr-2" />
                Adicionar ao Carrinho
              </Button>
            </div>
            
            <p className="text-muted-foreground mb-6">{product.description}</p>

            <div className="flex items-center gap-6 text-sm mb-6">
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 text-muted-foreground" />
                <span>Serve {product.serves} pessoas</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <span>Preparo: {product.preparationTime}</span>
              </div>
            </div>
          </div>

          {/* Ingredientes */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Ingredientes</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {product.ingredients.map((ingredient, index) => (
                  <Badge key={index} variant="outline" className="justify-center">
                    {ingredient}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Alergênicos */}
          {product.allergens && product.allergens.length > 0 && (
            <Card className="border-orange-200 bg-orange-50">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2 text-orange-800">
                  <AlertTriangle className="h-5 w-5" />
                  Informações sobre Alergênicos
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {product.allergens.map((allergen, index) => (
                    <Badge key={index} variant="destructive">
                      {allergen}
                    </Badge>
                  ))}
                </div>
                <p className="text-sm text-orange-700 mt-3">
                  ⚠️ Este produto contém os ingredientes listados acima. 
                  Consulte-nos sobre adaptações para alergias específicas.
                </p>
              </CardContent>
            </Card>
          )}

          {/* Informações adicionais */}
          <Card className="bg-gradient-to-r from-pink-50 to-rose-50 border-pink-200">
            <CardContent className="p-4">
              <h3 className="text-pink-800 mb-2">✨ Nossa Promessa</h3>
              <ul className="text-sm text-pink-700 space-y-1">
                <li>• Ingredientes frescos e selecionados</li>
                <li>• Receitas artesanais desenvolvidas com carinho</li>
                <li>• Produção no dia da entrega para máxima qualidade</li>
                <li>• Embalagem especial para transporte seguro</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </DialogContent>
    </Dialog>
  );
}