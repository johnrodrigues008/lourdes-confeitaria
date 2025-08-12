import { CustomerData } from '../hooks/useCart';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { 
  User, 
  Phone, 
  MapPin, 
  CreditCard, 
  Truck, 
  Calendar,
  Clock,
  MessageCircle
} from 'lucide-react';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  customerData: CustomerData;
  onUpdateCustomerData: (data: Partial<CustomerData>) => void;
  totalPrice: number;
  itemCount: number;
  onSendToWhatsApp: () => void;
  isSubmitting?: boolean;
}

export function CheckoutModal({
  isOpen,
  onClose,
  customerData,
  onUpdateCustomerData,
  totalPrice,
  itemCount,
  onSendToWhatsApp,
  isSubmitting = false
}: CheckoutModalProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(price);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSendToWhatsApp();
  };

  const isFormValid = customerData.name && 
                     customerData.phone && 
                     customerData.deliveryDate && 
                     customerData.deliveryTime &&
                     (customerData.deliveryMethod === 'retirada' || customerData.address);

  // Gerar horários disponíveis
  const timeSlots = [];
  for (let hour = 8; hour <= 20; hour++) {
    for (let minute = 0; minute < 60; minute += 30) {
      const time = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
      timeSlots.push(time);
    }
  }

  // Data mínima (hoje + 2 horas para preparo)
  const minDate = new Date();
  minDate.setHours(minDate.getHours() + 2);
  const minDateString = minDate.toISOString().split('T')[0];

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <MessageCircle className="h-5 w-5 text-pink-500" />
            Finalizar Pedido
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Resumo do pedido */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Resumo do Pedido</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Badge variant="secondary">{itemCount} itens</Badge>
                  <span>Total: <span className="text-xl text-pink-600">{formatPrice(totalPrice)}</span></span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Dados pessoais */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5" />
                Dados Pessoais
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Nome completo *</Label>
                  <Input
                    id="name"
                    value={customerData.name}
                    onChange={(e) => onUpdateCustomerData({ name: e.target.value })}
                    placeholder="Seu nome"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">WhatsApp *</Label>
                  <Input
                    id="phone"
                    value={customerData.phone}
                    onChange={(e) => onUpdateCustomerData({ phone: e.target.value })}
                    placeholder="(61) 99239-4868"
                    required
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Entrega ou Retirada */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Truck className="h-5 w-5" />
                Entrega ou Retirada
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <RadioGroup 
                value={customerData.deliveryMethod}
                onValueChange={(value) => onUpdateCustomerData({ deliveryMethod: value as 'entrega' | 'retirada' })}
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="entrega" id="entrega" />
                  <Label htmlFor="entrega">Entrega no endereço</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="retirada" id="retirada" />
                  <Label htmlFor="retirada">Retirada no local</Label>
                </div>
              </RadioGroup>

              {customerData.deliveryMethod === 'entrega' && (
                <div className="space-y-2">
                  <Label htmlFor="address">Endereço completo *</Label>
                  <Textarea
                    id="address"
                    value={customerData.address}
                    onChange={(e) => onUpdateCustomerData({ address: e.target.value })}
                    placeholder="Rua, número, bairro, cidade..."
                    required={customerData.deliveryMethod === 'entrega'}
                    rows={3}
                  />
                </div>
              )}

              {customerData.deliveryMethod === 'retirada' && (
                <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                  <p className="text-sm text-blue-800">
                    <MapPin className="h-4 w-4 inline mr-1" />
                    <strong>Endereço para retirada:</strong><br />
                    Rua jerivá, lote - 10<br />
                    Brasília, DF - CEP: 71928-360
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Data e hora */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                Data e Horário
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="deliveryDate">Data *</Label>
                  <Input
                    id="deliveryDate"
                    type="date"
                    value={customerData.deliveryDate}
                    onChange={(e) => onUpdateCustomerData({ deliveryDate: e.target.value })}
                    min={minDateString}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="deliveryTime">Horário *</Label>
                  <Select 
                    value={customerData.deliveryTime || 'placeholder'}
                    onValueChange={(value) => onUpdateCustomerData({ deliveryTime: value === 'placeholder' ? '' : value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione o horário" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="placeholder" disabled>
                        Selecione o horário
                      </SelectItem>
                      {timeSlots.map(time => (
                        <SelectItem key={time} value={time}>
                          {time}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="p-3 bg-amber-50 rounded-lg border border-amber-200">
                <p className="text-sm text-amber-800">
                  <Clock className="h-4 w-4 inline mr-1" />
                  Tempo mínimo de preparo: 2 horas. Pedidos feitos após 18h serão entregues no dia seguinte.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Forma de pagamento */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="h-5 w-5" />
                Forma de Pagamento
              </CardTitle>
            </CardHeader>
            <CardContent>
              <RadioGroup 
                value={customerData.paymentMethod}
                onValueChange={(value) => onUpdateCustomerData({ paymentMethod: value as 'dinheiro' | 'cartao' | 'pix' })}
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="pix" id="pix" />
                  <Label htmlFor="pix">PIX (desconto de 5%)</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="dinheiro" id="dinheiro" />
                  <Label htmlFor="dinheiro">Dinheiro na entrega/retirada</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="cartao" id="cartao" />
                  <Label htmlFor="cartao">Cartão na entrega/retirada</Label>
                </div>
              </RadioGroup>

              {customerData.paymentMethod === 'pix' && (
                <div className="mt-3 p-3 bg-green-50 rounded-lg border border-green-200">
                  <p className="text-sm text-green-800">
                    💰 <strong>Total com desconto PIX:</strong> {formatPrice(totalPrice * 0.95)}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          <Separator />

          {/* Botões de ação */}
          <div className="flex gap-3">
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={onClose}
              disabled={isSubmitting}
            >
              Voltar
            </Button>
            <Button
              type="submit"
              className="flex-1 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700"
              disabled={!isFormValid || isSubmitting}
            >
              <MessageCircle className="h-4 w-4 mr-2" />
              {isSubmitting ? 'Enviando...' : 'Enviar pelo WhatsApp'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}