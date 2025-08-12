import { CartItem } from '../hooks/useCart';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { 
  ShoppingCart, 
  Plus, 
  Minus, 
  Trash2, 
  X,
  MessageCircle,
  Edit3
} from 'lucide-react';
import { useState } from 'react';

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  totalPrice: number;
  totalItems: number;
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onUpdateNotes: (productId: string, notes: string) => void;
  onRemoveItem: (productId: string) => void;
  onProceedToCheckout: () => void;
}

export function CartSidebar({
  isOpen,
  onClose,
  items,
  totalPrice,
  totalItems,
  onUpdateQuantity,
  onUpdateNotes,
  onRemoveItem,
  onProceedToCheckout
}: CartSidebarProps) {
  const [editingNotes, setEditingNotes] = useState<string | null>(null);
  const [noteValue, setNoteValue] = useState('');

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(price);
  };

  const handleStartEditingNotes = (productId: string, currentNotes?: string) => {
    setEditingNotes(productId);
    setNoteValue(currentNotes || '');
  };

  const handleSaveNotes = (productId: string) => {
    onUpdateNotes(productId, noteValue);
    setEditingNotes(null);
    setNoteValue('');
  };

  const handleCancelEditingNotes = () => {
    setEditingNotes(null);
    setNoteValue('');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm">
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-background shadow-xl overflow-y-auto">
        <Card className="h-full rounded-none border-0">
          <CardHeader className="sticky top-0 bg-background border-b z-10">
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <ShoppingCart className="h-5 w-5 text-pink-500" />
                Carrinho ({totalItems})
              </CardTitle>
              <Button variant="ghost" size="icon" onClick={onClose}>
                <X className="h-4 w-4" />
              </Button>
            </div>
          </CardHeader>

          <CardContent className="p-4 flex-1">
            {items.length === 0 ? (
              <div className="text-center py-8">
                <ShoppingCart className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <h3 className="mb-2">Carrinho vazio</h3>
                <p className="text-muted-foreground">
                  Adicione alguns deliciosos bolos ao seu carrinho!
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {items.map((item) => {
                  const itemTotal = item.product.price * item.quantity;
                  const isEditingThisItem = editingNotes === item.product.id;

                  return (
                    <Card key={item.product.id} className="p-4">
                      <div className="flex gap-3">
                        <ImageWithFallback
                          src={item.product.image}
                          alt={item.product.name}
                          className="w-16 h-16 rounded-lg object-cover"
                        />
                        <div className="flex-1 min-w-0">
                          <h4 className="line-clamp-1 mb-1">{item.product.name}</h4>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm text-muted-foreground">
                              {formatPrice(item.product.price)} cada
                            </span>
                            <Badge variant={item.product.category === 'doce' ? 'default' : 'secondary'}>
                              {item.product.category === 'doce' ? 'Doce' : 'Salgado'}
                            </Badge>
                          </div>
                          
                          {/* Quantidade */}
                          <div className="flex items-center gap-2 mb-3">
                            <Button
                              variant="outline"
                              size="icon"
                              className="h-8 w-8"
                              onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                            >
                              <Minus className="h-3 w-3" />
                            </Button>
                            <span className="w-8 text-center">{item.quantity}</span>
                            <Button
                              variant="outline"
                              size="icon"
                              className="h-8 w-8"
                              onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                            >
                              <Plus className="h-3 w-3" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 ml-auto text-destructive"
                              onClick={() => onRemoveItem(item.product.id)}
                            >
                              <Trash2 className="h-3 w-3" />
                            </Button>
                          </div>

                          {/* Observações */}
                          {isEditingThisItem ? (
                            <div className="space-y-2">
                              <Label htmlFor={`notes-${item.product.id}`}>
                                Observações especiais
                              </Label>
                              <Textarea
                                id={`notes-${item.product.id}`}
                                placeholder="Ex: sem açúcar, com cobertura extra..."
                                value={noteValue}
                                onChange={(e) => setNoteValue(e.target.value)}
                                className="resize-none"
                                rows={2}
                              />
                              <div className="flex gap-2">
                                <Button
                                  size="sm"
                                  onClick={() => handleSaveNotes(item.product.id)}
                                >
                                  Salvar
                                </Button>
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={handleCancelEditingNotes}
                                >
                                  Cancelar
                                </Button>
                              </div>
                            </div>
                          ) : (
                            <div>
                              {item.notes ? (
                                <div className="bg-muted p-2 rounded text-sm mb-2">
                                  <p className="text-muted-foreground mb-1">Observações:</p>
                                  <p>{item.notes}</p>
                                </div>
                              ) : null}
                              <Button
                                variant="ghost"
                                size="sm"
                                className="h-6 p-0 text-xs"
                                onClick={() => handleStartEditingNotes(item.product.id, item.notes)}
                              >
                                <Edit3 className="h-3 w-3 mr-1" />
                                {item.notes ? 'Editar observações' : 'Adicionar observações'}
                              </Button>
                            </div>
                          )}

                          <Separator className="my-2" />
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-muted-foreground">Subtotal:</span>
                            <span className="">{formatPrice(itemTotal)}</span>
                          </div>
                        </div>
                      </div>
                    </Card>
                  );
                })}
              </div>
            )}
          </CardContent>

          {items.length > 0 && (
            <div className="sticky bottom-0 bg-background border-t p-4">
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span>Total:</span>
                  <span className="text-2xl">{formatPrice(totalPrice)}</span>
                </div>
                <Button
                  className="w-full bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600"
                  onClick={onProceedToCheckout}
                >
                  <MessageCircle className="h-4 w-4 mr-2" />
                  Finalizar Pedido
                </Button>
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}