import { Car } from '../hooks/useCars';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { X, Scale } from 'lucide-react';

interface CarComparisonProps {
  cars: Car[];
  onRemoveCar: (carId: string) => void;
  onClear: () => void;
}

export function CarComparison({ cars, onRemoveCar, onClear }: CarComparisonProps) {
  if (cars.length === 0) {
    return (
      <Card>
        <CardContent className="p-8 text-center">
          <Scale className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
          <h3>Nenhum carro selecionado</h3>
          <p className="text-muted-foreground">
            Adicione carros clicando no botão + nos cards para comparar suas especificações
          </p>
        </CardContent>
      </Card>
    );
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      maximumFractionDigits: 0
    }).format(price);
  };

  const fuelLabels = {
    flex: 'Flex',
    gasoline: 'Gasolina',
    diesel: 'Diesel',
    hybrid: 'Híbrido',
    electric: 'Elétrico'
  };

  const transmissionLabels = {
    manual: 'Manual',
    automatic: 'Automático',
    cvt: 'CVT'
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Scale className="h-5 w-5" />
            Comparação ({cars.length}/3)
          </CardTitle>
          <Button variant="outline" size="sm" onClick={onClear}>
            Limpar Comparação
          </Button>
        </div>
      </CardHeader>
      
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cars.map((car) => (
            <div key={car.id} className="space-y-4">
              {/* Header do carro */}
              <div className="relative">
                <ImageWithFallback
                  src={car.image}
                  alt={`${car.brand} ${car.model}`}
                  className="w-full h-32 object-cover rounded-lg"
                />
                <Button
                  variant="destructive"
                  size="icon"
                  className="absolute top-2 right-2 h-6 w-6"
                  onClick={() => onRemoveCar(car.id)}
                >
                  <X className="h-3 w-3" />
                </Button>
              </div>
              
              <div>
                <h4>{car.brand} {car.model}</h4>
                <p className="text-muted-foreground">
                  {formatPrice(car.price.min)} - {formatPrice(car.price.max)}
                </p>
                <Badge variant="secondary" className="mt-1">
                  {car.year}
                </Badge>
              </div>

              <Separator />

              {/* Especificações */}
              <div className="space-y-3">
                <div>
                  <h5 className="mb-2">Motor</h5>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Cilindrada:</span>
                      <span>{car.specifications.engine.displacement}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Potência:</span>
                      <span>{car.specifications.engine.power}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Torque:</span>
                      <span>{car.specifications.engine.torque}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Combustível:</span>
                      <span>{fuelLabels[car.specifications.engine.fuel]}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h5 className="mb-2">Performance</h5>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">0-100 km/h:</span>
                      <span>{car.specifications.performance.acceleration}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Velocidade máx:</span>
                      <span>{car.specifications.performance.topSpeed}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Consumo médio:</span>
                      <span>{car.specifications.performance.consumption.combined}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h5 className="mb-2">Dimensões</h5>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Comprimento:</span>
                      <span>{car.specifications.dimensions.length}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Largura:</span>
                      <span>{car.specifications.dimensions.width}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Altura:</span>
                      <span>{car.specifications.dimensions.height}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Peso:</span>
                      <span>{car.specifications.dimensions.weight}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h5 className="mb-2">Capacidade</h5>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Passageiros:</span>
                      <span>{car.specifications.capacity.passengers}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Porta-malas:</span>
                      <span>{car.specifications.capacity.trunk}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Tanque:</span>
                      <span>{car.specifications.capacity.fuelTank}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h5 className="mb-2">Transmissão</h5>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Tipo:</span>
                      <span>{transmissionLabels[car.specifications.transmission.type]}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Marchas:</span>
                      <span>{car.specifications.transmission.gears || 'CVT'}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}